import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly pageHeader = "Tools App";
  protected readonly year = new Date().getFullYear();
  protected readonly companyName = "A Cool Company LLC";

}
