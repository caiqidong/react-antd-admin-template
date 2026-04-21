import { LogoutOutlined, TranslationOutlined, UserOutlined } from '@ant-design/icons';
import { Button, Dropdown, Layout, Menu, Space, Typography } from 'antd';
import type { MenuProps } from 'antd';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';

import { globalConfig } from '../../config';
import { clearAuthStorage } from '../../features/auth/shared';
import { setLng } from '../../locales';
import { getUserDisplayName, getUserInfo } from '../../features/auth/shared';
import { resetAuth } from '../../store/authStore';

const { Header, Content, Sider } = Layout;
const { Text } = Typography;

export default function AppLayout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { i18n, t } = useTranslation();

  const user = getUserInfo();
  const userName = getUserDisplayName(user) || 'Admin';

  const selectedKeys = useMemo(() => [pathname], [pathname]);

  const navItems: MenuProps['items'] = [
    {
      key: '/home',
      label: <Link to="/home">{t('route.(base)_home')}</Link>
    },
    {
      key: '/profile',
      label: <Link to="/profile">{t('route.(base)_user-center')}</Link>
    }
  ];

  const userItems: MenuProps['items'] = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: t('common.userCenter'),
      onClick: () => navigate('/profile')
    },
    {
      key: 'logout',
      danger: true,
      icon: <LogoutOutlined />,
      label: t('common.logout'),
      onClick: () => {
        clearAuthStorage();
        resetAuth();
        navigate('/login', { replace: true });
      }
    }
  ];

  function toggleLang() {
    const nextLang = i18n.language === 'zh-CN' ? 'en-US' : 'zh-CN';
    setLng(nextLang);
    globalConfig.defaultLang = nextLang;
  }

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider breakpoint="lg" collapsedWidth={72}>
        <div style={{ color: '#fff', fontSize: 18, fontWeight: 700, padding: '16px 20px' }}>Admin</div>
        <Menu items={navItems} mode="inline" selectedKeys={selectedKeys} theme="dark" />
      </Sider>
      <Layout>
        <Header
          style={{
            alignItems: 'center',
            background: '#fff',
            borderBottom: '1px solid #f0f0f0',
            display: 'flex',
            justifyContent: 'space-between',
            padding: '0 20px'
          }}
        >
          <Text strong>{t('system.title')}</Text>
          <Space>
            <Button icon={<TranslationOutlined />} onClick={toggleLang} type="text">
              {i18n.language === 'zh-CN' ? 'EN' : '中'}
            </Button>
            <Dropdown menu={{ items: userItems }} trigger={['click']}>
              <Button type="text">{userName}</Button>
            </Dropdown>
          </Space>
        </Header>
        <Content style={{ background: '#f5f7fb', padding: 20 }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
