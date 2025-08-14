import React, { createContext, useState, useEffect } from 'react';

export const ModelContext = createContext();

export function ModelProvider({ children }) {
    const [brand, setBrand] = useState('');
    const [brands, setBrands] = useState([]);
    const [models, setModels] = useState([]);
    const [selectedArticles, setSelectedArticles] = useState([]);

    useEffect(() => {
        // Загрузка брендов один раз
        fetch('http://localhost:8500/api/brands')
            .then(res => res.json())
            .then(data => setBrands(data));
    }, []);
    
    useEffect(() => {
        const fetchModels = async () => {
            if (brand) {
                try {
                    const response = await fetch('http://localhost:7000/api/models', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            brand: brand,
                            platform: 'Wildberies'
                        })
                    });
                    const data = await response.json();
                    setModels(data);
                    setSelectedArticles([]); // сбрасываем выбранные артикулы при смене бренда
                } catch (error) {
                    console.error('Error fetching models:', error);
                }
            }
        };

        fetchModels();
    }, [brand]);

    const selectArticle = (article) => {
        setSelectedArticles(prev =>
            prev.includes(article) ? prev : [...prev, article]
        );
    };

    const removeArticle = (article) => {
        setSelectedArticles(prev => prev.filter(a => a !== article));
    };

    return (
        <ModelContext.Provider value={{
            brand,
            setBrand,
            brands,
            models,
            selectedArticles,
            selectArticle,
            removeArticle
        }}>
            {children}
        </ModelContext.Provider>
    );
}
