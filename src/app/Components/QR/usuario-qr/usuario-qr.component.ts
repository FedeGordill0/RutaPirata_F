import { Component } from '@angular/core';
import { QRCodeComponent } from 'angularx-qrcode';

@Component({
  selector: 'app-usuario-qr',
  standalone: true, // 👈 Esto faltaba
  imports: [QRCodeComponent],
  templateUrl: './usuario-qr.component.html',
  styleUrls: ['./usuario-qr.component.css'], // 👈 Ojo: es "styleUrls" en plural
})
export class UsuarioQRComponent {
  nombreUsuario = localStorage.getItem('nombre');
  usuarioSuscripto = localStorage.getItem('suscripto');
  emailSuscripto = localStorage.getItem('email');
  idUsuario = localStorage.getItem('id');
  userInfo: any;
  constructor() {
    this.userInfo = JSON.stringify({
      nombreUsuario: this.nombreUsuario,
      usuarioSuscripto: this.usuarioSuscripto,
      emailSuscripto: this.emailSuscripto,
      idUsuario: this.idUsuario,
    });
  }
}
