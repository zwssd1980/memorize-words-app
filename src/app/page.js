import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  const levels = [
    { id: "n5", name: "N5 单词", description: "基础入门级日语单词" },
    { id: "n4", name: "N4 单词", description: "初级日语单词" },
    { id: "n3", name: "N3 单词", description: "中级日语单词" },
    { id: "n2", name: "N2 单词", description: "中高级日语单词" },
    { id: "n1", name: "N1 单词", description: "高级日语单词" },
  ];

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1 className={styles.title}>日语单词学习</h1>
        <div className={styles.grid}>
          {levels.map((level) => (
            <Link href={`/${level.id}`} key={level.id}>
              <div className={styles.card}>
                <h2>{level.name}</h2>
                <p>{level.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
