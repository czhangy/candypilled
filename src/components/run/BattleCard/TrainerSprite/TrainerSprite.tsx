import Image from 'next/image';
import { GameVersionGroup } from '@/lib/static/enums';
import { TrainerAppearance } from '@/lib/static/types';
import TrainerHelpers from '@/lib/utils/TrainerHelpers';
import styles from './TrainerSprite.module.scss';

type TrainerSpriteProps = {
    alt: string;
    position: 'top' | 'middle';
    trainer: TrainerAppearance;
    version: GameVersionGroup;
};

const TrainerSprite: React.FC<TrainerSpriteProps> = ({
    alt,
    position,
    trainer,
    version,
}) => {
    // -------------------------------------------------------------------------
    // CONSTANTS
    // -------------------------------------------------------------------------

    const SPRITE_SIZE = 96;

    // -------------------------------------------------------------------------
    // MARKUP
    // -------------------------------------------------------------------------

    return (
        <div
            className={[
                styles['trainer-sprite'],
                styles[`trainer-sprite--${position}`],
            ]
                .filter(Boolean)
                .join(' ')}
        >
            <div className={styles['trainer-sprite__image']}>
                <Image
                    alt={alt}
                    height={SPRITE_SIZE}
                    src={TrainerHelpers.getFrontSprite(trainer, version)}
                    width={SPRITE_SIZE}
                />
            </div>
        </div>
    );
};

export default TrainerSprite;
