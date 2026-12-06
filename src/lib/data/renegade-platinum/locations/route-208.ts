import { route208 } from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, ItemCategory, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_208: Location = {
    name: 'Route 208',
    map: route208,
    mapAnchor: MapAnchor.Center,
    shops: [
        {
            currency: 'money',
            items: [
                { cost: 10000, slug: 'liechi-berry' },
                { cost: 10000, slug: 'ganlon-berry' },
                { cost: 10000, slug: 'salac-berry' },
                { cost: 10000, slug: 'petaya-berry' },
                { cost: 10000, slug: 'apicot-berry' },
                { cost: 10000, slug: 'lansat-berry' },
                { cost: 10000, slug: 'starf-berry' },
                { cost: 10000, slug: 'enigma-berry' },
                { cost: 10000, slug: 'micle-berry' },
                { cost: 10000, slug: 'custap-berry' },
                { cost: 10000, slug: 'jaboca-berry' },
                { cost: 10000, slug: 'rowap-berry' },
            ],
            name: 'Rare Berry Seller',
        },
    ],
    encountersKey: 'sinnoh-route-208',
    items: [
        {
            category: ItemCategory.Berry,
            count: 2,
            hidden: false,
            method: 'Berry tree',
            slug: 'nanab-berry',
        },
        {
            category: ItemCategory.Berry,
            count: 2,
            hidden: false,
            method: 'Berry tree',
            slug: 'razz-berry',
        },
        {
            category: ItemCategory.Berry,
            count: 2,
            hidden: false,
            method: 'Berry tree',
            slug: 'bluk-berry',
        },
        {
            category: ItemCategory.Berry,
            count: 2,
            hidden: false,
            method: 'Berry tree',
            slug: 'pinap-berry',
        },
        {
            category: ItemCategory.TmHm,
            count: 1,
            hidden: false,
            method: 'Ground',
            slug: 'swords-dance',
        },
        {
            category: ItemCategory.TmHm,
            count: 1,
            hidden: false,
            method: 'Gift from Aaron',
            slug: 'x-scissor',
        },
    ],
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Fantina' },
        { method: EncounterMethod.Surf, split: 'Byron' },
        { method: EncounterMethod.OldRod, split: 'Fantina' },
        { method: EncounterMethod.GoodRod, split: 'Maylene' },
        { method: EncounterMethod.SuperRod, split: 'Candice' },
        { method: EncounterMethod.PokeRadar, split: 'Fantina' },
        { method: EncounterMethod.HoneyTree, split: 'Fantina' },
    ],
    battles: [
        {
            battleKey: 'hiker-jonathan',
            x: 38.33,
            y: 59.57,
        },
        {
            battleKey: 'black-belt-kyle',
            x: 33.64,
            y: 31.45,
        },
        {
            battleKey: 'hiker-robert',
            x: 57.08,
            y: 56.45,
        },
        {
            battleKey: 'hiker-alexander',
            x: 57.08,
            y: 28.32,
        },
        {
            battleKey: 'aroma-lady-hannah',
            x: 77.39,
            y: 50.2,
        },
        {
            battleKey: 'artist-william',
            x: 86.77,
            y: 62.7,
        },
        {
            battleKey: 'fisherman-cody',
            x: 46.14,
            y: 72.07,
        },
    ],
    transitions: [
        {
            direction: 'right',
            height: 512,
            location: 'Hearthome City',
            subarea: 'West Gate',
            width: 20,
            x: 100.98,
            y: 50,
        },
        {
            height: 32,
            location: 'Mt. Coronet',
            subarea: '1F (207)',
            width: 32,
            x: 11.43,
            y: 64.06,
        },
    ],
};

export default ROUTE_208;
