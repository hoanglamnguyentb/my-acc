'use client';

import { Breadcrumb } from 'antd';
import React from 'react';

const PublicBreadcrumb = () => {
  return (
    <Breadcrumb items={[{ title: 'Trang chủ' }, { title: 'Shop account' }]} />
  );
};

export default PublicBreadcrumb;
