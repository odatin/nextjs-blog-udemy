'use client';
import Image from "next/image";
import { usePathname } from 'next/navigation';
import styles from "./components/layout.module.css";
import utilStyles from "./styles/utils.module.css";
import "./globals.css";
import Link from "next/link";



export const siteTitle = "next.js blog";

const name = "taku";

export default function Layout({ children }) {
  const pathname = usePathname();
  const home = pathname === '/';  // トップページのみ true
  return (
    <html lang="js">
      <body className={styles.container}>
      <header className={styles.header}>
        {home ? (
          <>
          <Image
              className={`${styles.headerHomeImage} ${utilStyles.borderCircle}`}
              src="/profile.png"
              alt="profile"
              width={100}
              height={100}
              priority
            />
            <h1 className={utilStyles.heading2Xl}>{name}</h1> 
          </>
        ): (
          <>
            <Image
              className={`${styles.headerImage} ${utilStyles.borderCircle}`}
              src="/profile.png"
              alt="profile"
              width={100}
              height={100}
              priority
            />
            <h1 className={utilStyles.heading2Xl}>{name}</h1> 
          </>
        )}
      </header>
        <main>{children}</main>
        {!home && (
          <div>
            <Link href="/">ホームへ戻る</Link>
          </div>
        )}
      </body>
    </html>
  );
}