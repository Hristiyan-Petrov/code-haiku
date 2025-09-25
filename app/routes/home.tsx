// import type { Route } from "./+types/home";

import CodeInputForm from "~/components/CodeInputForm/CodeInputForm";
import HaikuDisplay from "~/components/HaikuDisplay/HaikuDisplay";
import { Header } from "~/components/Header/Header";
import styles from './home.module.css';

// export function meta({}: Route.MetaArgs) {
//   return [
//     { title: "New React Router App" },
//     { name: "description", content: "Welcome to React Router!" },
//   ];
// }

export default function Home() {
    return (
        <main className={styles.main}>
            <Header />
            <CodeInputForm />
            <HaikuDisplay />
        </main>
    );
}
