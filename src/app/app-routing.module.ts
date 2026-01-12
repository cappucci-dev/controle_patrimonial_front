import { AddTeamComponent } from './modules/add-team/add-team.component';
import { ControlPageComponent } from './modules/control-page/control-page.component';
import { AddDeviceComponent } from './modules/add-device/add-device.component';
import { AddUserComponent } from './modules/addUser/addUser.component';
import { DashboardComponent } from './modules/dashboard/dashboard.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {authGuard} from "./core/guards/auth.guard";
import {LayoutPrincipalComponent} from "./shared/templates/layout-principal/layout-principal.component";

const routes: Routes = [
  // Redirecionamento PRINCIPAL para login
  { path: '', redirectTo: 'auth/login', pathMatch: 'full' },

  // Rotas de autenticação (login)
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule)
  },

  // Rotas protegidas (após login)
  {
    path: '',
    component: LayoutPrincipalComponent,
    canActivate: [authGuard],  // Aplica o guard a todas as rotas filhas
    children: [
      { path: "dashboard", component: DashboardComponent },
      { path: "addUser", component: AddUserComponent },
      { path: "addDevice", component: AddDeviceComponent },
      { path: "control", component: ControlPageComponent },
      { path: "addTeam", component: AddTeamComponent },
    ]
  },

  // Rota curinga (opcional) - redireciona para login se rota não existir
  { path: '**', redirectTo: 'auth/login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
