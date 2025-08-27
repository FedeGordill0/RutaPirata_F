import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { UsuarioService } from '../../Services/usuario.service';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';

@Component({
  standalone: true,
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatIconModule,
    RouterModule,
  ],
  styleUrl: './reset-password.component.css',
})
export class ResetPasswordComponent implements OnInit {
  token: string | null = null;

  form: any;
  mensaje = '';

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private usuarioService: UsuarioService,
    private router: Router
  ) {
    this.form = this.fb.group({
      nuevaClave: ['', [Validators.required, Validators.minLength(6)]],
      confirmarClave: ['', [Validators.required]],
    });
  }

  ngOnInit() {
    this.token = this.route.snapshot.queryParamMap.get('token');
  }

  enviarNuevaClave() {
    const { nuevaClave, confirmarClave } = this.form.value;

    if (nuevaClave !== confirmarClave) {
      this.mensaje = 'Las contraseñas no coinciden.';
      return;
    }

    if (!this.token) {
      this.mensaje = 'Token inválido.';
      return;
    }

    this.usuarioService.resetPassword(this.token, nuevaClave).subscribe({
      next: () => {
        this.mensaje = 'Contraseña actualizada correctamente.';
        setTimeout(() => this.router.navigate(['/login']), 2000);
      },
      error: (e) => (this.mensaje = 'Error: ' + e.error),
    });
  }
}
