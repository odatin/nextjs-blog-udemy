import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";
import utilStyles from "./styles/utils.module.css";
import { getPostsData } from "../lib/post.js";

export default async function Home() {
  const allPostsData = getPostsData();

  return (
    <div>
    <section>
      <p className={utilStyles.headingMd}>試しに変更してみる。<br />layout.jsファイルは自動で読まれる</p>
    </section>
    <section className={`${utilStyles.headingMd} ${utilStyles.padding1px}`}>
    <h2>セクションのタイトル</h2>
    <div className={styles.grid}>
      {allPostsData.map(({id, title, date, thumbnail}) => (
        <article key={id}>
          <Link href={`/posts/${id}`}>
            <Image
            className={styles.thumbnailImage}
            src={`${thumbnail}`}
            alt="1つめのサムネイル"
            width={1160}
            height={800}
            priority
            />
          </Link>
          <Link href={`/posts/${id}`}
           className={utilStyles.boldText}>
            {title}
          </Link><br/>
          <small className={utilStyles.lightText}>{date}</small>
        </article>
      ))}
    </div>
    </section>
    </div>
  );
}
