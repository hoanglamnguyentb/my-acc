'use client';
import { lightTheme } from '@/constants/ThemeConstant';
import { Providers } from '@/store/providers';
import { ConfigProvider } from 'antd';
import viVN from 'antd/locale/vi_VN';
import React from 'react';
import 'antd/dist/reset.css';
import './globals.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, shrink-to-fit=no"
        />
        <title>{process.env.NEXT_PUBLIC_HEADER_TITLE}</title>
        <link rel="icon" type="image/x-icon" href="/images/favicon.png" />
      </head>
      <body className="dir-ltr">
        <div className="App min-h-screen">
          <Providers>
            <ConfigProvider theme={lightTheme} locale={viVN}>
              {children}
            </ConfigProvider>
          </Providers>
        </div>
      </body>
    </html>
  );
}
