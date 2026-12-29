import React from 'react';

import 'asharyu-design-token/index.css';
import 'asharyu-design-web/styles.css';
import 'asharyu-design-token/themes.css';
import './appearance/themes.css';
import './features/aiCommand/showcase.css';

import PageRoutes from './pages';
import { I18nProvider } from './i18n/I18nContext';

const App: React.FC = () => {
  return (
    <I18nProvider>
      <PageRoutes />
    </I18nProvider>
  );
};

export default App;
