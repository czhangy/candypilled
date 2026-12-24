import {
    mtEmberExterior,
    mtEmberSummit,
    mtEmberSummitPath1f,
    mtEmberSummitPath2f,
    mtEmberSummitPath3f,
} from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const MT_EMBER: Location = {
    name: 'Mt. Ember',
    subareas: [
        {
            name: 'Exterior',
            encountersKey: 'mt-ember-exterior',
            map: mtEmberExterior,
            mapAnchor: MapAnchor.Bottom,
            battles: [
                { battleKey: 'pkmn-ranger-f-beth', x: 25.44, y: 78.24 },
                { battleKey: 'crush-girl-jocelyn', x: 39.47, y: 65.28 },
                { battleKey: 'pkmn-ranger-m-logan', x: 27.19, y: 52.31 },
            ],
        },
        {
            name: '1F',
            encountersKey: 'mt-ember-summit-path-1f',
            map: mtEmberSummitPath1f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: '2F',
            encountersKey: 'mt-ember-summit-path-2f',
            map: mtEmberSummitPath2f,
            mapAnchor: MapAnchor.BottomLeft,
        },
        {
            name: '3F',
            encountersKey: 'mt-ember-summit-path-3f',
            map: mtEmberSummitPath3f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: 'Summit',
            encountersKey: 'mt-ember-summit',
            map: mtEmberSummit,
            mapAnchor: MapAnchor.Center,
        },
    ],
};

export default MT_EMBER;
