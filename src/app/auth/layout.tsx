'use client';
import React from 'react';
import styled from '@emotion/styled';
import { ConfigProvider } from 'antd';
import locale from 'antd/locale/vi_VN';

const AuthContainer = styled.div(() => ({
  height: '100vh',
}));

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ConfigProvider
      locale={locale}
      theme={{
        token: {
          colorPrimary: '#ce1127',
          fontFamily: `var(--font-inter), system-ui`,
        },
      }}
    >
      <AuthContainer>{children}</AuthContainer>
    </ConfigProvider>
  );
}
