import { fuchsiaGym } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const FUCHSIA_GYM: Location = {
    name: 'Fuchsia Gym',
    map: fuchsiaGym,
    mapAnchor: MapAnchor.Center,
    items: [{ battleKey: 'leader-koga', count: 1, slug: 'toxic' }],
    battles: [
        { battleKey: 'juggler-nate', x: 16.67, y: 73.03 },
        { battleKey: 'juggler-kayden', x: 83.33, y: 73.03 },
        { battleKey: 'juggler-kirk', x: 76.67, y: 50.56 },
        { battleKey: 'tamer-edgar', x: 90.0, y: 19.1 },
        { battleKey: 'tamer-phil', x: 30.0, y: 28.09 },
        { battleKey: 'juggler-shawn', x: 16.67, y: 41.57 },
        { battleKey: 'leader-koga', x: 50.0, y: 59.55 },
    ],
    transitions: [
        { height: 32, location: 'Fuchsia City', width: 32, x: 50.0, y: 97.75 },
    ],
};

export default FUCHSIA_GYM;
