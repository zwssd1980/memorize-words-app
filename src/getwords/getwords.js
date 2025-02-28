// 从网上抓取jlpt n1-n5单词数据,存到data下面
const axios = require('axios');
const fs = require('fs').promises;

async function fetchWordList(pageNum) {
    try {
        const formData = new FormData();
        formData.append('level', 1);
        formData.append('pageNum', pageNum);

        const response = await axios.post(`https://jastudy.net/jlptvocab.php`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        console.log(response.data);
        return response.data.list || [];
    } catch (error) {
        console.error(`Error fetching page ${pageNum}:`, error.message);
        return [];
    }
}

async function getAllWords() {
    const totalPages = 370;
    let allWords = [];

    console.log('开始获取单词数据...');

    for (let page = 1; page <= totalPages; page++) {
        console.log(`正在获取第 ${page}/${totalPages} 页...`);
        const words = await fetchWordList(page);
        allWords = allWords.concat(words);
        
        // 添加延迟以避免请求过快
        await new Promise(resolve => setTimeout(resolve, 1000));
    }

    console.log(`获取完成！共收集到 ${allWords.length} 个单词。`);
    return allWords;
}

async function saveToFile(words) {
    const outputPath = '../data/n1-words.json';
    const data = {
        totalCount: words.length,
        list: words
    };

    try {
        await fs.writeFile(outputPath, JSON.stringify(data, null, 2));
        console.log(`数据已保存到 ${outputPath}`);
    } catch (error) {
        console.error('保存文件时出错:', error.message);
    }
}

// 执行主程序
async function main() {
    const words = await getAllWords();
    await saveToFile(words);
}

main().catch(error => {
    console.error('程序执行出错:', error.message);
});