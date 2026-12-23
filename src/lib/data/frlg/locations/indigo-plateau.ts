import {
    indigoPlateauExterior,
    indigoPlateauPokemonCenter,
} from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const INDIGO_PLATEAU: Location = {
    name: 'Indigo Plateau',
    subareas: [
        {
            name: 'Exterior',
            map: indigoPlateauExterior,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: 'Pokémon Center',
            map: indigoPlateauPokemonCenter,
            mapAnchor: MapAnchor.Center,
        },
    ],
};

export default INDIGO_PLATEAU;
