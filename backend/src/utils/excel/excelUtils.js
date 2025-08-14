const xlsx = require('xlsx');

function createExcelFile(dataJson, bookName) {
    const workbook = xlsx.utils.book_new();
    const worksheet = xlsx.utils.json_to_sheet(dataJson);

    xlsx.utils.book_append_sheet(workbook, worksheet, bookName)

    return { workbook, worksheet }
}

module.exports = { createExcelFile }