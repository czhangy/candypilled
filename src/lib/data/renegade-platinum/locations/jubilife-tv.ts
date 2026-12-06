import {
    jubilifeTv1f,
    jubilifeTv2f,
    jubilifeTv3f,
    jubilifeTv4f,
} from '@/lib/data/renegade-platinum/maps';
import { ItemCategory, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const JUBILIFE_TV: Location = {
    name: 'Jubilife TV',
    subareas: [
        {
            name: '1F',
            map: jubilifeTv1f,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    category: ItemCategory.TmHm,
                    count: 1,
                    hidden: false,
                    method: 'Gift from Idol',
                    slug: 'facade',
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Jubilife City',
                    subarea: 'City',
                    width: 32,
                    x: 41.98,
                    y: 96.4,
                },
                {
                    height: 32,
                    location: 'Jubilife TV',
                    subarea: '2F',
                    width: 32,
                    x: 59.88,
                    y: 7.2,
                },
            ],
        },
        {
            name: '2F',
            map: jubilifeTv2f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Jubilife TV',
                    subarea: '1F',
                    width: 32,
                    x: 39.69,
                    y: 8.55,
                },
                {
                    height: 32,
                    location: 'Jubilife TV',
                    subarea: '3F',
                    width: 32,
                    x: 60,
                    y: 8.55,
                },
            ],
        },
        {
            name: '3F',
            map: jubilifeTv3f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Jubilife TV',
                    subarea: '2F',
                    width: 32,
                    x: 39.69,
                    y: 8.55,
                },
                {
                    height: 32,
                    location: 'Jubilife TV',
                    subarea: '4F',
                    width: 32,
                    x: 60,
                    y: 8.55,
                },
            ],
        },
        {
            name: '4F',
            map: jubilifeTv4f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Jubilife TV',
                    subarea: '3F',
                    width: 32,
                    x: 39.69,
                    y: 7.83,
                },
            ],
        },
    ],
};

export default JUBILIFE_TV;
