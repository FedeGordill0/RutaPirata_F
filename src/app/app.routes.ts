import { Routes } from '@angular/router';
import { RegistrarComponent } from './Components/Usuario/registrar/registrar.component';
import { LoginComponent } from './Components/Usuario/login/login.component';
import { DashboardComponent } from './Components/Dashboard/dashboard/dashboard.component';
import { ProcesoCompraComponent } from './Components/proceso-compra/proceso-compra.component';
import { LugaresXUnidadColectivoComponent } from './Components/lugares-xunidad-colectivo/lugares-xunidad-colectivo.component';
import { LugaresXUnidadTrafficComponent } from './Components/lugares-xunidad-traffic/lugares-xunidad-traffic.component';
import { ProcesoShopComponent } from './Components/proceso-shop/proceso-shop.component';
import { ResetPasswordComponent } from './Components/reset-password/reset-password.component';
import { ResetPasswordRequestComponent } from './Components/reset-password-request/reset-password-request.component';
import { PagoExitosoComponent } from './Components/MercadoPago/pago-exitoso/pago-exitoso.component';
import { PagoFallidoComponent } from './Components/MercadoPago/pago-fallido/pago-fallido.component';
import { SuscripcionComponent } from './Components/suscripcion/suscripcion.component';
import { FormaEnvioListadoComponent } from './Components/CRUD/FormaEnvio/forma-envio-listado/forma-envio-listado.component';
import { FormaEnvioAltaComponent } from './Components/CRUD/FormaEnvio/forma-envio-alta/forma-envio-alta.component';
import { FormaEnvioModificarComponent } from './Components/CRUD/FormaEnvio/forma-envio-modificar/forma-envio-modificar.component';
import { FormaPagoListadoComponent } from './Components/CRUD/FormaPago/forma-pago-listado/forma-pago-listado.component';
import { FormaPagoAltaComponent } from './Components/CRUD/FormaPago/forma-pago-alta/forma-pago-alta.component';
import { FormaPagoModificarComponent } from './Components/CRUD/FormaPago/forma-pago-modificar/forma-pago-modificar.component';
import { PartidoListadoComponent } from './Components/CRUD/Partido/partido-listado/partido-listado.component';
import { PartidoAltaComponent } from './Components/CRUD/Partido/partido-alta/partido-alta.component';
import { PartidoModificarComponent } from './Components/CRUD/Partido/partido-modificar/partido-modificar.component';
import { QuienesSomosComponent } from './Components/quienes-somos/quienes-somos.component';
import { SorteosComponent } from './Components/sorteos/sorteos.component';
import { ViajaBelgranoComponent } from './Components/viaja-belgrano/viaja-belgrano.component';
import { EsperaComponent } from './Components/EsperaQueue/espera/espera.component';
// import { ProcesoOrdenCompraComponent } from './Components/proceso-orden-compra/proceso-orden-compra.component';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'registrarUsuario', component: RegistrarComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'compraBoleto', component: ProcesoCompraComponent },
  { path: 'trafficLugaresXUnidad', component: LugaresXUnidadTrafficComponent },
  {
    path: 'colectivoLugaresXUnidad',
    component: LugaresXUnidadColectivoComponent,
  },
  {
    path: 'tiendasAsociadas',
    component: ProcesoShopComponent,
  },
  { path: 'reset-password-request', component: ResetPasswordRequestComponent },
  { path: 'reset-password', component: ResetPasswordComponent },
  { path: 'pago-exitoso', component: PagoExitosoComponent },
  { path: 'pago-fallido', component: PagoFallidoComponent },
  { path: 'suscripcion', component: SuscripcionComponent },
  { path: 'listadoPartidos', component: PartidoListadoComponent },
  { path: 'altaPartido', component: PartidoAltaComponent },
  { path: 'modificarPartido/:id', component: PartidoModificarComponent },
  { path: 'listadoFormasPago', component: FormaPagoListadoComponent },
  { path: 'altaFormaPago', component: FormaPagoAltaComponent },
  { path: 'modificarFormaPago/:id', component: FormaPagoModificarComponent },
  { path: 'quienesSomos', component: QuienesSomosComponent },
  { path: 'sorteos', component: SorteosComponent },
  { path: 'viajaBelgrano', component: ViajaBelgranoComponent },
  { path: 'espera', component: EsperaComponent },
  { path: '**', redirectTo: 'dashboard' },
];
