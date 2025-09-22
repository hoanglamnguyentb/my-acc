import {
  InvalidFormatError,
  InvalidNumberError,
  // NotEnoughUnitError,
  ReadingConfig,
  doReadNumber,
} from 'read-vietnamese-number';

export function readVietnameseNumber(number: number | string): string {
  const config = new ReadingConfig();
  config.unit = ['đồng'];
  try {
    let result = doReadNumber(config, String(number)).replace(/ đồng$/, '');
    result = result.replace(/chấm/g, 'phẩy');
    return result;
  } catch (err) {
    if (err instanceof InvalidFormatError) {
      return 'Định dạng số không hợp lệ';
    } else if (err instanceof InvalidNumberError) {
      return 'Số không hợp lệ';
    }
    // else if (err instanceof NotEnoughUnitError) {
    //   return 'Không đủ đơn vị đọc số';
    // }
    return 'Lỗi không xác định';
  }
}
