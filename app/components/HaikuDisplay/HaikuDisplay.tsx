import styles from './HaikuDisplay.module.css';

export default function HaikuDisplay() {
    const haiku = `Elements stand in line, \nA quiet, ordered function, \nChaos now is calm.`;

    return (
        <div className={styles.container}>
            <pre className={styles.haikuText}>
                {haiku}
            </pre>
        </div>
    );
};