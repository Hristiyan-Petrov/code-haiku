import { Form } from "react-router";
import styles from './CodeInputForm.module.css';

interface CodeInputFormProps {
    isLoading: boolean;
};

export default function CodeInputForm({ isLoading }: CodeInputFormProps) {
    return (
        <Form method="post" className={styles.form}>
            <div className={styles.inputGroup}>
                <textarea
                    name="code"
                    required
                    rows={8}
                    className={styles.textarea}
                    placeholder="Hello, World!"
                    disabled={isLoading}
                    key={isLoading ? 'loading' : 'ready'}
                />
                {/* <div className={styles.focusRing}>
                </div> */}

            </div>
            <div className={styles.buttonContainer}>
                <button type="submit" className={styles.button} disabled={isLoading}>
                    {isLoading ? 'Finding the poetry...' : 'Find your haiku'}
                </button>
            </div>
        </Form>
    );
};