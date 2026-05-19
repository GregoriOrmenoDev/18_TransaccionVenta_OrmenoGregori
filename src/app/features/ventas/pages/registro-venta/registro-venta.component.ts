import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ClienteService } from '../../../../core/services/cliente.service';
import { ProductoService } from '../../../../core/services/producto.service';
import { VentaService } from '../../../../core/services/venta.service';
import { Cliente } from '../../../../shared/models/cliente.model';
import { Producto } from '../../../../shared/models/producto.model';
import { DetalleVenta } from '../../../../shared/models/venta.model';

interface FilaDetalle {
  productoId: number | null;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
  stockDisponible: number;
  error: string;
}

@Component({
  selector: 'app-registro-venta',
  standalone: false,
  templateUrl: './registro-venta.component.html',
})
export class RegistroVentaComponent implements OnInit {

  clientes: Cliente[] = [];
  productos: Producto[] = [];

  clienteIdSeleccionado: number | null = null;
  filas: FilaDetalle[] = [];

  errorCliente = '';
  errorProductos = '';
  mensajeExito = '';

  constructor(
    private clienteService: ClienteService,
    private productoService: ProductoService,
    private ventaService: VentaService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.clientes = this.clienteService.getClientes();
    this.productos = this.productoService.getProductos();
    this.agregarFila();
  }

  agregarFila(): void {
    this.filas.push({
      productoId: null,
      cantidad: 1,
      precioUnitario: 0,
      subtotal: 0,
      stockDisponible: 0,
      error: ''
    });
  }

  eliminarFila(index: number): void {
    this.filas.splice(index, 1);
  }

  onProductoChange(index: number): void {
    const fila = this.filas[index];
    const producto = this.productos.find(p => p.id === Number(fila.productoId));
    if (producto) {
      fila.precioUnitario = producto.precio;
      fila.stockDisponible = producto.stock;
      fila.error = '';
      this.calcularSubtotal(index);
    } else {
      fila.precioUnitario = 0;
      fila.subtotal = 0;
      fila.stockDisponible = 0;
    }
  }

  calcularSubtotal(index: number): void {
    const fila = this.filas[index];
    fila.subtotal = fila.precioUnitario * fila.cantidad;
    this.validarFila(index);
  }

  validarFila(index: number): void {
    const fila = this.filas[index];
    if (fila.productoId && fila.cantidad > fila.stockDisponible) {
      fila.error = `Stock insuficiente. Disponible: ${fila.stockDisponible}`;
    } else if (fila.cantidad <= 0) {
      fila.error = 'La cantidad debe ser mayor a cero.';
    } else {
      fila.error = '';
    }
  }

  get total(): number {
    return this.filas.reduce((acc, f) => acc + f.subtotal, 0);
  }

  get formularioValido(): boolean {
    if (!this.clienteIdSeleccionado) return false;
    if (this.filas.length === 0) return false;
    return this.filas.every(f => f.productoId && f.cantidad > 0 && !f.error);
  }

  registrarVenta(): void {
    this.errorCliente = '';
    this.errorProductos = '';

    if (!this.clienteIdSeleccionado) {
      this.errorCliente = 'Debe seleccionar un cliente.';
      return;
    }

    if (this.filas.length === 0) {
      this.errorProductos = 'Debe agregar al menos un producto.';
      return;
    }

    const filasInvalidas = this.filas.some(f => !f.productoId || f.cantidad <= 0 || f.error);
    if (filasInvalidas) {
      this.errorProductos = 'Corrija los errores en los productos antes de continuar.';
      return;
    }

    // Verificar duplicados
    const ids = this.filas.map(f => f.productoId);
    const hayDuplicados = ids.some((id, i) => ids.indexOf(id) !== i);
    if (hayDuplicados) {
      this.errorProductos = 'No puede agregar el mismo producto dos veces.';
      return;
    }

    const cliente = this.clienteService.getClienteById(Number(this.clienteIdSeleccionado));
    if (!cliente) return;

    const detalles: DetalleVenta[] = this.filas.map(f => {
      const prod = this.productos.find(p => p.id === Number(f.productoId))!;
      return {
        productoId: prod.id,
        nombreProducto: prod.nombre,
        cantidad: f.cantidad,
        precioUnitario: f.precioUnitario,
        subtotal: f.subtotal
      };
    });

    // Reducir stock
    detalles.forEach(d => {
      this.productoService.reducirStock(d.productoId, d.cantidad);
    });

    this.ventaService.registrarVenta({
      clienteId: cliente.id,
      nombreCliente: `${cliente.nombre} ${cliente.apellido}`,
      fecha: new Date(),
      detalles,
      total: this.total
    });

    this.mensajeExito = 'Venta registrada exitosamente.';
    setTimeout(() => this.router.navigate(['/ventas/listado']), 1500);
  }

  limpiarFormulario(): void {
    this.clienteIdSeleccionado = null;
    this.filas = [];
    this.errorCliente = '';
    this.errorProductos = '';
    this.agregarFila();
  }
}
