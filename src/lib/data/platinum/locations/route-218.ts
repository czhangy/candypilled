import { route218 } from '@/lib/data/platinum/maps';
import { EncounterMethod, ItemCategory, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_218: Location = {
    name: 'Route 218',
    map: route218,
    mapAnchor: MapAnchor.Center,
    encountersKey: 'sinnoh-route-218',
    items: [
        {
            category: ItemCategory.Berry,
            count: 1,
            hidden: false,
            method: 'Berry tree',
            slug: 'rawst-berry',
        },
        {
            category: ItemCategory.Berry,
            count: 1,
            hidden: false,
            method: 'Berry tree',
            slug: 'persim-berry',
        },
        {
            category: ItemCategory.Berry,
            count: 1,
            hidden: false,
            method: 'Berry tree',
            slug: 'figy-berry',
        },
        {
            category: ItemCategory.Berry,
            count: 1,
            hidden: false,
            method: 'Berry tree',
            slug: 'pinap-berry',
        },
    ],
    methodSplits: [
        { method: EncounterMethod.Surf, split: 'Byron' },
        { method: EncounterMethod.Grass, split: 'Roark' },
        { method: EncounterMethod.OldRod, split: 'Roark' },
        { method: EncounterMethod.GoodRod, split: 'Maylene' },
        { method: EncounterMethod.HoneyTree, split: 'Roark' },
    ],
    battles: [
        {
            battleKey: 'fisherman-miguel',
            x: 46.14,
            y: 65.82,
        },
        {
            battleKey: 'fisherman-luc',
            x: 46.14,
            y: 47.07,
        },
        {
            battleKey: 'sailor-skyler',
            x: 19.58,
            y: 31.45,
        },
        {
            battleKey: 'guitarist-tony',
            x: 25.83,
            y: 53.32,
        },
    ],
    transitions: [
        {
            direction: 'left',
            height: 512,
            location: 'Canalave City',
            width: 20,
            x: -0.98,
            y: 50,
        },
        {
            direction: 'right',
            height: 512,
            location: 'Jubilife City',
            width: 20,
            x: 100.98,
            y: 50,
        },
    ],
};

export default ROUTE_218;
