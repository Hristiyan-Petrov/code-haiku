import { useState } from 'react';
import styles from './HaikuDisplay.module.css';
import { CheckIcon } from '../icons/CheckIcon';
import { CopyIcon } from '../icons/CopyIcon';

interface HaikuDisplayProps {
    haiku: string | null;
    error: string | null;
};

export default function HaikuDisplay({ haiku, error }: HaikuDisplayProps) {
    const [isCopied, setIsCopied] = useState(false);

    const handleCopyClick = () => {
        if (haiku) {
            navigator.clipboard.writeText(haiku);
            setIsCopied(true);
            setTimeout(() => {
                setIsCopied(false);
            }, 2000);
        }
    };

    // Use dynamic key to trigger rerenders when haiku changes for our CSS animation
    const containerKey = haiku ? 'haiku' : error ? 'error' : 'placeholder';

    const placeholderText = `Elements stand in line, \nA quiet, ordered function, \nChaos now is calm.`;

    const content = haiku ? (
        <>
            <pre className={styles.haikuText}>{haiku}</pre>
            <button className={styles.copyButton} onClick={handleCopyClick}>
                {isCopied
                    ?
                    <div className={styles.copyWrapper}>
                        <p>Copied</p>
                        <CheckIcon />
                    </div>
                    :
                    <div className={styles.copyWrapper}>
                        <p>Copy</p>
                        <CopyIcon />
                    </div>
                }
            </button>
        </>
    ) : error ? (
        <p className={styles.errorText}>{error}</p>
    ) : (
        <p className={styles.placeholderText}>{placeholderText}</p>
    )

    return (
        <div key={containerKey} className={styles.container}>
            {content}
        </div>
    );
};