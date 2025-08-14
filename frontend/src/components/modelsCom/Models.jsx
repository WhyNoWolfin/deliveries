import React, { useState, useMemo, useContext } from 'react';
import { ModelContext } from './ModelContext';
import {
  Card,
  CardContent,
  Typography,
  Checkbox,
  FormControlLabel,
  IconButton,
  Box,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Grid,
  Collapse
} from '@mui/material';
import { ExpandLess, ExpandMore } from '@mui/icons-material';

const Models = () => {
  const { models, selectArticle, selectedArticles } = useContext(ModelContext);

  const [collapsedCategories, setCollapsedCategories] = useState({});
  const [categorySort, setCategorySort] = useState({});

  // Преобразование данных в нужный формат и сортировка
  const sortedCategories = useMemo(() => {
    if (!models || !models.categories) return [];

    return models.categories.map(cat => {
      // Преобразуем articles в формат models
      let categoryModels = [];
      cat.articles.forEach(article => {
        article.sizes.forEach(size => {
          categoryModels.push({
            id: size.model_id,
            article: article.article,
            size: size.size
          });
        });
      });

      // Применяем сортировку для категории
      const sortType = categorySort[cat.name];
      if (sortType === 'name') {
        categoryModels.sort((a, b) => a.name.localeCompare(b.name));
      } else if (sortType === 'sku') {
        categoryModels.sort((a, b) => a.sku.localeCompare(b.sku));
      }

      return {
        category: cat.name,
        models: categoryModels
      };
    });
  }, [models, categorySort]);

  // Обработка сворачивания/разворачивания категорий
  const toggleCategoryCollapse = (category) => {
    setCollapsedCategories((prev) => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

  if (!models || !models.categories) {
    return <Box sx={{ p: 2 }}><Typography>Нет данных для отображения</Typography></Box>;
  }

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>Модели бренда {models.brand}</Typography>
      <Grid container spacing={2}>
        {sortedCategories.map((cat) => (
          <Grid item xs={12} md={6} lg={4} key={cat.category}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flex: '1 1 auto' }}>
                {/* Заголовок категории */}
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant="h6">{cat.category}</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    {/* Сортировка внутри категории */}
                    <FormControl size="small" sx={{ minWidth: 90 }}>
                      <InputLabel>Сорт.</InputLabel>
                      <Select
                        value={categorySort[cat.category] || ''}
                        label="Сорт."
                        onChange={(e) =>
                          setCategorySort((prev) => ({
                            ...prev,
                            [cat.category]: e.target.value
                          }))
                        }
                      >
                        <MenuItem value="">Нет</MenuItem>
                        <MenuItem value="name">По имени</MenuItem>
                        <MenuItem value="sku">По артикулу</MenuItem>
                      </Select>
                    </FormControl>

                    {/* Кнопка сворачивания */}
                    <IconButton
                      size="small"
                      onClick={() => toggleCategoryCollapse(cat.category)}
                    >
                      {collapsedCategories[cat.category] ? <ExpandMore /> : <ExpandLess />}
                    </IconButton>
                  </Box>
                </Box>

                {/* Список моделей с анимацией сворачивания */}
                <Collapse in={!collapsedCategories[cat.category]}>
                  <Box sx={{ mt: 1 }}>
                    {cat.models.map((model) => (
                      <FormControlLabel
                        key={model.id}
                        control={
                          <Checkbox
                            checked={selectedArticles.includes(model.article)}
                            onChange={() => selectArticle(model.article)}
                          />
                        }
                        label={`${model.article}`}
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          width: '100%',
                          m: 0,
                          '& .MuiFormControlLabel-label': {
                            overflow: 'hidden',
                            textOverflow: 'ellipsis'
                          }
                        }}
                      />
                    ))}
                  </Box>
                </Collapse>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Models;