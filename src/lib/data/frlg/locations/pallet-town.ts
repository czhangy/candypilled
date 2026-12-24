import { palletTown, palletTownLab } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const PALLET_TOWN: Location = {
    name: 'Pallet Town',
    subareas: [
        {
            name: 'Town',
            encountersKey: 'pallet-town',
            map: palletTown,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: 'Lab',
            map: palletTownLab,
            mapAnchor: MapAnchor.Center,
            battles: [{ battleKey: 'rival-blue-oaks-lab', x: 50.0, y: 54.72 }],
        },
    ],
};

export default PALLET_TOWN;
