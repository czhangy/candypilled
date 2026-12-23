import { bondBridge } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const BOND_BRIDGE: Location = {
    name: 'Bond Bridge',
    encountersKey: 'three-island-bond-bridge',
    map: bondBridge,
    mapAnchor: MapAnchor.Right,
};

export default BOND_BRIDGE;
