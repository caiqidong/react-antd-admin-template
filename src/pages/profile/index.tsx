import { Card, Descriptions, Typography } from 'antd';
import { useTranslation } from 'react-i18next';

import { getUserInfo } from '../../features/auth/shared';

const { Title } = Typography;

export default function ProfilePage() {
  const { t } = useTranslation();
  const userInfo = getUserInfo();

  return (
    <Card>
      <Title level={4}>{t('common.userCenter')}</Title>
      <Descriptions column={1}>
        <Descriptions.Item label="ID">{userInfo.id || '-'}</Descriptions.Item>
        <Descriptions.Item label={t('page.manage.user.userName')}>{userInfo.username || '-'}</Descriptions.Item>
        <Descriptions.Item label={t('page.manage.user.nickName')}>{userInfo.nickname || '-'}</Descriptions.Item>
        <Descriptions.Item label={t('page.manage.user.userEmail')}>{userInfo.email || '-'}</Descriptions.Item>
        <Descriptions.Item label={t('page.manage.user.userPhone')}>{userInfo.phone || '-'}</Descriptions.Item>
      </Descriptions>
    </Card>
  );
}
