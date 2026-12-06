import styles from './PanelTable.module.scss';

type PanelTableProps = {
    children: React.ReactNode;
    label: string;
};

const PanelTable: React.FC<PanelTableProps> = ({ children, label }) => {
    // -------------------------------------------------------------------------
    // MARKUP
    // -------------------------------------------------------------------------

    return (
        <div className={styles['panel-table-wrapper']}>
            <div className={styles.header}>
                <span className={styles.label}>{label}</span>
            </div>
            <table className={styles['panel-table']}>{children}</table>
        </div>
    );
};

export default PanelTable;
