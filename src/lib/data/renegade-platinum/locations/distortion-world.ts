import { distortionWorld } from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const DISTORTION_WORLD: Location = {
    name: 'Distortion World',
    map: distortionWorld,
    mapAnchor: MapAnchor.Center,
    encountersKey: 'distortion-world',
    methodSplits: [{ method: EncounterMethod.Static, split: 'Volkner' }],
    battles: [
        {
            battleKey: 'galactic-boss-cyrus-distortion-world',
            x: 43,
            y: 39.3,
        },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Sendoff Spring',
            width: 528,
            x: 50,
            y: -1.57,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Spear Pillar',
            width: 528,
            x: 50,
            y: 101.57,
        },
    ],
};

export default DISTORTION_WORLD;
