import { lavenderTown } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const LAVENDER_TOWN: Location = {
    name: 'Lavender Town',
    map: lavenderTown,
    mapAnchor: MapAnchor.Center,
};

export default LAVENDER_TOWN;
