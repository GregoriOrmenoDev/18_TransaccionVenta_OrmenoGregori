import { Injectable } from '@angular/core';
import { Venta } from '../../shared/models/venta.model';

@Injectable({
  providedIn: 'root'
})
export class VentaService {

  private ventas: Venta[] = [];
  private nextId = 1;

  getVentas(): Venta[] {
    return this.ventas;
  }

  registrarVenta(venta: Omit<Venta, 'id'>): Venta {
    const nuevaVenta: Venta = { ...venta, id: this.nextId++ };
    this.ventas.unshift(nuevaVenta);
    return nuevaVenta;
  }

  getVentaById(id: number): Venta | undefined {
    return this.ventas.find(v => v.id === id);
  }
}
