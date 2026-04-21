import { ConfigProvider } from 'antd';
import { useTranslation } from 'react-i18next';

import { antdLocales } from './locales/antd';
import { RouterProvider } from '@/components/providers/RouterProvider';

const App = () => {
  const { i18n } = useTranslation();
  const lang = (i18n.language as App.I18n.LangType) || 'zh-CN';

  return (
    <ConfigProvider locale={antdLocales[lang]}>
      <RouterProvider />
    </ConfigProvider>
  );
};

export default App;