import { Videogame } from '../interfaces/Videogame.interfance';
import { Result, Videogames } from '../interfaces/Videogames.interfance';

export class VideogameMapper {
    
    static mapVideogamesItem(item:Result):Videogame {
        return {
            id: item.id,
            name: item.name,
            released: item.released,
            background_image: item.background_image,
            rating: item.rating,
            reviews_count:item.reviews_count

        }

    };

    static mapVideogamesArray(items:Result[]):Videogame[]{
        return items.map(this.mapVideogamesItem);
        
    }


}