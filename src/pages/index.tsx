import Head from "next/head";
import { Geist, Geist_Mono } from "next/font/google";
import { useCallback, useState } from "react";
import styles from "@/styles/Home.module.css";
import { MathLiveField } from "@/components/MathLiveField";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const defaultLatex = "\\frac{1}{2}x^2";

export default function Home() {
  const [latex, setLatex] = useState(defaultLatex);
  const [submittedLatex, setSubmittedLatex] = useState("");

  const handleChange = useCallback((value: string) => {
    setLatex(value);
  }, []);

  const handleEnter = useCallback((value: string) => {
    setSubmittedLatex(value);
  }, []);

  const handleSubmitClick = useCallback(() => {
    setSubmittedLatex(latex);
  }, [latex]);

  return (
    <>
      <Head>
        <title>MathLive playground</title>
        <meta
          name="description"
          content="A MathLive-powered input in Next.js that reacts to Enter or Space"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className={`${styles.page} ${geistSans.variable} ${geistMono.variable}`}>
        <main className={styles.main}>
          <span className={styles.badge}>MathLive + Next.js</span>
          <h1 className={styles.title}>Interactive math input</h1>
          <p className={styles.lead}>
            Type LaTeX, then press Enter to capture the current value. Space will submit too, and
            the first Space you press simply inserts a single blank if you need one. You can also
            click the button if you prefer submitting manually.
          </p>
          <MathLiveField
            className={styles.mathfield}
            initialLatex={defaultLatex}
            onChange={handleChange}
            onEnter={handleEnter}
          />
          <div className={styles.actions}>
            <button className={styles.button} type="button" onClick={handleSubmitClick}>
              Submit with button
            </button>
            <span className={styles.hint}>
              Press Enter to submit instantly (Space works too—the first Space inserts one blank)
            </span>
          </div>
          <section className={styles.output}>
            <h2 className={styles.outputTitle}>Latest submitted LaTeX</h2>
            <code className={styles.outputValue}>
              {submittedLatex || "Press Enter or Space to capture the math input"}
            </code>
            <p className={styles.outputNote}>
              The value above is what gets sent to your app whenever Enter or Space (after inserting
              a single blank) is pressed in the MathLive field.
            </p>
          </section>
        </main>
      </div>
    </>
  );
}
