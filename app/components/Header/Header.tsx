import styles from './Header.module.css';

export function Header() {
    return (
        <header className={styles.header}>
            <h1 className={styles.title}>Code Haiku</h1>
            <p className={styles.subtitle}>
                Paste your code. Find its soul.
            </p>
        </header>
    );
};