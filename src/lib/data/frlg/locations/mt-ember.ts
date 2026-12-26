import {
    mtEmberExterior,
    mtEmberSummit,
    mtEmberSummitPath1f,
    mtEmberSummitPath2f,
    mtEmberSummitPath3f,
} from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const MT_EMBER: Location = {
    name: 'Mt. Ember',
    subareas: [
        {
            name: 'Exterior',
            encountersKey: 'mt-ember-exterior',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Giovanni' },
                { method: EncounterMethod.RockSmash, split: 'Giovanni' },
            ],
            map: mtEmberExterior,
            mapAnchor: MapAnchor.Bottom,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'ultra-ball',
                    x: 23.68,
                    y: 12.04,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'fire-stone',
                    x: 67.54,
                    y: 19.44,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'dire-hit',
                    x: 85.09,
                    y: 37.96,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'fire-stone',
                    x: 32.46,
                    y: 32.41,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'ultra-ball',
                    x: 14.91,
                    y: 56.48,
                },
            ],
            tutorMoves: [
                {
                    shards: { blue: 0, green: 0, red: 0, yellow: 0 },
                    slug: 'explosion',
                },
            ],
            battles: [
                { battleKey: 'pkmn-ranger-f-beth', x: 25.44, y: 78.24 },
                { battleKey: 'crush-girl-jocelyn', x: 39.47, y: 65.28 },
                { battleKey: 'pkmn-ranger-m-logan', x: 27.19, y: 52.31 },
            ],
            transitions: [
                {
                    direction: 'down',
                    height: 20,
                    location: 'Kindle Road',
                    width: 912,
                    x: 50.0,
                    y: 101.16,
                },
                {
                    height: 32,
                    location: 'Mt. Ember',
                    subarea: '1F',
                    width: 32,
                    x: 25.44,
                    y: 45.37,
                },
                {
                    height: 32,
                    location: 'Mt. Ember',
                    subarea: '3F',
                    width: 32,
                    x: 69.3,
                    y: 36.11,
                },
                {
                    direction: 'up',
                    height: 20,
                    location: 'Mt. Ember',
                    subarea: 'Summit',
                    width: 912,
                    x: 50.0,
                    y: -1.16,
                },
            ],
        },
        {
            name: '1F',
            encountersKey: 'mt-ember-summit-path-1f',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Giovanni' }],
            map: mtEmberSummitPath1f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Mt. Ember',
                    subarea: 'Exterior',
                    width: 32,
                    x: 16.67,
                    y: 90.28,
                },
                {
                    height: 32,
                    location: 'Mt. Ember',
                    subarea: '2F',
                    width: 32,
                    x: 77.08,
                    y: 6.94,
                },
            ],
        },
        {
            name: '2F',
            encountersKey: 'mt-ember-summit-path-2f',
            methodSplits: [
                { method: EncounterMethod.Cave, split: 'Giovanni' },
                { method: EncounterMethod.RockSmash, split: 'Giovanni' },
            ],
            map: mtEmberSummitPath2f,
            mapAnchor: MapAnchor.BottomLeft,
            transitions: [
                {
                    height: 32,
                    location: 'Mt. Ember',
                    subarea: '1F',
                    width: 32,
                    x: 17.84,
                    y: 87.64,
                },
                {
                    height: 32,
                    location: 'Mt. Ember',
                    subarea: '3F',
                    width: 32,
                    x: 82.29,
                    y: 13.59,
                },
            ],
        },
        {
            name: '3F',
            encountersKey: 'mt-ember-summit-path-3f',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Giovanni' }],
            map: mtEmberSummitPath3f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Mt. Ember',
                    subarea: '2F',
                    width: 32,
                    x: 16.67,
                    y: 47.16,
                },
                {
                    height: 32,
                    location: 'Mt. Ember',
                    subarea: 'Exterior',
                    width: 32,
                    x: 76.25,
                    y: 83.52,
                },
            ],
        },
        {
            name: 'Summit',
            encountersKey: 'mt-ember-summit',
            methodSplits: [
                { method: EncounterMethod.Static, split: 'Giovanni' },
            ],
            map: mtEmberSummit,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    direction: 'down',
                    height: 20,
                    location: 'Mt. Ember',
                    subarea: 'Exterior',
                    width: 304,
                    x: 50.0,
                    y: 102.84,
                },
            ],
        },
    ],
};

export default MT_EMBER;
