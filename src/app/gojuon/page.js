"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { IconButton } from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import styles from './page.module.css';

const GOJUON = [
  [['あア', 'a'], ['いイ', 'i'], ['うウ', 'u'], ['えエ', 'e'], ['おオ', 'o']],
  [['かカ', 'ka'], ['きキ', 'ki'], ['くク', 'ku'], ['けケ', 'ke'], ['こコ', 'ko']],
  [['さサ', 'sa'], ['しシ', 'shi'], ['すス', 'su'], ['せセ', 'se'], ['そソ', 'so']],
  [['たタ', 'ta'], ['ちチ', 'chi'], ['つツ', 'tsu'], ['てテ', 'te'], ['とト', 'to']],
  [['なナ', 'na'], ['にニ', 'ni'], ['ぬヌ', 'nu'], ['ねネ', 'ne'], ['のノ', 'no']],
  [['はハ', 'ha'], ['ひヒ', 'hi'], ['ふフ', 'fu'], ['へヘ', 'he'], ['ほホ', 'ho']],
  [['まマ', 'ma'], ['みミ', 'mi'], ['むム', 'mu'], ['めメ', 'me'], ['もモ', 'mo']],
  [['やヤ', 'ya'], ['', ''], ['ゆユ', 'yu'], ['', ''], ['よヨ', 'yo']],
  [['らラ', 'ra'], ['りリ', 'ri'], ['るル', 'ru'], ['れレ', 're'], ['ろロ', 'ro']],
  [['わワ', 'wa'], ['', ''], ['', ''], ['をヲ', 'o'], ['んン', 'n']]
];

export default function GojuonPage() {
  const router = useRouter();

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <IconButton onClick={() => router.back()} className={styles.backButton}>
          <ArrowBack />
        </IconButton>
        <h1 className={styles.title}>五十音図</h1>
      </div>
      <div className={styles.content}>
        <div className={styles.table}>
          {GOJUON.map((row, rowIndex) => (
            <div key={rowIndex} className={styles.row}>
              {row.map((chars, charIndex) => (
                <div key={charIndex} className={styles.cell}>
                  {chars[0] && (
                    <>
                      <div className={styles.kana}>{chars[0]}</div>
                      <div className={styles.romaji}>{chars[1]}</div>
                    </>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}