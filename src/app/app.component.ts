import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  title = 'ZFront2';

  constructor(private router: Router) {}

  ngOnInit(): void {
    const nombre = localStorage.getItem('nombre');
    const id = localStorage.getItem('id');

    // if (!nombre || !id) {
    //   this.router.navigate(['dashboard']);
    // }
  }
}
