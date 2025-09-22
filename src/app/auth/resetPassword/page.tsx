'use client';
import { Card, Col, Row, Image, Divider } from 'antd';
import React from 'react';
const backgroundStyle = {
  backgroundImage: 'url(/img/background.jpg)',
  backgroundRepeat: 'no-repeat',
  backgroundSize: 'cover',
};

const ResetPassword: React.FC = () => {
  return (
    <div style={backgroundStyle}>
      <div className="container flex flex-col justify-center min-h-screen px-3">
        {/* Logo + Tiêu đề */}
        <div className="text-center mb-6">
          <div className="w-[80px] sm:w-[100px] mx-auto mb-3">
            <Image
              className="w-full h-auto"
              src="/img/image1329quoc-huy-viet-nam.png"
              alt="Logo"
              preview={false}
            />
          </div>
          <div className="uppercase text-xl sm:text-2xl md:text-3xl font-bold text-primary leading-snug">
            Hệ thống quản lý
          </div>
          <div className="uppercase text-xl sm:text-2xl md:text-3xl font-bold text-primary leading-snug">
            Đơn thư khiếu nại, tố cáo
          </div>
          <div className="uppercase text-xl sm:text-2xl md:text-3xl font-bold text-primary leading-snug">
            Trong bộ quốc phòng
          </div>
        </div>

        {/* Form reset password */}
        <Row justify="center">
          <Col
            xs={24}
            sm={20}
            md={16}
            lg={8}
            className="bg-[#FEF6DF] rounded-lg shadow-lg"
          >
            <div className="font-bold text-lg sm:text-2xl text-center p-2 pt-4">
              Thay đổi mật khẩu
            </div>
            <Divider
              className="my-2"
              style={{ borderBlockStart: '2px solid var(--color-primary)' }}
            />
            <div className="py-4 px-4 sm:px-12"></div>
          </Col>
        </Row>
      </div>
    </div>
  );
};
export default ResetPassword;
