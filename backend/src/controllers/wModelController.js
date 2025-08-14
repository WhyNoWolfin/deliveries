const { getModelsByBrand } = require('@models/workingModels');
const { sortModelsByCategory }= require('@utils/sortModels');

exports.getModelsByBrand = async (req, res) => {
    try {
        const { platform, brand } = req.body;
        if (!platform || !brand) {
            res.status(400).json({ message: `Параметры неопознаны: platform = ${platform} и barnd = ${brand}` })
        }

        const models = await getModelsByBrand(platform, brand);
        if (!models) {
            res.status(404).json({ message: `Не найдено ни одной модели по платформе ${platform} и ${brand}`})
        }

        const sortModels = await sortModelsByCategory(brand, models);
        res.status(200).json(sortModels);
    } catch (error) {
        res.status(500).json({ error: error.message }); 
    }
}