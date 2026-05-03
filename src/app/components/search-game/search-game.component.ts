import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ServiceGameService } from '../../services/videogames.service';
import { Videogame } from '../../interfaces/Videogame.interfance';

@Component({
  selector: 'app-search-game',
  imports: [
    CommonModule,
  ],
  templateUrl: './search-game.component.html',
})
export class SearchGameComponent { 

  gameServiceSearch = inject(ServiceGameService);
  
  searchGame(name: string) {
    this.gameServiceSearch.onSearchGames(name);
  }
        
  
}


