const fs = require('fs');
const axios = require('axios');
const path = require('path');

// 读取 JSON 文件
const jsonPath = path.join(__dirname, '../src/data/n2-words.json');
const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

// 延迟函数，避免请求过快
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

// 翻译函数
async function translateToEnglish(text) {
  try {
    const response = await axios.get('https://api.mymemory.translated.net/get', {
      params: {
        q: text,
        langpair: 'ja|en'
      }
    });
    return response.data.responseData.translatedText;
  } catch (error) {
    console.error(`翻译出错: ${text}`, error.message);
    return '';
  }
}

// 主函数
async function addEnglishTranslations() {
  console.log('开始添加英文翻译...');
  
  for (let i = 0; i < data.list.length; i++) {
    const word = data.list[i];
    if (!word.english) {  // 如果还没有英文翻译
      try {
        console.log(`正在翻译 (${i + 1}/${data.list.length}): ${word.word}`);
        word.english = await translateToEnglish(word.word);
        
        // 每次翻译后等待 1 秒，避免请求过快
        await delay(1000);
        
        // 每翻译 10 个词就保存一次文件，避免意外丢失
        if ((i + 1) % 10 === 0) {
          fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2));
          console.log('已保存当前进度...');
        }
      } catch (error) {
        console.error(`处理词条时出错: ${word.word}`, error);
      }
    }
  }

  // 最后保存完整文件
  fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2));
  console.log('英文翻译添加完成！');
}

// 运行脚本
addEnglishTranslations();