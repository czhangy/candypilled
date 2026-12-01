import { fallarborTown } from '@/lib/data/ruby-sapphire/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const FALLARBOR_TOWN: Location = {
    name: 'Fallarbor Town',
    map: fallarborTown,
    mapAnchor: MapAnchor.Center,
    transitions: [
        {
            direction: 'right',
            height: 320,
            location: 'Route 113',
            width: 20,
            x: 103.12,
            y: 50,
        },
        {
            direction: 'left',
            height: 320,
            location: 'Route 114',
            width: 20,
            x: -3.12,
            y: 50,
        },
    ],
};

export default FALLARBOR_TOWN;
