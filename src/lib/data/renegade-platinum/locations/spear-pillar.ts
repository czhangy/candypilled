import { spearPillar } from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SPEAR_PILLAR: Location = {
    name: 'Spear Pillar',
    map: spearPillar,
    mapAnchor: MapAnchor.Bottom,
    tagPartner: [{ battleKey: 'pkmn-trainer-barry-spear-pillar-tag' }],
    battles: [
        {
            battleKey: 'galactic-grunt-and-galactic-grunt-spear-pillar',
            customWidth: 54,
            x: 49.25,
            y: 75.72,
        },
        {
            battleKey: 'commander-mars-and-commander-jupiter-spear-pillar',
            customWidth: 82,
            x: 49.25,
            y: 48.58,
        },
    ],
    transitions: [
        {
            height: 32,
            location: 'Distortion World',
            width: 32,
            x: 49.57,
            y: 29.11,
        },
        {
            height: 32,
            location: 'Mt. Coronet',
            subarea: '6F',
            width: 32,
            x: 49.15,
            y: 89.07,
        },
    ],
};

export default SPEAR_PILLAR;
