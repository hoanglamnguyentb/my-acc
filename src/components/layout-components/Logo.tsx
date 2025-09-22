import React from 'react';
import {
  SIDE_NAV_WIDTH,
  SIDE_NAV_COLLAPSED_WIDTH,
  NAV_TYPE_TOP,
} from '@/constants/ThemeConstant';
import { APP_NAME } from '@/configs/AppConfig';
import utils from '@/utils';
import { Grid, Image } from 'antd';
import styled from '@emotion/styled';
import { TEMPLATE } from '@/constants/ThemeConstant';
import { useSelector } from '@/store/hooks';
import Link from 'next/link';

const LogoWrapper = styled.div(() => ({
  height: TEMPLATE.HEADER_HEIGHT,
  display: 'flex',
  alignItems: 'center',
  padding: '0 1rem',
  backgroundColor: 'transparent',
  transition: 'all .2s ease',
}));

const { useBreakpoint } = Grid;

interface LogoProps {
  mobileLogo?: boolean;
  logoType: 'light' | 'default';
}

// Component Logo
export const Logo: React.FC<LogoProps> = ({ mobileLogo, logoType }) => {
  const isMobile = !utils.getBreakPoint(useBreakpoint()).includes('lg');

  const navCollapsed = useSelector((state) => state.customizer.isCollapse);
  const navType = useSelector((state) => state.customizer.navType);

  const getLogoWidthGutter = (): string | number => {
    const isNavTop = navType === NAV_TYPE_TOP;

    if (isMobile && !mobileLogo) {
      return 0;
    }
    if (isNavTop) {
      return 'auto';
    }
    if (navCollapsed) {
      return `${SIDE_NAV_COLLAPSED_WIDTH}px`;
    } else {
      return `${SIDE_NAV_WIDTH}px`;
    }
  };

  return (
    <LogoWrapper className={isMobile && !mobileLogo ? 'd-none' : 'logo'}>
      <Link href="/dashboard" className="flex items-center shrink-0">
        <Image
          src="/images/logo.png"
          alt={`${APP_NAME} logo`}
          preview={false}
          style={{ width: '50px', height: '50px' }}
        />
        <div className="font-bold uppercase text-black leading-4.5 center  text-lg text-center font-sans tracking-tight">
          My <br />
          Accc
        </div>
      </Link>
    </LogoWrapper>
  );
};

export default Logo;
