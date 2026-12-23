type GameCheckConfig = {
    // Folder under src/lib/data/ holding this game's locations/ directory.
    dataFolder: string;
    // Locations that intentionally have no met-table entry (the met index
    // doesn't cover gyms, Elite Four rooms, or the champion's room).
    unmappedLocations: string[];
    // False skips every check for a game still being onboarded.
    isEnabled: boolean;
};

const HOENN_UNMAPPED_LOCATIONS = [
    'Dewford Gym',
    "Drake's Room",
    'Fortree Gym',
    "Glacia's Room",
    'Lavaridge Gym',
    'Mauville Gym',
    'Mossdeep Gym',
    'Petalburg Gym',
    "Phoebe's Room",
    'Rustboro Gym',
    "Sidney's Room",
    'Sootopolis Gym',
    "Steven's Room",
    'Trick House',
];

const SINNOH_UNMAPPED_LOCATIONS = [
    "Aaron's Room",
    "Bertha's Room",
    'Canalave Gym',
    "Cynthia's Room",
    'Eterna Gym',
    "Flint's Room",
    'Hearthome Gym',
    "Lucian's Room",
    'Oreburgh Gym',
    'Pastoria Gym',
    'Snowpoint Gym',
    'Sunyshore Gym',
    'Veilstone Gym',
];

// The Team Galactic Eterna Building's met index (122) debuted in Platinum,
// so a Diamond or Pearl save can never carry it.
const DIAMOND_PEARL_UNMAPPED_LOCATIONS = [
    ...SINNOH_UNMAPPED_LOCATIONS,
    'Team Galactic Eterna Building',
];

// Platinum's met index has no entry for the Grand Lake hotel lobby or the
// Spring Path.
const PLATINUM_UNMAPPED_LOCATIONS = [
    ...SINNOH_UNMAPPED_LOCATIONS,
    'Grand Lake',
    'Spring Path',
];

// Renegade Platinum's met index has no Spring Path entry.
const RENEGADE_PLATINUM_UNMAPPED_LOCATIONS = [
    ...SINNOH_UNMAPPED_LOCATIONS,
    'Spring Path',
];

// FireRed and LeafGreen's region map sections don't cover gyms or the
// Elite Four and Champion rooms.
const KANTO_UNMAPPED_LOCATIONS = [
    'Cerulean Gym',
    'Celadon Gym',
    'Cinnabar Gym',
    "Agatha's Room",
    "Blue's Room",
    "Bruno's Room",
    'Fuchsia Gym',
    "Lance's Room",
    "Lorelei's Room",
    'Pewter Gym',
    'Saffron Gym',
    'Vermilion Gym',
    'Viridian Gym',
];

// Every registered game needs an entry here, keyed by Game.name.
export const GAME_CHECK_CONFIGS: Record<string, GameCheckConfig> = {
    Ruby: {
        dataFolder: 'ruby-sapphire',
        unmappedLocations: HOENN_UNMAPPED_LOCATIONS,
        isEnabled: true,
    },
    Sapphire: {
        dataFolder: 'ruby-sapphire',
        unmappedLocations: HOENN_UNMAPPED_LOCATIONS,
        isEnabled: true,
    },
    Emerald: {
        dataFolder: 'emerald',
        unmappedLocations: [
            'Dewford Gym',
            "Drake's Room",
            'Fortree Gym',
            "Glacia's Room",
            'Lavaridge Gym',
            'Mauville Gym',
            'Mossdeep Gym',
            'Petalburg Gym',
            "Phoebe's Room",
            'Rustboro Gym',
            "Sidney's Room",
            'Sootopolis Gym',
            'Trick House',
            "Wallace's Room",
        ],
        isEnabled: true,
    },
    Diamond: {
        dataFolder: 'diamond-pearl',
        unmappedLocations: DIAMOND_PEARL_UNMAPPED_LOCATIONS,
        isEnabled: true,
    },
    Pearl: {
        dataFolder: 'diamond-pearl',
        unmappedLocations: DIAMOND_PEARL_UNMAPPED_LOCATIONS,
        isEnabled: true,
    },
    Platinum: {
        dataFolder: 'platinum',
        unmappedLocations: PLATINUM_UNMAPPED_LOCATIONS,
        isEnabled: true,
    },
    'Renegade Platinum': {
        dataFolder: 'renegade-platinum',
        unmappedLocations: RENEGADE_PLATINUM_UNMAPPED_LOCATIONS,
        isEnabled: true,
    },
    FireRed: {
        dataFolder: 'frlg',
        unmappedLocations: KANTO_UNMAPPED_LOCATIONS,
        isEnabled: false,
    },
    LeafGreen: {
        dataFolder: 'frlg',
        unmappedLocations: KANTO_UNMAPPED_LOCATIONS,
        isEnabled: false,
    },
};
