"use client";

import styles from "./page.module.css";
import Link from "next/link";
import {
  Pagination,
  Divider,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Tooltip,
} from "@mui/material";
import React, { useEffect } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";

export default function WordList() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const level = pathname.split("/")[1];
  // console.log(level)
  const wordsData = require(`../../data/${level}.json`);
  // console.log(wordsData)
  const initialPage = parseInt(searchParams.get("page")) || 1;
  const [page, setPage] = React.useState(initialPage);
  const [wordsPerPage, setWordsPerPage] = React.useState(
    parseInt(localStorage.getItem("wordsPerPage")) || 100
  );
  const words = wordsData.list || [];
  const totalPages = Math.ceil(words.length / wordsPerPage);

  useEffect(() => {
    // 保存当前浏览位置和每页显示数量到本地存储
    localStorage.setItem("lastVisitedLevel", level);
    localStorage.setItem("lastVisitedPage", page.toString());
    localStorage.setItem("wordsPerPage", wordsPerPage.toString());
  }, [level, page, wordsPerPage]);

  const handlePageChange = (event, value) => {
    setPage(value);
    router.push(`${pathname}?page=${value}`);
  };

  const handleWordsPerPageChange = (event) => {
    const newWordsPerPage = event.target.value;
    setWordsPerPage(newWordsPerPage);
    setPage(1);
    router.push(`${pathname}?page=1`);
  };

  const currentWords = words.slice(
    (page - 1) * wordsPerPage,
    page * wordsPerPage
  );

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.header}>
          <Link
            href="/"
            className={styles.backLink}
            onClick={() => {
              localStorage.removeItem("lastVisitedLevel");
              localStorage.removeItem("lastVisitedPage");
            }}
          >
            返回首页
          </Link>
          <h1 className={styles.title}>{level.toUpperCase()} 单词列表</h1>
        </div>
        <div className={styles.controls}>
          <FormControl size="small" className={styles.wordsPerPageSelect}>
            <InputLabel>每页显示</InputLabel>
            <Select
              value={wordsPerPage}
              label="每页显示"
              onChange={handleWordsPerPageChange}
            >
              <MenuItem value={50}>50个</MenuItem>
              <MenuItem value={100}>100个</MenuItem>
              <MenuItem value={200}>200个</MenuItem>
            </Select>
          </FormControl>
        </div>
        <div className={styles.tableContainer}>
          <TableContainer component={Paper}>
            <Table>
              <TableBody>
                {currentWords.map((word) => (
                  <React.Fragment key={word.id}>
                    <TableRow
                      hover
                      onClick={() => router.push(`/${level}/${word.id}`)}                      
                      sx={{ cursor: "pointer" }}
                    >
                      <TableCell sx={{ padding: "2px" }}>{word.id}</TableCell>
                      <TableCell sx={{ padding: "2px" }}>
                      <Tooltip title={word.translation} placement="top">
                          <Typography
                            sx={{
                              maxWidth: "100%",
                              display: "block",
                              whiteSpace: "normal",
                              wordBreak: "break-word"
                            }}
                          >
                        <strong>{word.word}</strong>
                        </Typography>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                    <TableRow
                      hover
                      onClick={() => router.push(`/${level}/${word.id}`)}                      
                      sx={{
                        cursor: "pointer",
                        backgroundColor: "rgba(0, 0, 0, 0.02)",
                      }}
                    >
                      <TableCell colSpan={2} sx={{ padding: "2px" }}>
                        <Tooltip title={word.translation} placement="top">
                          <Typography
                            sx={{
                              maxWidth: "100%",
                              display: "block",
                              whiteSpace: "normal",
                              wordBreak: "break-word"
                            }}
                          >
                            {word.translation}
                          </Typography>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell colSpan={2} sx={{ padding: 0 }}>
                        <Divider sx={{ height: "2px", backgroundColor: "#1976d2" }} />
                      </TableCell>
                    </TableRow>
                  </React.Fragment>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <div className={styles.pagination}>
            <Pagination
              count={totalPages}
              page={page}
              onChange={handlePageChange}
              color="primary"
              size="large"
              siblingCount={1}
              boundaryCount={1}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
