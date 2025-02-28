"use client";

import styles from "./page.module.css";
import Link from "next/link";
import { Pagination, Divider } from "@mui/material";
import React from "react";
import { useRouter, usePathname } from "next/navigation";

export default function WordList() {
  const router = useRouter();
  const pathname = usePathname();
  const level = pathname.split('/')[1];
  const wordsData = require(`../../data/${level}-words.json`);
  const [page, setPage] = React.useState(1);
  const wordsPerPage = 100;
  const words = wordsData.list || [];
  const totalPages = Math.ceil(words.length / wordsPerPage);

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  const currentWords = words.slice(
    (page - 1) * wordsPerPage,
    page * wordsPerPage
  );

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.header}>
          <Link href="/" className={styles.backLink}>
            返回首页
          </Link>
          <h1 className={styles.title}>{level.toUpperCase()} 单词列表</h1>
        </div>
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <tbody>
              {currentWords.map((word, index) => (
                <React.Fragment key={word.id}>
                  <tr>
                    <td onClick={() => router.push(`/${level}/${word.id}`)} style={{ cursor: 'pointer' }}>{word.id}</td>
                    <td onClick={() => router.push(`/${level}/${word.id}`)} style={{ cursor: 'pointer' }}>{word.word}</td>
                    <td onClick={() => router.push(`/${level}/${word.id}`)} style={{ cursor: 'pointer' }}>({word.kana})</td>
                    <td onClick={() => router.push(`/${level}/${word.id}`)} style={{ cursor: 'pointer' }}>({word.romaji})</td>
                    <td onClick={() => router.push(`/${level}/${word.id}`)} style={{ cursor: 'pointer' }}>{word.translation}</td>
                  </tr>
                  {index < currentWords.length - 1 && (
                    <tr>
                      <td colSpan={5} style={{ padding: 0 }}>
                        <Divider sx={{ borderColor: '#2196f3', borderBottomWidth: '2px' }} />
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
          <div className={styles.pagination}>
            <Pagination
              count={totalPages}
              page={page}
              onChange={handlePageChange}
              color="primary"
              size="large"
            />
          </div>
        </div>
      </main>
    </div>
  );
}