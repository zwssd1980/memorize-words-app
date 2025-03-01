const fs = require('fs');
const path = require('path');

// 读取N1单词数据文件并写入新文件
function reorderN1WordsId() {
    try {
        // 读取文件内容
        const inputFilePath = path.join(__dirname, '../data/n5-words.json');
        const outputFilePath = path.join(__dirname, '../data/n5-words-sorted.json');
        const data = JSON.parse(fs.readFileSync(inputFilePath, 'utf8'));

        // 重新排序ID
        const updatedList = data.list.map((word, index) => ({
            ...word,
            id: String(index + 1) // 将ID转换为字符串以保持与原格式一致
        }));

        // 创建新的数据对象，保持原有结构
        const updatedData = {
            totalCount: updatedList.length,
            list: updatedList
        };

        // 将更新后的数据写入新文件
        fs.writeFileSync(outputFilePath, JSON.stringify(updatedData, null, 2), 'utf8');
        console.log('N1单词ID重新排序完成！新文件已保存为：n1-words-sorted.json');
    } catch (error) {
        console.error('重新排序过程中发生错误：', error);
    }
}

function main() {
    reorderN1WordsId();
}

main();