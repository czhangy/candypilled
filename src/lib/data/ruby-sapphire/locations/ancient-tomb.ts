import { ancientTomb } from '@/lib/data/ruby-sapphire/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ANCIENT_TOMB: Location = {
    name: 'Ancient Tomb',
    map: ancientTomb,
    mapAnchor: MapAnchor.Center,
    encountersKey: 'ancient-tomb',
    methodSplits: [{ method: EncounterMethod.Static, split: 'Wallace' }],
    transitions: [
        { height: 32, location: 'Route 120', width: 32, x: 50, y: 91.4 },
    ],
};

export default ANCIENT_TOMB;
