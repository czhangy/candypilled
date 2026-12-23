import { palletTown } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const PALLET_TOWN: Location = {
    name: 'Pallet Town',
    encountersKey: 'pallet-town',
    map: palletTown,
    mapAnchor: MapAnchor.Center,
};

export default PALLET_TOWN;
