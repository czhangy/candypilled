import { ruinManiacCave } from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const RUIN_MANIAC_CAVE: Location = {
    name: 'Ruin Maniac Cave',
    map: ruinManiacCave,
    mapAnchor: MapAnchor.Center,
    encountersKey: 'ruin-maniac-cave',
    methodSplits: [{ method: EncounterMethod.Cave, split: 'Maylene' }],
    transitions: [
        { height: 32, location: 'Route 214', width: 32, x: 73.75, y: 50 },
    ],
};

export default RUIN_MANIAC_CAVE;
