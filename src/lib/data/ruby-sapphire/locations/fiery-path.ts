import { fieryPath } from '@/lib/data/ruby-sapphire/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const FIERY_PATH: Location = {
    name: 'Fiery Path',
    map: fieryPath,
    mapAnchor: MapAnchor.Bottom,
    items: [
        { count: 1, hidden: false, slug: 'toxic', x: 24.29, y: 9.21 },
        { count: 1, hidden: false, slug: 'fire-stone', x: 21.43, y: 85.53 },
    ],
    encountersKey: 'fiery-path',
    methodSplits: [{ method: EncounterMethod.Cave, split: 'Flannery' }],
    transitions: [
        {
            height: 32,
            location: 'Route 112',
            subarea: 'North',
            width: 32,
            x: 75.71,
            y: 13.98,
        },
        {
            height: 32,
            location: 'Route 112',
            subarea: 'South',
            width: 32,
            x: 75.71,
            y: 98.19,
        },
    ],
};

export default FIERY_PATH;
