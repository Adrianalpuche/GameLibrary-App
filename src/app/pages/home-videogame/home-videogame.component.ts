import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from "@angular/router";
import { CardVideogameComponent } from "../../components/card-videogame/card-videogame.component";
import { ServiceGameService } from '../../services/videogames.service';
import { AppComponent } from "../../app.component";
import { SearchGameComponent } from "../../components/search-game/search-game.component";

@Component({
  selector: 'app-home-videogame',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    CardVideogameComponent,
    SearchGameComponent
],
  templateUrl: './home-videogame.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeVideogameComponent { 

  videogameGet = inject(ServiceGameService);

}
