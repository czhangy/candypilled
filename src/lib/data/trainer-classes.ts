import { GameVersionGroup } from '@/lib/static/enums';
import { TrainerClass } from '@/lib/static/types';

// Every trainer class, keyed by slug, then by each game that has it. A game's
// entry defines the label that game shows and full paths to its own sprites.
// A class drawn differently by gender has `male` and `female` sprites,
// picked by the trainer's `trainerGender`; every other class has a single
// `default` sprite. Classes fielded by a single named individual (Leader,
// Commander, Galactic Boss, PKMN Trainer) get one entry per person, since
// their sprite comes from the person, not the class — displayName stays the
// generic class label (the person's own name lives in Battle.name).
//
// Sprites live at public/trainers/<folder>/<role>[-<gender>].<games>.png.
// <folder> is the class slug, or just the person's name for a class fielded
// by one named person (aaron, not elite-four-aaron; two classes for the
// same person share one folder). <role> is front, back or overworld.
// <games> is the codes of every base game using that exact art, in release
// order: rs (Ruby/Sapphire), e (Emerald), dp (Diamond/Pearl), pt
// (Platinum), hgss (HeartGold/SoulSilver), frlg (FireRed/LeafGreen). A file shared by Diamond/Pearl
// and Platinum is `dppt`. ROM hacks have no code and never add files:
// their entries point at the base game's file.
export const TRAINER_CLASSES: Record<string, TrainerClass> = {
    'ace-trainer': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Cooltrainer',
            sprites: {
                male: {
                    front: '/trainers/ace-trainer/front-male.rse.png',
                    overworld: '/trainers/ace-trainer/overworld-male.rse.png',
                },
                female: {
                    front: '/trainers/ace-trainer/front-female.rse.png',
                    overworld: '/trainers/ace-trainer/overworld-female.rs.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Cooltrainer',
            sprites: {
                male: {
                    front: '/trainers/ace-trainer/front-male.rse.png',
                    overworld: '/trainers/ace-trainer/overworld-male.rse.png',
                },
                female: {
                    front: '/trainers/ace-trainer/front-female.rse.png',
                    overworld: '/trainers/ace-trainer/overworld-female.e.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Ace Trainer',
            sprites: {
                male: {
                    front: '/trainers/ace-trainer/front-male.dppt.png',
                    overworld: '/trainers/ace-trainer/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/ace-trainer/front-female.dppt.png',
                    overworld:
                        '/trainers/ace-trainer/overworld-female.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Ace Trainer',
            sprites: {
                male: {
                    front: '/trainers/ace-trainer/front-male.dppt.png',
                    overworld: '/trainers/ace-trainer/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/ace-trainer/front-female.dppt.png',
                    overworld:
                        '/trainers/ace-trainer/overworld-female.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Ace Trainer',
            sprites: {
                male: {
                    front: '/trainers/ace-trainer/front-male.dppt.png',
                    overworld: '/trainers/ace-trainer/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/ace-trainer/front-female.dppt.png',
                    overworld:
                        '/trainers/ace-trainer/overworld-female.dppt.png',
                },
            },
        },
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Cooltrainer',
            sprites: {
                male: {
                    front: '/trainers/ace-trainer/front-male.frlg.png',
                    overworld: '/trainers/ace-trainer/overworld-male.frlg.png',
                },
                female: {
                    front: '/trainers/ace-trainer/front-female.frlg.png',
                    overworld:
                        '/trainers/ace-trainer/overworld-female.frlg.png',
                },
            },
        },
    },
    'ace-trainer-snow': {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Ace Trainer',
            sprites: {
                male: {
                    front: '/trainers/ace-trainer-snow/front-male.dppt.png',
                    overworld:
                        '/trainers/ace-trainer-snow/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/ace-trainer-snow/front-female.dppt.png',
                    overworld:
                        '/trainers/ace-trainer-snow/overworld-female.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Ace Trainer',
            sprites: {
                male: {
                    front: '/trainers/ace-trainer-snow/front-male.dppt.png',
                    overworld:
                        '/trainers/ace-trainer-snow/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/ace-trainer-snow/front-female.dppt.png',
                    overworld:
                        '/trainers/ace-trainer-snow/overworld-female.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Ace Trainer',
            sprites: {
                male: {
                    front: '/trainers/ace-trainer-snow/front-male.dppt.png',
                    overworld:
                        '/trainers/ace-trainer-snow/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/ace-trainer-snow/front-female.dppt.png',
                    overworld:
                        '/trainers/ace-trainer-snow/overworld-female.dppt.png',
                },
            },
        },
    },
    'aqua-admin-matt': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Aqua Admin',
            sprites: {
                default: {
                    front: '/trainers/matt/front.rse.png',
                    overworld: '/trainers/matt/overworld.rs.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Aqua Admin',
            sprites: {
                default: {
                    front: '/trainers/matt/front.rse.png',
                    overworld: '/trainers/matt/overworld.e.png',
                },
            },
        },
    },
    'aqua-admin-shelly': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Aqua Admin',
            sprites: {
                default: {
                    front: '/trainers/shelly/front.rse.png',
                    overworld: '/trainers/shelly/overworld.rs.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Aqua Admin',
            sprites: {
                default: {
                    front: '/trainers/shelly/front.rse.png',
                    overworld: '/trainers/shelly/overworld.e.png',
                },
            },
        },
    },
    'aqua-leader-archie': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Aqua Leader',
            sprites: {
                default: {
                    front: '/trainers/archie/front.rse.png',
                    overworld: '/trainers/archie/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Aqua Leader',
            sprites: {
                default: {
                    front: '/trainers/archie/front.rse.png',
                    overworld: '/trainers/archie/overworld.rse.png',
                },
            },
        },
    },
    'arcade-star-dahlia': {
        [GameVersionGroup.Platinum]: {
            displayName: 'Arcade Star',
            sprites: {
                default: {
                    front: '/trainers/dahlia/front.pt.png',
                    overworld: '/trainers/dahlia/overworld.pt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Arcade Star',
            sprites: {
                default: {
                    front: '/trainers/dahlia/front.pt.png',
                    overworld: '/trainers/dahlia/overworld.pt.png',
                },
            },
        },
    },
    'aroma-lady': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Aroma Lady',
            sprites: {
                default: {
                    front: '/trainers/aroma-lady/front.rse.png',
                    overworld: '/trainers/aroma-lady/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Aroma Lady',
            sprites: {
                default: {
                    front: '/trainers/aroma-lady/front.rse.png',
                    overworld: '/trainers/aroma-lady/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Aroma Lady',
            sprites: {
                default: {
                    front: '/trainers/aroma-lady/front.dppt.png',
                    overworld: '/trainers/aroma-lady/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Aroma Lady',
            sprites: {
                default: {
                    front: '/trainers/aroma-lady/front.dppt.png',
                    overworld: '/trainers/aroma-lady/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Aroma Lady',
            sprites: {
                default: {
                    front: '/trainers/aroma-lady/front.dppt.png',
                    overworld: '/trainers/aroma-lady/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Aroma Lady',
            sprites: {
                default: {
                    front: '/trainers/aroma-lady/front.frlg.png',
                    overworld: '/trainers/aroma-lady/overworld.frlg.png',
                },
            },
        },
    },
    artist: {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Artist',
            sprites: {
                default: {
                    front: '/trainers/artist/front.dppt.png',
                    overworld: '/trainers/artist/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Artist',
            sprites: {
                default: {
                    front: '/trainers/artist/front.dppt.png',
                    overworld: '/trainers/artist/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Artist',
            sprites: {
                default: {
                    front: '/trainers/artist/front.dppt.png',
                    overworld: '/trainers/artist/overworld.dppt.png',
                },
            },
        },
    },
    'battle-girl': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Battle Girl',
            sprites: {
                default: {
                    front: '/trainers/battle-girl/front.rse.png',
                    overworld: '/trainers/battle-girl/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Battle Girl',
            sprites: {
                default: {
                    front: '/trainers/battle-girl/front.rse.png',
                    overworld: '/trainers/battle-girl/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Battle Girl',
            sprites: {
                default: {
                    front: '/trainers/battle-girl/front.dppt.png',
                    overworld: '/trainers/battle-girl/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Battle Girl',
            sprites: {
                default: {
                    front: '/trainers/battle-girl/front.dppt.png',
                    overworld: '/trainers/battle-girl/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Battle Girl',
            sprites: {
                default: {
                    front: '/trainers/battle-girl/front.dppt.png',
                    overworld: '/trainers/battle-girl/overworld.dppt.png',
                },
            },
        },
    },
    beauty: {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Beauty',
            sprites: {
                default: {
                    front: '/trainers/beauty/front.rse.png',
                    overworld: '/trainers/beauty/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Beauty',
            sprites: {
                default: {
                    front: '/trainers/beauty/front.rse.png',
                    overworld: '/trainers/beauty/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Beauty',
            sprites: {
                default: {
                    front: '/trainers/beauty/front.dppt.png',
                    overworld: '/trainers/beauty/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Beauty',
            sprites: {
                default: {
                    front: '/trainers/beauty/front.dppt.png',
                    overworld: '/trainers/beauty/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Beauty',
            sprites: {
                default: {
                    front: '/trainers/beauty/front.dppt.png',
                    overworld: '/trainers/beauty/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Beauty',
            sprites: {
                default: {
                    front: '/trainers/beauty/front.frlg.png',
                    overworld: '/trainers/beauty/overworld.frlg.png',
                },
            },
        },
    },
    'belle-and-pa': {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Belle & Pa',
            sprites: {
                default: {
                    front: '/trainers/belle-and-pa/front.dppt.png',
                    overworld: '/trainers/belle-and-pa/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Belle & Pa',
            sprites: {
                default: {
                    front: '/trainers/belle-and-pa/front.dppt.png',
                    overworld: '/trainers/belle-and-pa/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Belle & Pa',
            sprites: {
                default: {
                    front: '/trainers/belle-and-pa/front.dppt.png',
                    overworld: '/trainers/belle-and-pa/overworld.dppt.png',
                },
            },
        },
    },
    biker: {
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Biker',
            sprites: {
                default: {
                    front: '/trainers/biker/front.frlg.png',
                    overworld: '/trainers/biker/overworld.frlg.png',
                },
            },
        },
    },
    'bird-keeper': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Bird Keeper',
            sprites: {
                default: {
                    front: '/trainers/bird-keeper/front.rse.png',
                    overworld: '/trainers/bird-keeper/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Bird Keeper',
            sprites: {
                default: {
                    front: '/trainers/bird-keeper/front.rse.png',
                    overworld: '/trainers/bird-keeper/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Bird Keeper',
            sprites: {
                default: {
                    front: '/trainers/bird-keeper/front.dppt.png',
                    overworld: '/trainers/bird-keeper/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Bird Keeper',
            sprites: {
                default: {
                    front: '/trainers/bird-keeper/front.dppt.png',
                    overworld: '/trainers/bird-keeper/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Bird Keeper',
            sprites: {
                default: {
                    front: '/trainers/bird-keeper/front.dppt.png',
                    overworld: '/trainers/bird-keeper/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Bird Keeper',
            sprites: {
                default: {
                    front: '/trainers/bird-keeper/front.frlg.png',
                    overworld: '/trainers/bird-keeper/overworld.frlg.png',
                },
            },
        },
    },
    'black-belt': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Black Belt',
            sprites: {
                default: {
                    front: '/trainers/black-belt/front.rse.png',
                    overworld: '/trainers/black-belt/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Black Belt',
            sprites: {
                default: {
                    front: '/trainers/black-belt/front.rse.png',
                    overworld: '/trainers/black-belt/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Black Belt',
            sprites: {
                default: {
                    front: '/trainers/black-belt/front.dppt.png',
                    overworld: '/trainers/black-belt/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Black Belt',
            sprites: {
                default: {
                    front: '/trainers/black-belt/front.dppt.png',
                    overworld: '/trainers/black-belt/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Black Belt',
            sprites: {
                default: {
                    front: '/trainers/black-belt/front.dppt.png',
                    overworld: '/trainers/black-belt/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Black Belt',
            sprites: {
                default: {
                    front: '/trainers/black-belt/front.frlg.png',
                    overworld: '/trainers/black-belt/overworld.frlg.png',
                },
            },
        },
    },
    'boss-giovanni': {
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Boss',
            sprites: {
                default: {
                    front: '/trainers/giovanni/front.frlg.png',
                    overworld: '/trainers/giovanni/overworld.frlg.png',
                },
            },
        },
    },
    'bug-catcher': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Bug Catcher',
            sprites: {
                default: {
                    front: '/trainers/bug-catcher/front.rse.png',
                    overworld: '/trainers/bug-catcher/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Bug Catcher',
            sprites: {
                default: {
                    front: '/trainers/bug-catcher/front.rse.png',
                    overworld: '/trainers/bug-catcher/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Bug Catcher',
            sprites: {
                default: {
                    front: '/trainers/bug-catcher/front.dppt.png',
                    overworld: '/trainers/bug-catcher/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Bug Catcher',
            sprites: {
                default: {
                    front: '/trainers/bug-catcher/front.dppt.png',
                    overworld: '/trainers/bug-catcher/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Bug Catcher',
            sprites: {
                default: {
                    front: '/trainers/bug-catcher/front.dppt.png',
                    overworld: '/trainers/bug-catcher/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Bug Catcher',
            sprites: {
                default: {
                    front: '/trainers/bug-catcher/front.frlg.png',
                    overworld: '/trainers/bug-catcher/overworld.frlg.png',
                },
            },
        },
    },
    'bug-maniac': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Bug Maniac',
            sprites: {
                default: {
                    front: '/trainers/bug-maniac/front.rse.png',
                    overworld: '/trainers/bug-maniac/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Bug Maniac',
            sprites: {
                default: {
                    front: '/trainers/bug-maniac/front.rse.png',
                    overworld: '/trainers/bug-maniac/overworld.rse.png',
                },
            },
        },
    },
    burglar: {
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Burglar',
            sprites: {
                default: {
                    front: '/trainers/burglar/front.frlg.png',
                    overworld: '/trainers/burglar/overworld.frlg.png',
                },
            },
        },
    },
    cameraman: {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Cameraman',
            sprites: {
                default: {
                    front: '/trainers/cameraman/front.dppt.png',
                    overworld: '/trainers/cameraman/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Cameraman',
            sprites: {
                default: {
                    front: '/trainers/cameraman/front.dppt.png',
                    overworld: '/trainers/cameraman/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Cameraman',
            sprites: {
                default: {
                    front: '/trainers/cameraman/front.dppt.png',
                    overworld: '/trainers/cameraman/overworld.dppt.png',
                },
            },
        },
    },
    camper: {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Camper',
            sprites: {
                default: {
                    front: '/trainers/camper/front.rse.png',
                    overworld: '/trainers/camper/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Camper',
            sprites: {
                default: {
                    front: '/trainers/camper/front.rse.png',
                    overworld: '/trainers/camper/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Camper',
            sprites: {
                default: {
                    front: '/trainers/camper/front.dppt.png',
                    overworld: '/trainers/camper/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Camper',
            sprites: {
                default: {
                    front: '/trainers/camper/front.dppt.png',
                    overworld: '/trainers/camper/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Camper',
            sprites: {
                default: {
                    front: '/trainers/camper/front.dppt.png',
                    overworld: '/trainers/camper/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Camper',
            sprites: {
                default: {
                    front: '/trainers/camper/front.frlg.png',
                    overworld: '/trainers/camper/overworld.frlg.png',
                },
            },
        },
    },
    'castle-valet-darach': {
        [GameVersionGroup.Platinum]: {
            displayName: 'Castle Valet',
            sprites: {
                default: {
                    front: '/trainers/darach/front.pt.png',
                    overworld: '/trainers/darach/overworld.pt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Castle Valet',
            sprites: {
                default: {
                    front: '/trainers/darach/front.pt.png',
                    overworld: '/trainers/darach/overworld.pt.png',
                },
            },
        },
    },
    'champion-blue': {
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Champion',
            sprites: {
                default: {
                    front: '/trainers/blue/front-champion.frlg.png',
                    overworld: '/trainers/blue/overworld.frlg.png',
                },
            },
        },
    },
    'champion-cynthia': {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Champion',
            sprites: {
                default: {
                    front: '/trainers/cynthia/front.dp.png',
                    overworld: '/trainers/cynthia/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Champion',
            sprites: {
                default: {
                    front: '/trainers/cynthia/front.pt.png',
                    overworld: '/trainers/cynthia/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Champion',
            sprites: {
                default: {
                    front: '/trainers/cynthia/front.pt.png',
                    overworld: '/trainers/cynthia/overworld.dppt.png',
                },
            },
        },
    },
    'champion-steven': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Champion',
            sprites: {
                default: {
                    front: '/trainers/steven/front.rse.png',
                    overworld: '/trainers/steven/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Champion',
            sprites: {
                default: {
                    front: '/trainers/steven/front.rse.png',
                    overworld: '/trainers/steven/overworld.rse.png',
                },
            },
        },
    },
    'champion-wallace': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Champion',
            sprites: {
                default: {
                    front: '/trainers/wallace/front.rs.png',
                    overworld: '/trainers/wallace/overworld.rs.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Champion',
            sprites: {
                default: {
                    front: '/trainers/wallace/front.e.png',
                    overworld: '/trainers/wallace/overworld.e.png',
                },
            },
        },
    },
    channeler: {
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Channeler',
            sprites: {
                default: {
                    front: '/trainers/channeler/front.frlg.png',
                    overworld: '/trainers/channeler/overworld.frlg.png',
                },
            },
        },
    },
    collector: {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Collector',
            sprites: {
                default: {
                    front: '/trainers/collector/front.rse.png',
                    overworld: '/trainers/collector/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Collector',
            sprites: {
                default: {
                    front: '/trainers/collector/front.rse.png',
                    overworld: '/trainers/collector/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Collector',
            sprites: {
                default: {
                    front: '/trainers/collector/front.dppt.png',
                    overworld: '/trainers/collector/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Collector',
            sprites: {
                default: {
                    front: '/trainers/collector/front.dppt.png',
                    overworld: '/trainers/collector/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Collector',
            sprites: {
                default: {
                    front: '/trainers/collector/front.dppt.png',
                    overworld: '/trainers/collector/overworld.dppt.png',
                },
            },
        },
    },
    'commander-jupiter': {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Commander',
            sprites: {
                default: {
                    front: '/trainers/jupiter/front.dppt.png',
                    overworld: '/trainers/jupiter/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Commander',
            sprites: {
                default: {
                    front: '/trainers/jupiter/front.dppt.png',
                    overworld: '/trainers/jupiter/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Commander',
            sprites: {
                default: {
                    front: '/trainers/jupiter/front.dppt.png',
                    overworld: '/trainers/jupiter/overworld.dppt.png',
                },
            },
        },
    },
    'commander-mars': {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Commander',
            sprites: {
                default: {
                    front: '/trainers/mars/front.dppt.png',
                    overworld: '/trainers/mars/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Commander',
            sprites: {
                default: {
                    front: '/trainers/mars/front.dppt.png',
                    overworld: '/trainers/mars/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Commander',
            sprites: {
                default: {
                    front: '/trainers/mars/front.dppt.png',
                    overworld: '/trainers/mars/overworld.dppt.png',
                },
            },
        },
    },
    'commander-saturn': {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Commander',
            sprites: {
                default: {
                    front: '/trainers/saturn/front.dppt.png',
                    overworld: '/trainers/saturn/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Commander',
            sprites: {
                default: {
                    front: '/trainers/saturn/front.dppt.png',
                    overworld: '/trainers/saturn/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Commander',
            sprites: {
                default: {
                    front: '/trainers/saturn/front.dppt.png',
                    overworld: '/trainers/saturn/overworld.dppt.png',
                },
            },
        },
    },
    cowgirl: {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Cowgirl',
            sprites: {
                default: {
                    front: '/trainers/cowgirl/front.dppt.png',
                    overworld: '/trainers/cowgirl/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Cowgirl',
            sprites: {
                default: {
                    front: '/trainers/cowgirl/front.dppt.png',
                    overworld: '/trainers/cowgirl/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Cowgirl',
            sprites: {
                default: {
                    front: '/trainers/cowgirl/front.dppt.png',
                    overworld: '/trainers/cowgirl/overworld.dppt.png',
                },
            },
        },
    },
    'crush-girl': {
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Crush Girl',
            sprites: {
                default: {
                    front: '/trainers/crush-girl/front.frlg.png',
                    overworld: '/trainers/crush-girl/overworld.frlg.png',
                },
            },
        },
    },
    'crush-kin': {
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Crush Kin',
            sprites: {
                default: {
                    front: '/trainers/crush-kin/front.frlg.png',
                    overworld: '/trainers/crush-kin/overworld.frlg.png',
                },
            },
        },
    },
    'cue-ball': {
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Cue Ball',
            sprites: {
                default: {
                    front: '/trainers/cue-ball/front.frlg.png',
                    overworld: '/trainers/cue-ball/overworld.frlg.png',
                },
            },
        },
    },
    cyclist: {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Cyclist',
            sprites: {
                male: {
                    front: '/trainers/cyclist/front-male.dppt.png',
                    overworld: '/trainers/cyclist/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/cyclist/front-female.dppt.png',
                    overworld: '/trainers/cyclist/overworld-female.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Cyclist',
            sprites: {
                male: {
                    front: '/trainers/cyclist/front-male.dppt.png',
                    overworld: '/trainers/cyclist/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/cyclist/front-female.dppt.png',
                    overworld: '/trainers/cyclist/overworld-female.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Cyclist',
            sprites: {
                male: {
                    front: '/trainers/cyclist/front-male.dppt.png',
                    overworld: '/trainers/cyclist/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/cyclist/front-female.dppt.png',
                    overworld: '/trainers/cyclist/overworld-female.dppt.png',
                },
            },
        },
    },
    'double-team': {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Double Team',
            sprites: {
                default: {
                    front: '/trainers/double-team/front.dppt.png',
                    overworld: '/trainers/double-team/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Double Team',
            sprites: {
                default: {
                    front: '/trainers/double-team/front.dppt.png',
                    overworld: '/trainers/double-team/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Double Team',
            sprites: {
                default: {
                    front: '/trainers/double-team/front.dppt.png',
                    overworld: '/trainers/double-team/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Cool Couple',
            sprites: {
                default: {
                    front: '/trainers/double-team/front.frlg.png',
                    overworld: '/trainers/double-team/overworld.frlg.png',
                },
            },
        },
    },
    'dragon-tamer': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Dragon Tamer',
            sprites: {
                default: {
                    front: '/trainers/dragon-tamer/front.rse.png',
                    overworld: '/trainers/dragon-tamer/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Dragon Tamer',
            sprites: {
                default: {
                    front: '/trainers/dragon-tamer/front.rse.png',
                    overworld: '/trainers/dragon-tamer/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Dragon Tamer',
            sprites: {
                default: {
                    front: '/trainers/dragon-tamer/front.dppt.png',
                    overworld: '/trainers/dragon-tamer/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Dragon Tamer',
            sprites: {
                default: {
                    front: '/trainers/dragon-tamer/front.dppt.png',
                    overworld: '/trainers/dragon-tamer/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Dragon Tamer',
            sprites: {
                default: {
                    front: '/trainers/dragon-tamer/front.dppt.png',
                    overworld: '/trainers/dragon-tamer/overworld.dppt.png',
                },
            },
        },
    },
    'elite-four-aaron': {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Elite Four',
            sprites: {
                default: {
                    front: '/trainers/aaron/front.dp.png',
                    overworld: '/trainers/aaron/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Elite Four',
            sprites: {
                default: {
                    front: '/trainers/aaron/front.pt.png',
                    overworld: '/trainers/aaron/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Elite Four',
            sprites: {
                default: {
                    front: '/trainers/aaron/front.pt.png',
                    overworld: '/trainers/aaron/overworld.dppt.png',
                },
            },
        },
    },
    'elite-four-agatha': {
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Elite Four',
            sprites: {
                default: {
                    front: '/trainers/agatha/front.frlg.png',
                    overworld: '/trainers/agatha/overworld.frlg.png',
                },
            },
        },
    },
    'elite-four-bertha': {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Elite Four',
            sprites: {
                default: {
                    front: '/trainers/bertha/front.dp.png',
                    overworld: '/trainers/bertha/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Elite Four',
            sprites: {
                default: {
                    front: '/trainers/bertha/front.pt.png',
                    overworld: '/trainers/bertha/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Elite Four',
            sprites: {
                default: {
                    front: '/trainers/bertha/front.pt.png',
                    overworld: '/trainers/bertha/overworld.dppt.png',
                },
            },
        },
    },
    'elite-four-bruno': {
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Elite Four',
            sprites: {
                default: {
                    front: '/trainers/bruno/front.frlg.png',
                    overworld: '/trainers/bruno/overworld.frlg.png',
                },
            },
        },
    },
    'elite-four-drake': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Elite Four',
            sprites: {
                default: {
                    front: '/trainers/drake/front.rse.png',
                    overworld: '/trainers/drake/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Elite Four',
            sprites: {
                default: {
                    front: '/trainers/drake/front.rse.png',
                    overworld: '/trainers/drake/overworld.rse.png',
                },
            },
        },
    },
    'elite-four-flint': {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Elite Four',
            sprites: {
                default: {
                    front: '/trainers/flint/front.dp.png',
                    overworld: '/trainers/flint/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Elite Four',
            sprites: {
                default: {
                    front: '/trainers/flint/front.pt.png',
                    overworld: '/trainers/flint/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Elite Four',
            sprites: {
                default: {
                    front: '/trainers/flint/front.pt.png',
                    overworld: '/trainers/flint/overworld.dppt.png',
                },
            },
        },
    },
    'elite-four-glacia': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Elite Four',
            sprites: {
                default: {
                    front: '/trainers/glacia/front.rse.png',
                    overworld: '/trainers/glacia/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Elite Four',
            sprites: {
                default: {
                    front: '/trainers/glacia/front.rse.png',
                    overworld: '/trainers/glacia/overworld.rse.png',
                },
            },
        },
    },
    'elite-four-lance': {
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Elite Four',
            sprites: {
                default: {
                    front: '/trainers/lance/front.frlg.png',
                    overworld: '/trainers/lance/overworld.frlg.png',
                },
            },
        },
    },
    'elite-four-lorelei': {
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Elite Four',
            sprites: {
                default: {
                    front: '/trainers/lorelei/front.frlg.png',
                    overworld: '/trainers/lorelei/overworld.frlg.png',
                },
            },
        },
    },
    'elite-four-lucian': {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Elite Four',
            sprites: {
                default: {
                    front: '/trainers/lucian/front.dp.png',
                    overworld: '/trainers/lucian/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Elite Four',
            sprites: {
                default: {
                    front: '/trainers/lucian/front.pt.png',
                    overworld: '/trainers/lucian/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Elite Four',
            sprites: {
                default: {
                    front: '/trainers/lucian/front.pt.png',
                    overworld: '/trainers/lucian/overworld.dppt.png',
                },
            },
        },
    },
    'elite-four-phoebe': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Elite Four',
            sprites: {
                default: {
                    front: '/trainers/phoebe/front.rse.png',
                    overworld: '/trainers/phoebe/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Elite Four',
            sprites: {
                default: {
                    front: '/trainers/phoebe/front.rse.png',
                    overworld: '/trainers/phoebe/overworld.rse.png',
                },
            },
        },
    },
    'elite-four-sidney': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Elite Four',
            sprites: {
                default: {
                    front: '/trainers/sidney/front.rse.png',
                    overworld: '/trainers/sidney/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Elite Four',
            sprites: {
                default: {
                    front: '/trainers/sidney/front.rse.png',
                    overworld: '/trainers/sidney/overworld.rse.png',
                },
            },
        },
    },
    engineer: {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Worker',
            sprites: {
                default: {
                    front: '/trainers/engineer/front.dppt.png',
                    overworld: '/trainers/engineer/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Worker',
            sprites: {
                default: {
                    front: '/trainers/engineer/front.dppt.png',
                    overworld: '/trainers/engineer/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Worker',
            sprites: {
                default: {
                    front: '/trainers/engineer/front.dppt.png',
                    overworld: '/trainers/engineer/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Engineer',
            sprites: {
                default: {
                    front: '/trainers/engineer/front.frlg.png',
                    overworld: '/trainers/engineer/overworld.frlg.png',
                },
            },
        },
    },
    expert: {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Expert',
            sprites: {
                male: {
                    front: '/trainers/expert/front-male.rse.png',
                    overworld: '/trainers/expert/overworld-male.rs.png',
                },
                female: {
                    front: '/trainers/expert/front-female.rse.png',
                    overworld: '/trainers/expert/overworld-female.rs.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Expert',
            sprites: {
                male: {
                    front: '/trainers/expert/front-male.rse.png',
                    overworld: '/trainers/expert/overworld-male.e.png',
                },
                female: {
                    front: '/trainers/expert/front-female.rse.png',
                    overworld: '/trainers/expert/overworld-female.e.png',
                },
            },
        },
    },
    fisherman: {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Fisherman',
            sprites: {
                default: {
                    front: '/trainers/fisherman/front.rse.png',
                    overworld: '/trainers/fisherman/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Fisherman',
            sprites: {
                default: {
                    front: '/trainers/fisherman/front.rse.png',
                    overworld: '/trainers/fisherman/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Fisherman',
            sprites: {
                default: {
                    front: '/trainers/fisherman/front.dppt.png',
                    overworld: '/trainers/fisherman/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Fisherman',
            sprites: {
                default: {
                    front: '/trainers/fisherman/front.dppt.png',
                    overworld: '/trainers/fisherman/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Fisherman',
            sprites: {
                default: {
                    front: '/trainers/fisherman/front.dppt.png',
                    overworld: '/trainers/fisherman/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Fisherman',
            sprites: {
                default: {
                    front: '/trainers/fisherman/front.frlg.png',
                    overworld: '/trainers/fisherman/overworld.frlg.png',
                },
            },
        },
    },
    'galactic-boss-cyrus': {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Galactic Boss',
            sprites: {
                default: {
                    front: '/trainers/cyrus/front.dp.png',
                    overworld: '/trainers/cyrus/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Galactic Boss',
            sprites: {
                default: {
                    front: '/trainers/cyrus/front.pt.png',
                    overworld: '/trainers/cyrus/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Galactic Boss',
            sprites: {
                default: {
                    front: '/trainers/cyrus/front.pt.png',
                    overworld: '/trainers/cyrus/overworld.dppt.png',
                },
            },
        },
    },
    'galactic-grunt': {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Galactic Grunt',
            sprites: {
                male: {
                    front: '/trainers/galactic-grunt/front-male.dppt.png',
                    overworld:
                        '/trainers/galactic-grunt/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/galactic-grunt/front-female.dppt.png',
                    overworld:
                        '/trainers/galactic-grunt/overworld-female.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Galactic Grunt',
            sprites: {
                male: {
                    front: '/trainers/galactic-grunt/front-male.dppt.png',
                    overworld:
                        '/trainers/galactic-grunt/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/galactic-grunt/front-female.dppt.png',
                    overworld:
                        '/trainers/galactic-grunt/overworld-female.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Galactic Grunt',
            sprites: {
                male: {
                    front: '/trainers/galactic-grunt/front-male.dppt.png',
                    overworld:
                        '/trainers/galactic-grunt/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/galactic-grunt/front-female.dppt.png',
                    overworld:
                        '/trainers/galactic-grunt/overworld-female.dppt.png',
                },
            },
        },
    },
    gamer: {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'PI',
            sprites: {
                default: {
                    front: '/trainers/gamer/front.dppt.png',
                    overworld: '/trainers/gamer/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'PI',
            sprites: {
                default: {
                    front: '/trainers/gamer/front.dppt.png',
                    overworld: '/trainers/gamer/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'PI',
            sprites: {
                default: {
                    front: '/trainers/gamer/front.dppt.png',
                    overworld: '/trainers/gamer/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Gamer',
            sprites: {
                default: {
                    front: '/trainers/gamer/front.frlg.png',
                    overworld: '/trainers/gamer/overworld.frlg.png',
                },
            },
        },
    },
    gentleman: {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Gentleman',
            sprites: {
                default: {
                    front: '/trainers/gentleman/front.rse.png',
                    overworld: '/trainers/gentleman/overworld.rs.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Gentleman',
            sprites: {
                default: {
                    front: '/trainers/gentleman/front.rse.png',
                    overworld: '/trainers/gentleman/overworld.e.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Gentleman',
            sprites: {
                default: {
                    front: '/trainers/gentleman/front.dppt.png',
                    overworld: '/trainers/gentleman/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Gentleman',
            sprites: {
                default: {
                    front: '/trainers/gentleman/front.dppt.png',
                    overworld: '/trainers/gentleman/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Gentleman',
            sprites: {
                default: {
                    front: '/trainers/gentleman/front.dppt.png',
                    overworld: '/trainers/gentleman/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Gentleman',
            sprites: {
                default: {
                    front: '/trainers/gentleman/front.frlg.png',
                    overworld: '/trainers/gentleman/overworld.frlg.png',
                },
            },
        },
    },
    guitarist: {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Guitarist',
            sprites: {
                default: {
                    front: '/trainers/guitarist/front.rse.png',
                    overworld: '/trainers/guitarist/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Guitarist',
            sprites: {
                default: {
                    front: '/trainers/guitarist/front.rse.png',
                    overworld: '/trainers/guitarist/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Guitarist',
            sprites: {
                default: {
                    front: '/trainers/guitarist/front.dppt.png',
                    overworld: '/trainers/guitarist/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Guitarist',
            sprites: {
                default: {
                    front: '/trainers/guitarist/front.dppt.png',
                    overworld: '/trainers/guitarist/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Guitarist',
            sprites: {
                default: {
                    front: '/trainers/guitarist/front.dppt.png',
                    overworld: '/trainers/guitarist/overworld.dppt.png',
                },
            },
        },
    },
    'hex-maniac': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Hex Maniac',
            sprites: {
                default: {
                    front: '/trainers/hex-maniac/front.rse.png',
                    overworld: '/trainers/hex-maniac/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Hex Maniac',
            sprites: {
                default: {
                    front: '/trainers/hex-maniac/front.rse.png',
                    overworld: '/trainers/hex-maniac/overworld.rse.png',
                },
            },
        },
    },
    hiker: {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Hiker',
            sprites: {
                default: {
                    front: '/trainers/hiker/front.rse.png',
                    overworld: '/trainers/hiker/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Hiker',
            sprites: {
                default: {
                    front: '/trainers/hiker/front.rse.png',
                    overworld: '/trainers/hiker/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Hiker',
            sprites: {
                default: {
                    front: '/trainers/hiker/front.dppt.png',
                    overworld: '/trainers/hiker/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Hiker',
            sprites: {
                default: {
                    front: '/trainers/hiker/front.dppt.png',
                    overworld: '/trainers/hiker/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Hiker',
            sprites: {
                default: {
                    front: '/trainers/hiker/front.dppt.png',
                    overworld: '/trainers/hiker/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Hiker',
            sprites: {
                default: {
                    front: '/trainers/hiker/front.frlg.png',
                    overworld: '/trainers/hiker/overworld.frlg.png',
                },
            },
        },
    },
    interviewers: {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Interviewer',
            sprites: {
                default: {
                    front: '/trainers/interviewers/front.rse.png',
                    overworld: '/trainers/interviewers/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Interviewer',
            sprites: {
                default: {
                    front: '/trainers/interviewers/front.rse.png',
                    overworld: '/trainers/interviewers/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Interviewer',
            sprites: {
                default: {
                    front: '/trainers/interviewers/front.pt.png',
                    overworld: '/trainers/interviewers/overworld.pt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Interviewer',
            sprites: {
                default: {
                    front: '/trainers/interviewers/front.pt.png',
                    overworld: '/trainers/interviewers/overworld.pt.png',
                },
            },
        },
    },
    jogger: {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Jogger',
            sprites: {
                default: {
                    front: '/trainers/jogger/front.dppt.png',
                    overworld: '/trainers/jogger/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Jogger',
            sprites: {
                default: {
                    front: '/trainers/jogger/front.dppt.png',
                    overworld: '/trainers/jogger/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Jogger',
            sprites: {
                default: {
                    front: '/trainers/jogger/front.dppt.png',
                    overworld: '/trainers/jogger/overworld.dppt.png',
                },
            },
        },
    },
    juggler: {
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Juggler',
            sprites: {
                default: {
                    front: '/trainers/juggler/front.frlg.png',
                    overworld: '/trainers/juggler/overworld.frlg.png',
                },
            },
        },
    },
    kindler: {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Kindler',
            sprites: {
                default: {
                    front: '/trainers/kindler/front.rse.png',
                    overworld: '/trainers/kindler/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Kindler',
            sprites: {
                default: {
                    front: '/trainers/kindler/front.rse.png',
                    overworld: '/trainers/kindler/overworld.rse.png',
                },
            },
        },
    },
    lady: {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Lady',
            sprites: {
                default: {
                    front: '/trainers/lady/front.rse.png',
                    overworld: '/trainers/lady/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Lady',
            sprites: {
                default: {
                    front: '/trainers/lady/front.rse.png',
                    overworld: '/trainers/lady/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Lady',
            sprites: {
                default: {
                    front: '/trainers/lady/front.dppt.png',
                    overworld: '/trainers/lady/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Lady',
            sprites: {
                default: {
                    front: '/trainers/lady/front.dppt.png',
                    overworld: '/trainers/lady/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Lady',
            sprites: {
                default: {
                    front: '/trainers/lady/front.dppt.png',
                    overworld: '/trainers/lady/overworld.dppt.png',
                },
            },
        },
    },
    lass: {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Lass',
            sprites: {
                default: {
                    front: '/trainers/lass/front.rse.png',
                    overworld: '/trainers/lass/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Lass',
            sprites: {
                default: {
                    front: '/trainers/lass/front.rse.png',
                    overworld: '/trainers/lass/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Lass',
            sprites: {
                default: {
                    front: '/trainers/lass/front.dppt.png',
                    overworld: '/trainers/lass/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Lass',
            sprites: {
                default: {
                    front: '/trainers/lass/front.dppt.png',
                    overworld: '/trainers/lass/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Lass',
            sprites: {
                default: {
                    front: '/trainers/lass/front.dppt.png',
                    overworld: '/trainers/lass/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Lass',
            sprites: {
                default: {
                    front: '/trainers/lass/front.frlg.png',
                    overworld: '/trainers/lass/overworld.frlg.png',
                },
            },
        },
    },
    'leader-blaine': {
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/blaine/front.frlg.png',
                    overworld: '/trainers/blaine/overworld.frlg.png',
                },
            },
        },
    },
    'leader-brawly': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/brawly/front.rse.png',
                    overworld: '/trainers/brawly/overworld.rs.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/brawly/front.rse.png',
                    overworld: '/trainers/brawly/overworld.e.png',
                },
            },
        },
    },
    'leader-brock': {
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/brock/front.frlg.png',
                    overworld: '/trainers/brock/overworld.frlg.png',
                },
            },
        },
    },
    'leader-byron': {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/byron/front.dp.png',
                    overworld: '/trainers/byron/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/byron/front.pt.png',
                    overworld: '/trainers/byron/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/byron/front.pt.png',
                    overworld: '/trainers/byron/overworld.dppt.png',
                },
            },
        },
    },
    'leader-candice': {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/candice/front.dp.png',
                    overworld: '/trainers/candice/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/candice/front.pt.png',
                    overworld: '/trainers/candice/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/candice/front.pt.png',
                    overworld: '/trainers/candice/overworld.dppt.png',
                },
            },
        },
    },
    'leader-erika': {
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/erika/front.frlg.png',
                    overworld: '/trainers/erika/overworld.frlg.png',
                },
            },
        },
    },
    'leader-fantina': {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/fantina/front.dp.png',
                    overworld: '/trainers/fantina/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/fantina/front.pt.png',
                    overworld: '/trainers/fantina/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/fantina/front.pt.png',
                    overworld: '/trainers/fantina/overworld.dppt.png',
                },
            },
        },
    },
    'leader-flannery': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/flannery/front.rse.png',
                    overworld: '/trainers/flannery/overworld.rs.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/flannery/front.rse.png',
                    overworld: '/trainers/flannery/overworld.e.png',
                },
            },
        },
    },
    'leader-gardenia': {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/gardenia/front.dp.png',
                    overworld: '/trainers/gardenia/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/gardenia/front.pt.png',
                    overworld: '/trainers/gardenia/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/gardenia/front.pt.png',
                    overworld: '/trainers/gardenia/overworld.dppt.png',
                },
            },
        },
    },
    'leader-giovanni': {
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/giovanni/front.frlg.png',
                    overworld: '/trainers/giovanni/overworld.frlg.png',
                },
            },
        },
    },
    'leader-juan': {
        [GameVersionGroup.Emerald]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/juan/front.e.png',
                    overworld: '/trainers/juan/overworld.e.png',
                },
            },
        },
    },
    'leader-koga': {
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/koga/front.frlg.png',
                    overworld: '/trainers/koga/overworld.frlg.png',
                },
            },
        },
    },
    'leader-lt-surge': {
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/lt-surge/front.frlg.png',
                    overworld: '/trainers/lt-surge/overworld.frlg.png',
                },
            },
        },
    },
    'leader-maylene': {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/maylene/front.dp.png',
                    overworld: '/trainers/maylene/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/maylene/front.pt.png',
                    overworld: '/trainers/maylene/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/maylene/front.pt.png',
                    overworld: '/trainers/maylene/overworld.dppt.png',
                },
            },
        },
    },
    'leader-misty': {
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/misty/front.frlg.png',
                    overworld: '/trainers/misty/overworld.frlg.png',
                },
            },
        },
    },
    'leader-norman': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/norman/front.rse.png',
                    overworld: '/trainers/norman/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/norman/front.rse.png',
                    overworld: '/trainers/norman/overworld.rse.png',
                },
            },
        },
    },
    'leader-roark': {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/roark/front.dp.png',
                    overworld: '/trainers/roark/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/roark/front.pt.png',
                    overworld: '/trainers/roark/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/roark/front.pt.png',
                    overworld: '/trainers/roark/overworld.dppt.png',
                },
            },
        },
    },
    'leader-roxanne': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/roxanne/front.rse.png',
                    overworld: '/trainers/roxanne/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/roxanne/front.rse.png',
                    overworld: '/trainers/roxanne/overworld.rse.png',
                },
            },
        },
    },
    'leader-sabrina': {
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/sabrina/front.frlg.png',
                    overworld: '/trainers/sabrina/overworld.frlg.png',
                },
            },
        },
    },
    'leader-tate-and-liza': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/tate-and-liza/front.rse.png',
                    overworld: '/trainers/tate-and-liza/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/tate-and-liza/front.rse.png',
                    overworld: '/trainers/tate-and-liza/overworld.rse.png',
                },
            },
        },
    },
    'leader-volkner': {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/volkner/front.dp.png',
                    overworld: '/trainers/volkner/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/volkner/front.pt.png',
                    overworld: '/trainers/volkner/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/volkner/front.pt.png',
                    overworld: '/trainers/volkner/overworld.dppt.png',
                },
            },
        },
    },
    'leader-wake': {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/wake/front.dp.png',
                    overworld: '/trainers/wake/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/wake/front.pt.png',
                    overworld: '/trainers/wake/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/wake/front.pt.png',
                    overworld: '/trainers/wake/overworld.dppt.png',
                },
            },
        },
    },
    'leader-wallace': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/wallace/front.rs.png',
                    overworld: '/trainers/wallace/overworld.rs.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/wallace/front.e.png',
                    overworld: '/trainers/wallace/overworld.e.png',
                },
            },
        },
    },
    'leader-wattson': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/wattson/front.rse.png',
                    overworld: '/trainers/wattson/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/wattson/front.rse.png',
                    overworld: '/trainers/wattson/overworld.rse.png',
                },
            },
        },
    },
    'leader-winona': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/winona/front.rse.png',
                    overworld: '/trainers/winona/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Leader',
            sprites: {
                default: {
                    front: '/trainers/winona/front.rse.png',
                    overworld: '/trainers/winona/overworld.rse.png',
                },
            },
        },
    },
    'magma-admin-courtney': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Magma Admin',
            sprites: {
                default: {
                    front: '/trainers/courtney/front.rs.png',
                    overworld: '/trainers/courtney/overworld.rs.png',
                },
            },
        },
    },
    'magma-admin-tabitha': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Magma Admin',
            sprites: {
                default: {
                    front: '/trainers/tabitha/front.rse.png',
                    overworld: '/trainers/tabitha/overworld.rs.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Magma Admin',
            sprites: {
                default: {
                    front: '/trainers/tabitha/front.rse.png',
                    overworld: '/trainers/tabitha/overworld.e.png',
                },
            },
        },
    },
    'magma-leader-maxie': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Magma Leader',
            sprites: {
                default: {
                    front: '/trainers/maxie/front.rse.png',
                    overworld: '/trainers/maxie/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Magma Leader',
            sprites: {
                default: {
                    front: '/trainers/maxie/front.rse.png',
                    overworld: '/trainers/maxie/overworld.rse.png',
                },
            },
        },
    },
    'ninja-boy': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Ninja Boy',
            sprites: {
                default: {
                    front: '/trainers/ninja-boy/front.rse.png',
                    overworld: '/trainers/ninja-boy/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Ninja Boy',
            sprites: {
                default: {
                    front: '/trainers/ninja-boy/front.rse.png',
                    overworld: '/trainers/ninja-boy/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Ninja Boy',
            sprites: {
                default: {
                    front: '/trainers/ninja-boy/front.dppt.png',
                    overworld: '/trainers/ninja-boy/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Ninja Boy',
            sprites: {
                default: {
                    front: '/trainers/ninja-boy/front.dppt.png',
                    overworld: '/trainers/ninja-boy/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Ninja Boy',
            sprites: {
                default: {
                    front: '/trainers/ninja-boy/front.dppt.png',
                    overworld: '/trainers/ninja-boy/overworld.dppt.png',
                },
            },
        },
    },
    'old-couple': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Old Couple',
            sprites: {
                default: {
                    front: '/trainers/old-couple/front.rse.png',
                    overworld: '/trainers/old-couple/overworld.rs.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Old Couple',
            sprites: {
                default: {
                    front: '/trainers/old-couple/front.rse.png',
                    overworld: '/trainers/old-couple/overworld.e.png',
                },
            },
        },
    },
    'parasol-lady': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Parasol Lady',
            sprites: {
                default: {
                    front: '/trainers/parasol-lady/front.rse.png',
                    overworld: '/trainers/parasol-lady/overworld.rs.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Parasol Lady',
            sprites: {
                default: {
                    front: '/trainers/parasol-lady/front.rse.png',
                    overworld: '/trainers/parasol-lady/overworld.e.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Parasol Lady',
            sprites: {
                default: {
                    front: '/trainers/parasol-lady/front.dppt.png',
                    overworld: '/trainers/parasol-lady/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Parasol Lady',
            sprites: {
                default: {
                    front: '/trainers/parasol-lady/front.dppt.png',
                    overworld: '/trainers/parasol-lady/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Parasol Lady',
            sprites: {
                default: {
                    front: '/trainers/parasol-lady/front.dppt.png',
                    overworld: '/trainers/parasol-lady/overworld.dppt.png',
                },
            },
        },
    },
    picnicker: {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Picnicker',
            sprites: {
                default: {
                    front: '/trainers/picnicker/front.rse.png',
                    overworld: '/trainers/picnicker/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Picnicker',
            sprites: {
                default: {
                    front: '/trainers/picnicker/front.rse.png',
                    overworld: '/trainers/picnicker/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Picnicker',
            sprites: {
                default: {
                    front: '/trainers/picnicker/front.dppt.png',
                    overworld: '/trainers/picnicker/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Picnicker',
            sprites: {
                default: {
                    front: '/trainers/picnicker/front.dppt.png',
                    overworld: '/trainers/picnicker/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Picnicker',
            sprites: {
                default: {
                    front: '/trainers/picnicker/front.dppt.png',
                    overworld: '/trainers/picnicker/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Picnicker',
            sprites: {
                default: {
                    front: '/trainers/picnicker/front.frlg.png',
                    overworld: '/trainers/picnicker/overworld.frlg.png',
                },
            },
        },
    },
    'pkmn-breeder': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'PKMN Breeder',
            sprites: {
                male: {
                    front: '/trainers/pkmn-breeder/front-male.rse.png',
                    overworld: '/trainers/pkmn-breeder/overworld-male.rse.png',
                },
                female: {
                    front: '/trainers/pkmn-breeder/front-female.rse.png',
                    overworld:
                        '/trainers/pkmn-breeder/overworld-female.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'PKMN Breeder',
            sprites: {
                male: {
                    front: '/trainers/pkmn-breeder/front-male.rse.png',
                    overworld: '/trainers/pkmn-breeder/overworld-male.rse.png',
                },
                female: {
                    front: '/trainers/pkmn-breeder/front-female.rse.png',
                    overworld:
                        '/trainers/pkmn-breeder/overworld-female.rse.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'PKMN Breeder',
            sprites: {
                male: {
                    front: '/trainers/pkmn-breeder/front-male.dppt.png',
                    overworld: '/trainers/pkmn-breeder/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/pkmn-breeder/front-female.dppt.png',
                    overworld:
                        '/trainers/pkmn-breeder/overworld-female.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'PKMN Breeder',
            sprites: {
                male: {
                    front: '/trainers/pkmn-breeder/front-male.dppt.png',
                    overworld: '/trainers/pkmn-breeder/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/pkmn-breeder/front-female.dppt.png',
                    overworld:
                        '/trainers/pkmn-breeder/overworld-female.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'PKMN Breeder',
            sprites: {
                male: {
                    front: '/trainers/pkmn-breeder/front-male.dppt.png',
                    overworld: '/trainers/pkmn-breeder/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/pkmn-breeder/front-female.dppt.png',
                    overworld:
                        '/trainers/pkmn-breeder/overworld-female.dppt.png',
                },
            },
        },
    },
    'pkmn-ranger': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'PKMN Ranger',
            sprites: {
                male: {
                    front: '/trainers/pkmn-ranger/front-male.rse.png',
                    overworld: '/trainers/pkmn-ranger/overworld-male.rse.png',
                },
                female: {
                    front: '/trainers/pkmn-ranger/front-female.rse.png',
                    overworld: '/trainers/pkmn-ranger/overworld-female.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'PKMN Ranger',
            sprites: {
                male: {
                    front: '/trainers/pkmn-ranger/front-male.rse.png',
                    overworld: '/trainers/pkmn-ranger/overworld-male.rse.png',
                },
                female: {
                    front: '/trainers/pkmn-ranger/front-female.rse.png',
                    overworld: '/trainers/pkmn-ranger/overworld-female.rse.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'PKMN Ranger',
            sprites: {
                male: {
                    front: '/trainers/pkmn-ranger/front-male.dppt.png',
                    overworld: '/trainers/pkmn-ranger/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/pkmn-ranger/front-female.dppt.png',
                    overworld:
                        '/trainers/pkmn-ranger/overworld-female.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'PKMN Ranger',
            sprites: {
                male: {
                    front: '/trainers/pkmn-ranger/front-male.dppt.png',
                    overworld: '/trainers/pkmn-ranger/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/pkmn-ranger/front-female.dppt.png',
                    overworld:
                        '/trainers/pkmn-ranger/overworld-female.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'PKMN Ranger',
            sprites: {
                male: {
                    front: '/trainers/pkmn-ranger/front-male.dppt.png',
                    overworld: '/trainers/pkmn-ranger/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/pkmn-ranger/front-female.dppt.png',
                    overworld:
                        '/trainers/pkmn-ranger/overworld-female.dppt.png',
                },
            },
        },
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Pokémon Ranger',
            sprites: {
                male: {
                    front: '/trainers/pkmn-ranger/front-male.frlg.png',
                    overworld: '/trainers/pkmn-ranger/overworld-male.frlg.png',
                },
                female: {
                    front: '/trainers/pkmn-ranger/front-female.frlg.png',
                    overworld:
                        '/trainers/pkmn-ranger/overworld-female.frlg.png',
                },
            },
        },
    },
    'pkmn-trainer-barry': {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'PKMN Trainer',
            sprites: {
                default: {
                    back: '/trainers/barry/back.dp.png',
                    front: '/trainers/barry/front.dp.png',
                    overworld: '/trainers/barry/overworld.dp.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'PKMN Trainer',
            sprites: {
                default: {
                    back: '/trainers/barry/back.pt.png',
                    front: '/trainers/barry/front.pt.png',
                    overworld: '/trainers/barry/overworld.pt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'PKMN Trainer',
            sprites: {
                default: {
                    back: '/trainers/barry/back.pt.png',
                    front: '/trainers/barry/front.pt.png',
                    overworld: '/trainers/barry/overworld.pt.png',
                },
            },
        },
    },
    'pkmn-trainer-brendan': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'PKMN Trainer',
            sprites: {
                default: {
                    front: '/trainers/brendan/front.rs.png',
                    overworld: '/trainers/brendan/overworld.rs.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'PKMN Trainer',
            sprites: {
                default: {
                    front: '/trainers/brendan/front.e.png',
                    overworld: '/trainers/brendan/overworld.e.png',
                },
            },
        },
    },
    'pkmn-trainer-cheryl': {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'PKMN Trainer',
            sprites: {
                default: {
                    back: '/trainers/cheryl/back.dppt.png',
                    front: '/trainers/cheryl/front.dp.png',
                    overworld: '/trainers/cheryl/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'PKMN Trainer',
            sprites: {
                default: {
                    back: '/trainers/cheryl/back.dppt.png',
                    front: '/trainers/cheryl/front.pt.png',
                    overworld: '/trainers/cheryl/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'PKMN Trainer',
            sprites: {
                default: {
                    back: '/trainers/cheryl/back.dppt.png',
                    front: '/trainers/cheryl/front.pt.png',
                    overworld: '/trainers/cheryl/overworld.dppt.png',
                },
            },
        },
    },
    'pkmn-trainer-dawn': {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'PKMN Trainer',
            sprites: {
                default: {
                    back: '/trainers/dawn/back.dp.png',
                    front: '/trainers/dawn/front.dp.png',
                    overworld: '/trainers/dawn/overworld.dp.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'PKMN Trainer',
            sprites: {
                default: {
                    back: '/trainers/dawn/back.pt.png',
                    front: '/trainers/dawn/front.pt.png',
                    overworld: '/trainers/dawn/overworld.pt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'PKMN Trainer',
            sprites: {
                default: {
                    back: '/trainers/dawn/back.pt.png',
                    front: '/trainers/dawn/front.pt.png',
                    overworld: '/trainers/dawn/overworld.pt.png',
                },
            },
        },
    },
    'pkmn-trainer-leaf': {
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'PKMN Trainer',
            sprites: {
                default: {
                    front: '/trainers/leaf/front.frlg.png',
                    overworld: '/trainers/leaf/overworld.frlg.png',
                },
            },
        },
    },
    'pkmn-trainer-lucas': {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'PKMN Trainer',
            sprites: {
                default: {
                    back: '/trainers/lucas/back.dp.png',
                    front: '/trainers/lucas/front.dp.png',
                    overworld: '/trainers/lucas/overworld.dp.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'PKMN Trainer',
            sprites: {
                default: {
                    back: '/trainers/lucas/back.pt.png',
                    front: '/trainers/lucas/front.pt.png',
                    overworld: '/trainers/lucas/overworld.pt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'PKMN Trainer',
            sprites: {
                default: {
                    back: '/trainers/lucas/back.pt.png',
                    front: '/trainers/lucas/front.pt.png',
                    overworld: '/trainers/lucas/overworld.pt.png',
                },
            },
        },
    },
    'pkmn-trainer-marley': {
        [GameVersionGroup.Platinum]: {
            displayName: 'PKMN Trainer',
            sprites: {
                default: {
                    back: '/trainers/marley/back.pt.png',
                    front: '/trainers/marley/front.pt.png',
                    overworld: '/trainers/marley/overworld.pt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'PKMN Trainer',
            sprites: {
                default: {
                    back: '/trainers/marley/back.pt.png',
                    front: '/trainers/marley/front.pt.png',
                    overworld: '/trainers/marley/overworld.pt.png',
                },
            },
        },
    },
    'pkmn-trainer-may': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'PKMN Trainer',
            sprites: {
                default: {
                    front: '/trainers/may/front.rs.png',
                    overworld: '/trainers/may/overworld.rs.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'PKMN Trainer',
            sprites: {
                default: {
                    front: '/trainers/may/front.e.png',
                    overworld: '/trainers/may/overworld.e.png',
                },
            },
        },
    },
    'pkmn-trainer-mira': {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'PKMN Trainer',
            sprites: {
                default: {
                    back: '/trainers/mira/back.dppt.png',
                    front: '/trainers/mira/front.dp.png',
                    overworld: '/trainers/mira/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'PKMN Trainer',
            sprites: {
                default: {
                    back: '/trainers/mira/back.dppt.png',
                    front: '/trainers/mira/front.pt.png',
                    overworld: '/trainers/mira/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'PKMN Trainer',
            sprites: {
                default: {
                    back: '/trainers/mira/back.dppt.png',
                    front: '/trainers/mira/front.pt.png',
                    overworld: '/trainers/mira/overworld.dppt.png',
                },
            },
        },
    },
    'pkmn-trainer-red': {
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'PKMN Trainer',
            sprites: {
                default: {
                    front: '/trainers/red/front.frlg.png',
                    overworld: '/trainers/red/overworld.frlg.png',
                },
            },
        },
    },
    'pkmn-trainer-riley': {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'PKMN Trainer',
            sprites: {
                default: {
                    back: '/trainers/riley/back.dppt.png',
                    front: '/trainers/riley/front.dp.png',
                    overworld: '/trainers/riley/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'PKMN Trainer',
            sprites: {
                default: {
                    back: '/trainers/riley/back.dppt.png',
                    front: '/trainers/riley/front.pt.png',
                    overworld: '/trainers/riley/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'PKMN Trainer',
            sprites: {
                default: {
                    back: '/trainers/riley/back.dppt.png',
                    front: '/trainers/riley/front.pt.png',
                    overworld: '/trainers/riley/overworld.dppt.png',
                },
            },
        },
    },
    'pkmn-trainer-steven': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'PKMN Trainer',
            sprites: {
                default: {
                    front: '/trainers/steven/front.rse.png',
                    overworld: '/trainers/steven/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'PKMN Trainer',
            sprites: {
                default: {
                    back: '/trainers/steven/back.e.png',
                    front: '/trainers/steven/front.rse.png',
                    overworld: '/trainers/steven/overworld.rse.png',
                },
            },
        },
    },
    'pkmn-trainer-wally': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'PKMN Trainer',
            sprites: {
                default: {
                    front: '/trainers/wally/front.rse.png',
                    overworld: '/trainers/wally/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'PKMN Trainer',
            sprites: {
                default: {
                    front: '/trainers/wally/front.rse.png',
                    overworld: '/trainers/wally/overworld.rse.png',
                },
            },
        },
    },
    'poke-kid': {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Poké Kid',
            sprites: {
                default: {
                    front: '/trainers/poke-kid/front.dppt.png',
                    overworld: '/trainers/poke-kid/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Poké Kid',
            sprites: {
                default: {
                    front: '/trainers/poke-kid/front.dppt.png',
                    overworld: '/trainers/poke-kid/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Poké Kid',
            sprites: {
                default: {
                    front: '/trainers/poke-kid/front.dppt.png',
                    overworld: '/trainers/poke-kid/overworld.dppt.png',
                },
            },
        },
    },
    'poke-maniac': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Poké Maniac',
            sprites: {
                default: {
                    front: '/trainers/poke-maniac/front.rse.png',
                    overworld: '/trainers/poke-maniac/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Poké Maniac',
            sprites: {
                default: {
                    front: '/trainers/poke-maniac/front.rse.png',
                    overworld: '/trainers/poke-maniac/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Poké Maniac',
            sprites: {
                default: {
                    front: '/trainers/poke-maniac/front.frlg.png',
                    overworld: '/trainers/poke-maniac/overworld.frlg.png',
                },
            },
        },
    },
    pokefan: {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Pokéfan',
            sprites: {
                male: {
                    front: '/trainers/pokefan/front-male.rse.png',
                    overworld: '/trainers/pokefan/overworld-male.rse.png',
                },
                female: {
                    front: '/trainers/pokefan/front-female.rse.png',
                    overworld: '/trainers/pokefan/overworld-female.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Pokéfan',
            sprites: {
                male: {
                    front: '/trainers/pokefan/front-male.rse.png',
                    overworld: '/trainers/pokefan/overworld-male.rse.png',
                },
                female: {
                    front: '/trainers/pokefan/front-female.rse.png',
                    overworld: '/trainers/pokefan/overworld-female.rse.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Pokéfan',
            sprites: {
                male: {
                    front: '/trainers/pokefan/front-male.dppt.png',
                    overworld: '/trainers/pokefan/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/pokefan/front-female.dppt.png',
                    overworld: '/trainers/pokefan/overworld-female.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Pokéfan',
            sprites: {
                male: {
                    front: '/trainers/pokefan/front-male.dppt.png',
                    overworld: '/trainers/pokefan/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/pokefan/front-female.dppt.png',
                    overworld: '/trainers/pokefan/overworld-female.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Pokéfan',
            sprites: {
                male: {
                    front: '/trainers/pokefan/front-male.dppt.png',
                    overworld: '/trainers/pokefan/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/pokefan/front-female.dppt.png',
                    overworld: '/trainers/pokefan/overworld-female.dppt.png',
                },
            },
        },
    },
    policeman: {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Policeman',
            sprites: {
                default: {
                    front: '/trainers/policeman/front.dppt.png',
                    overworld: '/trainers/policeman/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Policeman',
            sprites: {
                default: {
                    front: '/trainers/policeman/front.dppt.png',
                    overworld: '/trainers/policeman/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Policeman',
            sprites: {
                default: {
                    front: '/trainers/policeman/front.dppt.png',
                    overworld: '/trainers/policeman/overworld.dppt.png',
                },
            },
        },
    },
    psychic: {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Psychic',
            sprites: {
                male: {
                    front: '/trainers/psychic/front-male.rse.png',
                    overworld: '/trainers/psychic/overworld-male.rse.png',
                },
                female: {
                    front: '/trainers/psychic/front-female.rse.png',
                    overworld: '/trainers/psychic/overworld-female.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Psychic',
            sprites: {
                male: {
                    front: '/trainers/psychic/front-male.rse.png',
                    overworld: '/trainers/psychic/overworld-male.rse.png',
                },
                female: {
                    front: '/trainers/psychic/front-female.rse.png',
                    overworld: '/trainers/psychic/overworld-female.rse.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Psychic',
            sprites: {
                male: {
                    front: '/trainers/psychic/front-male.dppt.png',
                    overworld: '/trainers/psychic/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/psychic/front-female.dppt.png',
                    overworld: '/trainers/psychic/overworld-female.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Psychic',
            sprites: {
                male: {
                    front: '/trainers/psychic/front-male.dppt.png',
                    overworld: '/trainers/psychic/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/psychic/front-female.dppt.png',
                    overworld: '/trainers/psychic/overworld-female.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Psychic',
            sprites: {
                male: {
                    front: '/trainers/psychic/front-male.dppt.png',
                    overworld: '/trainers/psychic/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/psychic/front-female.dppt.png',
                    overworld: '/trainers/psychic/overworld-female.dppt.png',
                },
            },
        },
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Psychic',
            sprites: {
                default: {
                    front: '/trainers/psychic/front.frlg.png',
                    overworld: '/trainers/psychic/overworld.frlg.png',
                },
            },
        },
    },
    rancher: {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Rancher',
            sprites: {
                default: {
                    front: '/trainers/rancher/front.dppt.png',
                    overworld: '/trainers/rancher/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Rancher',
            sprites: {
                default: {
                    front: '/trainers/rancher/front.dppt.png',
                    overworld: '/trainers/rancher/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Rancher',
            sprites: {
                default: {
                    front: '/trainers/rancher/front.dppt.png',
                    overworld: '/trainers/rancher/overworld.dppt.png',
                },
            },
        },
    },
    reporter: {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Reporter',
            sprites: {
                default: {
                    front: '/trainers/reporter/front.dppt.png',
                    overworld: '/trainers/reporter/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Reporter',
            sprites: {
                default: {
                    front: '/trainers/reporter/front.dppt.png',
                    overworld: '/trainers/reporter/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Reporter',
            sprites: {
                default: {
                    front: '/trainers/reporter/front.dppt.png',
                    overworld: '/trainers/reporter/overworld.dppt.png',
                },
            },
        },
    },
    'rich-boy': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Rich Boy',
            sprites: {
                default: {
                    front: '/trainers/rich-boy/front.rse.png',
                    overworld: '/trainers/rich-boy/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Rich Boy',
            sprites: {
                default: {
                    front: '/trainers/rich-boy/front.rse.png',
                    overworld: '/trainers/rich-boy/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Rich Boy',
            sprites: {
                default: {
                    front: '/trainers/rich-boy/front.dppt.png',
                    overworld: '/trainers/rich-boy/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Rich Boy',
            sprites: {
                default: {
                    front: '/trainers/rich-boy/front.dppt.png',
                    overworld: '/trainers/rich-boy/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Rich Boy',
            sprites: {
                default: {
                    front: '/trainers/rich-boy/front.dppt.png',
                    overworld: '/trainers/rich-boy/overworld.dppt.png',
                },
            },
        },
    },
    'rival-blue-early': {
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Rival',
            sprites: {
                default: {
                    front: '/trainers/blue/front-early.frlg.png',
                    overworld: '/trainers/blue/overworld.frlg.png',
                },
            },
        },
    },
    'rival-blue-late': {
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Rival',
            sprites: {
                default: {
                    front: '/trainers/blue/front-late.frlg.png',
                    overworld: '/trainers/blue/overworld.frlg.png',
                },
            },
        },
    },
    rocker: {
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Rocker',
            sprites: {
                default: {
                    front: '/trainers/rocker/front.frlg.png',
                    overworld: '/trainers/rocker/overworld.frlg.png',
                },
            },
        },
    },
    roughneck: {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Roughneck',
            sprites: {
                default: {
                    front: '/trainers/roughneck/front.dppt.png',
                    overworld: '/trainers/roughneck/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Roughneck',
            sprites: {
                default: {
                    front: '/trainers/roughneck/front.dppt.png',
                    overworld: '/trainers/roughneck/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Roughneck',
            sprites: {
                default: {
                    front: '/trainers/roughneck/front.dppt.png',
                    overworld: '/trainers/roughneck/overworld.dppt.png',
                },
            },
        },
    },
    'ruin-maniac': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Ruin Maniac',
            sprites: {
                default: {
                    front: '/trainers/ruin-maniac/front.rse.png',
                    overworld: '/trainers/ruin-maniac/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Ruin Maniac',
            sprites: {
                default: {
                    front: '/trainers/ruin-maniac/front.rse.png',
                    overworld: '/trainers/ruin-maniac/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Ruin Maniac',
            sprites: {
                default: {
                    front: '/trainers/ruin-maniac/front.dppt.png',
                    overworld: '/trainers/ruin-maniac/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Ruin Maniac',
            sprites: {
                default: {
                    front: '/trainers/ruin-maniac/front.dppt.png',
                    overworld: '/trainers/ruin-maniac/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Ruin Maniac',
            sprites: {
                default: {
                    front: '/trainers/ruin-maniac/front.dppt.png',
                    overworld: '/trainers/ruin-maniac/overworld.dppt.png',
                },
            },
        },
    },
    sailor: {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Sailor',
            sprites: {
                default: {
                    front: '/trainers/sailor/front.rse.png',
                    overworld: '/trainers/sailor/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Sailor',
            sprites: {
                default: {
                    front: '/trainers/sailor/front.rse.png',
                    overworld: '/trainers/sailor/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Sailor',
            sprites: {
                default: {
                    front: '/trainers/sailor/front.dppt.png',
                    overworld: '/trainers/sailor/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Sailor',
            sprites: {
                default: {
                    front: '/trainers/sailor/front.dppt.png',
                    overworld: '/trainers/sailor/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Sailor',
            sprites: {
                default: {
                    front: '/trainers/sailor/front.dppt.png',
                    overworld: '/trainers/sailor/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Sailor',
            sprites: {
                default: {
                    front: '/trainers/sailor/front.frlg.png',
                    overworld: '/trainers/sailor/overworld.frlg.png',
                },
            },
        },
    },
    'school-kid': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'School Kid',
            sprites: {
                male: {
                    front: '/trainers/school-kid/front-male.rse.png',
                    overworld: '/trainers/school-kid/overworld-male.rse.png',
                },
                female: {
                    front: '/trainers/school-kid/front-female.rse.png',
                    overworld: '/trainers/school-kid/overworld-female.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'School Kid',
            sprites: {
                male: {
                    front: '/trainers/school-kid/front-male.rse.png',
                    overworld: '/trainers/school-kid/overworld-male.rse.png',
                },
                female: {
                    front: '/trainers/school-kid/front-female.rse.png',
                    overworld: '/trainers/school-kid/overworld-female.rse.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'School Kid',
            sprites: {
                male: {
                    front: '/trainers/school-kid/front-male.dppt.png',
                    overworld: '/trainers/school-kid/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/school-kid/front-female.dppt.png',
                    overworld: '/trainers/school-kid/overworld-female.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'School Kid',
            sprites: {
                male: {
                    front: '/trainers/school-kid/front-male.dppt.png',
                    overworld: '/trainers/school-kid/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/school-kid/front-female.dppt.png',
                    overworld: '/trainers/school-kid/overworld-female.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'School Kid',
            sprites: {
                male: {
                    front: '/trainers/school-kid/front-male.dppt.png',
                    overworld: '/trainers/school-kid/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/school-kid/front-female.dppt.png',
                    overworld: '/trainers/school-kid/overworld-female.dppt.png',
                },
            },
        },
    },
    scientist: {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Scientist',
            sprites: {
                default: {
                    front: '/trainers/scientist/front.dppt.png',
                    overworld: '/trainers/scientist/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Scientist',
            sprites: {
                default: {
                    front: '/trainers/scientist/front.dppt.png',
                    overworld: '/trainers/scientist/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Scientist',
            sprites: {
                default: {
                    front: '/trainers/scientist/front.dppt.png',
                    overworld: '/trainers/scientist/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Scientist',
            sprites: {
                default: {
                    front: '/trainers/scientist/front.frlg.png',
                    overworld: '/trainers/scientist/overworld.frlg.png',
                },
            },
        },
    },
    'sis-and-bro': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Sis and Bro',
            sprites: {
                default: {
                    front: '/trainers/sis-and-bro/front.rse.png',
                    overworld: '/trainers/sis-and-bro/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Sis and Bro',
            sprites: {
                default: {
                    front: '/trainers/sis-and-bro/front.rse.png',
                    overworld: '/trainers/sis-and-bro/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Sis and Bro',
            sprites: {
                default: {
                    front: '/trainers/sis-and-bro/front.frlg.png',
                    overworld: '/trainers/sis-and-bro/overworld.frlg.png',
                },
            },
        },
    },
    skier: {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Skier',
            sprites: {
                male: {
                    front: '/trainers/skier/front-male.dppt.png',
                    overworld: '/trainers/skier/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/skier/front-female.dppt.png',
                    overworld: '/trainers/skier/overworld-female.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Skier',
            sprites: {
                male: {
                    front: '/trainers/skier/front-male.dppt.png',
                    overworld: '/trainers/skier/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/skier/front-female.dppt.png',
                    overworld: '/trainers/skier/overworld-female.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Skier',
            sprites: {
                male: {
                    front: '/trainers/skier/front-male.dppt.png',
                    overworld: '/trainers/skier/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/skier/front-female.dppt.png',
                    overworld: '/trainers/skier/overworld-female.dppt.png',
                },
            },
        },
    },
    socialite: {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Socialite',
            sprites: {
                default: {
                    front: '/trainers/socialite/front.dppt.png',
                    overworld: '/trainers/socialite/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Socialite',
            sprites: {
                default: {
                    front: '/trainers/socialite/front.dppt.png',
                    overworld: '/trainers/socialite/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Socialite',
            sprites: {
                default: {
                    front: '/trainers/socialite/front.dppt.png',
                    overworld: '/trainers/socialite/overworld.dppt.png',
                },
            },
        },
    },
    'sr-and-jr': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Sr. and Jr.',
            sprites: {
                default: {
                    front: '/trainers/sr-and-jr/front.rse.png',
                    overworld: '/trainers/sr-and-jr/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Sr. and Jr.',
            sprites: {
                default: {
                    front: '/trainers/sr-and-jr/front.rse.png',
                    overworld: '/trainers/sr-and-jr/overworld.rse.png',
                },
            },
        },
    },
    'super-nerd': {
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Super Nerd',
            sprites: {
                default: {
                    front: '/trainers/super-nerd/front.frlg.png',
                    overworld: '/trainers/super-nerd/overworld.frlg.png',
                },
            },
        },
    },
    swimmer: {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Swimmer',
            sprites: {
                male: {
                    front: '/trainers/swimmer/front-male.rse.png',
                    overworld: '/trainers/swimmer/overworld-male.rse.png',
                },
                female: {
                    front: '/trainers/swimmer/front-female.rse.png',
                    overworld: '/trainers/swimmer/overworld-female.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Swimmer',
            sprites: {
                male: {
                    front: '/trainers/swimmer/front-male.rse.png',
                    overworld: '/trainers/swimmer/overworld-male.rse.png',
                },
                female: {
                    front: '/trainers/swimmer/front-female.rse.png',
                    overworld: '/trainers/swimmer/overworld-female.rse.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Swimmer',
            sprites: {
                male: {
                    front: '/trainers/swimmer/front-male.dppt.png',
                    overworld: '/trainers/swimmer/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/swimmer/front-female.dppt.png',
                    overworld: '/trainers/swimmer/overworld-female.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Swimmer',
            sprites: {
                male: {
                    front: '/trainers/swimmer/front-male.dppt.png',
                    overworld: '/trainers/swimmer/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/swimmer/front-female.dppt.png',
                    overworld: '/trainers/swimmer/overworld-female.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Swimmer',
            sprites: {
                male: {
                    front: '/trainers/swimmer/front-male.dppt.png',
                    overworld: '/trainers/swimmer/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/swimmer/front-female.dppt.png',
                    overworld: '/trainers/swimmer/overworld-female.dppt.png',
                },
            },
        },
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Swimmer',
            sprites: {
                male: {
                    front: '/trainers/swimmer/front-male.frlg.png',
                    overworld: '/trainers/swimmer/overworld-male.frlg.png',
                },
                female: {
                    front: '/trainers/swimmer/front-female.frlg.png',
                    overworld: '/trainers/swimmer/overworld-female.frlg.png',
                },
            },
        },
    },
    tamer: {
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Tamer',
            sprites: {
                default: {
                    front: '/trainers/tamer/front.frlg.png',
                    overworld: '/trainers/tamer/overworld.frlg.png',
                },
            },
        },
    },
    'team-aqua-grunt': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Team Aqua Grunt',
            sprites: {
                male: {
                    front: '/trainers/team-aqua-grunt/front-male.rse.png',
                    overworld:
                        '/trainers/team-aqua-grunt/overworld-male.rs.png',
                },
                female: {
                    front: '/trainers/team-aqua-grunt/front-female.rse.png',
                    overworld:
                        '/trainers/team-aqua-grunt/overworld-female.rs.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Team Aqua Grunt',
            sprites: {
                male: {
                    front: '/trainers/team-aqua-grunt/front-male.rse.png',
                    overworld: '/trainers/team-aqua-grunt/overworld-male.e.png',
                },
                female: {
                    front: '/trainers/team-aqua-grunt/front-female.rse.png',
                    overworld:
                        '/trainers/team-aqua-grunt/overworld-female.e.png',
                },
            },
        },
    },
    'team-magma-grunt': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Team Magma Grunt',
            sprites: {
                male: {
                    front: '/trainers/team-magma-grunt/front-male.rse.png',
                    overworld:
                        '/trainers/team-magma-grunt/overworld-male.rs.png',
                },
                female: {
                    front: '/trainers/team-magma-grunt/front-female.rse.png',
                    overworld:
                        '/trainers/team-magma-grunt/overworld-female.rs.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Team Magma Grunt',
            sprites: {
                male: {
                    front: '/trainers/team-magma-grunt/front-male.rse.png',
                    overworld:
                        '/trainers/team-magma-grunt/overworld-male.e.png',
                },
                female: {
                    front: '/trainers/team-magma-grunt/front-female.rse.png',
                    overworld:
                        '/trainers/team-magma-grunt/overworld-female.e.png',
                },
            },
        },
    },
    'team-rocket-grunt': {
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Team Rocket Grunt',
            sprites: {
                male: {
                    front: '/trainers/team-rocket-grunt/front-male.frlg.png',
                    overworld:
                        '/trainers/team-rocket-grunt/overworld-male.frlg.png',
                },
            },
        },
    },
    'triathlete-biker': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Triathlete',
            sprites: {
                male: {
                    front: '/trainers/triathlete-biker/front-male.rse.png',
                    overworld:
                        '/trainers/triathlete-biker/overworld-male.rse.png',
                },
                female: {
                    front: '/trainers/triathlete-biker/front-female.rse.png',
                    overworld:
                        '/trainers/triathlete-biker/overworld-female.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Triathlete',
            sprites: {
                male: {
                    front: '/trainers/triathlete-biker/front-male.rse.png',
                    overworld:
                        '/trainers/triathlete-biker/overworld-male.rse.png',
                },
                female: {
                    front: '/trainers/triathlete-biker/front-female.rse.png',
                    overworld:
                        '/trainers/triathlete-biker/overworld-female.rse.png',
                },
            },
        },
    },
    'triathlete-runner': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Triathlete',
            sprites: {
                male: {
                    front: '/trainers/triathlete-runner/front-male.rse.png',
                    overworld:
                        '/trainers/triathlete-runner/overworld-male.rse.png',
                },
                female: {
                    front: '/trainers/triathlete-runner/front-female.rse.png',
                    overworld:
                        '/trainers/triathlete-runner/overworld-female.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Triathlete',
            sprites: {
                male: {
                    front: '/trainers/triathlete-runner/front-male.rse.png',
                    overworld:
                        '/trainers/triathlete-runner/overworld-male.rse.png',
                },
                female: {
                    front: '/trainers/triathlete-runner/front-female.rse.png',
                    overworld:
                        '/trainers/triathlete-runner/overworld-female.rse.png',
                },
            },
        },
    },
    'triathlete-swimmer': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Triathlete',
            sprites: {
                male: {
                    front: '/trainers/triathlete-swimmer/front-male.rse.png',
                    overworld:
                        '/trainers/triathlete-swimmer/overworld-male.rse.png',
                },
                female: {
                    front: '/trainers/triathlete-swimmer/front-female.rse.png',
                    overworld:
                        '/trainers/triathlete-swimmer/overworld-female.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Triathlete',
            sprites: {
                male: {
                    front: '/trainers/triathlete-swimmer/front-male.rse.png',
                    overworld:
                        '/trainers/triathlete-swimmer/overworld-male.rse.png',
                },
                female: {
                    front: '/trainers/triathlete-swimmer/front-female.rse.png',
                    overworld:
                        '/trainers/triathlete-swimmer/overworld-female.rse.png',
                },
            },
        },
    },
    tuber: {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Tuber',
            sprites: {
                male: {
                    front: '/trainers/tuber/front-male.rse.png',
                    overworld: '/trainers/tuber/overworld-male.rse.png',
                },
                female: {
                    front: '/trainers/tuber/front-female.rse.png',
                    overworld: '/trainers/tuber/overworld-female.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Tuber',
            sprites: {
                male: {
                    front: '/trainers/tuber/front-male.rse.png',
                    overworld: '/trainers/tuber/overworld-male.rse.png',
                },
                female: {
                    front: '/trainers/tuber/front-female.rse.png',
                    overworld: '/trainers/tuber/overworld-female.rse.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Tuber',
            sprites: {
                male: {
                    front: '/trainers/tuber/front-male.dppt.png',
                    overworld: '/trainers/tuber/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/tuber/front-female.dppt.png',
                    overworld: '/trainers/tuber/overworld-female.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Tuber',
            sprites: {
                male: {
                    front: '/trainers/tuber/front-male.dppt.png',
                    overworld: '/trainers/tuber/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/tuber/front-female.dppt.png',
                    overworld: '/trainers/tuber/overworld-female.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Tuber',
            sprites: {
                male: {
                    front: '/trainers/tuber/front-male.dppt.png',
                    overworld: '/trainers/tuber/overworld-male.dppt.png',
                },
                female: {
                    front: '/trainers/tuber/front-female.dppt.png',
                    overworld: '/trainers/tuber/overworld-female.dppt.png',
                },
            },
        },
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Tuber',
            sprites: {
                default: {
                    front: '/trainers/tuber/front.frlg.png',
                    overworld: '/trainers/tuber/overworld.frlg.png',
                },
            },
        },
    },
    twins: {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Twins',
            sprites: {
                default: {
                    front: '/trainers/twins/front.rse.png',
                    overworld: '/trainers/twins/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Twins',
            sprites: {
                default: {
                    front: '/trainers/twins/front.rse.png',
                    overworld: '/trainers/twins/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Twins',
            sprites: {
                default: {
                    front: '/trainers/twins/front.dppt.png',
                    overworld: '/trainers/twins/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Twins',
            sprites: {
                default: {
                    front: '/trainers/twins/front.dppt.png',
                    overworld: '/trainers/twins/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Twins',
            sprites: {
                default: {
                    front: '/trainers/twins/front.dppt.png',
                    overworld: '/trainers/twins/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Twins',
            sprites: {
                default: {
                    front: '/trainers/twins/front.frlg.png',
                    overworld: '/trainers/twins/overworld.frlg.png',
                },
            },
        },
    },
    veteran: {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Veteran',
            sprites: {
                default: {
                    front: '/trainers/veteran/front.dppt.png',
                    overworld: '/trainers/veteran/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Veteran',
            sprites: {
                default: {
                    front: '/trainers/veteran/front.dppt.png',
                    overworld: '/trainers/veteran/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Veteran',
            sprites: {
                default: {
                    front: '/trainers/veteran/front.dppt.png',
                    overworld: '/trainers/veteran/overworld.dppt.png',
                },
            },
        },
    },
    waitress: {
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Waitress',
            sprites: {
                default: {
                    front: '/trainers/waitress/front.dppt.png',
                    overworld: '/trainers/waitress/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Waitress',
            sprites: {
                default: {
                    front: '/trainers/waitress/front.dppt.png',
                    overworld: '/trainers/waitress/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Waitress',
            sprites: {
                default: {
                    front: '/trainers/waitress/front.dppt.png',
                    overworld: '/trainers/waitress/overworld.dppt.png',
                },
            },
        },
    },
    'young-couple': {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Young Couple',
            sprites: {
                default: {
                    front: '/trainers/young-couple/front.rse.png',
                    overworld: '/trainers/young-couple/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Young Couple',
            sprites: {
                default: {
                    front: '/trainers/young-couple/front.rse.png',
                    overworld: '/trainers/young-couple/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Young Couple',
            sprites: {
                default: {
                    front: '/trainers/young-couple/front.dppt.png',
                    overworld: '/trainers/young-couple/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Young Couple',
            sprites: {
                default: {
                    front: '/trainers/young-couple/front.dppt.png',
                    overworld: '/trainers/young-couple/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Young Couple',
            sprites: {
                default: {
                    front: '/trainers/young-couple/front.dppt.png',
                    overworld: '/trainers/young-couple/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Young Couple',
            sprites: {
                default: {
                    front: '/trainers/young-couple/front.frlg.png',
                    overworld: '/trainers/young-couple/overworld.frlg.png',
                },
            },
        },
    },
    youngster: {
        [GameVersionGroup.RubySapphire]: {
            displayName: 'Youngster',
            sprites: {
                default: {
                    front: '/trainers/youngster/front.rse.png',
                    overworld: '/trainers/youngster/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.Emerald]: {
            displayName: 'Youngster',
            sprites: {
                default: {
                    front: '/trainers/youngster/front.rse.png',
                    overworld: '/trainers/youngster/overworld.rse.png',
                },
            },
        },
        [GameVersionGroup.DiamondPearl]: {
            displayName: 'Youngster',
            sprites: {
                default: {
                    front: '/trainers/youngster/front.dppt.png',
                    overworld: '/trainers/youngster/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.Platinum]: {
            displayName: 'Youngster',
            sprites: {
                default: {
                    front: '/trainers/youngster/front.dppt.png',
                    overworld: '/trainers/youngster/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.RenegadePlatinum]: {
            displayName: 'Youngster',
            sprites: {
                default: {
                    front: '/trainers/youngster/front.dppt.png',
                    overworld: '/trainers/youngster/overworld.dppt.png',
                },
            },
        },
        [GameVersionGroup.FireRedLeafGreen]: {
            displayName: 'Youngster',
            sprites: {
                default: {
                    front: '/trainers/youngster/front.frlg.png',
                    overworld: '/trainers/youngster/overworld.frlg.png',
                },
            },
        },
    },
};
