'use client';
import { Button, Result } from 'antd';
import { useRouter } from 'next/navigation';

export default function UnauthorizedPage() {
  const router = useRouter();
  return (
    <Result
      status="403"
      title="403"
      subTitle="Xin lỗi, bạn không được phép truy cập trang này."
      extra={
        <Button
          type="primary"
          onClick={() => router.push('/dashboard')}
          style={{ borderRadius: '4px' }}
        >
          Trở về trang chủ
        </Button>
      }
    />
  );
}
