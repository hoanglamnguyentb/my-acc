'use client';

import Banner from '@/components/public/Banner';
import DichVu from '@/components/public/DichVu';
import GameList from '@/components/public/GameList';
import GioiThieu from '@/components/public/GioiThieu';
import MiniGame from '@/components/public/MiniGame';
import TinTuc from '@/components/public/TinTuc';
import TopNapThe from '@/components/public/TopNapThe';
import { Col, Row } from 'antd';

const HomeComponent = () => {
  return (
    <>
      <Row gutter={24} align="stretch">
        <Col xs={24} md={6}>
          {/* Bảng top nạp thẻ */}
          <TopNapThe />
        </Col>
        <Col xs={24} md={18}>
          {/* Banner quảng cáo */}
          <Banner />
        </Col>
      </Row>
      {/* Dịch vụ */}
      <DichVu></DichVu>
      {/* Game list */}
      <GameList></GameList>
      {/* Mini game */}
      <MiniGame></MiniGame>
      {/* Tin tức */}
      <TinTuc></TinTuc>
      {/* Giới thiệu */}
      <GioiThieu></GioiThieu>
    </>
  );
};

export default HomeComponent;
