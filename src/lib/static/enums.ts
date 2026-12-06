export enum EncounterMethod {
    Binoculars = 'binoculars',
    Cave = 'cave',
    DevonScope = 'devon-scope',
    Egg = 'egg',
    FeebasTile = 'feebas-tile',
    Fossil = 'fossil',
    Gift = 'gift',
    GoodRod = 'good-rod',
    Grass = 'grass',
    HoneyTree = 'honey-tree',
    OldRod = 'old-rod',
    PokeRadar = 'poke-radar',
    RockSmash = 'rock-smash',
    Sand = 'sand',
    Starter = 'starter',
    Static = 'static',
    SuperRod = 'super-rod',
    Surf = 'surf',
    Trade = 'trade',
    Walking = 'walking',
}

// Gen 3 trainer AI scripts, stored by name because the bit order differs
// between Ruby/Sapphire and Emerald. DoubleBattle is not in trainer data:
// Emerald adds it to every double battle.
export enum Gen3AiFlag {
    CheckBadMove = 'Check Bad Move',
    CheckViability = 'Check Viability',
    DoubleBattle = 'Double Battle',
    HpAware = 'HP Aware',
    PreferBatonPass = 'Prefer Baton Pass',
    PreferPowerExtremes = 'Prefer Power Extremes',
    Risky = 'Risky',
    SetupFirstTurn = 'Setup First Turn',
    TryToFaint = 'Try To Faint',
    TrySunnyDayStart = 'Try Sunny Day Start',
}

// Gen 4 trainer AI scripts. TagStrategy is not in trainer data: the game
// adds it to every double battle.
export enum Gen4AiFlag {
    Basic = 'Basic',
    BatonPass = 'Baton Pass',
    CheckHp = 'Check HP',
    EvalAttack = 'Eval Attack',
    Expert = 'Expert',
    Harassment = 'Harassment',
    PrioritizeExtremes = 'Prioritize Extremes',
    Risky = 'Risky',
    SetupFirstTurn = 'Setup First Turn',
    TagStrategy = 'Tag Strategy',
    Weather = 'Weather',
}

export enum BattleMetadata {
    BackToBack = 'Back To Back',
    Boss = 'Boss',
    Choice = 'Choice',
    Double = 'Double',
    Gauntlet = 'Gauntlet',
    // Derived by BattleHelpers.getMetadata from the placed Battle's `gender`,
    // never authored in BattleData.metadata.
    GenderBased = 'Gender Based',
    Miniboss = 'Miniboss',
    Optional = 'Optional',
    Random = 'Random',
    Required = 'Required',
    // Derived by BattleHelpers.getMetadata from the teams' starter
    // conditions, never authored in BattleData.metadata.
    StarterBased = 'Starter Based',
    Tag = 'Tag',
    TrueDouble = 'True Double',
}

export enum FieldCondition {
    // Fog that can't be cleared with Defog, as opposed to Fog — they share
    // an icon, but only Fog gets the tooltip noting it's removable.
    DeepFog = 'Deep Fog',
    Fog = 'Fog',
    Hail = 'Hail',
    Rain = 'Rain',
    Sandstorm = 'Sandstorm',
    Sun = 'Sun',
}

export enum ItemCategory {
    Berry = 'Berries',
    Consumable = 'Consumables',
    EvolutionItem = 'Evolution Items',
    HeldItem = 'Held Items',
    KeyItem = 'Key Items',
    PokeBall = 'Poké Balls',
    TmHm = 'TMs/HMs',
}

export enum PokemonStatus {
    Alive = 'Alive',
    Dead = 'Dead',
}

export enum PokemonType {
    Bug = 'bug',
    Dark = 'dark',
    Dragon = 'dragon',
    Electric = 'electric',
    Fairy = 'fairy',
    Fighting = 'fighting',
    Fire = 'fire',
    Flying = 'flying',
    Ghost = 'ghost',
    Grass = 'grass',
    Ground = 'ground',
    Ice = 'ice',
    Normal = 'normal',
    Poison = 'poison',
    Psychic = 'psychic',
    Rock = 'rock',
    Steel = 'steel',
    Water = 'water',
}

export enum Nature {
    Adamant = 'Adamant',
    Bashful = 'Bashful',
    Bold = 'Bold',
    Brave = 'Brave',
    Calm = 'Calm',
    Careful = 'Careful',
    Docile = 'Docile',
    Gentle = 'Gentle',
    Hardy = 'Hardy',
    Hasty = 'Hasty',
    Impish = 'Impish',
    Jolly = 'Jolly',
    Lax = 'Lax',
    Lonely = 'Lonely',
    Mild = 'Mild',
    Modest = 'Modest',
    Naive = 'Naive',
    Naughty = 'Naughty',
    Quiet = 'Quiet',
    Quirky = 'Quirky',
    Rash = 'Rash',
    Relaxed = 'Relaxed',
    Sassy = 'Sassy',
    Serious = 'Serious',
    Timid = 'Timid',
    // Assigned to Pokémon (e.g. starters) whose actual nature hasn't been
    // determined yet.
    Unknown = 'Unknown',
}

export enum GrowthRate {
    Erratic = 'erratic',
    Fast = 'fast',
    Fluctuating = 'fluctuating',
    MediumFast = 'medium-fast',
    MediumSlow = 'medium-slow',
    Slow = 'slow',
}

// A game's PokeAPI version-group slug (Game.version), used to resolve
// which of a Pokémon's per-version-group learnsets applies. Add a member
// here when onboarding a new game/variant group.
export enum GameVersionGroup {
    DiamondPearl = 'diamond-pearl',
    Platinum = 'platinum',
    HeartGoldSoulSilver = 'heartgold-soulsilver',
    RenegadePlatinum = 'renegade-platinum',
    RubySapphire = 'ruby-sapphire',
    Emerald = 'emerald',
}

// Every playable game's display name, kept as a plain enum (rather than
// reading Game.name off GAMES in games.ts) so consumers that only need to
// know which games exist don't eagerly pull in every game's full Game
// object, which embeds its entire battles/encounters data. Add an entry
// here whenever a new game is added to GAMES.
export enum GameName {
    Ruby = 'Ruby',
    Sapphire = 'Sapphire',
    Diamond = 'Diamond',
    Pearl = 'Pearl',
    Platinum = 'Platinum',
    RenegadePlatinum = 'Renegade Platinum',
    Emerald = 'Emerald',
}

// The public/badges/<folder>/ a game's gym-badge icons are served from.
export enum BadgeAssetFolder {
    Sinnoh = 'sinnoh',
    RubySapphire = 'ruby-sapphire',
    Emerald = 'emerald',
}

// The public/trainers/<folder>/ a game's trainer battle sprites are served
// from.
export enum TrainerAssetFolder {
    DiamondPearl = 'diamond-pearl',
    Platinum = 'platinum',
    RubySapphire = 'ruby-sapphire',
    Emerald = 'emerald',
}

// Where a map autoscrolls to on load, lower priority than a selected
// battle marker (which always wins once one exists).
export enum MapAnchor {
    Center = 'center',
    Top = 'top',
    Bottom = 'bottom',
    Left = 'left',
    Right = 'right',
    TopLeft = 'top-left',
    TopRight = 'top-right',
    BottomLeft = 'bottom-left',
    BottomRight = 'bottom-right',
}
