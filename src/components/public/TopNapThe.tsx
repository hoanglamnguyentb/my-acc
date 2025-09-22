import { formatCurrency } from '@/utils/formatUtils';
import { StarOutlined } from '@ant-design/icons';
import { Button, List } from 'antd';
import React from 'react';

const data = [
  {
    title: (
      <>
        <div className="flex justify-between">
          <span className="font-semibold">1</span>
          <span className="font-normal">
            {formatCurrency(5000000)} <sup>đ</sup>
          </span>
        </div>
      </>
    ),
  },
  {
    title: '****mhai',
  },
  {
    title: '****46206768...',
  },
  {
    title: '****65661306...',
  },
  {
    title: '****65661306...',
  },
];

const TopNapThe = () => {
  return (
    <div className="md:col-span-1 bg-white shadow-md rounded-lg p-5">
      <h2 className="font-bold text-center mb-4 text-lg">
        ⭐ TOP NẠP THẺ THÁNG 9
      </h2>
      <List
        itemLayout="horizontal"
        dataSource={data}
        renderItem={(item, index) => (
          <List.Item>
            <List.Item.Meta
              avatar={<StarOutlined className="text-red-500" />}
              title={item.title}
            />
          </List.Item>
        )}
      />
      <Button block type="primary">
        Nạp thẻ ngay
      </Button>
    </div>
  );
};

export default TopNapThe;
