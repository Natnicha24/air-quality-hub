export interface IProvinceCoord {
  nameTh: string;
  nameEn: string;
  latitude: number;
  longitude: number;
}

export const THAILAND_PROVINCE_COORDS: IProvinceCoord[] = [
  { nameTh: 'กรุงเทพมหานคร', nameEn: 'Bangkok', latitude: 13.75, longitude: 100.5167 }, //
  { nameTh: 'เชียงใหม่', nameEn: 'Chiang Mai', latitude: 18.7889, longitude: 98.9833 }, //
  { nameTh: 'เชียงราย', nameEn: 'Chiang Rai', latitude: 19.9094, longitude: 99.8275 }, //
  { nameTh: 'นครราชสีมา', nameEn: 'Nakhon Ratchasima', latitude: 14.9736, longitude: 102.0831 }, //
  { nameTh: 'ขอนแก่น', nameEn: 'Khon Kaen', latitude: 16.4333, longitude: 102.8333 }, //
  { nameTh: 'อุดรธานี', nameEn: 'Udon Thani', latitude: 17.4253, longitude: 102.7902 }, //
  { nameTh: 'อุบลราชธานี', nameEn: 'Ubon Ratchathani', latitude: 15.2281, longitude: 104.8594 }, //
  { nameTh: 'พิษณุโลก', nameEn: 'Phitsanulok', latitude: 16.8158, longitude: 100.2636 }, //
  { nameTh: 'ชลบุรี', nameEn: 'Chon Buri', latitude: 13.3611, longitude: 100.985 }, //
  { nameTh: 'ระยอง', nameEn: 'Rayong', latitude: 12.6742, longitude: 101.2789 }, //
  { nameTh: 'ภูเก็ต', nameEn: 'Phuket', latitude: 7.8881, longitude: 98.3975 }, //
  { nameTh: 'สงขลา', nameEn: 'Songkhla', latitude: 7.2061, longitude: 100.5967 }, //
  { nameTh: 'สุราษฎร์ธานี', nameEn: 'Surat Thani', latitude: 9.1397, longitude: 99.3306 }, //
];