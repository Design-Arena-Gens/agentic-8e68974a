import Link from "next/link";
import styles from "./page.module.css";

type Greeting = {
  heading: string;
  subheading: string;
  actions: { label: string; href: string }[];
};

const greeting: Greeting = {
  heading: "Hi there!",
  subheading: "Welcome to your freshly bootstrapped Next.js experience.",
  actions: [
    {
      label: "Visit Next.js Docs",
      href: "https://nextjs.org/docs"
    },
    {
      label: "Deploy to Vercel",
      href: "https://vercel.com/new"
    }
  ]
};

export default function HomePage() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <h1>{greeting.heading}</h1>
        <p>{greeting.subheading}</p>
        <div className={styles.actions}>
          {greeting.actions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className={styles.action}
              target="_blank"
              rel="noreferrer"
            >
              {action.label}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
