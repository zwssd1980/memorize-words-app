"use client";

import { useParams, useRouter } from 'next/navigation';
import styles from './page.module.css';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { IconButton, Card, CardContent } from '@mui/material';
import { ArrowBack, NavigateBefore, NavigateNext } from '@mui/icons-material';

export default function WordDetail() {
  const params = useParams();
  const router = useRouter();
  const [word, setWord] = useState(null);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const [touchMove, setTouchMove] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [swipeDirection, setSwipeDirection] = useState(null);
  const wordsData = require(`../../../data/${params.level}-words.json`);
  const words = wordsData.list || [];

  useEffect(() => {
    const currentWord = words.find(w => w.id === params.id);
    setWord(currentWord);
  }, [params.id, words]);

  const handleTouchStart = (e) => {
    if (isAnimating) return;
    setTouchStart(e.touches[0].clientX);
    setTouchMove(e.touches[0].clientX);
    setSwipeDirection(null);
  };

  const handleTouchMove = (e) => {
    if (isAnimating) return;
    setTouchMove(e.touches[0].clientX);
    setTouchEnd(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd || isAnimating) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
    const currentIndex = words.findIndex(w => w.id === params.id);

    if (isLeftSwipe && currentIndex < words.length - 1) {
      setIsAnimating(true);
      setSwipeDirection('left');
      setTimeout(() => {
        router.push(`/${params.level}/${words[currentIndex + 1].id}`);
        setIsAnimating(false);
        const wordCard = document.querySelector(`.${styles.wordCard}`);
        if (wordCard) {
          wordCard.classList.add(styles['entering-right']);
          setTimeout(() => {
            wordCard.classList.remove(styles['entering-right']);
          }, 300);
        }
      }, 300);
    } else if (isRightSwipe && currentIndex > 0) {
      setIsAnimating(true);
      setSwipeDirection('right');
      setTimeout(() => {
        router.push(`/${params.level}/${words[currentIndex - 1].id}`);
        setIsAnimating(false);
        const wordCard = document.querySelector(`.${styles.wordCard}`);
        if (wordCard) {
          wordCard.classList.add(styles['entering-left']);
          setTimeout(() => {
            wordCard.classList.remove(styles['entering-left']);
          }, 300);
        }
      }, 300);
    } else {
      setSwipeDirection('reset');
      setTimeout(() => {
        setSwipeDirection(null);
      }, 300);
    }

    setTouchStart(null);
    setTouchEnd(null);
    setTouchMove(null);
  };

  const getCardStyle = () => {
    if (!touchStart || !touchMove) return {};
    const distance = touchMove - touchStart;
    return {
      transform: `translateX(${distance}px)`,
      transition: isAnimating ? 'transform 0.3s ease-out' : 'none'
    };
  };

  const navigateToWord = (direction) => {
    const currentIndex = words.findIndex(w => w.id === params.id);
    if (direction === 'next' && currentIndex < words.length - 1) {
      router.push(`/${params.level}/${words[currentIndex + 1].id}`);
    }
    if (direction === 'prev' && currentIndex > 0) {
      router.push(`/${params.level}/${words[currentIndex - 1].id}`);
    }
  };

  if (!word) return null;

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.header}>
          <Link href={`/${params.level}`} className={styles.backLink}>
            <ArrowBack /> 返回列表
          </Link>
          <h1 className={styles.title}>单词详情</h1>
        </div>
        <Card 
          className={`${styles.wordCard} ${isAnimating ? (swipeDirection === 'left' ? styles.slideLeft : swipeDirection === 'right' ? styles.slideRight : styles.slideReset) : ''}`}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          style={getCardStyle()}
          elevation={3}
        >
          <CardContent>
            <div className={styles.wordContent}>
              <div className={styles.wordItem}>
                <label>序号</label>
                <span className={styles.wordText}>{words.findIndex(w => w.id === params.id) + 1}</span>
              </div>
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
                color="primary"
              >
                <NavigateBefore />
              </IconButton>
              <IconButton 
                onClick={() => navigateToWord('next')}
                disabled={words.findIndex(w => w.id === params.id) === words.length - 1}
                color="primary"
              >
                <NavigateNext />
              </IconButton>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}