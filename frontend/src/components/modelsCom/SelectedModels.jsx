import React, { useContext } from 'react';
import { ModelContext } from './ModelContext';

const SelectedModels = () => {
    const { selectedArticles, removeArticle } = useContext(ModelContext);

    return (
        <div>
            <h3>Выбранные артикулы:</h3>
            {selectedArticles.map(article => (
                <div key={article}>
                    {article}
                    <button onClick={() => removeArticle(article)}>Удалить</button>
                </div>
            ))}
        </div>
    );
}

export default SelectedModels;
