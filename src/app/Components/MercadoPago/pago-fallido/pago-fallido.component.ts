import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-pago-fallido',
  template: `<h2>Pago fallido</h2>`,
})
export class PagoFallidoComponent implements OnInit {
  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    Swal.fire('Pago fallido', 'Su pago no se pudo completar', 'error');
    this.router.navigate(['/dashboard']);
  }
}
