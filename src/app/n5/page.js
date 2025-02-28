import styles from "./page.module.css";
import Link from "next/link";

export default function N5WordList() {
  const n5WordsData = require("../../data/n5-words.json");
  const words = n5WordsData.words;

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.header}>
          <Link href="/" className={styles.backLink}>
            返回首页
          </Link>
          <h1 className={styles.title}>N5 单词列表</h1>
        </div>
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>序号</th>
                <th>单词</th>
                <th>假名</th>
                <th>罗马音</th>
                <th>词性</th>
                <th>含义</th>
              </tr>
            </thead>
            <tbody>
              {words.map((word) => (
                <tr key={word.id}>
                  <td>{word.id}</td>
                  <td>{word.word}</td>
                  <td>{word.kana}</td>
                  <td>{word.romaji}</td>
                  <td>{word.pos}</td>
                  <td>{word.translation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}