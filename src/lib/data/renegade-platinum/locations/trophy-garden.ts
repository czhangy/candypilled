import { trophyGarden } from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const TROPHY_GARDEN: Location = {
    name: 'Trophy Garden',
    map: trophyGarden,
    mapAnchor: MapAnchor.Center,
    encountersKey: 'trophy-garden',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Maylene' },
        { method: EncounterMethod.PokeRadar, split: 'Maylene' },
    ],
    transitions: [
        {
            direction: 'down',
            height: 20,
            location: 'Pokémon Mansion',
            subarea: 'Post-Galactic',
            width: 512,
            x: 50.0,
            y: 101.95,
        },
    ],
};

export default TROPHY_GARDEN;
