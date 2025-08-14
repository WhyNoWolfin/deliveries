const { dataBase } = require('@config/dataBase');

async function getModelsByBrand(platform, brand) {
    try {
         const sql = `
            SELECT 
                m.model_id,
                a.article,
                s.size,
                m.pair,
                m.category
            FROM models m
                JOIN articles a ON a.article_id = m.article_id
                JOIN sizes s ON s.size_id = m.size_id
                JOIN platforms p ON p.platform_id = m.platform_id
                JOIN brands b ON b.brand_id = m.brand_id
            WHERE m.is_deleted = 0
                AND LOWER(p.platform) = LOWER(?) 
                AND LOWER(b.brand) = LOWER(?)
            ORDER BY m.category, a.article, s.size
            `;
            const [models] = await dataBase.execute(sql, [platform, brand]);
            return models;
    } catch (error) {
        console.error(`Ошибка при получении данных для бренда ${brand} на платформу ${platform}:`, error.message)
        throw error.message
    }
}

module.exports = { getModelsByBrand }