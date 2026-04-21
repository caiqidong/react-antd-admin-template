import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import App from './App';
import { setDayjsLocale } from './locales/dayjs';
import { setupI18n } from './locales';
import 'antd/dist/reset.css';

async function bootstrap() {
  await setupI18n();
  setDayjsLocale();

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

bootstrap();
