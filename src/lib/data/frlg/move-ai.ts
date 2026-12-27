import { Gen3AiFlag } from '@/lib/static/enums';
import { MoveAiData } from '@/lib/static/types';

export const FRLG_MOVE_AI: MoveAiData = {
    rules: {
        AI_CBM_Immunity: {
            flag: Gen3AiFlag.CheckBadMove,
            details: [
                '-10 if the move cannot affect the target because of its type, or because the target has Levitate and the move is Ground-type.',
                '-12 if the target is believed to have Volt Absorb, Water Absorb or Flash Fire and the move is Electric, Water or Fire respectively.',
                '-10 if the target is believed to have Wonder Guard, unless the move deals exactly double damage.',
                '-10 if the target is believed to have Levitate and the move is Ground-type.',
            ],
        },
        AI_CBM_Soundproof: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-10 if the target is believed to have Soundproof.'],
        },
        AI_CBM_Teleport: { flag: Gen3AiFlag.CheckBadMove, details: ['-10.'] },
        AI_CBM_Sleep: {
            flag: Gen3AiFlag.CheckBadMove,
            details: [
                '-10 if the target is believed to have Insomnia or Vital Spirit.',
                '-10 if the target already has a status condition.',
            ],
        },
        AI_CBM_Explosion: {
            flag: Gen3AiFlag.CheckBadMove,
            details: [
                '-10 if the move cannot affect the target because of its type, or if the target is believed to have Damp.',
                '-10 if it has no other Pokémon left but the target does, or -1 if neither side has another.',
            ],
        },
        AI_CBM_Nightmare: {
            flag: Gen3AiFlag.CheckBadMove,
            details: [
                '-10 if the target already has a Nightmare.',
                '-8 if the target is not asleep.',
            ],
        },
        AI_CBM_DreamEater: {
            flag: Gen3AiFlag.CheckBadMove,
            details: [
                '-8 if the target is not asleep.',
                '-10 if the move cannot affect the target because of its type.',
            ],
        },
        AI_CBM_BellyDrum: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-10 if its HP is below 51%.'],
        },
        AI_CBM_AttackUp: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-10 if its Attack is already at +6.'],
        },
        AI_CBM_DefenseUp: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-10 if its Defense is already at +6.'],
        },
        AI_CBM_SpeedUp: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-10 if its Speed is already at +6.'],
        },
        AI_CBM_SpAtkUp: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-10 if its Sp. Atk is already at +6.'],
        },
        AI_CBM_SpDefUp: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-10 if its Sp. Def is already at +6.'],
        },
        AI_CBM_EvasionUp: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-10 if its Evasion is already at +6.'],
        },
        AI_CBM_AttackDown: {
            flag: Gen3AiFlag.CheckBadMove,
            details: [
                "-10 if the target's Attack is already at -6.",
                '-10 if the target is believed to have Hyper Cutter.',
            ],
        },
        AI_CBM_DefenseDown: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ["-10 if the target's Defense is already at -6."],
        },
        AI_CBM_SpeedDown: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ["-10 if the target's Speed is already at -6."],
        },
        AI_CBM_SpDefDown: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ["-10 if the target's Sp. Def is already at -6."],
        },
        AI_CBM_AccDown: {
            flag: Gen3AiFlag.CheckBadMove,
            details: [
                "-10 if the target's Accuracy is already at -6.",
                '-10 if the target is believed to have Keen Eye.',
            ],
        },
        AI_CBM_EvasionDown: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ["-10 if the target's Evasion is already at -6."],
        },
        CheckIfAbilityBlocksStatChange: {
            flag: Gen3AiFlag.CheckBadMove,
            details: [
                '-10 if the target is believed to have Clear Body or White Smoke.',
            ],
        },
        AI_CBM_Haze: {
            flag: Gen3AiFlag.CheckBadMove,
            details: [
                '-10 unless it has a stat below +0 or the target has a stat above +0 (Attack, Defense, Speed, Sp. Atk, Sp. Def, Accuracy and Evasion are all counted).',
            ],
        },
        AI_CBM_Roar: {
            flag: Gen3AiFlag.CheckBadMove,
            details: [
                '-10 if the target has no other Pokémon left.',
                '-10 if the target is believed to have Suction Cups.',
            ],
        },
        AI_CBM_Poison: {
            flag: Gen3AiFlag.CheckBadMove,
            details: [
                '-10 if the target is a Steel or Poison type.',
                '-10 if the target is believed to have Immunity.',
                '-10 if the target already has a status condition.',
            ],
        },
        AI_CBM_LightScreen: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-8 if Light Screen is already up on its side.'],
        },
        AI_CBM_OneHitKO: {
            flag: Gen3AiFlag.CheckBadMove,
            details: [
                '-10 if the move cannot affect the target because of its type.',
                '-10 if the target is believed to have Sturdy.',
                "-10 if the target's level is higher than its own.",
            ],
        },
        AI_CBM_Magnitude: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-10 if the target is believed to have Levitate.'],
        },
        AI_CBM_HighRiskForDamage: {
            flag: Gen3AiFlag.CheckBadMove,
            details: [
                '-10 if the move cannot affect the target because of its type.',
                '-10 if the target is believed to have Wonder Guard, unless the move deals exactly double damage.',
            ],
        },
        AI_CBM_Mist: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-8 if Mist is already up on its side.'],
        },
        AI_CBM_FocusEnergy: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-10 if it is already pumped up.'],
        },
        AI_CBM_Confuse: {
            flag: Gen3AiFlag.CheckBadMove,
            details: [
                '-5 if the target is already confused.',
                '-10 if the target is believed to have Own Tempo.',
            ],
        },
        AI_CBM_Reflect: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-8 if Reflect is already up on its side.'],
        },
        AI_CBM_Paralyze: {
            flag: Gen3AiFlag.CheckBadMove,
            details: [
                '-10 if the move cannot affect the target because of its type.',
                '-10 if the target is believed to have Limber.',
                '-10 if the target already has a status condition.',
            ],
        },
        AI_CBM_Substitute: {
            flag: Gen3AiFlag.CheckBadMove,
            details: [
                '-8 if it already has a Substitute.',
                '-10 if its HP is below 26%.',
            ],
        },
        AI_CBM_LeechSeed: {
            flag: Gen3AiFlag.CheckBadMove,
            details: [
                '-10 if the target is already seeded.',
                '-10 if the target is a Grass type.',
            ],
        },
        AI_CBM_Disable: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ["-8 if one of the target's moves is already disabled."],
        },
        AI_CBM_Encore: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-8 if the target is already encored.'],
        },
        AI_CBM_DamageDuringSleep: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-8 if it is not asleep.'],
        },
        AI_CBM_CantEscape: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-10 if the target already cannot escape.'],
        },
        AI_CBM_Curse: {
            flag: Gen3AiFlag.CheckBadMove,
            details: [
                '-10 if its Attack is already at +6.',
                '-8 if its Defense is already at +6.',
            ],
        },
        AI_CBM_Spikes: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ["-10 if there are already Spikes on the target's side."],
        },
        AI_CBM_Foresight: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-10 if the target is already identified.'],
        },
        AI_CBM_PerishSong: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-10 if the target already has a Perish count.'],
        },
        AI_CBM_Sandstorm: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-8 if a sandstorm is already active.'],
        },
        AI_CBM_Attract: {
            flag: Gen3AiFlag.CheckBadMove,
            details: [
                '-10 if the target is already infatuated.',
                '-10 if the target is believed to have Oblivious.',
                '-10 unless it and the target are of opposite genders.',
            ],
        },
        AI_CBM_Safeguard: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-8 if Safeguard is already up on its side.'],
        },
        AI_CBM_Memento: {
            flag: Gen3AiFlag.CheckBadMove,
            details: [
                "-10 if the target's Attack is already at -6, otherwise -8 if its Sp. Atk is already at -6.",
            ],
        },
        AI_CBM_BatonPass: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-10 if it has no other Pokémon left.'],
        },
        AI_CBM_RainDance: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-8 if rain is already active.'],
        },
        AI_CBM_SunnyDay: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-8 if harsh sunlight is already active.'],
        },
        AI_CBM_FutureSight: {
            flag: Gen3AiFlag.CheckBadMove,
            details: [
                "-10 if a delayed attack is already pending on the target's side.",
            ],
        },
        AI_CBM_FakeOut: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-10 unless it is its first turn out.'],
        },
        AI_CBM_Stockpile: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-10 if it already has 3 stockpiled.'],
        },
        AI_CBM_SpitUpAndSwallow: {
            flag: Gen3AiFlag.CheckBadMove,
            details: [
                '-10 if the move cannot affect the target because of its type.',
                '-10 if it has nothing stockpiled.',
            ],
        },
        AI_CBM_Hail: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-8 if hail is already active.'],
        },
        AI_CBM_Torment: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-10 if the target is already tormented.'],
        },
        AI_CBM_WillOWisp: {
            flag: Gen3AiFlag.CheckBadMove,
            details: [
                '-10 if the target is believed to have Water Veil.',
                '-10 if the target already has a status condition.',
                '-10 if the target is immune to or resists Fire.',
            ],
        },
        AI_CBM_HelpingHand: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-10 in a single battle.'],
        },
        AI_CBM_TrickAndKnockOff: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-10 if the target is believed to have Sticky Hold.'],
        },
        AI_CBM_Ingrain: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-10 if it is already rooted.'],
        },
        AI_CBM_Recycle: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-10 if it has no used held item to recover.'],
        },
        AI_CBM_Imprison: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-10 if it is already imprisoning.'],
        },
        AI_CBM_Refresh: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-10 unless it is poisoned, burned or paralyzed.'],
        },
        AI_CBM_MudSport: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-10 if Mud Sport is already in effect.'],
        },
        AI_CBM_Tickle: {
            flag: Gen3AiFlag.CheckBadMove,
            details: [
                "-10 if the target's Attack is already at -6, otherwise -8 if its Defense is already at -6.",
            ],
        },
        AI_CBM_CosmicPower: {
            flag: Gen3AiFlag.CheckBadMove,
            details: [
                '-10 if its Defense is already at +6, otherwise -8 if its Sp. Def is already at +6.',
            ],
        },
        AI_CBM_BulkUp: {
            flag: Gen3AiFlag.CheckBadMove,
            details: [
                '-10 if its Attack is already at +6, otherwise -8 if its Defense is already at +6.',
            ],
        },
        AI_CBM_WaterSport: {
            flag: Gen3AiFlag.CheckBadMove,
            details: ['-10 if Water Sport is already in effect.'],
        },
        AI_CBM_CalmMind: {
            flag: Gen3AiFlag.CheckBadMove,
            details: [
                '-10 if its Sp. Atk is already at +6, otherwise -8 if its Sp. Def is already at +6.',
            ],
        },
        AI_CBM_DragonDance: {
            flag: Gen3AiFlag.CheckBadMove,
            details: [
                '-10 if its Attack is already at +6, otherwise -8 if its Speed is already at +6.',
            ],
        },
        AI_TryToFaint_Priority: {
            flag: Gen3AiFlag.TryToFaint,
            details: [
                '+2 on top of the knockout bonus for Quick Attack, Mach Punch and Extreme Speed.',
            ],
        },
        AI_TryToFaint_KO: {
            flag: Gen3AiFlag.TryToFaint,
            details: [
                "+4 if the move would knock out the target: its damage, with a random 85-100% roll, is at least the target's current HP.",
                'Explosion and Self-Destruct get no bonus.',
            ],
        },
        AI_TryToFaint_NotStrongest: {
            flag: Gen3AiFlag.TryToFaint,
            details: [
                '-1 to a damaging move that cannot knock out the target and is not the strongest of its damaging moves by that same damage estimate (ties count as strongest).',
                'Moves with a power of 1 (such as Seismic Toss), and Explosion, Self-Destruct, Dream Eater, Razor Wind, Sky Attack, Skull Bash, Solar Beam, the recharge moves, Spit Up, Focus Punch, Superpower, Eruption, Water Spout and Overheat, are never penalised and never counted.',
            ],
        },
        AI_CV_Sleep: {
            flag: Gen3AiFlag.CheckViability,
            details: ['+1 with 50% chance.'],
        },
        AI_CV_Absorb: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '-3 with 80% chance if the move is not very effective against the target.',
            ],
        },
        AI_CV_SelfKO: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                "-1 if the target's Evasion is +1 or higher, and another -1 with 50% chance if it is +4 or higher.",
                '-3 with 80% chance if its HP is 80% or above and the target is not faster.',
                'If its HP is below 80% or the target is faster: -1 with 80% chance at HP above 50%; at 50% or below, +1 with 50% chance, and at 30% or below another +1 with 80% chance.',
            ],
        },
        AI_CV_DreamEater: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '-1 if the move is not very effective against the target.',
            ],
        },
        AI_CV_MirrorMove: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '+2 with 50% chance if the target is not faster and its last move was one it likes to copy: a sleep, paralysis, poison, confusion or stat-lowering move, a one-hit KO move, Toxic, Attract, Swagger, Flatter, Torment, Trick, Skill Swap, or an attack such as Shadow Ball, Cross Chop, Hyper Beam or Extreme Speed.',
                "-1 with 69% chance if the target's last move was anything else.",
            ],
        },
        AI_CV_AttackUp: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '+2 with 50% chance if its Attack is at +2 or lower and it is at full HP.',
                '-1 with 61% chance if its Attack is at +3 or higher.',
                '-2 if its HP is below 40%, or with 84% chance if it is between 40% and 70%.',
            ],
        },
        AI_CV_DefenseUp: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '+2 with 50% chance if its Defense is at +2 or lower and it is at full HP.',
                '-1 with 61% chance if its Defense is at +3 or higher.',
                '-2 if its HP is below 40%.',
                "At 40% HP or above (always below 70%, otherwise with 22% chance): -2 if the target's last move was a Fire, Water, Grass, Electric, Psychic, Ice, Dragon or Dark attack, with 59% chance if it was a Normal, Fighting, Flying, Poison, Ground, Rock, Bug, Ghost or Steel attack, and with 77% chance if it was not an attack.",
            ],
        },
        AI_CV_SpeedUp: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '+3 with 73% chance if the target is faster.',
                '-3 if the target is not faster.',
            ],
        },
        AI_CV_SpAtkUp: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '+2 with 50% chance if its Sp. Atk is at +2 or lower and it is at full HP.',
                '-1 with 61% chance if its Sp. Atk is at +3 or higher.',
                '-2 if its HP is below 40%, or with 73% chance if it is between 40% and 70%.',
            ],
        },
        AI_CV_SpDefUp: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '+2 with 50% chance if its Sp. Def is at +2 or lower and it is at full HP.',
                '-1 with 61% chance if its Sp. Def is at +3 or higher.',
                '-2 if its HP is below 40%.',
                "At 40% HP or above (always below 70%, otherwise with 22% chance): -2 if the target's last move was a Normal, Fighting, Flying, Poison, Ground, Rock, Bug, Ghost or Steel attack, with 59% chance if it was a Fire, Water, Grass, Electric, Psychic, Ice, Dragon or Dark attack, and with 77% chance if it was not an attack.",
            ],
        },
        AI_CV_EvasionUp: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '+3 with 61% chance if its HP is 90% or above.',
                '-1 with 50% chance if its Evasion is at +3 or higher.',
                '+3 with 80% chance if the target is badly poisoned and its HP is above 50%, or with 55% chance if its HP is 50% or below.',
                '+3 with 73% chance if the target is seeded or cursed, and +2 with 50% chance if it is rooted.',
                "If its HP is 70% or below and its Evasion is not at +0: -2 if its HP or the target's HP is below 40%, otherwise -2 with 73% chance.",
            ],
        },
        AI_CV_AlwaysHit: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                "+1 if the target's Evasion is at +5 or higher or its Accuracy is at -5 or lower.",
                "Another +1 with 61% chance if the target's Evasion is at +3 or higher or its Accuracy is at -3 or lower.",
            ],
        },
        AI_CV_AttackDown: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                "-1 if the target's Attack is not at +0, and another -1 if its HP is 90% or below.",
                "-2 with 80% chance if the target's Attack is at -3 or lower.",
                "-2 if the target's HP is 70% or below.",
                '-2 with 80% chance unless the target is a Normal, Fighting, Ground, Rock, Bug or Steel type.',
            ],
        },
        AI_CV_DefenseDown: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                "-2 with 80% chance if its HP is below 70% or the target's Defense is at -3 or lower.",
                "-2 if the target's HP is 70% or below.",
            ],
        },
        AI_CV_SpeedDown: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '+2 with 73% chance if the target is faster.',
                '-3 if the target is not faster.',
            ],
        },
        AI_CV_SpDefDown: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                "-2 with 80% chance if its HP is below 70% or the target's Sp. Def is at -3 or lower.",
                "-2 if the target's HP is 70% or below.",
            ],
        },
        AI_CV_AccuracyDown: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                "-1 with 61% chance if its HP is below 70% or the target's HP is 70% or below.",
                '-2 with 69% chance if its Accuracy is at -2 or lower.',
                '+2 with 73% chance if the target is badly poisoned, seeded or cursed, and +1 with 50% chance if it is rooted.',
                "If its HP is 70% or below and the target's Accuracy is not at +0: -2 if its HP or the target's HP is below 40%, otherwise -2 with 73% chance.",
            ],
        },
        AI_CV_EvasionDown: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                "-2 with 80% chance if its HP is below 70% or the target's Evasion is at -3 or lower.",
                "-2 if the target's HP is 70% or below.",
            ],
        },
        AI_CV_Haze: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                "-3 with 80% chance if its Attack, Defense, Sp. Atk, Sp. Def or Evasion is at +3 or higher, or the target's Attack, Defense, Sp. Atk, Sp. Def or Accuracy is at -3 or lower.",
                "+3 with 80% chance if the target's Attack, Defense, Sp. Atk, Sp. Def or Evasion is at +3 or higher, or its Attack, Defense, Sp. Atk, Sp. Def or Accuracy is at -3 or lower; otherwise -1 with 80% chance.",
            ],
        },
        AI_CV_Bide: {
            flag: Gen3AiFlag.CheckViability,
            details: ['-2 if its HP is 90% or below.'],
        },
        AI_CV_Roar: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                "+2 with 50% chance if the target's Attack, Defense, Sp. Atk, Sp. Def or Evasion is at +3 or higher; otherwise -3.",
            ],
        },
        AI_CV_Conversion: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '-2 if its HP is 90% or below.',
                '-2 with 78% chance after the first turn of the battle.',
            ],
        },
        AI_CV_HealWeather: {
            flag: Gen3AiFlag.CheckViability,
            details: ['-2 if hail, rain or a sandstorm is active.'],
        },
        AI_CV_Heal: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '-3 if its HP is full.',
                '-8 if its HP is not full and the target is not faster.',
                'If the target is faster and its HP is not full: -3 with 88% chance at HP 70% or above, otherwise (below 70%, or on the other 12%) +2 with 56% chance.',
            ],
        },
        AI_CV_Toxic: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '-3 with 80% chance if its HP is 50% or below and it has an attacking move.',
                "-3 with 80% chance if the target's HP is 50% or below and it has an attacking move.",
                '+2 with 77% chance if it has Protect or Detect.',
            ],
        },
        AI_CV_LightScreen: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '-2 if its HP is below 50%.',
                'Otherwise -2 with 80% chance unless the target is a Fire, Water, Grass, Electric, Psychic, Ice, Dragon or Dark type.',
            ],
        },
        AI_CV_Reflect: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '-2 if its HP is below 50%.',
                'Otherwise -2 with 80% chance unless the target is a Normal, Fighting, Flying, Poison, Ground, Rock, Bug, Ghost or Steel type.',
            ],
        },
        AI_CV_Rest: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '-8 if its HP is full and the target is not faster.',
                'If the target is not faster: -3 at HP above 50%, or with 73% chance from 40% to 50%. If the target is faster: -3 at HP above 70%, or with 80% chance from 60% to 70%.',
                'If that does not apply: +3 with 77% chance.',
            ],
        },
        AI_CV_SuperFang: {
            flag: Gen3AiFlag.CheckViability,
            details: ["-1 if the target's HP is 50% or below."],
        },
        AI_CV_Trap: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '+1 with 50% chance if the target is badly poisoned, cursed, under Perish Song or infatuated.',
            ],
        },
        AI_CV_HighCrit: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '+1 with 50% chance if the move is super effective against the target, or with 25% chance if it is neutral.',
            ],
        },
        AI_CV_Flatter: {
            flag: Gen3AiFlag.CheckViability,
            details: ['+1 with 50% chance.'],
        },
        AI_CV_Confuse: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                "-1 with 50% chance if the target's HP is 70% or below.",
                "Another -1 if the target's HP is 50% or below, and another if it is 30% or below.",
            ],
        },
        AI_CV_Poison: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                "-1 if its HP is below 50% or the target's HP is 50% or below.",
            ],
        },
        AI_CV_Paralyze: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '+3 with 92% chance if the target is faster.',
                '-1 if the target is not faster and its HP is 70% or below.',
            ],
        },
        AI_CV_VitalThrow: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                'If the target is not faster and its HP is 60% or below: -1 with 80% chance at HP below 40%, or with 24% chance from 40% to 60%.',
            ],
        },
        AI_CV_Substitute: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '-1 with 61% chance for each of 90%, 70% and 50% that its HP is at or below.',
                '+1 with 61% chance if the target is not faster and its last move was a sleep, poison, Toxic, paralysis or burn move (and it has no status condition), a confusion move (and it is not confused) or Leech Seed (and it is not seeded).',
            ],
        },
        AI_CV_Recharge: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '-1 if the move is not very effective against the target.',
                'Otherwise -1 if its HP is 60% or above when the target is faster, or above 40% when the target is not.',
            ],
        },
        AI_CV_Disable: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                'If the target is not faster: +1 if its last move was a damaging move, or -1 with 61% chance if it was not.',
            ],
        },
        AI_CV_Counter: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '-1 if the target is asleep, infatuated or confused.',
                'Otherwise -1 with 96% chance if its HP is 30% or below, and another -1 with 61% chance if its HP is 50% or below.',
                '+1 with 61% chance if the target is taunted.',
                "-1 if the target's last move was a damaging move that is not a Normal, Fighting, Flying, Poison, Ground, Rock, Bug, Ghost or Steel type, or +1 with 61% chance if it was.",
                "If the target's last move was not a damaging move: -1 with 80% chance unless one of the target's types is Normal, Fighting, Flying, Poison, Ground, Rock, Bug, Ghost or Steel.",
            ],
        },
        AI_CV_Encore: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                "+3 with 88% chance if one of the target's moves is disabled.",
                'Otherwise +3 with 88% chance if the target is not faster and its last move was a status or setup move (such as a stat boost, a status condition, Toxic, Rest, Protect or a weather move), and -2 if the target is faster or its last move was anything else.',
            ],
        },
        AI_CV_PainSplit: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                "-1 if the target's HP is below 80%.",
                'Otherwise +1 if its HP is 60% or below when the target is faster, or 40% or below when it is not, and -1 if it is higher.',
            ],
        },
        AI_CV_Snore: { flag: Gen3AiFlag.CheckViability, details: ['+2.'] },
        AI_CV_LockOn: {
            flag: Gen3AiFlag.CheckViability,
            details: ['+2 with 50% chance.'],
        },
        AI_CV_SleepTalk: { flag: Gen3AiFlag.CheckViability, details: ['+2.'] },
        AI_CV_DestinyBond: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '-1.',
                'If the target is not faster and its HP is 70% or below: +1 with 50% chance, another +1 with 50% chance at 50% or below, and +2 with 61% chance at 30% or below.',
            ],
        },
        AI_CV_Flail: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                'If the target is not faster: -1 at HP above 33%, nothing from 21% to 33%, and +1 with 61% chance at 20% or below (plus another +1 below 8%).',
                'If the target is faster: -1 at HP above 60%, nothing from 41% to 60%, and +1 with 61% chance at 40% or below.',
            ],
        },
        AI_CV_HealBell: {
            flag: Gen3AiFlag.CheckViability,
            details: ['-5 unless the target has a status condition.'],
        },
        AI_CV_Thief: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '-2 unless the target is known to hold Chesto Berry, Lum Berry, Oran Berry, Sitrus Berry, Berry Juice, BrightPowder, Lax Incense, Leftovers, Light Ball or Thick Club.',
                '+1 with 80% chance if it does.',
            ],
        },
        AI_CV_Curse: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                'If it is a Ghost type: -1 if its HP is 80% or below.',
                'Otherwise +1 with 50% chance at Defense +3 or lower, another at +1 or lower, and another at +0 or lower.',
            ],
        },
        AI_CV_Protect: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '-2 if it has already used Protect or Detect twice in a row.',
                "-2 if the target's last move was Lock-On or Mind Reader.",
            ],
        },
        AI_CV_Foresight: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                'If it is a Ghost type: +2 with 47% chance.',
                'Otherwise +2 with 69% chance if its Evasion is at +3 or higher, and -2 if it is lower.',
            ],
        },
        AI_CV_Endure: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '-1 if its HP is below 4% or 35% or above.',
                '+1 with 73% chance if its HP is between 4% and 34%.',
            ],
        },
        AI_CV_BatonPass: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                'If its Attack, Defense, Sp. Atk, Sp. Def or Evasion is at +3 or higher: +2 with 69% chance if its HP is 70% or below (60% or below if the target is not faster).',
                'If the highest is +2: -2 if its HP is 70% or above and the target is faster, or above 60% and the target is not faster.',
                'If none is at +2 or higher: -2.',
            ],
        },
        AI_CV_Pursuit: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '+1 with 50% chance if it is not its first turn out and the target is a Ghost or Psychic type.',
            ],
        },
        AI_CV_RainDance: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '+1 if it is slower than the target and has Swift Swim.',
                'Otherwise -1 if its HP is below 40%.',
                'Otherwise +1 if hail, harsh sunlight or a sandstorm is active, or if it has Rain Dish.',
            ],
        },
        AI_CV_SunnyDay: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '-1 if its HP is below 40%, otherwise +1 if hail, rain or a sandstorm is active.',
            ],
        },
        AI_CV_BellyDrum: {
            flag: Gen3AiFlag.CheckViability,
            details: ['-2 if its HP is below 90%.'],
        },
        AI_CV_PsychUp: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                "-2 unless the target's Attack, Defense, Sp. Atk, Sp. Def or Evasion is at +3 or higher.",
                'If it is: -1 with 50% chance if its own Attack, Defense, Sp. Atk or Sp. Def is at +0 or lower.',
                'Otherwise +1 with 50% chance if its Evasion is at +0 or lower, or -2 with 80% chance if it is not.',
            ],
        },
        AI_CV_MirrorCoat: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '-1 if the target is asleep, infatuated or confused.',
                'Otherwise -1 with 96% chance if its HP is 30% or below, and another -1 with 61% chance if its HP is 50% or below.',
                '+1 with 61% chance if the target is taunted.',
                "-1 if the target's last move was a damaging move that is not a Fire, Water, Grass, Electric, Psychic, Ice, Dragon or Dark type, or +1 with 61% chance if it was.",
                "If the target's last move was not a damaging move: -1 with 80% chance unless one of the target's types is Fire, Water, Grass, Electric, Psychic, Ice, Dragon or Dark.",
            ],
        },
        AI_CV_ChargeUpMove: {
            flag: Gen3AiFlag.CheckViability,
            details: ['-2.'],
        },
        AI_CV_SemiInvulnerable: {
            flag: Gen3AiFlag.CheckViability,
            details: ['-1.'],
        },
        AI_CV_FakeOut: { flag: Gen3AiFlag.CheckViability, details: ['+2.'] },
        AI_CV_SpitUp: {
            flag: Gen3AiFlag.CheckViability,
            details: ['+2 with 69% chance if it has 2 or more stockpiled.'],
        },
        AI_CV_Hail: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '-1 if its HP is below 40%, otherwise +1 if sunlight, rain or a sandstorm is active.',
            ],
        },
        AI_CV_Facade: {
            flag: Gen3AiFlag.CheckViability,
            details: ['+1 if the target is poisoned, burned or paralyzed.'],
        },
        AI_CV_FocusPunch: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '-1 if the move is not very effective against the target.',
                'Otherwise +1 if the target is asleep, or with 61% chance if it is infatuated or confused.',
                'Otherwise +1 with 61% chance if it is not its first turn out.',
            ],
        },
        AI_CV_SmellingSalt: {
            flag: Gen3AiFlag.CheckViability,
            details: ['+1 if the target is paralyzed.'],
        },
        AI_CV_Trick: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                'If it holds a Choice Band: +5, or -3 if the target is known to hold one as well.',
                'If it holds a confusion berry or Macho Brace: +2 with 80% chance, or -3 if the target is known to hold a confusion berry, Macho Brace or Choice Band.',
                'Otherwise -3.',
            ],
        },
        AI_CV_ChangeSelfAbility: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                'If its ability is not one of Speed Boost, Battle Armor, Sand Veil, Static, Flash Fire, Wonder Guard, Effect Spore, Swift Swim, Huge Power, Rain Dish, Cute Charm, Shed Skin, Marvel Scale, Pure Power, Chlorophyll or Shield Dust and the target is believed to have one: +2 with 80% chance.',
                '-1 in every other case.',
            ],
        },
        AI_CV_Superpower: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '-1 if the move is not very effective against the target or its Attack is below +0.',
                'Otherwise -1 if its HP is 60% or above when the target is faster, or above 40% when the target is not.',
            ],
        },
        AI_CV_MagicCoat: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                "-1 with 61% chance if the target's HP is 30% or below.",
                'On its first turn out +1 with 41% chance, otherwise -1 with 88% chance.',
            ],
        },
        AI_CV_Recycle: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '+1 with 80% chance if the item it used was a Chesto Berry, Lum Berry or Starf Berry; otherwise -2.',
            ],
        },
        AI_CV_Revenge: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '-2 if the target is asleep, infatuated or confused.',
                'Otherwise +2 with 30% chance, and -2 otherwise.',
            ],
        },
        AI_CV_BrickBreak: {
            flag: Gen3AiFlag.CheckViability,
            details: ["+1 if Reflect is up on the target's side."],
        },
        AI_CV_KnockOff: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                "+1 with 30% chance if it is not its first turn out and the target's HP is 30% or above.",
            ],
        },
        AI_CV_Endeavor: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                "-1 if the target's HP is below 70%.",
                'Otherwise +1 if its HP is 50% or below when the target is faster, or 40% or below when it is not, and -1 if it is higher.',
            ],
        },
        AI_CV_Eruption: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '-1 if the move is not very effective against the target.',
                "Otherwise -1 if the target's HP is 70% or below when the target is faster, or 50% or below when it is not.",
            ],
        },
        AI_CV_Imprison: {
            flag: Gen3AiFlag.CheckViability,
            details: ['+2 with 61% chance if it is not its first turn out.'],
        },
        AI_CV_Refresh: {
            flag: Gen3AiFlag.CheckViability,
            details: ["-1 if the target's HP is below 50%."],
        },
        AI_CV_Snatch: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                'On its first turn out: +2 with 41% chance.',
                'Otherwise, if the target is faster and its HP is 25% or below: +2 with 37% chance.',
                'In every other case: -2 with 78% chance, or 60% chance if it is at full HP, the target is not faster and the target is at 70% HP or above.',
            ],
        },
        AI_CV_MudSport: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '-1 if its HP is below 50%, otherwise +1 if the target is an Electric type and -1 if not.',
            ],
        },
        AI_CV_WaterSport: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '-1 if its HP is below 50%, otherwise +1 if the target is a Fire type and -1 if not.',
            ],
        },
        AI_CV_Overheat: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '-1 if the move is not very effective against the target.',
                'Otherwise -1 if its HP is 80% or below when the target is faster, or 60% or below when it is not.',
            ],
        },
        AI_CV_DragonDance: {
            flag: Gen3AiFlag.CheckViability,
            details: [
                '+1 with 50% chance if the target is faster.',
                '-1 with 73% chance if the target is not faster and its HP is 50% or below.',
            ],
        },
    },
    moves: {
        absorb: [
            'AI_CBM_Immunity',
            'AI_CV_Absorb',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        acid: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'acid-armor': ['AI_CBM_DefenseUp', 'AI_CV_DefenseUp'],
        'aerial-ace': [
            'AI_CBM_Immunity',
            'AI_CV_AlwaysHit',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        aeroblast: [
            'AI_CBM_Immunity',
            'AI_CV_HighCrit',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        agility: ['AI_CBM_SpeedUp', 'AI_CV_SpeedUp'],
        'air-cutter': [
            'AI_CBM_Immunity',
            'AI_CV_HighCrit',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        amnesia: ['AI_CBM_SpDefUp', 'AI_CV_SpDefUp'],
        'ancient-power': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'arm-thrust': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        aromatherapy: ['AI_CV_HealBell'],
        astonish: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        attract: ['AI_CBM_Attract'],
        'aurora-beam': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        barrage: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        barrier: ['AI_CBM_DefenseUp', 'AI_CV_DefenseUp'],
        'baton-pass': ['AI_CBM_BatonPass', 'AI_CV_BatonPass'],
        'beat-up': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'belly-drum': [
            'AI_CBM_BellyDrum',
            'AI_CBM_AttackUp',
            'AI_CV_BellyDrum',
        ],
        bide: ['AI_CBM_HighRiskForDamage', 'AI_CV_Bide'],
        bind: [
            'AI_CBM_Immunity',
            'AI_CV_Trap',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        bite: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'blast-burn': [
            'AI_CBM_HighRiskForDamage',
            'AI_CV_Recharge',
            'AI_TryToFaint_KO',
        ],
        'blaze-kick': [
            'AI_CBM_Immunity',
            'AI_CV_HighCrit',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        blizzard: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        block: ['AI_CBM_CantEscape', 'AI_CV_Trap'],
        'body-slam': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'bone-club': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'bone-rush': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        bonemerang: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        bounce: [
            'AI_CBM_Immunity',
            'AI_CV_SemiInvulnerable',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'brick-break': [
            'AI_CBM_Immunity',
            'AI_CV_BrickBreak',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        bubble: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'bubble-beam': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'bulk-up': ['AI_CBM_BulkUp', 'AI_CV_DefenseUp'],
        'bullet-seed': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'calm-mind': ['AI_CBM_CalmMind', 'AI_CV_SpDefUp'],
        charm: [
            'AI_CBM_AttackDown',
            'CheckIfAbilityBlocksStatChange',
            'AI_CV_AttackDown',
        ],
        clamp: [
            'AI_CBM_Immunity',
            'AI_CV_Trap',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'comet-punch': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'confuse-ray': ['AI_CBM_Confuse', 'AI_CV_Confuse'],
        confusion: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        constrict: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        conversion: ['AI_CV_Conversion'],
        'cosmic-power': ['AI_CBM_CosmicPower', 'AI_CV_SpDefUp'],
        'cotton-spore': [
            'AI_CBM_SpeedDown',
            'CheckIfAbilityBlocksStatChange',
            'AI_CV_SpeedDown',
        ],
        counter: ['AI_CBM_HighRiskForDamage', 'AI_CV_Counter'],
        covet: [
            'AI_CBM_Immunity',
            'AI_CV_Thief',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        crabhammer: [
            'AI_CBM_Immunity',
            'AI_CV_HighCrit',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'cross-chop': [
            'AI_CBM_Immunity',
            'AI_CV_HighCrit',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        crunch: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'crush-claw': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        curse: ['AI_CBM_Curse', 'AI_CV_Curse'],
        cut: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'defense-curl': ['AI_CBM_DefenseUp'],
        'destiny-bond': ['AI_CV_DestinyBond'],
        detect: ['AI_CV_Protect'],
        dig: [
            'AI_CBM_Immunity',
            'AI_CV_SemiInvulnerable',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        disable: ['AI_CBM_Disable', 'AI_CV_Disable'],
        dive: [
            'AI_CBM_Immunity',
            'AI_CV_SemiInvulnerable',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'dizzy-punch': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'doom-desire': [
            'AI_CBM_Immunity',
            'AI_CBM_FutureSight',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'double-edge': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'double-kick': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'double-slap': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'double-team': ['AI_CBM_EvasionUp', 'AI_CV_EvasionUp'],
        'dragon-breath': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'dragon-claw': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'dragon-dance': ['AI_CBM_DragonDance', 'AI_CV_DragonDance'],
        'dream-eater': [
            'AI_CBM_DreamEater',
            'AI_CV_DreamEater',
            'AI_TryToFaint_KO',
        ],
        'drill-peck': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'dynamic-punch': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        earthquake: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'egg-bomb': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        ember: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        encore: ['AI_CBM_Encore', 'AI_CV_Encore'],
        endeavor: ['AI_CBM_HighRiskForDamage', 'AI_CV_Endeavor'],
        endure: ['AI_CV_Endure'],
        eruption: ['AI_CV_Eruption', 'AI_TryToFaint_KO'],
        explosion: ['AI_CBM_Explosion', 'AI_CV_SelfKO'],
        extrasensory: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'extreme-speed': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_Priority',
            'AI_TryToFaint_KO',
        ],
        facade: [
            'AI_CBM_Immunity',
            'AI_CV_Facade',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'fake-out': [
            'AI_CBM_Immunity',
            'AI_CBM_FakeOut',
            'AI_CV_FakeOut',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'fake-tears': [
            'AI_CBM_SpDefDown',
            'CheckIfAbilityBlocksStatChange',
            'AI_CV_SpDefDown',
        ],
        'false-swipe': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'feather-dance': [
            'AI_CBM_AttackDown',
            'CheckIfAbilityBlocksStatChange',
            'AI_CV_AttackDown',
        ],
        'feint-attack': [
            'AI_CBM_Immunity',
            'AI_CV_AlwaysHit',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'fire-blast': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'fire-punch': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'fire-spin': [
            'AI_CBM_Immunity',
            'AI_CV_Trap',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        fissure: ['AI_CBM_OneHitKO'],
        flail: ['AI_CBM_HighRiskForDamage', 'AI_CV_Flail'],
        'flame-wheel': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        flamethrower: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        flash: [
            'AI_CBM_AccDown',
            'CheckIfAbilityBlocksStatChange',
            'AI_CV_AccuracyDown',
        ],
        flatter: ['AI_CBM_Confuse', 'AI_CV_Flatter', 'AI_CV_Confuse'],
        fly: [
            'AI_CBM_Immunity',
            'AI_CV_SemiInvulnerable',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'focus-energy': ['AI_CBM_FocusEnergy'],
        'focus-punch': [
            'AI_CBM_HighRiskForDamage',
            'AI_CV_FocusPunch',
            'AI_TryToFaint_KO',
        ],
        foresight: ['AI_CBM_Foresight', 'AI_CV_Foresight'],
        'frenzy-plant': [
            'AI_CBM_HighRiskForDamage',
            'AI_CV_Recharge',
            'AI_TryToFaint_KO',
        ],
        frustration: ['AI_CBM_HighRiskForDamage'],
        'fury-attack': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'fury-cutter': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'fury-swipes': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'future-sight': [
            'AI_CBM_Immunity',
            'AI_CBM_FutureSight',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'giga-drain': [
            'AI_CBM_Immunity',
            'AI_CV_Absorb',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        glare: ['AI_CBM_Paralyze', 'AI_CV_Paralyze'],
        'grass-whistle': ['AI_CBM_Soundproof', 'AI_CBM_Sleep', 'AI_CV_Sleep'],
        growl: [
            'AI_CBM_Soundproof',
            'AI_CBM_AttackDown',
            'CheckIfAbilityBlocksStatChange',
            'AI_CV_AttackDown',
        ],
        growth: ['AI_CBM_SpAtkUp', 'AI_CV_SpAtkUp'],
        guillotine: ['AI_CBM_OneHitKO'],
        gust: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        hail: ['AI_CBM_Hail', 'AI_CV_Hail'],
        harden: ['AI_CBM_DefenseUp', 'AI_CV_DefenseUp'],
        haze: ['AI_CBM_Haze', 'AI_CV_Haze'],
        headbutt: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'heal-bell': ['AI_CV_HealBell'],
        'heat-wave': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'helping-hand': ['AI_CBM_HelpingHand'],
        'high-jump-kick': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'horn-attack': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'horn-drill': ['AI_CBM_OneHitKO'],
        howl: ['AI_CBM_AttackUp', 'AI_CV_AttackUp'],
        'hydro-cannon': [
            'AI_CBM_HighRiskForDamage',
            'AI_CV_Recharge',
            'AI_TryToFaint_KO',
        ],
        'hydro-pump': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'hyper-beam': [
            'AI_CBM_HighRiskForDamage',
            'AI_CV_Recharge',
            'AI_TryToFaint_KO',
        ],
        'hyper-fang': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'hyper-voice': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        hypnosis: ['AI_CBM_Sleep', 'AI_CV_Sleep'],
        'ice-ball': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'ice-beam': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'ice-punch': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'icicle-spear': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'icy-wind': [
            'AI_CBM_Immunity',
            'AI_CV_SpeedDown',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        imprison: ['AI_CBM_Imprison', 'AI_CV_Imprison'],
        ingrain: ['AI_CBM_Ingrain'],
        'iron-defense': ['AI_CBM_DefenseUp', 'AI_CV_DefenseUp'],
        'iron-tail': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'jump-kick': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'karate-chop': [
            'AI_CBM_Immunity',
            'AI_CV_HighCrit',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        kinesis: [
            'AI_CBM_AccDown',
            'CheckIfAbilityBlocksStatChange',
            'AI_CV_AccuracyDown',
        ],
        'knock-off': [
            'AI_CBM_Immunity',
            'AI_CBM_TrickAndKnockOff',
            'AI_CV_KnockOff',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'leaf-blade': [
            'AI_CBM_Immunity',
            'AI_CV_HighCrit',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'leech-life': [
            'AI_CBM_Immunity',
            'AI_CV_Absorb',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'leech-seed': ['AI_CBM_LeechSeed', 'AI_CV_Toxic'],
        leer: [
            'AI_CBM_DefenseDown',
            'CheckIfAbilityBlocksStatChange',
            'AI_CV_DefenseDown',
        ],
        lick: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'light-screen': ['AI_CBM_LightScreen', 'AI_CV_LightScreen'],
        'lock-on': ['AI_CV_LockOn'],
        'lovely-kiss': ['AI_CBM_Sleep', 'AI_CV_Sleep'],
        'low-kick': ['AI_CBM_HighRiskForDamage'],
        'luster-purge': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'mach-punch': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_Priority',
            'AI_TryToFaint_KO',
        ],
        'magic-coat': ['AI_CV_MagicCoat'],
        'magical-leaf': [
            'AI_CBM_Immunity',
            'AI_CV_AlwaysHit',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        magnitude: ['AI_CBM_Magnitude', 'AI_CBM_HighRiskForDamage'],
        'mean-look': ['AI_CBM_CantEscape', 'AI_CV_Trap'],
        meditate: ['AI_CBM_AttackUp', 'AI_CV_AttackUp'],
        'mega-drain': [
            'AI_CBM_Immunity',
            'AI_CV_Absorb',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'mega-kick': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'mega-punch': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        megahorn: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        memento: ['AI_CBM_Memento', 'AI_CBM_BatonPass', 'AI_CV_SelfKO'],
        'metal-claw': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'metal-sound': [
            'AI_CBM_Soundproof',
            'AI_CBM_SpDefDown',
            'CheckIfAbilityBlocksStatChange',
            'AI_CV_SpDefDown',
        ],
        'meteor-mash': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'milk-drink': ['AI_CV_Heal'],
        'mind-reader': ['AI_CV_LockOn'],
        minimize: ['AI_CBM_EvasionUp', 'AI_CV_EvasionUp'],
        'mirror-coat': ['AI_CBM_HighRiskForDamage', 'AI_CV_MirrorCoat'],
        'mirror-move': ['AI_CV_MirrorMove'],
        mist: ['AI_CBM_Mist'],
        'mist-ball': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        moonlight: ['AI_CV_HealWeather', 'AI_CV_Heal'],
        'morning-sun': ['AI_CV_HealWeather', 'AI_CV_Heal'],
        'mud-shot': [
            'AI_CBM_Immunity',
            'AI_CV_SpeedDown',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'mud-slap': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'mud-sport': ['AI_CBM_MudSport', 'AI_CV_MudSport'],
        'muddy-water': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'needle-arm': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'night-shade': ['AI_CBM_HighRiskForDamage'],
        nightmare: ['AI_CBM_Nightmare'],
        octazooka: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'odor-sleuth': ['AI_CBM_Foresight', 'AI_CV_Foresight'],
        outrage: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        overheat: ['AI_CV_Overheat', 'AI_TryToFaint_KO'],
        'pain-split': ['AI_CV_PainSplit'],
        'pay-day': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        peck: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'perish-song': ['AI_CBM_PerishSong'],
        'petal-dance': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'pin-missile': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'poison-fang': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'poison-gas': ['AI_CBM_Poison', 'AI_CV_Poison'],
        'poison-powder': ['AI_CBM_Poison', 'AI_CV_Poison'],
        'poison-sting': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'poison-tail': [
            'AI_CBM_Immunity',
            'AI_CV_HighCrit',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        pound: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'powder-snow': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        present: ['AI_CBM_HighRiskForDamage'],
        protect: ['AI_CV_Protect'],
        psybeam: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'psych-up': ['AI_CBM_Haze', 'AI_CV_PsychUp'],
        psychic: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'psycho-boost': ['AI_CV_Overheat', 'AI_TryToFaint_KO'],
        psywave: ['AI_CBM_HighRiskForDamage'],
        pursuit: [
            'AI_CBM_Immunity',
            'AI_CV_Pursuit',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'quick-attack': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_Priority',
            'AI_TryToFaint_KO',
        ],
        rage: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'rain-dance': ['AI_CBM_RainDance', 'AI_CV_RainDance'],
        'rapid-spin': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'razor-leaf': [
            'AI_CBM_Immunity',
            'AI_CV_HighCrit',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'razor-wind': [
            'AI_CBM_HighRiskForDamage',
            'AI_CV_ChargeUpMove',
            'AI_TryToFaint_KO',
        ],
        recover: ['AI_CV_Heal'],
        recycle: ['AI_CBM_Recycle', 'AI_CV_Recycle'],
        reflect: ['AI_CBM_Reflect', 'AI_CV_Reflect'],
        refresh: ['AI_CBM_Refresh', 'AI_CV_Refresh'],
        rest: ['AI_CV_Rest'],
        return: ['AI_CBM_HighRiskForDamage'],
        revenge: [
            'AI_CBM_Immunity',
            'AI_CV_Revenge',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        reversal: ['AI_CBM_HighRiskForDamage', 'AI_CV_Flail'],
        roar: ['AI_CBM_Soundproof', 'AI_CBM_Roar', 'AI_CV_Roar'],
        'rock-blast': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'rock-slide': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'rock-smash': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'rock-throw': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'rock-tomb': [
            'AI_CBM_Immunity',
            'AI_CV_SpeedDown',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'role-play': ['AI_CV_ChangeSelfAbility'],
        'rolling-kick': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        rollout: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'sacred-fire': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        safeguard: ['AI_CBM_Safeguard'],
        'sand-attack': [
            'AI_CBM_AccDown',
            'CheckIfAbilityBlocksStatChange',
            'AI_CV_AccuracyDown',
        ],
        'sand-tomb': [
            'AI_CBM_Immunity',
            'AI_CV_Trap',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        sandstorm: ['AI_CBM_Sandstorm'],
        'scary-face': [
            'AI_CBM_SpeedDown',
            'CheckIfAbilityBlocksStatChange',
            'AI_CV_SpeedDown',
        ],
        scratch: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        screech: [
            'AI_CBM_Soundproof',
            'AI_CBM_DefenseDown',
            'CheckIfAbilityBlocksStatChange',
            'AI_CV_DefenseDown',
        ],
        'secret-power': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'seismic-toss': ['AI_CBM_HighRiskForDamage'],
        'self-destruct': ['AI_CBM_Explosion', 'AI_CV_SelfKO'],
        'shadow-ball': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'shadow-punch': [
            'AI_CBM_Immunity',
            'AI_CV_AlwaysHit',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        sharpen: ['AI_CBM_AttackUp', 'AI_CV_AttackUp'],
        'sheer-cold': ['AI_CBM_OneHitKO'],
        'shock-wave': [
            'AI_CBM_Immunity',
            'AI_CV_AlwaysHit',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'signal-beam': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'silver-wind': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        sing: ['AI_CBM_Soundproof', 'AI_CBM_Sleep', 'AI_CV_Sleep'],
        'skill-swap': ['AI_CV_ChangeSelfAbility'],
        'skull-bash': [
            'AI_CBM_HighRiskForDamage',
            'AI_CV_ChargeUpMove',
            'AI_TryToFaint_KO',
        ],
        'sky-attack': ['AI_CV_ChargeUpMove', 'AI_TryToFaint_KO'],
        'sky-uppercut': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'slack-off': ['AI_CV_Heal'],
        slam: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        slash: [
            'AI_CBM_Immunity',
            'AI_CV_HighCrit',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'sleep-powder': ['AI_CBM_Sleep', 'AI_CV_Sleep'],
        'sleep-talk': ['AI_CBM_DamageDuringSleep', 'AI_CV_SleepTalk'],
        sludge: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'sludge-bomb': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'smelling-salts': [
            'AI_CBM_Immunity',
            'AI_CV_SmellingSalt',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        smog: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        smokescreen: [
            'AI_CBM_AccDown',
            'CheckIfAbilityBlocksStatChange',
            'AI_CV_AccuracyDown',
        ],
        snatch: ['AI_CV_Snatch'],
        snore: [
            'AI_CBM_Immunity',
            'AI_CBM_Soundproof',
            'AI_CBM_DamageDuringSleep',
            'AI_CV_Snore',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'soft-boiled': ['AI_CV_Heal'],
        'solar-beam': ['AI_CV_ChargeUpMove', 'AI_TryToFaint_KO'],
        'sonic-boom': ['AI_CBM_HighRiskForDamage'],
        spark: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'spider-web': ['AI_CBM_CantEscape', 'AI_CV_Trap'],
        'spike-cannon': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        spikes: ['AI_CBM_Spikes'],
        'spit-up': [
            'AI_CBM_SpitUpAndSwallow',
            'AI_CV_SpitUp',
            'AI_TryToFaint_KO',
        ],
        spore: ['AI_CBM_Sleep', 'AI_CV_Sleep'],
        'steel-wing': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        stockpile: ['AI_CBM_Stockpile'],
        stomp: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        strength: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'string-shot': [
            'AI_CBM_SpeedDown',
            'CheckIfAbilityBlocksStatChange',
            'AI_CV_SpeedDown',
        ],
        'stun-spore': ['AI_CBM_Paralyze', 'AI_CV_Paralyze'],
        submission: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        substitute: ['AI_CBM_Substitute', 'AI_CV_Substitute'],
        'sunny-day': ['AI_CBM_SunnyDay', 'AI_CV_SunnyDay'],
        'super-fang': ['AI_CBM_HighRiskForDamage', 'AI_CV_SuperFang'],
        superpower: [
            'AI_CBM_HighRiskForDamage',
            'AI_CV_Superpower',
            'AI_TryToFaint_KO',
        ],
        supersonic: ['AI_CBM_Soundproof', 'AI_CBM_Confuse', 'AI_CV_Confuse'],
        surf: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        swagger: ['AI_CBM_Confuse'],
        swallow: ['AI_CBM_SpitUpAndSwallow', 'AI_CV_Heal'],
        'sweet-kiss': ['AI_CBM_Confuse', 'AI_CV_Confuse'],
        'sweet-scent': [
            'AI_CBM_EvasionDown',
            'CheckIfAbilityBlocksStatChange',
            'AI_CV_EvasionDown',
        ],
        swift: [
            'AI_CBM_Immunity',
            'AI_CV_AlwaysHit',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'swords-dance': ['AI_CBM_AttackUp', 'AI_CV_AttackUp'],
        synthesis: ['AI_CV_HealWeather', 'AI_CV_Heal'],
        tackle: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'tail-glow': ['AI_CBM_SpAtkUp', 'AI_CV_SpAtkUp'],
        'tail-whip': [
            'AI_CBM_DefenseDown',
            'CheckIfAbilityBlocksStatChange',
            'AI_CV_DefenseDown',
        ],
        'take-down': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        teleport: ['AI_CBM_Teleport'],
        thief: [
            'AI_CBM_Immunity',
            'AI_CV_Thief',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        thrash: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        thunder: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'thunder-punch': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'thunder-shock': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'thunder-wave': ['AI_CBM_Paralyze', 'AI_CV_Paralyze'],
        thunderbolt: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        tickle: ['AI_CBM_Tickle', 'AI_CV_DefenseDown'],
        torment: ['AI_CBM_Torment'],
        toxic: ['AI_CBM_Poison', 'AI_CV_Toxic'],
        'tri-attack': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        trick: ['AI_CBM_TrickAndKnockOff', 'AI_CV_Trick'],
        'triple-kick': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        twineedle: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        twister: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        uproar: [
            'AI_CBM_Immunity',
            'AI_CBM_Soundproof',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'vice-grip': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'vine-whip': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'vital-throw': [
            'AI_CBM_Immunity',
            'AI_CV_VitalThrow',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'volt-tackle': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'water-gun': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'water-pulse': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'water-sport': ['AI_CBM_WaterSport', 'AI_CV_WaterSport'],
        'water-spout': ['AI_CV_Eruption', 'AI_TryToFaint_KO'],
        waterfall: [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'weather-ball': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        whirlpool: [
            'AI_CBM_Immunity',
            'AI_CV_Trap',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        whirlwind: ['AI_CBM_Roar', 'AI_CV_Roar'],
        'will-o-wisp': ['AI_CBM_WillOWisp'],
        'wing-attack': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        withdraw: ['AI_CBM_DefenseUp', 'AI_CV_DefenseUp'],
        wrap: [
            'AI_CBM_Immunity',
            'AI_CV_Trap',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
        'zap-cannon': [
            'AI_CBM_Immunity',
            'AI_TryToFaint_NotStrongest',
            'AI_TryToFaint_KO',
        ],
    },
};
