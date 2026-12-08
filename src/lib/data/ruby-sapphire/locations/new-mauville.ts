import {
    newMauvilleEntrance,
    newMauvilleInside,
} from '@/lib/data/ruby-sapphire/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const NEW_MAUVILLE: Location = {
    name: 'New Mauville',
    subareas: [
        {
            name: 'Entrance',
            map: newMauvilleEntrance,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'new-mauville-entrance',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Winona' }],
            transitions: [
                {
                    height: 32,
                    location: 'New Mauville',
                    subarea: 'Interior',
                    width: 32,
                    x: 50,
                    y: 12.5,
                },
                {
                    height: 32,
                    location: 'Route 110',
                    width: 32,
                    x: 50,
                    y: 79.86,
                },
            ],
        },
        {
            name: 'Interior',
            map: newMauvilleInside,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'ultra-ball',
                    x: 79.27,
                    y: 62.2,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'escape-rope',
                    x: 40.24,
                    y: 54.88,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'thunder-stone',
                    x: 96.34,
                    y: 10.98,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'full-heal',
                    x: 42.68,
                    y: 25.61,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'paralyze-heal',
                    x: 6.1,
                    y: 28.05,
                },
            ],
            encountersKey: 'new-mauville-area',
            methodSplits: [
                { method: EncounterMethod.Cave, split: 'Winona' },
                { method: EncounterMethod.Static, split: 'Winona' },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'New Mauville',
                    subarea: 'Entrance',
                    width: 32,
                    x: 79.27,
                    y: 81.71,
                },
            ],
        },
    ],
};

export default NEW_MAUVILLE;
