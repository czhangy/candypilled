import { spearPillar } from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SPEAR_PILLAR: Location = {
    name: 'Spear Pillar',
    map: spearPillar,
    mapAnchor: MapAnchor.Bottom,
    encountersKey: 'spear-pillar',
    methodSplits: [{ method: EncounterMethod.Static, split: 'Volkner' }],
    items: [
        {
            count: 1,
            game: 'Diamond',
            hidden: false,
            slug: 'adamant-orb',
            x: 49.57,
            y: 14.66,
        },
        {
            count: 1,
            game: 'Pearl',
            hidden: false,
            slug: 'lustrous-orb',
            x: 49.57,
            y: 14.66,
        },
    ],
    tagPartner: [{ battleKey: 'pkmn-trainer-barry-spear-pillar-tag' }],
    battles: [
        {
            customWidth: 54,
            battleKey: 'galactic-grunt-f-spear-pillar',
            x: 49.5,
            y: 75.7,
        },
        {
            customWidth: 84,
            battleKey: 'commander-jupiter-spear-pillar',
            x: 49.5,
            y: 48.3,
        },
        {
            battleKey: 'galactic-boss-cyrus-spear-pillar',
            x: 49.5,
            y: 41.52,
        },
    ],
    transitions: [
        {
            height: 32,
            location: 'Mt. Coronet',
            subarea: '6F',
            width: 32,
            x: 50,
            y: 89.07,
        },
    ],
};

export default SPEAR_PILLAR;
