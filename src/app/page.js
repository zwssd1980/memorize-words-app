"use client";

import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const levels = [
    { id: "n5", name: "N5 单词", description: "基础入门级日语单词" },
    { id: "n4", name: "N4 单词", description: "初级日语单词" },
    { id: "n3", name: "N3 单词", description: "中级日语单词" },
    { id: "n2", name: "N2 单词", description: "中高级日语单词" },
    { id: "n1", name: "N1 单词", description: "高级日语单词" },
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
