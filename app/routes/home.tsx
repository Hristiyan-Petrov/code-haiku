import CodeInputForm from "~/components/CodeInputForm/CodeInputForm";
import HaikuDisplay from "~/components/HaikuDisplay/HaikuDisplay";
import { Header } from "~/components/Header/Header";
import styles from './home.module.css';
import { GoogleGenerativeAI } from "@google/generative-ai";
import { useActionData, useNavigation, type ActionFunctionArgs } from "react-router";
import { useEffect, useState } from "react";
import LoadingIndicator from "~/components/LoadingIndicator/LoadingIndicator";

const json = (dataObj: any, statusObj?: ResponseInit) => new Response(
    JSON.stringify(dataObj),
    { ...statusObj, headers: { 'Content-Type': 'application/json' } }
);

export async function action({ request }: ActionFunctionArgs) {
    // 1. Get form data
    const formData = await request.formData();
    const code = formData.get('code');

    // 2. Basic validation
    if (!code || typeof code !== 'string' || code.trim().length === 0) {
        return json(
            { error: 'Please provide a real code snippet.' },
            { status: 400 }
        );
    }

    // 3. Initialize api key
    if (!process.env.GEMINI_API_KEY) {
        console.error('Gemini API key is not valid.')
        return json(
            { error: 'Server configuration error.' },
            { status: 500 }
        );
    }
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    //  4. Create the  prompt
    const prompt = `
        You are a Japanese haiku master. Analyze this code snippet and write a short,
        elegant haiku in the 5-7-5 syllable format about its function, purpose, or essence.
        Do not mention code, functions, or variables directly. Be poetic and metaphorical. 
        The haiku must be written in English.

        Code Snippet:
        \`\`\`
        ${code}
        \`\`\`
    `;

    // 5. Call Gemini
    return model.generateContent(prompt)
        .then(result => {
            const haiku = result.response.text().trim();

            if (!haiku) {
                throw new Error('Haiku generation failed.');
            }

            return json(
                { haiku },
                { status: 200 }
            );
        })
        .catch(error => {
            console.error('AI request failed: ' + error);
            return json(
                { error: "Sorry, I couldn't find the poetry in that. Please try again." },
                { status: 500 }
            )
        })
};


export default function Home() {
    type ActionData = {
        haiku?: string,
        error?: string
    };

    const actionData = useActionData<ActionData>();
    const navigation = useNavigation();

    const isLoading = navigation.state === 'submitting';

    const [haiku, setHaiku] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (isLoading) {
            setHaiku(null);
            setError(null);
        }

        if (!isLoading && actionData) {
            setHaiku(actionData.haiku ?? null);
            setError(actionData.error ?? null);
        }
    }, [isLoading, actionData]);

    return (
        <div className={styles.container}>
            <main className={styles.contentWrapper}>
                <Header />
                <CodeInputForm isLoading={isLoading} />

                {isLoading 
                ? <LoadingIndicator />
                : <HaikuDisplay haiku={haiku} error={error} />
                }

            </main>
        </div>
    );
}
