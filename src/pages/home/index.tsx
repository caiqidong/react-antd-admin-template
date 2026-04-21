import { Card, Col, Row, Space, Statistic, Typography } from 'antd';
import { useTranslation } from 'react-i18next';

import { getUserDisplayName, getUserInfo } from '../../features/auth/shared';

const { Text, Title } = Typography;

export default function HomePage() {
	const { t } = useTranslation();

	const userName = getUserDisplayName(getUserInfo()) || 'Admin';

	return (
		<Space direction="vertical" size={16} style={{ width: '100%' }}>
			<Card>
				<Title level={4} style={{ marginBottom: 4 }}>
					{t('route.(base)_home')}
				</Title>
				<Text>{t('page.home.greeting', { userName })}</Text>
			</Card>

			<Row gutter={[16, 16]}>
				<Col lg={6} md={12} sm={12} xs={24}>
					<Card>
						<Statistic title={t('page.home.visitCount')} value={12890} />
					</Card>
				</Col>
				<Col lg={6} md={12} sm={12} xs={24}>
					<Card>
						<Statistic title={t('page.home.downloadCount')} value={3250} />
					</Card>
				</Col>
				<Col lg={6} md={12} sm={12} xs={24}>
					<Card>
						<Statistic title={t('page.home.registerCount')} value={640} />
					</Card>
				</Col>
				<Col lg={6} md={12} sm={12} xs={24}>
					<Card>
						<Statistic title={t('page.home.projectCount')} value={28} />
					</Card>
				</Col>
			</Row>
		</Space>
	);
}

