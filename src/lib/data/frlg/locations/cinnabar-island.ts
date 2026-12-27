import { cinnabarIsland } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CINNABAR_ISLAND: Location = {
    name: 'Cinnabar Island',
    encountersKey: 'cinnabar-island',
    methodSplits: [
        { method: EncounterMethod.Surf, split: 'Sabrina' },
        { method: EncounterMethod.OldRod, split: 'Sabrina' },
        { method: EncounterMethod.GoodRod, split: 'Sabrina' },
        { method: EncounterMethod.SuperRod, split: 'Sabrina' },
        { method: EncounterMethod.Fossil, split: 'Sabrina' },
        { method: EncounterMethod.Trade, split: 'Sabrina' },
    ],
    map: cinnabarIsland,
    mapAnchor: MapAnchor.Center,
    shops: [
        {
            currency: 'money',
            items: [
                { cost: 1200, slug: 'ultra-ball' },
                { cost: 600, slug: 'great-ball' },
                { cost: 1200, slug: 'hyper-potion' },
                { cost: 1500, slug: 'revive' },
                { cost: 600, slug: 'full-heal' },
                { cost: 550, slug: 'escape-rope' },
                { cost: 700, slug: 'max-repel' },
            ],
            name: 'Poké Mart',
        },
    ],
    tutorMoves: [
        { shards: { blue: 0, green: 0, red: 0, yellow: 0 }, slug: 'metronome' },
    ],
    transitions: [
        {
            height: 32,
            location: 'Pokémon Mansion',
            subarea: '1F',
            width: 32,
            x: 35.42,
            y: 17.5,
        },
        { height: 32, location: 'Cinnabar Gym', width: 32, x: 85.42, y: 20.94 },
        {
            direction: 'up',
            height: 20,
            location: 'Route 21',
            width: 384,
            x: 50.0,
            y: -3.12,
        },
        {
            direction: 'right',
            height: 320,
            location: 'Route 20',
            width: 20,
            x: 102.6,
            y: 50.0,
        },
    ],
};

export default CINNABAR_ISLAND;
