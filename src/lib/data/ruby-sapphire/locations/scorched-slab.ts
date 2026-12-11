import { scorchedSlab } from '@/lib/data/ruby-sapphire/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SCORCHED_SLAB: Location = {
    name: 'Scorched Slab',
    map: scorchedSlab,
    mapAnchor: MapAnchor.Center,
    items: [{ count: 1, hidden: false, slug: 'sunny-day', x: 50, y: 27.5 }],
    transitions: [
        { height: 32, location: 'Route 120', width: 32, x: 50, y: 85.94 },
    ],
};

export default SCORCHED_SLAB;
