"use client";

import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const levels = [
    { id: "1000", name: "第1000单词", description: "第1000单词" },
    { id: "2000", name: "第2000单词", description: "第2000单词" },
    { id: "3000", name: "第3000单词", description: "第3000单词" },
    { id: "4000", name: "第4000单词", description: "第4000单词" },
    { id: "5000", name: "第5000单词", description: "第5000单词" },
  ];

  useEffect(() => {
    // 检查本地存储中是否有上次的浏览位置
    const lastLevel = localStorage.getItem('lastVisitedLevel');
    const lastPage = localStorage.getItem('lastVisitedPage');
    
    // 如果有记录，自动导航到上次的位置
    if (lastLevel && lastPage) {
      router.push(`/${lastLevel}?page=${lastPage}`);
    }
  }, [router]);

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1 className={styles.title}>英语单词学习</h1>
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
