import { solaceonTown } from '@/lib/data/renegade-platinum/maps';
import { ItemCategory, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SOLACEON_TOWN: Location = {
    name: 'Solaceon Town',
    map: solaceonTown,
    mapAnchor: MapAnchor.Center,
    items: [
        {
            category: ItemCategory.Berry,
            count: 1,
            hidden: false,
            method: 'Berry tree',
            slug: 'persim-berry',
        },
        {
            category: ItemCategory.Berry,
            count: 2,
            hidden: false,
            method: 'Berry tree',
            slug: 'nanab-berry',
        },
        {
            category: ItemCategory.Berry,
            count: 1,
            hidden: false,
            method: 'Berry tree',
            slug: 'figy-berry',
        },
        {
            category: ItemCategory.KeyItem,
            count: 1,
            hidden: false,
            method: 'Gift from NPC',
            slug: 'seal-case',
        },
        {
            category: ItemCategory.TmHm,
            count: 1,
            hidden: false,
            method: 'Gift from Lucian',
            slug: 'psychic',
        },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Route 210',
            subarea: 'South',
            width: 1024,
            x: 50,
            y: -1.95,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 209',
            subarea: 'Main',
            width: 1024,
            x: 50,
            y: 101.95,
        },
        {
            height: 32,
            location: 'Pokémon Day Care',
            width: 32,
            x: 14.84,
            y: 16.8,
        },
        {
            height: 32,
            location: 'Solaceon Ruins',
            subarea: '1F',
            width: 32,
            x: 80.57,
            y: 48.05,
        },
        {
            height: 32,
            location: 'Maniac Tunnel',
            width: 32,
            x: 83.69,
            y: 39.06,
        },
    ],
};

export default SOLACEON_TOWN;
