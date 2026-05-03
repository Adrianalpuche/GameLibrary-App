import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  input,
  signal,
} from '@angular/core';
import { CardVideogameItemComponent } from './Card-videogame-item/Card-videogame-item.component';
import { Videogame } from '../../interfaces/Videogame.interfance';
import { ModalGameComponent } from './Card-videogame-item/modal-game/modal-game.component';

@Component({
  selector: 'app-card-videogame',
  imports: [CommonModule, CardVideogameItemComponent, ModalGameComponent],
  templateUrl: './card-videogame.component.html',
})
export class CardVideogameComponent {
  page = 1;
  itemsPerPage = 12;

  isOpen = signal(false);

  openModal() {
    console.log("modal debería abrir");
    this.isOpen.set(true);
  }

  closeModal() {
    this.isOpen.set(false);
  }

  videogame_items = input.required<Videogame[]>();

  getPaginatedGames() {
    const start = (this.page - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return this.videogame_items().slice(start, end);
  }
}
