'use client';
import PublicBreadcrumb from '@/components/public/PublicBreadcrumb';
import { Button, Card, Divider, Image, Tag } from 'antd';
import { useParams } from 'next/navigation';
import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';
import { formatNumber } from '@/utils/formatUtils';
import CardTaiKhoan from '@/components/public/CardTaiKhoan';

const AccPage = () => {
  const params = useParams();
  const id = (params?.id as string) ?? '';
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);

  return (
    <>
      <PublicBreadcrumb></PublicBreadcrumb>
      <div className="flex flex-col md:flex-row my-4 gap-2">
        {/* Left: Gallery */}
        <Card className="w-full md:w-2/3 p-4">
          <Swiper
            spaceBetween={10}
            navigation={true}
            thumbs={{ swiper: thumbsSwiper }}
            modules={[FreeMode, Navigation, Thumbs]}
            className="mySwiper2 rounded-lg mb-2 aspect-video"
          >
            <SwiperSlide>
              <Image
                src="https://swiperjs.com/demos/images/nature-1.jpg"
                alt=""
                preview={false}
                className="object-cover"
              />
            </SwiperSlide>
            <SwiperSlide>
              <img src="https://swiperjs.com/demos/images/nature-2.jpg" />
            </SwiperSlide>
            <SwiperSlide>
              <img src="https://swiperjs.com/demos/images/nature-3.jpg" />
            </SwiperSlide>
            <SwiperSlide>
              <img src="https://swiperjs.com/demos/images/nature-4.jpg" />
            </SwiperSlide>
            <SwiperSlide>
              <img src="https://swiperjs.com/demos/images/nature-5.jpg" />
            </SwiperSlide>
            <SwiperSlide>
              <img src="https://swiperjs.com/demos/images/nature-6.jpg" />
            </SwiperSlide>
            <SwiperSlide>
              <img src="https://swiperjs.com/demos/images/nature-7.jpg" />
            </SwiperSlide>
            <SwiperSlide>
              <img src="https://swiperjs.com/demos/images/nature-8.jpg" />
            </SwiperSlide>
            <SwiperSlide>
              <img src="https://swiperjs.com/demos/images/nature-9.jpg" />
            </SwiperSlide>
            <SwiperSlide>
              <img src="https://swiperjs.com/demos/images/nature-10.jpg" />
            </SwiperSlide>
          </Swiper>
          <Swiper
            onSwiper={setThumbsSwiper}
            spaceBetween={10}
            slidesPerView={4}
            freeMode={true}
            watchSlidesProgress={true}
            modules={[FreeMode, Navigation, Thumbs]}
            className="mySwiper"
          >
            <SwiperSlide className="aspect-video rounded-lg overflow-hidden">
              <Image
                src="https://swiperjs.com/demos/images/nature-1.jpg"
                alt=""
                className="object-cover"
                preview={false}
              />
            </SwiperSlide>
            <SwiperSlide className="aspect-video rounded-lg overflow-hidden">
              <img src="https://swiperjs.com/demos/images/nature-2.jpg" />
            </SwiperSlide>
            <SwiperSlide className="aspect-video rounded-lg overflow-hidden">
              <img src="https://swiperjs.com/demos/images/nature-3.jpg" />
            </SwiperSlide>
            <SwiperSlide className="aspect-video rounded-lg overflow-hidden">
              <img src="https://swiperjs.com/demos/images/nature-4.jpg" />
            </SwiperSlide>
            <SwiperSlide className="aspect-video rounded-lg overflow-hidden">
              <img src="https://swiperjs.com/demos/images/nature-5.jpg" />
            </SwiperSlide>
            <SwiperSlide className="aspect-video rounded-lg overflow-hidden">
              <img src="https://swiperjs.com/demos/images/nature-6.jpg" />
            </SwiperSlide>
            <SwiperSlide className="aspect-video rounded-lg overflow-hidden">
              <img src="https://swiperjs.com/demos/images/nature-7.jpg" />
            </SwiperSlide>
            <SwiperSlide className="aspect-video rounded-lg overflow-hidden">
              <img src="https://swiperjs.com/demos/images/nature-8.jpg" />
            </SwiperSlide>
            <SwiperSlide className="aspect-video rounded-lg overflow-hidden">
              <img src="https://swiperjs.com/demos/images/nature-9.jpg" />
            </SwiperSlide>
            <SwiperSlide className="aspect-video rounded-lg overflow-hidden">
              <img src="https://swiperjs.com/demos/images/nature-10.jpg" />
            </SwiperSlide>
          </Swiper>
        </Card>
        {/* Right: Thông tin tài khoản */}
        <Card className="w-full md:w-1/3 border-l p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-bold text-orange-600">
              Nick Free Fire
            </h2>
            <p className="text-gray-500 text-sm font-bold">
              Mã số: #UEU1842961
            </p>
            <Divider></Divider>
            <p className="text-gray-500 text-sm font-bold">Thông tin acc</p>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Skin Súng</span>
                <span className="font-semibold">Súng Vip</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Thẻ Vô Cực</span>
                <span className="font-semibold">Không</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Đăng Ký</span>
                <span className="font-semibold">Gmail</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Mức Rank</span>
                <span className="font-semibold">Đồng</span>
              </div>
            </div>
            {/* Price */}
            <div className="mt-6 bg-gray-300 p-4 rounded-lg">
              <p className="flex gap-2 items-center justify-center">
                <span className="text-gray-400 line-through text-base">
                  2.200.000đ
                </span>
                <span className="text-3xl text-pink-500  font-bold ">
                  1.100.000đ
                </span>{' '}
                <Tag>-50%</Tag>
              </p>
              <div className="text-gray-500 text-center">
                Rẻ vô đối, giá tốt nhất thị trường
              </div>
            </div>
          </div>
          {/* Buttons */}
          <div className="mt-6 space-y-3 flex flex-col">
            <Button type="primary" block>
              Mua Ngay
            </Button>
            <div className="flex items-center justify-center mt-2">
              <span className="block h-px w-4 bg-gray-300 mr-2" />
              <span className="text-center">hoặc</span>
              <span className="block h-px w-4 bg-gray-300 ml-2" />
            </div>
            <Button
              block
              className="!bg-pink-500 hover:!bg-pink-600 !border-none !h-auto flex flex-col items-center rounded-md"
            >
              <span className="font-semibold text-white mt-2">
                Mua Bằng ATM, Momo
              </span>
              <span className="text-white text-sm mb-2">
                {formatNumber(1100000)} đ
              </span>
            </Button>
          </div>
        </Card>
      </div>
      {/* Tài khoản liên quan */}
      <h2 className="text-orange-600 font-bold text-2xl flex items-center gap-2 mt-8">
        <span role="img" aria-label="news">
          📰
        </span>
        Tài khoản liên quan
      </h2>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
        <CardTaiKhoan></CardTaiKhoan>
      </div>
    </>
  );
};

export default AccPage;
