import {
  BellOutlined,
  DollarCircleOutlined,
  HomeOutlined,
  MailOutlined,
  ReadOutlined,
  SettingOutlined,
  ShoppingCartOutlined,
  ToolOutlined,
  UserOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Button, Image, Input, Menu, Space } from 'antd';
import { Header } from 'antd/es/layout/layout';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
const { Search } = Input;

type MenuItem = Required<MenuProps>['items'][number];
interface AppMenuItem {
  label: React.ReactNode;
  key: string;
  icon?: React.ReactNode;
  children?: AppMenuItem[];
  path?: string;
}

const items: AppMenuItem[] = [
  {
    label: 'Danh mục',
    key: 'DanhMuc',
    icon: <SettingOutlined />,
    children: [
      { label: 'Trang chủ', key: 'home', path: '/', icon: <HomeOutlined /> },
      {
        label: 'Nạp tiền',
        key: 'nap-tien',
        path: '/nap-tien',
        icon: <DollarCircleOutlined />,
      },
      {
        label: 'Mua acc',
        key: 'mua-acc',
        path: '/mua-acc',
        icon: <ShoppingCartOutlined />,
      },
      {
        label: 'Dịch vụ',
        key: 'dich-vu',
        path: '/dich-vu',
        icon: <ToolOutlined />,
      },
      {
        label: 'Tin tức',
        key: 'tin-tuc',
        path: '/tin-tuc',
        icon: <ReadOutlined />,
      },
    ],
  },
  {
    label: 'Đã xem',
    key: 'DaXem',
    icon: <MailOutlined />,
    path: '/da-xem',
  },
];

const PublicHeader = () => {
  const [current, setCurrent] = useState('');
  const router = useRouter();

  const onClick: MenuProps['onClick'] = (e) => {
    setCurrent(e.key);

    const findPath = (
      menuItems: AppMenuItem[],
      key: string
    ): string | undefined => {
      for (const item of menuItems) {
        if (item?.key === key && item.path) return item.path;
        if (item?.children) {
          const childPath = findPath(item.children, key);
          if (childPath) return childPath;
        }
      }
    };

    const path = findPath(items, e.key);
    if (path) router.push(path);
  };

  return (
    <Header
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 16,
      }}
    >
      <Image
        src="/images/logo.gif"
        alt="Logo"
        width={100}
        height={40}
        preview={false}
      />
      <Menu
        theme="light"
        mode="horizontal"
        selectedKeys={[current]}
        items={items as MenuProps['items']}
        style={{ flex: 2, minWidth: 0 }}
        onClick={onClick}
      />
      <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
        <Search placeholder="Tìm kiếm" enterButton />
      </div>
      <Space>
        <Button type="primary" icon={<DollarCircleOutlined />}>
          Nạp tiền
        </Button>
        <Button type="default" icon={<BellOutlined />}></Button>
        <Button type="default" icon={<UserOutlined />}></Button>
      </Space>
    </Header>
  );
};

export default PublicHeader;
