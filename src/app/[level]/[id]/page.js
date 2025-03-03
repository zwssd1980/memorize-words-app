"use client";

import { useParams, useRouter } from 'next/navigation';
import styles from './page.module.css';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { IconButton, Card, CardContent } from '@mui/material';
import { ArrowBack, NavigateBefore, NavigateNext, VolumeUp } from '@mui/icons-material';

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
  const currentPage = Math.ceil((words.findIndex(w => w.id === params.id) + 1) / 100);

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
          <button onClick={() => router.push(`/${params.level}?page=${currentPage}`)} className={styles.backLink}>
            <ArrowBack /> 返回
          </button>
          <h1 className={styles.title}>单词详情</h1>
          <button onClick={() => router.push('/gojuon')} className={styles.gojuonButton}>
            五十音
          </button>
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
                <span className={styles.wordText} 
                    onClick={() => {
                      const apiKey = 'bf6accdc7c8a46c7b2707c0f36fa5792';
                      const url = `https://api.voicerss.org/?key=${apiKey}&hl=ja-jp&src=${encodeURIComponent(word.kana)}&r=-3`;
                      const audio = new Audio(url);
                      audio.play();
                    }}>
                  {word.word}
                  <IconButton
                    size="small"
                    color="primary"
                    sx={{ ml: 1 }}
                  >
                    <VolumeUp />
                  </IconButton>
                </span>
              </div>
              <div className={styles.wordItem}>
                <span>{word.kana}[{word.pos}]</span>
              </div>
              <div className={styles.wordItem}>
                <span>{word.romaji}</span>
              </div>
              <div className={styles.wordItem}>
                <span>{word.translation}</span>
              </div>
              <div className={styles.wordItem}
                onClick={() => {
                  const apiKey = 'bf6accdc7c8a46c7b2707c0f36fa5792';
                  const url = `https://api.voicerss.org/?key=${apiKey}&hl=en-us&src=${encodeURIComponent(word.english)}&r=-3`;
                  const audio = new Audio(url);
                  audio.play();
                }}
                >
                <span>{word.english}
                <IconButton
                    size="small"
                    color="primary"
                    sx={{ ml: 1 }}
                  >
                    <VolumeUp />
                  </IconButton>
                  </span>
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
            <div className={`${styles.wordNumber} ${(words.findIndex(w => w.id === params.id) + 1) % 100 === 0 ? styles.hundredthNumber : (words.findIndex(w => w.id === params.id) + 1) % 10 === 0 ? styles.tenthNumber : ''}`}>
              {words.findIndex(w => w.id === params.id) + 1}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}