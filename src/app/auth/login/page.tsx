'use client';
import React, { useState } from 'react';
import { Col, Divider, Image, Row, Spin } from 'antd';

const backgroundStyle = {
  backgroundImage: 'url(/img/background.jpg)',
  backgroundRepeat: 'no-repeat',
  backgroundSize: 'cover',
  minHeight: '100vh',
};

const Login: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);

  const handleLoginStart = () => setIsLoading(true);
  const handleLoginEnd = () => setIsLoading(false);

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

        {/* Form đăng nhập */}
        <Row justify="center">
          <Col
            xs={24}
            sm={20}
            md={16}
            lg={8}
            className="bg-[#FEF6DF] rounded-lg shadow-lg"
          >
            <div className="font-bold text-lg sm:text-2xl text-center p-2 pt-4">
              Đăng nhập hệ thống
            </div>
            <Divider
              className="my-2"
              style={{ borderBlockStart: '2px solid var(--color-primary)' }}
            />
            <div className="py-4 px-4 sm:px-12"></div>
          </Col>
        </Row>

        {/* Footer */}
        <div className="flex flex-col md:flex-row items-center gap-4 justify-center text-center md:text-left mt-6 p-3">
          <div className="text-md font-semibold">THANH TRA BỘ QUỐC PHÒNG</div>
          <div className="text-sm">
            <div className="p-1">
              Địa chỉ: 61, phố Tôn Thất Thiệp, phường Ba Đình, thành phố Hà Nội
            </div>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 p-1">
              <div>Điện thoại: 069.533189 / 0865.611389</div>
              <div>Fax: 069551567</div>
              <div>Email: banthuongtruc1389@mod.gov.vn</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
