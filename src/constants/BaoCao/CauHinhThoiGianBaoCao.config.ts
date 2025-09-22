import { LOAI_BAO_CAO_CONSTANT } from './LoaiBaoCaoConstant';

export const CAU_HINH_THOI_GIAN_BAO_CAO = {
  [LOAI_BAO_CAO_CONSTANT.THANG]: {
    fromDay: 21,
    toDay: 20,
  },
  [LOAI_BAO_CAO_CONSTANT.QUY]: {
    1: { fromDay: 15, fromMonth: 12, toDay: 14, toMonth: 3 },
    2: { fromDay: 15, fromMonth: 3, toDay: 14, toMonth: 6 },
    3: { fromDay: 15, fromMonth: 6, toDay: 14, toMonth: 9 },
    4: { fromDay: 15, fromMonth: 9, toDay: 14, toMonth: 12 },
  },
  [LOAI_BAO_CAO_CONSTANT.SAU_THANG]: {
    1: { fromDay: 15, fromMonth: 12, toDay: 14, toMonth: 6 },
    2: { fromDay: 15, fromMonth: 6, toDay: 14, toMonth: 12 },
  },
  [LOAI_BAO_CAO_CONSTANT.CHIN_THANG]: {
    fromDay: 15,
    fromMonth: 12,
    toDay: 14,
    toMonth: 9,
  },
  [LOAI_BAO_CAO_CONSTANT.NAM]: {
    fromDay: 15,
    fromMonth: 12,
    toDay: 30,
    toMonth: 11,
  },
};
