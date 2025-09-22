'use client';
import { HeaderNav } from '@/components/layout-components/HeaderNav';
import { SideNav } from '@/components/layout-components/SideNav';
import { MEDIA_QUERIES, TEMPLATE } from '@/constants/ThemeConstant';
import { useSelector } from '@/store/hooks';
import utils from '@/utils';
import styled from '@emotion/styled';
import { ConfigProvider, Grid, Layout, Spin } from 'antd';
import 'react-toastify/dist/ReactToastify.css';

import Loading from '@/components/shared-components/Loading';
import { authService } from '@/services/auth/auth.service';
import { setUserInfo } from '@/store/auth/AuthSlice';
import { setMenuData } from '@/store/menu/MenuSlice';
import { AppDispatch } from '@/store/store';
import { UserType } from '@/types/auth/User';
import { MenuDataType } from '@/types/menu/menu';
import { usePathname } from 'next/navigation';
import { Suspense, useEffect } from 'react';
import { useDispatch } from 'react-redux';
//chuyển khu vực của antd về việt nam
import locale from 'antd/locale/vi_VN';
import dayjs from 'dayjs';
import 'dayjs/locale/vi';
import { toggleSidebar } from '@/store/customizer/CustomizerSlice';
import { LoadingOutlined } from '@ant-design/icons';

dayjs.locale('vi');

const { useBreakpoint } = Grid;
const { Content } = Layout;

const AppContent = styled('div')`
  padding: ${TEMPLATE.LAYOUT_CONTENT_GUTTER}px;
  margin-top: ${TEMPLATE.HEADER_HEIGHT}px;
  min-height: calc(100vh - 126px);
  position: relative;
  @media ${MEDIA_QUERIES.MOBILE} {
    padding: ${TEMPLATE.LAYOUT_CONTENT_GUTTER_SM}px;
  }
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const dispatch = useDispatch<AppDispatch>();
  const loading = useSelector((state) => state.general.isLoading);
  const pathname = usePathname();
  const navCollapsed = useSelector((state) => state.customizer.isCollapse);
  const screens = utils.getBreakPoint(useBreakpoint());
  const isMobile = screens.length === 0 ? false : !screens.includes('lg');
  const userInfo: UserType | null = useSelector((state) => state.auth.User);
  const menuData: MenuDataType[] | null = useSelector(
    (state) => state.menu.menuData
  );

  const getLayoutGutter = () => {
    if (isMobile) {
      return 80;
    }
    return navCollapsed
      ? TEMPLATE.SIDE_NAV_COLLAPSED_WIDTH
      : TEMPLATE.SIDE_NAV_WIDTH;
  };

  const getLayoutDirectionGutter = () => {
    return { paddingLeft: getLayoutGutter() };
  };

  const handleGetUserInfo = async () => {
    try {
      const response = await authService.getInfo();

      if (response) {
        dispatch(setUserInfo(response));
        dispatch(setMenuData(response));
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Tự động đóng sidebar khi chuyển sang chế độ mobile
  useEffect(() => {
    if (isMobile && !navCollapsed) {
      dispatch(toggleSidebar());
    }
  }, [isMobile, navCollapsed, dispatch]);

  useEffect(() => {
    if (userInfo == null || menuData == null) {
      handleGetUserInfo();
    }
  }, []);

  Spin.setDefaultIndicator(<LoadingOutlined spin />);

  return (
    <ConfigProvider locale={locale}>
      <Layout className="!min-h-screen">
        <HeaderNav />
        <SideNav />
        <Layout style={getLayoutDirectionGutter()}>
          <AppContent>
            <Content className="h-100">
              <Suspense fallback={<Loading />}>{children}</Suspense>
            </Content>
          </AppContent>
          {pathname !== '/auth/login' && pathname !== '/auth/register' ? (
            <div className="flex items-center gap-6 justify-center p-1">
              <div className="text-md font-semibold">
                THANH TRA BỘ QUỐC PHÒNG
              </div>
              <div>
                <div className="p-1">
                  Địa chỉ: 61, phố Tôn Thất Thiệp, phường Điện Biên, quận Ba
                  Đình, thành phố Hà Nội
                </div>
                <div className="flex gap-6 p-1">
                  <div>Điện thoại: 069.533189 / 0865.611389</div>
                  <div>Fax: 069551567</div>
                  <div>Email: banthuongtruc1389@mod.gov.vn</div>
                </div>
              </div>
            </div>
          ) : null}
        </Layout>
      </Layout>
    </ConfigProvider>
  );
}
