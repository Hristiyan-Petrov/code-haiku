import styles from './HaikuDisplay.module.css';

interface HaikuDisplayProps {
    haiku: string | null;
    error: string | null;
};

export default function HaikuDisplay({ haiku, error }: HaikuDisplayProps) {
    const placeholderText = `Elements stand in line, \nA quiet, ordered function, \nChaos now is calm.`;

    const content = haiku ? (
        <pre className={styles.haikuText}>{haiku}</pre>
    ) : error ? (
        <p className={styles.errorText}>{error}</p>
    ) : (
        <p className={styles.placeholderText}>{placeholderText}</p>
    )

    return (
        <div className={styles.container}>
            {content}
        </div>
    );
};