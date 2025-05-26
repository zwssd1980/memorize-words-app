const fs = require('fs');

// 读取文件内容
const inputText = fs.readFileSync('5000englishwords.txt', 'utf8');

// 转换函数
function convertToJson(inputText) {
    const lines = inputText.trim().split('\n');
    const result = [];

    for (let i = 0; i < lines.length; i += 3) {
        const id = (result.length + 1).toString(); // 自增 ID
        const word = lines[i + 1] ? lines[i + 1].trim() : '';
        const translation = lines[i + 2] ? lines[i + 2].trim() : '';
        const entry = {
            id: id,
            word: word,
            translation: translation,
        };
        result.push(entry);
    }

    return result;
}

// 将 JSON 数据分批次保存到文件
function saveJsonInBatches(data, batchSize) {
    const totalBatches = Math.ceil(data.length / batchSize);

    for (let i = 0; i < totalBatches; i++) {
        const start = i * batchSize;
        const end = start + batchSize;
        const batch = data.slice(start, end);

        const fileName = `output_${i + 1}.json`;
        fs.writeFileSync(fileName, JSON.stringify(batch, null, 2));
        console.log(`Saved ${fileName}`);
    }
}

// 转换并保存结果
const outputJson = convertToJson(inputText);
saveJsonInBatches(outputJson, 1000);
