import { Injectable } from '@angular/core';
import { Cliente } from '../../shared/models/cliente.model';

@Injectable({
  providedIn: 'root'
})
export class ClienteService {

  private clientes: Cliente[] = [
    { id: 1, nombre: 'Carlos', apellido: 'Ramírez', email: 'carlos@email.com', telefono: '987654321' },
    { id: 2, nombre: 'María', apellido: 'López', email: 'maria@email.com', telefono: '912345678' },
    { id: 3, nombre: 'Juan', apellido: 'Pérez', email: 'juan@email.com', telefono: '956789012' },
    { id: 4, nombre: 'Ana', apellido: 'Torres', email: 'ana@email.com', telefono: '934567890' },
    { id: 5, nombre: 'Luis', apellido: 'García', email: 'luis@email.com', telefono: '978901234' },
  ];

  getClientes(): Cliente[] {
    return this.clientes;
  }

  getClienteById(id: number): Cliente | undefined {
    return this.clientes.find(c => c.id === id);
  }
}
