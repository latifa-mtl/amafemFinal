import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from "./components/footer/footer.component";
import { NavbarComponent } from "./components/navbar/navbar.component";
import { CommonModule, NgFor } from '@angular/common';
import { TopNavbarComponent } from "./components/top-navbar/top-navbar.component";

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [RouterOutlet, FooterComponent, NavbarComponent, TopNavbarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  title = 'frontend';
}
