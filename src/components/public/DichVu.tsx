import { ArrowRightOutlined } from '@ant-design/icons';
import { Avatar, Button } from 'antd';
import React from 'react';

const DichVu = () => {
  return (
    <>
      <div className="grid grid-cols-6 gap-8 justify-items-center pt-10 ">
        {/* Nick Liên Quân */}
        <div className="flex flex-col items-center text-center text-orange-700 gap-2">
          <Avatar
            src="/images/dichvu/dichvu_1.png"
            shape="square"
            size={100}
          ></Avatar>
          <div className="font-medium break-words max-w-[150px]">
            NICK LIÊN QUÂN GIÁ RẺ
          </div>
        </div>
        {/* Nick Free Fire */}
        <div className="flex flex-col items-center text-center text-orange-700 gap-2">
          <Avatar
            src="/images/dichvu/dichvu_2.png"
            shape="square"
            size={100}
          ></Avatar>
          <p className="font-medium break-words max-w-[150px]">
            NICK FREE FIRE GIÁ RẺ
          </p>
        </div>
        {/* Nick Roblox */}
        <div className="flex flex-col items-center text-center text-orange-700 gap-2">
          <Avatar
            src="/images/dichvu/dichvu_1.png"
            shape="square"
            size={100}
          ></Avatar>
          <p className="font-medium break-words max-w-[150px]">
            NICK ROBLOX GIÁ RẺ
          </p>
        </div>
        {/* Nick Grow a Garden */}
        <div className="flex flex-col items-center text-center text-orange-700 gap-2">
          <Avatar
            src="/images/dichvu/dichvu_1.png"
            shape="square"
            size={100}
          ></Avatar>
          <p className="font-medium break-words max-w-[150px]">
            NICK GROW A GARDEN GIÁ RẺ
          </p>
        </div>
        {/* Minigame */}
        <div className="flex flex-col items-center text-center text-orange-700 gap-2">
          <Avatar
            src="/images/dichvu/dichvu_1.png"
            shape="square"
            size={100}
          ></Avatar>{' '}
          <p className="font-medium break-words max-w-[150px]">MINIGAME</p>
        </div>
        {/* Discord */}
        <div className="flex flex-col items-center text-center text-orange-700 gap-2">
          <Avatar
            src="/images/dichvu/dichvu_1.png"
            shape="square"
            size={100}
          ></Avatar>{' '}
          <p className="font-medium break-words max-w-[150px]">SEVER DISCORD</p>
        </div>
      </div>
      <div className="text-right">
        <Button color="default" variant="link" icon={<ArrowRightOutlined />}>
          Xem tất cả
        </Button>
      </div>
    </>
  );
};

export default DichVu;
