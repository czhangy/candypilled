import { lakeAcuity } from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, ItemCategory, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const LAKE_ACUITY: Location = {
    name: 'Lake Acuity',
    map: lakeAcuity,
    mapAnchor: MapAnchor.BottomLeft,
    encountersKey: 'lake-acuity',
    items: [
        {
            category: ItemCategory.TmHm,
            count: 1,
            hidden: false,
            method: 'Ground',
            slug: 'blizzard',
        },
    ],
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Volkner' },
        { method: EncounterMethod.Surf, split: 'Volkner' },
        { method: EncounterMethod.OldRod, split: 'Volkner' },
        { method: EncounterMethod.GoodRod, split: 'Volkner' },
        { method: EncounterMethod.SuperRod, split: 'Volkner' },
        { method: EncounterMethod.PokeRadar, split: 'Volkner' },
    ],
    transitions: [
        {
            height: 32,
            location: 'Acuity Cavern',
            width: 32,
            x: 50.89,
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
