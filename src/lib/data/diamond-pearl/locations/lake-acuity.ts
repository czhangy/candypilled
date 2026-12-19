import { lakeAcuity } from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const LAKE_ACUITY: Location = {
    name: 'Lake Acuity',
    map: lakeAcuity,
    mapAnchor: MapAnchor.BottomLeft,
    items: [{ count: 1, hidden: false, slug: 'blizzard', x: 60.16, y: 13.28 }],
    encountersKey: 'lake-acuity-area',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Volkner' },
        { method: EncounterMethod.Surf, split: 'Volkner' },
        { method: EncounterMethod.GoodRod, split: 'Volkner' },
        { method: EncounterMethod.OldRod, split: 'Volkner' },
    ],
    transitions: [
        {
            height: 32,
            location: 'Acuity Cavern',
            width: 32,
            x: 50.78,
            y: 50.78,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Acuity Lakefront',
            width: 1024,
            x: 50,
            y: 100.98,
        },
    ],
};

export default LAKE_ACUITY;
