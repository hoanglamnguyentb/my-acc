import { formatCurrency, formatNumber } from '@/utils/formatUtils';
import { ArrowRightOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { Avatar, Button, Card, Divider, Image, Tag } from 'antd';
import Meta from 'antd/es/card/Meta';
import React from 'react';

const TinTuc = () => {
  return (
    <>
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-orange-600 font-bold text-2xl flex items-center gap-2">
          <span role="img" aria-label="news">
            📰
          </span>
          TIN TỨC
        </h2>
        <div className="text-right">
          <Button color="default" variant="link" icon={<ArrowRightOutlined />}>
            Xem thêm
          </Button>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {/* Card 1 */}
        <Card
          hoverable
          cover={
            <div className="p-3 pb-0">
              <Image
                preview={false}
                draggable={false}
                alt="example"
                src="https://os.alipayobjects.com/rmsportal/QBnOOoLaAfKPirc.png"
                className="rounded-lg aspect-video object-cover"
              />
            </div>
          }
        >
          <div>
            <div className="text-md font-semibold text-orange-600 line-clamp-2 text-base">
              Chào mừng đến với Shopacc79 – Thế giới tài khoản game uy tín và
              chất lượng!
            </div>
            <div>
              <ClockCircleOutlined />{' '}
              <span>{new Date().toLocaleString('vi-VN')}</span>
            </div>
          </div>
        </Card>
      </div>
      <Divider></Divider>
    </>
  );
};

export default TinTuc;
