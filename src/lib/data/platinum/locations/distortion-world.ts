import { distortionWorld } from '@/lib/data/platinum/maps';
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
            customHeight: 36,
            x: 43.12,
            y: 39.15,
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
