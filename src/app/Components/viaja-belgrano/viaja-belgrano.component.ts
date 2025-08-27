import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FooterComponent } from '../Footer/footer/footer.component';
@Component({
  selector: 'app-viaja-belgrano',
  imports: [RouterModule, FooterComponent],
  templateUrl: './viaja-belgrano.component.html',
  styleUrl: './viaja-belgrano.component.css',
})
export class ViajaBelgranoComponent {}
