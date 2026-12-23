import {
    silphCo1f,
    silphCo2f,
    silphCo3f,
    silphCo4f,
    silphCo5f,
    silphCo6f,
    silphCo7f,
    silphCo8f,
    silphCo9f,
    silphCo10f,
    silphCo11f,
} from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SILPH_CO: Location = {
    name: 'Silph Co.',
    subareas: [
        {
            name: '1F',
            map: silphCo1f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: '2F',
            map: silphCo2f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: '3F',
            map: silphCo3f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: '4F',
            map: silphCo4f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: '5F',
            map: silphCo5f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: '6F',
            map: silphCo6f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: '7F',
            encountersKey: 'silph-co-7f',
            map: silphCo7f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: '8F',
            map: silphCo8f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: '9F',
            map: silphCo9f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: '10F',
            map: silphCo10f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: '11F',
            map: silphCo11f,
            mapAnchor: MapAnchor.Center,
        },
    ],
};

export default SILPH_CO;
