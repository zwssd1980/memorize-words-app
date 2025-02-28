"use client";

import { useParams, useRouter } from 'next/navigation';
import styles from './page.module.css';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { IconButton } from '@mui/material';
import { ArrowBack, NavigateBefore, NavigateNext } from '@mui/icons-material';

export default function WordDetail() {
  const params = useParams();
  const router = useRouter();
  const [word, setWord] = useState(null);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const n5WordsData = require('../../../data/n5-words.json');
  const words = n5WordsData.list || [];

  useEffect(() => {
    const currentWord = words.find(w => w.id === params.id);
    setWord(currentWord);
  }, [params.id, words]);

  const handleTouchStart = (e) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    const currentIndex = words.findIndex(w => w.id === params.id);

    if (isLeftSwipe && currentIndex < words.length - 1) {
      router.push(`/n5/${words[currentIndex + 1].id}`);
    }
    if (isRightSwipe && currentIndex > 0) {
      router.push(`/n5/${words[currentIndex - 1].id}`);
    }

    setTouchStart(null);
    setTouchEnd(null);
  };

  const navigateToWord = (direction) => {
    const currentIndex = words.findIndex(w => w.id === params.id);
    if (direction === 'next' && currentIndex < words.length - 1) {
      router.push(`/n5/${words[currentIndex + 1].id}`);
    }
    if (direction === 'prev' && currentIndex > 0) {
      router.push(`/n5/${words[currentIndex - 1].id}`);
    }
  };

  if (!word) return null;

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.header}>
          <Link href="/n5" className={styles.backLink}>
            <ArrowBack /> 返回列表
          </Link>
          <h1 className={styles.title}>单词详情</h1>
        </div>
        <div 
          className={styles.wordCard}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className={styles.wordContent}>
            <div className={styles.wordItem}>
              <label>单词</label>
              <span className={styles.wordText}>{word.word}</span>
            </div>
            <div className={styles.wordItem}>
              <label>假名</label>
              <span>{word.kana}</span>
            </div>
            <div className={styles.wordItem}>
              <label>罗马音</label>
              <span>{word.romaji}</span>
            </div>
            <div className={styles.wordItem}>
              <label>词性</label>
              <span>{word.pos}</span>
            </div>
            <div className={styles.wordItem}>
              <label>含义</label>
              <span>{word.translation}</span>
            </div>
          </div>
          <div className={styles.navigation}>
            <IconButton 
              onClick={() => navigateToWord('prev')}
              disabled={words.findIndex(w => w.id === params.id) === 0}
            >
              <NavigateBefore />
            </IconButton>
            <IconButton 
              onClick={() => navigateToWord('next')}
              disabled={words.findIndex(w => w.id === params.id) === words.length - 1}
            >
              <NavigateNext />
            </IconButton>
          </div>
        </div>
      </main>
    </div>
  );
}