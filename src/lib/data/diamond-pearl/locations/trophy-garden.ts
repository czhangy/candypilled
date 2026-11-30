import { trophyGarden } from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const TROPHY_GARDEN: Location = {
    name: 'Trophy Garden',
    map: trophyGarden,
    mapAnchor: MapAnchor.Center,
    encountersKey: 'trophy-garden',
    methodSplits: [{ method: EncounterMethod.Grass, split: 'Maylene' }],
    transitions: [
        {
            direction: 'down',
            height: 20,
            location: 'Pokémon Mansion',
            width: 512,
            x: 50,
            y: 101.95,
        },
    ],
};

export default TROPHY_GARDEN;
