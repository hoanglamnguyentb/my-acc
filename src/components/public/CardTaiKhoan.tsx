import { formatNumber } from '@/utils/formatUtils';
import { Card, Image, Tag } from 'antd';
import React from 'react';

const CardTaiKhoan = () => {
  return (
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
        <div className="text-base font-semibold text-orange-600 truncate">
          #UEU1824918
        </div>
        <div className="text-gray-500">Skin Súng: Súng Vip</div>
        <div className="text-gray-500">Thẻ Vô Cực: Không</div>
        <div className="text-gray-500">Đăng Ký: Gmail</div>
        <div className="text-gray-500">Mức Rank: Đồngl</div>
        <div className="text-blue-500 font-bold">
          {formatNumber(20000)}
          <sup>đ</sup>
        </div>
        <div>
          <span className="line-through mr-2">
            {formatNumber(20000)}
            <sup>đ</sup>{' '}
          </span>
          <Tag bordered={false} color="#f473b9">
            -50%
          </Tag>
        </div>
      </div>
    </Card>
  );
};

export default CardTaiKhoan;
