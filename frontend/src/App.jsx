import React, { useState, useEffect } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Header from './components/headerCom/Header';
import axios from 'axios';
import './App.css';
import { IconButton, Tooltip } from '@mui/material';
import { Visibility as VisibilityIcon } from '@mui/icons-material';
import { ModelProvider } from './components/modelsCom/ModelContext';
import SelectedModels from './components/modelsCom/SelectedModels';
import Models from './components/modelsCom/Models';

function App() {
  const [hideHead, setHideHead] = useState(false);
  const [hideModels, setHideModels] = useState(false);
  const [themeMode, setThemeMode] = useState('light');
  const [modelSorting, setModelSorting] = useState('name');

  const theme = createTheme({
    palette: { mode: themeMode },
  });

  return (
    <ModelProvider>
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
              themeMode={themeMode}
              setThemeMode={setThemeMode}
              modelSorting={modelSorting}
              setModelSorting={setModelSorting}
            />
          )}

          {/* Рендерим Models только если hideModels === false */}
          {!hideModels && <Models />}
          <SelectedModels />
        </div>
      </ThemeProvider>
    </ModelProvider>
  );
}

export default App;