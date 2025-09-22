import { Card } from 'antd';
import React from 'react';

const GioiThieu = () => {
  return (
    <div>
      {/* Banner giới thiệu */}
      <Card className="w-full">
        <h1 className="text-3xl md:text-4xl font-bold text-orange-600 leading-snug mb-3">
          Chào mừng đến với Shopacc79 – Thế giới tài khoản game uy tín và chất
          lượng!
        </h1>
        <p className="text-gray-700 mb-2">
          Tại <span className="font-semibold text-purple-600">Shopacc79</span>,
          chúng tôi chuyên cung cấp
          <span className="font-semibold"> tài khoản game chất lượng cao</span>,
          đặc biệt là các tựa game hot như
          <span className="text-orange-500 font-semibold">
            {' '}
            Free Fire, Liên Quân, Roblox, Blox Fruits, Grow a Garden
          </span>
          và nhiều game khác. Với kho tài khoản đa dạng, giá cả phải chăng và
          cập nhật liên tục, bạn hoàn toàn có thể tìm được tài khoản phù hợp với
          nhu cầu và ngân sách của mình.
        </p>
        <p className="font-semibold text-gray-800 mt-3">
          Cam kết của Shopacc79:
        </p>
        <ul className="list-disc list-inside text-gray-600">
          <li>Tài khoản đúng mô tả – đúng game, đúng skin, đúng cấp độ.</li>
          <li>Hỗ trợ nhanh chóng khi có vấn đề phát sinh.</li>
          <li>Bảo mật thông tin khách hàng tuyệt đối.</li>
        </ul>
        <div className="text-center mt-4">
          <button className="text-blue-600 font-medium hover:underline flex items-center justify-center mx-auto">
            Xem thêm nội dung <span className="ml-1">▼</span>
          </button>
        </div>
      </Card>

      {/* Lợi ích */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {/* Box 1 */}
        <Card>
          <div className="text-pink-500 text-2xl mb-2 text-center">✍️</div>
          <h3 className="font-semibold text-indigo-800 mb-1 text-lg">
            Sản phẩm, dịch vụ đa dạng, cập nhật thường xuyên
          </h3>
          <p className="text-sm text-orange-600">
            Hệ thống luôn cung cấp, cập nhật những sản phẩm mới/hot nhất của các
            dòng game trên thị trường.
          </p>
        </Card>
      </div>
    </div>
  );
};

export default GioiThieu;
