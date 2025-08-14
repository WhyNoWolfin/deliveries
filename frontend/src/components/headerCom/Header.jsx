import { useState, useContext } from 'react';
import { ModelContext } from '../modelsCom/ModelContext';
import {
  AppBar,
  Toolbar,
  IconButton,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Box,
  Tooltip,
  Drawer,
  FormControlLabel,
  Switch,
  Radio,
  RadioGroup
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Settings as SettingsIcon,
  // Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const Header = ({
  hideHead, 
  setHideHead, 
  hideModels, 
  setHideModels,
  themeMode,
  setThemeMode,
  modelSorting,
  setModelSorting
}) => {
  const { brand, setBrand, brands } = useContext(ModelContext);
  const navigate = useNavigate();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [associationsOpen, setAssociationsOpen] = useState(false);

  const handleBack = () => {
    navigate(-1);
  };

  const handleBrandChange = (event) => {
    setBrand(event.target.value);
  };

  const handleThemeChange = (event) => {
    setThemeMode(event.target.checked ? 'dark' : 'light');
  };

  const handleSortingChange = (event) => {
    setModelSorting(event.target.value);
  };

  return (
    <AppBar position="static">
      <Toolbar>
        {/* Кнопка скрыть голову */}
        <Tooltip title={hideHead ? "Показать голову" : "Скрыть голову"}>
          <IconButton
            color="inherit"
            onClick={() => setHideHead(true)} // всегда true, скрываем Header
          >
            <VisibilityOffIcon />
          </IconButton>
        </Tooltip>

        {/* Кнопка скрыть модели */}
        <Tooltip title={hideModels ? "Показать модели" : "Скрыть модели"}>
          <Button
            color="inherit"
            onClick={() => setHideModels(!hideModels)}
            sx={{ ml: 1 }}
          >
            {hideModels ? "Показать модели" : "Скрыть модели"}
          </Button>
        </Tooltip>

        {/* Выпадающий список брендов */}
        <FormControl sx={{ minWidth: 120, mx: 2 }} size="small">
          <InputLabel id="brand-select-label">Бренд</InputLabel>
          <Select
            labelId="brand-select-label"
            value={brand || ''}
            label="Бренд"
            onChange={handleBrandChange}
          >
            <MenuItem value="">
              <em>Выберите бренд</em>
            </MenuItem>
            {brands.map((brandObj) => (
              <MenuItem key={brandObj.brand_id} value={brandObj.brand}>
                {brandObj.brand}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Вывод бренда большими буквами */}
        <Box sx={{ mx: 2, fontWeight: 'bold', fontSize: 18 }}>
          {brand && brands.find(b => b.brand_id === brand)?.brand?.toUpperCase()}
        </Box>

        {/* Кнопка назад */}
        <Tooltip title="Назад">
          <IconButton
            color="inherit"
            onClick={handleBack}
            sx={{ ml: 'auto' }}
          >
            <ArrowBackIcon />
          </IconButton>
        </Tooltip>

        {/* Настройки */}
        <Tooltip title="Настройки">
          <IconButton
            color="inherit"
            onClick={() => setSettingsOpen(true)}
          >
            <SettingsIcon />
          </IconButton>
        </Tooltip>
      </Toolbar>

      {/* Drawer настроек */}
      <Drawer
        anchor="right"
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      >
        <Box sx={{ width: 300, p: 2 }}>
          <h2>Настройки</h2>

          {/* Тема */}
          <FormControlLabel
            control={
              <Switch
                checked={themeMode === 'dark'}
                onChange={handleThemeChange}
              />
            }
            label="Темная тема"
          />

          {/* Сортировка моделей */}
          <Box sx={{ mt: 2 }}>
            <InputLabel>Сортировка моделей</InputLabel>
            <RadioGroup
              value={modelSorting}
              onChange={handleSortingChange}
            >
              <FormControlLabel value="name" control={<Radio />} label="По имени" />
              <FormControlLabel value="date" control={<Radio />} label="По дате" />
              <FormControlLabel value="popularity" control={<Radio />} label="По популярности" />
            </RadioGroup>
          </Box>

          {/* Настройка ассоциаций */}
          <Box sx={{ mt: 2 }}>
            <Button
              variant="outlined"
              onClick={() => {
                setSettingsOpen(false);
                setAssociationsOpen(true);
              }}
            >
              Настройка ассоциаций
            </Button>
          </Box>
        </Box>
      </Drawer>

      {/* Drawer ассоциаций */}
      <Drawer
        anchor="right"
        open={associationsOpen}
        onClose={() => setAssociationsOpen(false)}
      >
        <Box sx={{ width: 300, p: 2 }}>
          <h2>Настройка ассоциаций</h2>
          <p>Контент для настройки ассоциаций</p>
          <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
            <Button onClick={() => setAssociationsOpen(false)}>Закрыть</Button>
            <Button variant="contained" onClick={() => setAssociationsOpen(false)}>
              Сохранить
            </Button>
          </Box>
        </Box>
      </Drawer>
    </AppBar>
  );
};

export default Header;