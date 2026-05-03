import { VideogameDetail } from "../interfaces/VidekogameDetail.interfance";
import { VideogamesDetail, Developer } from '../interfaces/VideogamesDetails.interfance';

export class VideogameDetailMapper {

    static mapVideogameDetail(item:VideogamesDetail, dev:Developer ):VideogameDetail {
        return{
            name: item.name,
            description: item.description,
            released: item.released,
            background_image: item.background_image,
            metacritic: item.metacritic,
            nameDeveloper: dev.name
        }

    }



}