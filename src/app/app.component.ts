import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomeVideogameComponent } from "./pages/home-videogame/home-videogame.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HomeVideogameComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Videogames-app';
}
