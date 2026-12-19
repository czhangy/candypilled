import SectionToggle from '@/components/run/SplitLocation/SectionToggle/SectionToggle';
import styles from './PanelGroupRow.module.scss';

type PanelGroupRowProps = {
    children: React.ReactNode;
    isCollapsed: boolean;
    onToggle: () => void;
};

const PanelGroupRow: React.FC<PanelGroupRowProps> = ({
    children,
    isCollapsed,
    onToggle,
}) => {
    // -------------------------------------------------------------------------
    // MARKUP
    // -------------------------------------------------------------------------

    return (
        <tr className={styles['group-row']}>
            <th colSpan={2}>
                <SectionToggle isCollapsed={isCollapsed} onToggle={onToggle}>
                    {children}
                </SectionToggle>
            </th>
        </tr>
    );
};

export default PanelGroupRow;
