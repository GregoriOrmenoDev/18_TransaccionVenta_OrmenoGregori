import { Component, OnInit } from '@angular/core';
import { VentaService } from '../../../../core/services/venta.service';
import { Venta } from '../../../../shared/models/venta.model';

@Component({
  selector: 'app-listado-ventas',
  standalone: false,
  templateUrl: './listado-ventas.component.html',
})
export class ListadoVentasComponent implements OnInit {

  ventas: Venta[] = [];
  ventaDetalle: Venta | null = null;

  constructor(private ventaService: VentaService) {}

  ngOnInit(): void {
    this.ventas = this.ventaService.getVentas();
  }

  verDetalle(venta: Venta): void {
    this.ventaDetalle = venta;
  }

  cerrarDetalle(): void {
    this.ventaDetalle = null;
  }

  get totalGeneral(): number {
    return this.ventas.reduce((acc, v) => acc + v.total, 0);
  }
}
