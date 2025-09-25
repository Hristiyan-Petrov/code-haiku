import { Form } from "react-router";
import styles from './CodeInputForm.module.css';

export default function CodeInputForm() {
    return (
        <Form method="post" className={styles.form}>
            <div className={styles.inputGroup}>
                <textarea
                    name="code"
                    required
                    rows={8}
                    className={styles.textarea}
                    placeholder="Hello, World!"
                />
                {/* <div className={styles.focusRing}>
                </div> */}

            </div>
            <div className={styles.buttonContainer}>
                <button type="submit" className={styles.button}>
                    Find your Haiku
                </button>
            </div>
        </Form>
    );
};