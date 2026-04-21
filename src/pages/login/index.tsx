import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { Button, Card, Form, Input, Space, Typography } from 'antd';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useSearchParams } from 'react-router-dom';

import { fetchGetUserInfo, fetchLogin } from '../../service/api/auth';
import { setToken } from '../../store/authStore';
import { localStg } from '../../utils/common/storage';

type LoginForm = Api.Auth.LoginParams;

const { Paragraph, Title } = Typography;

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { t } = useTranslation();

  async function onFinish(values: LoginForm) {
    setLoading(true);

    try {
      const tokenInfo = await fetchLogin(values);

      localStg.set('token', tokenInfo.token);
      localStg.set('refreshToken', tokenInfo.refreshToken);
      setToken(tokenInfo.token);

      try {
        const userInfo = await fetchGetUserInfo();
        localStg.set('userInfo', userInfo);
      } catch {
        // Ignore user info failures to keep the login flow available.
      }

      const redirect = searchParams.get('redirect');
      navigate(redirect || '/home', { replace: true });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        alignItems: 'center',
        background:
          'radial-gradient(circle at 15% 20%, rgba(45,108,223,.2), transparent 35%), radial-gradient(circle at 85% 0%, rgba(23,201,100,.18), transparent 42%), linear-gradient(120deg, #eef3ff 0%, #f7faf7 100%)',
        display: 'flex',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: 16
      }}
    >
      <Card style={{ maxWidth: 420, width: '100%' }}>
        <Space direction="vertical" size={4} style={{ marginBottom: 20, width: '100%' }}>
          <Title level={3} style={{ margin: 0 }}>
            {t('page.login.pwdLogin.title')}
          </Title>
          <Paragraph style={{ margin: 0 }}>{t('page.login.common.loginOrRegister')}</Paragraph>
        </Space>

        <Form<LoginForm> layout="vertical" onFinish={onFinish}>
          <Form.Item
            label={t('page.login.common.userNamePlaceholder')}
            name="username"
            rules={[{ required: true, message: t('form.userName.required') }]}
          >
            <Input allowClear placeholder={t('page.login.common.userNamePlaceholder')} prefix={<UserOutlined />} />
          </Form.Item>

          <Form.Item
            label={t('page.login.common.passwordPlaceholder')}
            name="password"
            rules={[{ required: true, message: t('form.pwd.required') }]}
          >
            <Input.Password placeholder={t('page.login.common.passwordPlaceholder')} prefix={<LockOutlined />} />
          </Form.Item>

          <Button block htmlType="submit" loading={loading} type="primary">
            {t('page.login.common.loginOrRegister')}
          </Button>
        </Form>
      </Card>
    </div>
  );
}
