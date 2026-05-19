import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { RegistroVentaComponent } from './pages/registro-venta/registro-venta.component';
import { ListadoVentasComponent } from './pages/listado-ventas/listado-ventas.component';

const routes: Routes = [
  { path: 'registro', component: RegistroVentaComponent },
  { path: 'listado', component: ListadoVentasComponent },
  { path: '', redirectTo: 'registro', pathMatch: 'full' }
];

@NgModule({
  declarations: [
    RegistroVentaComponent,
    ListadoVentasComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule.forChild(routes)
  ]
})
export class VentasModule {}
