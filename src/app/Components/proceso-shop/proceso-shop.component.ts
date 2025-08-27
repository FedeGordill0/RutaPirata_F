import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Tienda } from '../../Interfaces/tienda';
import { NgFor, NgIf } from '@angular/common';
import { TiendaService } from '../../Services/tienda.service';
import { Subscription } from 'rxjs';
import { RouterModule } from '@angular/router';
import { FooterComponent } from '../Footer/footer/footer.component';
import { UsuarioQRComponent } from '../QR/usuario-qr/usuario-qr.component';
import { UsuarioService } from '../../Services/usuario.service';

@Component({
  selector: 'app-proceso-shop',
  imports: [
    MatCardModule,
    MatButtonModule,
    RouterModule,
    FooterComponent,
    UsuarioQRComponent,
    NgIf,
  ],
  templateUrl: './proceso-shop.component.html',
  styleUrl: './proceso-shop.component.css',
})
export class ProcesoShopComponent {
  nombreUsuario = localStorage.getItem('nombre');
  usuarioSuscripto =
    localStorage.getItem('suscripto')?.toLowerCase() === 'true';
  emailSuscripto = localStorage.getItem('email');
  idUsuario = localStorage.getItem('id');
  userInfo: any;

  constructor(private u: UsuarioService) {}

  estaSuscripto(): boolean {
    return this.usuarioSuscripto;
  }
}
