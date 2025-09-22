import { GlobalOutlined, PhoneOutlined } from '@ant-design/icons';
import { Image } from 'antd';
import { Footer } from 'antd/es/layout/layout';
import React from 'react';

const PublicFooter = () => {
  return (
    <Footer>
      <div className=" mx-auto flex flex-col md:flex-row items-start gap-10">
        {/* Logo + Slogan */}
        <div className="flex-1 text-center md:text-left">
          {/* Thay bằng ảnh logo thật */}
          <div className="mb-4">
            <Image src="/images/logo.gif" alt="Logo" height={100} />
          </div>
          <p className="text-orange-600 font-semibold">
            Shopacc79.com - Shop Nick Roblox Chất Lượng - Giá Rẻ - Uy Tín
          </p>
        </div>
        {/* Thông tin chung */}
        <div className="flex-1">
          <h2 className="text-orange-600 font-bold mb-2 text-lg">
            THÔNG TIN CHUNG
          </h2>
          <ul className="bg-white p-4 rounded-md space-y-2 text-sm">
            <li>
              <a href="#" className="text-blue-600 hover:underline">
                Về chúng tôi
              </a>
            </li>
            <li>
              <a href="#" className="text-blue-600 hover:underline">
                Chính sách bảo mật và đổi trả
              </a>
            </li>
            <li>
              <a href="#" className="text-blue-600 hover:underline">
                Điều khoản sử dụng
              </a>
            </li>
            <li>
              <a href="#" className="text-blue-600 hover:underline">
                Hướng dẫn nạp tiền vào web
              </a>
            </li>
          </ul>
        </div>
        {/* Sản phẩm */}
        <div className="flex-1">
          <h2 className="text-orange-600 font-bold mb-2 text-lg">SẢN PHẨM</h2>
          <ul className="bg-white p-4 rounded-md space-y-2 text-sm">
            <li>
              <a href="#" className="text-blue-600 hover:underline">
                Nick Liên Quân Giá Rẻ
              </a>
            </li>
            <li>
              <a href="#" className="text-blue-600 hover:underline">
                Nick FreeFire Giá Rẻ
              </a>
            </li>
            <li>
              <a href="#" className="text-blue-600 hover:underline">
                Nick Pubg Giá Rẻ
              </a>
            </li>
            <li>
              <a href="#" className="text-blue-600 hover:underline">
                Nick Roblox Giá Rẻ
              </a>
            </li>
            <li>
              <a href="#" className="text-blue-600 hover:underline">
                Vòng Quay Kim Cương, Quân Huy Miễn Phí
              </a>
            </li>
          </ul>
        </div>
        {/* Hỗ trợ khách hàng */}
        <div className="flex-1">
          <h2 className="text-orange-600 font-bold mb-2 text-lg">
            HỖ TRỢ KHÁCH HÀNG
          </h2>
          <ul className="space-y-2 text-sm">
            <li>
              <span className="inline-flex items-center gap-2">
                <PhoneOutlined />{' '}
                <a href="#" className="hover:underline text-blue-600">
                  Chăm sóc hàng: CSKH Shopacc79
                </a>
              </span>
            </li>
            <li>
              <span className="inline-flex items-center gap-2">
                <GlobalOutlined />{' '}
                <a href="#" className="hover:underline text-blue-600">
                  Facebook fanpage CSKH Shopacc79
                </a>
              </span>
            </li>
          </ul>
        </div>
      </div>
    </Footer>
  );
};

export default PublicFooter;
