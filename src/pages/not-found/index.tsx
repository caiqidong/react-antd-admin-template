import { Button, Result } from 'antd';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <Result
      extra={
        <Button type="primary">
          <Link to="/home">{t('common.backToHome')}</Link>
        </Button>
      }
      status="404"
      subTitle={t('route.404')}
      title="404"
    />
  );
}
