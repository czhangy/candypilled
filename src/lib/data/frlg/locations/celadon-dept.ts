import {
    celadonDept1f,
    celadonDept2f,
    celadonDept3f,
    celadonDept4f,
    celadonDept5f,
    celadonDeptRoof,
} from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CELADON_DEPT: Location = {
    name: 'Celadon Dept.',
    subareas: [
        {
            name: '1F',
            map: celadonDept1f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: '2F',
            map: celadonDept2f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: '3F',
            map: celadonDept3f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: '4F',
            map: celadonDept4f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: '5F',
            map: celadonDept5f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: 'Roof',
            map: celadonDeptRoof,
            mapAnchor: MapAnchor.Center,
        },
    ],
};

export default CELADON_DEPT;
