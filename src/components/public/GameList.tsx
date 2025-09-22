import { formatCurrency, formatNumber } from '@/utils/formatUtils';
import { ArrowRightOutlined } from '@ant-design/icons';
import { Avatar, Button, Card, Divider, Image, Tag } from 'antd';
import Meta from 'antd/es/card/Meta';
import React from 'react';

const GameList = () => {
  return (
    <>
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-orange-600 font-bold text-2xl flex items-center gap-2">
          <span role="img" aria-label="game">
            🎮
          </span>
          DỊCH VỤ GAME
        </h2>
        <div className="text-right">
          <Button color="default" variant="link" icon={<ArrowRightOutlined />}>
            Xem tất cả
          </Button>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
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
            <div className="text-base font-semibold text-orange-600 truncate">
              Mua Gamepass Blox Fruits
            </div>
            <div className="text-gray-500">Giao dịch: 2.633</div>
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
            <div className="text-base font-semibold text-orange-600 truncate">
              Mua Gamepass Blox Fruits
            </div>
            <div className="text-gray-500">Giao dịch: 2.633</div>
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
            <div className="text-base font-semibold text-orange-600 truncate">
              Mua Gamepass Blox Fruits
            </div>
            <div className="text-gray-500">Giao dịch: 2.633</div>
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
            <div className="text-base font-semibold text-orange-600 truncate">
              Mua Gamepass Blox Fruits
            </div>
            <div className="text-gray-500">Giao dịch: 2.633</div>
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
            <div className="text-base font-semibold text-orange-600 truncate">
              Mua Gamepass Blox Fruits
            </div>
            <div className="text-gray-500">Giao dịch: 2.633</div>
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
      </div>
      <Divider></Divider>
    </>
  );
};

export default GameList;
