import { Component, inject } from '@angular/core';
import { UsuarioService } from '../../Services/usuario.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterModule } from '@angular/router';
import { RouterLink } from '@angular/router';
import { FooterComponent } from '../Footer/footer/footer.component';
@Component({
  selector: 'app-suscripcion',
  imports: [RouterLink, RouterModule, FooterComponent],
  templateUrl: './suscripcion.component.html',
  styleUrl: './suscripcion.component.css',
})
export class SuscripcionComponent {
  usuarioSuscripto = localStorage.getItem('suscripto') === 'true';
  idUsuario = localStorage.getItem('id');
  _snackBar = inject(MatSnackBar);
  constructor(private u: UsuarioService, private router: Router) {}

  cambiarSuscripcion() {
    const patchDto = {
      id: Number(this.idUsuario),
      suscripto: !this.usuarioSuscripto,
    };

    this.u.patchSuscripcion(patchDto).subscribe(() => {
      this.usuarioSuscripto = !this.usuarioSuscripto;
      localStorage.setItem('suscripto', this.usuarioSuscripto.toString());
      this.openSnackBar(this.usuarioSuscripto);
      this.router.navigate(['dashboard']);
    });
  }
  openSnackBar(suscripto: boolean) {
    if (suscripto) {
      const mensaje = '¡Gracias por suscribirte a Ruta Pirata!';
      this._snackBar.open(mensaje, '', {
        duration: 2000,
      });
    } else {
      const mensaje = 'Suscripción eliminada';
      this._snackBar.open(mensaje, '', {
        duration: 2000,
      });
    }
  }
}
