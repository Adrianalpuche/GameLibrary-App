import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, inject, input, output } from '@angular/core';
import { Videogame } from '../../../interfaces/Videogame.interfance';
import { ServiceGameService } from '../../../services/videogames.service';

@Component({
  selector: 'app-card-videogame-item',
  imports: [
    CommonModule,
],
  templateUrl: './Card-videogame-item.component.html',
})
export class CardVideogameItemComponent { 

  gameItem = input.required<Videogame>();

  gameSearchId = inject(ServiceGameService);

  openGame = output<void>();

  OpenMoodal() {
    console.log("evento enviado desde card");
    this.openGame.emit();
  }

  searchGame(id: number) {
    this.gameSearchId.onSearchIdGame(id);
    console.log(id);
  }


}
