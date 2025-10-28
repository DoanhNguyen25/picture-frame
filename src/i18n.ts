import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      title: 'Picture Frame App',
      uploadPortrait: 'Upload Portrait',
      uploadFrame: 'Upload Frame',
      portraitPlaceholder: 'Click or drag portrait image here',
      framePlaceholder: 'Click or drag frame image here',
      reset: 'Reset',
      download: 'Download Result',
      noPortrait: 'Please upload a portrait image',
      noFrame: 'Please upload a frame image',
    },
  },
  vi: {
    translation: {
      title: 'Ứng dụng Khung Ảnh',
      uploadPortrait: 'Tải Ảnh Chân Dung',
      uploadFrame: 'Tải Khung Ảnh',
      portraitPlaceholder: 'Nhấp hoặc kéo ảnh chân dung vào đây',
      framePlaceholder: 'Nhấp hoặc kéo khung ảnh vào đây',
      reset: 'Đặt Lại',
      download: 'Tải Kết Quả',
      noPortrait: 'Vui lòng tải lên ảnh chân dung',
      noFrame: 'Vui lòng tải lên khung ảnh',
    },
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'vi',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
