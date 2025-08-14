const { createExcelFile } = require('@utils/excel/excelUtils');

function createOrdersExcel(orderData) {
    const headers = [
        { 'баркод': 'баркод', 'количество': 'количество', 'артикул': 'артикул'}
    ]

    const formattedData = orderData.map(item => ({
        'баркод': String(item.barcode),
        'количество': Number(item.count),
        'артикул': `${item.article} (${item.size})`
    }))

    return createExcelFile([...headers, ...formattedData], 'Заказ')
}

function createBindingExcel(orderData) {
    const headers = [{
        'баркод товара': 'баркод товара',
        'кол-во товаров': 'кол-во товаров',
        'шк короба': 'шк короба',
        'артикул': 'артикул'
    }]

    orderData.forEach(element => {
        
    });
}

module.exports = { createOrdersExcel }