import React, { useState, useEffect } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Header from './components/headerCom/Header';
import axios from 'axios';
import './App.css';
import Models from './components/modelsCom/Models';
import { IconButton, Tooltip } from '@mui/material';
import { Visibility as VisibilityIcon } from '@mui/icons-material';

function App() {
  const [hideHead, setHideHead] = useState(false);
  const [hideModels, setHideModels] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState('');
  const [brands, setBrands] = useState([]);
  const [themeMode, setThemeMode] = useState('light');
  const [modelSorting, setModelSorting] = useState('name');

  const theme = createTheme({
    palette: { mode: themeMode },
  });

  useEffect(() => {
    const loadBrands = async () => {
      try {
        const response = await axios.get('http://localhost:8500/api/brands');
        setBrands(response.data);
      } catch (error) {
        console.error('Ошибка загрузки брендов:', error);
      }
    };
    loadBrands();
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className="App">
        {/* Если голова скрыта — показываем только кнопку для возврата */}
        {hideHead ? (
          <Tooltip title="Показать голову">
            <IconButton
              color="primary"
              onClick={() => setHideHead(false)}
              sx={{ m: 1 }}
            >
              <VisibilityIcon />
            </IconButton>
          </Tooltip>
        ) : (
          <Header
            hideHead={hideHead}
            setHideHead={setHideHead}
            hideModels={hideModels}
            setHideModels={setHideModels}
            selectedBrand={selectedBrand}
            setSelectedBrand={setSelectedBrand}
            brands={brands}
            themeMode={themeMode}
            setThemeMode={setThemeMode}
            modelSorting={modelSorting}
            setModelSorting={setModelSorting}
          />
        )}

        {/* Рендерим Models только если hideModels === false */}
        {!hideModels && <Models />}
      </div>
    </ThemeProvider>
  );
}

export default App;