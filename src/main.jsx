import React from 'react';
import ReactDOM from 'react-dom/client';
import { migrateLegacyStorageKeys } from './lib/storageMigration';
import App from './App';
import './index.css';

migrateLegacyStorageKeys();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
