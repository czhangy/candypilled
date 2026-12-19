import { TRAINER_CLASSES } from '@/lib/data/trainer-classes';
import { GameVersionGroup } from '@/lib/static/enums';
import {
    TrainerAppearance,
    TrainerClassEntry,
    TrainerSprite,
} from '@/lib/static/types';

export default class TrainerHelpers {
    // -------------------------------------------------------------------------
    // PUBLIC
    // -------------------------------------------------------------------------

    /** trainerClass's display label in version's game combined with name, e.g. "Leader Roark". name is omitted if purely numeric (a disambiguator with no in-universe meaning, e.g. a Galactic Grunt's battle number). */
    static getDisplayName(
        trainerClass: string,
        name: string,
        version: GameVersionGroup
    ): string {
        const { displayName } = TrainerHelpers.getEntry(trainerClass, version);
        return /^\d+$/.test(name) ? displayName : `${displayName} ${name}`;
    }

    /** The battle front sprite path for trainer in version's game. */
    static getFrontSprite(
        trainer: TrainerAppearance,
        version: GameVersionGroup
    ): string {
        return TrainerHelpers.getSprite(trainer, version).front;
    }

    /** The back sprite path for trainer when shown as a tag partner in version's game. Throws if the class has no back sprite there. */
    static getBackSprite(
        trainer: TrainerAppearance,
        version: GameVersionGroup
    ): string {
        const { back } = TrainerHelpers.getSprite(trainer, version);
        if (!back) {
            throw new Error(`${trainer.trainerClass} has no back sprite`);
        }
        return back;
    }

    /** The overworld sprite path for trainer (a run's protagonist) in version's game. Throws if the class has no overworld sprite there. */
    static getOverworldSprite(
        trainer: TrainerAppearance,
        version: GameVersionGroup
    ): string {
        const { overworld } = TrainerHelpers.getSprite(trainer, version);
        if (!overworld) {
            throw new Error(`${trainer.trainerClass} has no overworld sprite`);
        }
        return overworld;
    }

    // -------------------------------------------------------------------------
    // PRIVATE
    // -------------------------------------------------------------------------

    private static getEntry(
        trainerClass: string,
        version: GameVersionGroup
    ): TrainerClassEntry {
        const entry = TRAINER_CLASSES[trainerClass][version];
        if (!entry) {
            throw new Error(`${trainerClass} has no entry for ${version}`);
        }
        return entry;
    }

    // The class's sprite for the trainer's gender, or its single `default`
    // look when the class isn't drawn differently by gender.
    private static getSprite(
        trainer: TrainerAppearance,
        version: GameVersionGroup
    ): TrainerSprite {
        const key = trainer.trainerGender ?? 'default';
        const sprite = TrainerHelpers.getEntry(trainer.trainerClass, version)
            .sprites[key];
        if (!sprite) {
            throw new Error(`${trainer.trainerClass} has no ${key} sprite`);
        }
        return sprite;
    }
}
