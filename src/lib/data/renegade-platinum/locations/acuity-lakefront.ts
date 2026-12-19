import { acuityLakefront } from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ACUITY_LAKEFRONT: Location = {
    name: 'Acuity Lakefront',
    map: acuityLakefront,
    mapAnchor: MapAnchor.BottomLeft,
    items: [
        { count: 1, hidden: false, slug: 'ultra-ball', x: 82.03, y: 20.31 },
        { count: 1, hidden: false, slug: 'reaper-cloth', x: 55.47, y: 35.94 },
    ],
    encountersKey: 'acuity-lakefront',
    methodSplits: [{ method: EncounterMethod.Grass, split: 'Candice' }],
    transitions: [
        {
            direction: 'right',
            height: 512,
            location: 'Snowpoint City',
            width: 20,
            x: 100.98,
            y: 50,
        },
        {
            direction: 'up',
            height: 20,
            location: 'Lake Acuity',
            width: 1024,
            x: 50,
            y: -1.95,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 217',
            width: 1024,
            x: 50,
            y: 101.95,
        },
    ],
};

export default ACUITY_LAKEFRONT;
