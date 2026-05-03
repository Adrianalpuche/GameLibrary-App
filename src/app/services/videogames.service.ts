import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { environment } from '@environments/environment';
import { Videogames } from '../interfaces/Videogames.interfance';
import { VideogameMapper } from '../mapper/videogame.mapper';
import { Videogame } from '../interfaces/Videogame.interfance';
import { map } from 'rxjs';
import { VideogamesDetail, Developer } from '../interfaces/VideogamesDetails.interfance';
import { VideogameDetail } from '../interfaces/VidekogameDetail.interfance';
import { VideogameDetailMapper } from '../mapper/Videogame.Detail.mapper';

@Injectable({ providedIn: 'root' })
export class ServiceGameService {
  env = environment;
  private http = inject(HttpClient);
  GameLoad = signal(true);


  videogameArray = signal<Videogame[]>([]);
  videogameDetailObject = signal<VideogameDetail | null>(null);
  
  
  constructor() {
    this.loadVideogames();
  }

  loadVideogames() {
    this.http
      .get<Videogames>(`${this.env.url}/games`, {
        params: {
          key: this.env.key,
          page_size: 50,
        },
      })
      .subscribe((res) => {
        const videogame = VideogameMapper.mapVideogamesArray(res.results);
        this.videogameArray.set(videogame);
        this.GameLoad.set(false);
        console.log(videogame);
      });
  }

  onSearchGames(name: string) {
    this.GameLoad.set(true);
    this.http
      .get<Videogames>(`${this.env.url}/games`, {
        params: {
          key: this.env.key,
          page_size: 50,
          search: name,
        },
      })
      .pipe(map(({ results }) => VideogameMapper.mapVideogamesArray(results)))
      .subscribe((games) => {
        this.videogameArray.set(games);
        this.GameLoad.set(false);
      });
  }

  onSearchIdGame(id: number) {
    this.GameLoad.set(true);
    this.http
      .get<VideogamesDetail>(`${this.env.url}/games/${id}`, {
        params: {
          key: this.env.key,          
        },
      })
      .pipe(map((res) => VideogameDetailMapper.mapVideogameDetail(res ,res.developers[0])))
      .subscribe((games) => {
        this.videogameDetailObject.set(games);
        this.GameLoad.set(false);
        console.log(games);
      });
  }


}
