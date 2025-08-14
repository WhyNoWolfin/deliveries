
function sortModelsByCategory(brand, models) {
    if (!models?.length) return { brand: brand, categories: [] }
    
    const categoriesMap = Object.create(null);

    for (const modelObj of models) {
        const { model_id, article, size, pair, category } = modelObj
        let articlesMap = categoriesMap[category]
       
        if (!articlesMap) {
            articlesMap = Object.create(null);
            categoriesMap[category] = articlesMap
        }

        let sizes = articlesMap[article];
        if (!sizes) {
            sizes = [];
            articlesMap[article] = sizes
        }
        sizes.push({ model_id, size, pair });
    }

    const categories = [];

    for (const categoryName in categoriesMap) {
        const articles = []
        const articlesMap = categoriesMap[categoryName]
        
        for (const article in articlesMap) {
            const sizes = articlesMap[article]

            sizes.sort((a, b) => parseInt(a.size) - parseInt(b.size))

            articles.push({ article, sizes });
        }

        categories.push({ name: categoryName, articles })
    }

    return { brand, categories }
}

module.exports = { sortModelsByCategory }