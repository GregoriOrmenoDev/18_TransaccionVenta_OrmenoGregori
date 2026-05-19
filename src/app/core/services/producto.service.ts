import { Injectable } from '@angular/core';
import { Producto } from '../../shared/models/producto.model';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  private productos: Producto[] = [
    { id: 1, nombre: 'Laptop HP 15"', precio: 2500.00, stock: 10, categoria: 'Electrónica' },
    { id: 2, nombre: 'Mouse Inalámbrico', precio: 45.00, stock: 50, categoria: 'Accesorios' },
    { id: 3, nombre: 'Teclado Mecánico', precio: 180.00, stock: 25, categoria: 'Accesorios' },
    { id: 4, nombre: 'Monitor 24"', precio: 750.00, stock: 15, categoria: 'Electrónica' },
    { id: 5, nombre: 'Auriculares Bluetooth', precio: 120.00, stock: 30, categoria: 'Audio' },
    { id: 6, nombre: 'Webcam HD', precio: 95.00, stock: 20, categoria: 'Accesorios' },
    { id: 7, nombre: 'Disco SSD 1TB', precio: 320.00, stock: 18, categoria: 'Almacenamiento' },
    { id: 8, nombre: 'Hub USB-C', precio: 65.00, stock: 40, categoria: 'Accesorios' },
  ];

  getProductos(): Producto[] {
    return this.productos;
  }

  getProductoById(id: number): Producto | undefined {
    return this.productos.find(p => p.id === id);
  }

  reducirStock(id: number, cantidad: number): boolean {
    const producto = this.productos.find(p => p.id === id);
    if (!producto || producto.stock < cantidad) return false;
    producto.stock -= cantidad;
    return true;
  }
}
