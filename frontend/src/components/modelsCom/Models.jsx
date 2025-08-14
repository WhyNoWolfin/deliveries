import React, { useState, useMemo } from 'react';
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

const Models = ({ data, globalSort }) => {
  data = [
    {
      "category": "Кроссовки",
      "models": [
        { "id": 1, "name": "AirMax", "sku": "AX123" },
        { "id": 2, "name": "RunnerPro", "sku": "RP456" }
      ]
    },
    {
      "category": "Ботинки",
      "models": [
        { "id": 3, "name": "WinterBoot", "sku": "WB789" }
      ]
    }
  ]

  const [collapsedCategories, setCollapsedCategories] = useState({});
  const [selectedModels, setSelectedModels] = useState({});
  const [categorySort, setCategorySort] = useState({});

  // Обработка клика по чекбоксу модели
  const toggleModelSelection = (modelId) => {
    setSelectedModels((prev) => ({
      ...prev,
      [modelId]: !prev[modelId]
    }));
  };

  // Обработка сворачивания/разворачивания категорий
  const toggleCategoryCollapse = (category) => {
    setCollapsedCategories((prev) => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

  // Функция сортировки моделей
  const sortModels = (models, sortType) => {
    switch (sortType) {
      case 'name':
        return [...models].sort((a, b) => a.name.localeCompare(b.name));
      case 'sku':
        return [...models].sort((a, b) => a.sku.localeCompare(b.sku));
      default:
        return models;
    }
  };

  // Применяем глобальную сортировку категорий
  const sortedCategories = useMemo(() => {
    if (globalSort === 'categoryName') {
      return [...data].sort((a, b) =>
        a.category.localeCompare(b.category)
      );
    }
    return data;
  }, [data, globalSort]);

  return (
    <Box sx={{ p: 2 }}>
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
                    {sortModels(cat.models, categorySort[cat.category]).map((model) => (
                      <FormControlLabel
                        key={model.id}
                        control={
                          <Checkbox
                            checked={!!selectedModels[model.id]}
                            onChange={() => toggleModelSelection(model.id)}
                          />
                        }
                        label={`${model.sku} — ${model.name}`}
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          width: '100%',
                          m: 0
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
