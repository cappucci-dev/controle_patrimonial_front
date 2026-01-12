import { AddTeamComponent } from './modules/add-team/add-team.component';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import {HTTP_INTERCEPTORS, HttpClientModule} from '@angular/common/http';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BoxComponent } from './components/box/box.component';

import { DashboardComponent } from './modules/dashboard/dashboard.component';
import { AddDeviceComponent } from './modules/add-device/add-device.component';
import { ControlPageComponent } from './modules/control-page/control-page.component'
import { AddUserComponent } from './modules/addUser/addUser.component';

import { MenubarModule } from 'primeng/menubar';
import { TableModule } from 'primeng/table';
import { FileUploadModule } from 'primeng/fileupload';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { DropdownModule } from 'primeng/dropdown'
import { DialogModule } from 'primeng/dialog';
import { GraficoQuantidadesComponent } from './components/graphics/grafico-quantidades/grafico-quantidades.component';
import { LoginComponent } from './auth/login/login/login.component';
import { LayoutPrincipalComponent } from './shared/templates/layout-principal/layout-principal.component';
import {TokenInterceptor} from "./shared/Interceptor/TokenInterceptor";
import {Calendar, CalendarModule} from "primeng/calendar";
import {InputTextModule} from "primeng/inputtext";

@NgModule({
  declarations: [
    AppComponent,
    BoxComponent,
    DashboardComponent,
    AddDeviceComponent,
    AddUserComponent,
    ControlPageComponent,
    AddTeamComponent,
    GraficoQuantidadesComponent,
    LoginComponent,
    LayoutPrincipalComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    MenubarModule,
    HttpClientModule,
    BrowserAnimationsModule,
    TableModule,
    FileUploadModule,
    OverlayPanelModule,
    DropdownModule,
    DialogModule,
    CalendarModule,
    ReactiveFormsModule,
    InputTextModule,

  ],
  providers: [
    {provide:HTTP_INTERCEPTORS,useClass:TokenInterceptor,multi: true}
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
