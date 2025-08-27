import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import {
  FormGroup,
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { Subscription } from 'rxjs';
import { UsuarioService } from '../../../Services/usuario.service';
import { JwtAuth } from '../../../Interfaces/jwt-auth';
import { Login } from '../../../Interfaces/login';
import { HttpClientModule } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-login',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatIconModule,
    RouterModule,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  private suscripcion = new Subscription();
  formulario: FormGroup;
  usuario: any;
  jwtAuth: any;
  loginDTO: any;

  hide = signal(true);
  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }
  _snackBar = inject(MatSnackBar);
  constructor(
    private fb: FormBuilder,
    private usuarioService: UsuarioService,
    private router: Router
  ) {
    this.formulario = this.fb.group({
      nombre: [''],
      clave: [''],
    });
  }
  decodeToken(token: string): any {
    const payload = token.split('.')[1];
    const decodedPayload = atob(payload);
    return JSON.parse(decodedPayload);
  }
  login() {
    this.loginDTO = this.formulario.value;

    if (this.loginDTO.nombre === '' || this.loginDTO.clave === '') {
      this.openSnackBarLogin();
    }

    this.suscripcion.add(
      this.usuarioService.login(this.loginDTO).subscribe({
        next: (jwt: any) => {
          console.log('jwt', jwt);

          if (jwt && jwt.token) {
            localStorage.setItem('jwtToken', jwt.token);
            localStorage.setItem('nombre', this.loginDTO.nombre);
            const decoded = this.decodeToken(jwt.token);
            const idUsuario = decoded.nameid;
            const suscripcionUsuario = decoded.suscripto;
            const emailUsuario = decoded.email;
            const rolUsuario = decoded.rol;
            localStorage.setItem('id', idUsuario);
            localStorage.setItem('suscripto', suscripcionUsuario);
            localStorage.setItem('email', emailUsuario);
            localStorage.setItem('rol', rolUsuario);
            this.router.navigate(['dashboard']);
          }
        },
        error: (err: any) => {
          if (
            err.status === 401 &&
            typeof err.error === 'object' &&
            Object.values(err.error)
              .flat()
              .some(
                (val: any) =>
                  typeof val === 'string' && val.includes('Unauthorized')
              )
          ) {
            this.openSnackBaropenSnackBarNoAutorizado();
          }
        },
      })
    );
  }
  irRegistro() {
    this.router.navigate(['registrarUsuario']);
  }
  openSnackBarLogin() {
    this._snackBar.open('Los campos son obligatorios', '', {
      duration: 2000,
    });
  }
  openSnackBaropenSnackBarNoAutorizado() {
    this._snackBar.open(
      'No podemos encontrar este usuario. Reinténtalo o crea un usuario nuevo',
      '',
      {
        duration: 2000,
      }
    );
  }
}
