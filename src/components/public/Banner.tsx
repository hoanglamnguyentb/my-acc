import { Carousel, Image } from 'antd';
import React from 'react';

const Banner = () => {
  return (
    <div className="border">
      <Carousel autoplay>
        <div>
          <Image
            src="/images/banners/banner_1.png"
            alt=""
            preview={false}
          ></Image>
        </div>
        <div>
          <Image
            src="/images/banners/banner_2.gif"
            alt=""
            preview={false}
          ></Image>
        </div>
        <div>
          <Image
            src="/images/banners/banner_3.png"
            alt=""
            preview={false}
          ></Image>
        </div>
      </Carousel>
    </div>
  );
};

export default Banner;
