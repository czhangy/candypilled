import { route23 } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_23: Location = {
    name: 'Route 23',
    encountersKey: 'route-23',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Sabrina' },
        { method: EncounterMethod.Surf, split: 'Sabrina' },
        { method: EncounterMethod.OldRod, split: 'Sabrina' },
        { method: EncounterMethod.GoodRod, split: 'Sabrina' },
        { method: EncounterMethod.SuperRod, split: 'Sabrina' },
    ],
    map: route23,
    mapAnchor: MapAnchor.Bottom,
    items: [
        { count: 1, hidden: true, slug: 'max-elixir', x: 39.58, y: 5.31 },
        { count: 1, hidden: true, slug: 'lum-berry', x: 14.58, y: 11.56 },
        { count: 1, hidden: true, slug: 'sitrus-berry', x: 10.42, y: 18.44 },
        { count: 1, hidden: true, slug: 'full-restore', x: 81.25, y: 26.56 },
        { count: 1, hidden: true, slug: 'aspear-berry', x: 43.75, y: 42.19 },
        { count: 1, hidden: true, slug: 'ultra-ball', x: 85.42, y: 45.31 },
        { count: 1, hidden: true, slug: 'max-ether', x: 47.92, y: 63.44 },
        { count: 1, hidden: true, slug: 'leppa-berry', x: 14.58, y: 80.31 },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Indigo Plateau',
            subarea: 'Exterior',
            width: 384,
            x: 50.0,
            y: -0.39,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 22',
            width: 384,
            x: 50.0,
            y: 100.39,
        },
        {
            height: 32,
            location: 'Victory Road',
            subarea: '1F',
            width: 32,
            x: 22.92,
            y: 17.81,
        },
        {
            height: 32,
            location: 'Victory Road',
            subarea: '2F',
            width: 32,
            x: 77.08,
            y: 17.81,
        },
    ],
};

export default ROUTE_23;
