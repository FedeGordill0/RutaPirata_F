import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatMenuModule } from '@angular/material/menu';
import { Router, RouterModule } from '@angular/router';
import { TransporteService } from '../../../Services/transporte.service';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  viewChild,
  signal,
  ElementRef,
  ViewChild,
  AfterViewInit,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatAccordion, MatExpansionModule } from '@angular/material/expansion';
import { NgIf } from '@angular/common';
import { UsuarioService } from '../../../Services/usuario.service';
import { MatIconModule } from '@angular/material/icon';
import { NgSwitch } from '../../../../../node_modules/@angular/common/common_module.d-NEF7UaHr';
import { MatListModule } from '@angular/material/list';
import { FooterComponent } from '../../Footer/footer/footer.component';

// import { PagoComponent } from '../../MercadoPago/pago/pago.component';
@Component({
  selector: 'app-dashboard',
  imports: [
    MatSlideToggleModule,
    MatButtonModule,
    MatMenuModule,
    RouterModule,
    MatExpansionModule,
    MatIconModule,
    MatListModule,
    MatSidenavModule,
    MatToolbarModule,
    FooterComponent,
    NgIf,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,

  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent implements OnInit {
  readonly panelOpenState = signal(false);

  constructor(
    private t: TransporteService,
    private router: Router,
    private u: UsuarioService
  ) {}
  cantidadT: any;
  cantidadC: any;

  nombreUsuario = localStorage.getItem('nombre');
  usuarioSuscripto = localStorage.getItem('suscripto');
  emailSuscripto = localStorage.getItem('email');
  idUsuario = localStorage.getItem('id');
  rolUsuario = localStorage.getItem('rol');

  ngOnInit(): void {
    this.t.getCantidadUnidadesTraffics().subscribe({
      next: (a: any) => {
        console.log(a.resultado);
        this.cantidadT = a.resultado;
      },
      error: () => {},
    });
    this.t.getCantidadUnidadesColectivos().subscribe({
      next: (b: any) => {
        console.log(b.resultado);
        this.cantidadC = b.resultado;
      },
      error: () => {},
    });
  }

  cerrarSesion() {
    this.router.navigate(['login']);
    localStorage.removeItem('nombre');
    localStorage.removeItem('id');
    localStorage.removeItem('email');
    localStorage.removeItem('rol');
    localStorage.removeItem('suscripto');
    localStorage.removeItem('jwtToken');
  }

  verificarSuscripcion() {
    if (this.usuarioSuscripto === 'False') {
      alert('a');
      return;
    } else {
      this.router.navigate(['compraBoleto']);
    }
  }

  cambiarSuscripcion() {
    const suscriptoBool = this.usuarioSuscripto === 'True';
    const patchDto = {
      id: Number(this.idUsuario),
      suscripto: !suscriptoBool,
    };

    this.u.patchSuscripcion(patchDto).subscribe(() => {
      console.log('Suscripción actualizada');
      this.usuarioSuscripto = (!suscriptoBool).toString(); // actualiza el valor en memoria
      localStorage.setItem('suscripto', this.usuarioSuscripto);
    });
  }
  toggleMenu() {
    const menu = document.getElementById('menu');
    menu?.classList.toggle('active');
  }
}
