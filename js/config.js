// ЗДЕСЬ МЕНЯЮТСЯ ВАШИ ДАННЫЕ. Остальной код трогать не нужно.
// Пустые поля не ломают сайт: кнопка покажет «скоро», лишнее скроется.
const CONFIG = {
  telegram: 'rusy4aa',      // имя пользователя без @
  whatsapp: '',   // номер только цифрами с кодом страны; пусто — кнопка предложит написать в Telegram
  github: 'rusy4aa', // имя пользователя GitHub
  instagram: '',  // имя пользователя Instagram
  behance: 'wexoph', // имя пользователя Behance
  email: '',      // почта; пусто — кнопка не показывается
  photo: '',      // своё фото вместо рисунка, например 'works/photo.jpg' (пропорции 5:6)
  sketch: '',     // эскиз или исходник того же фото, например 'works/sketch.jpg'
};

// Слайдер «до и после» в разделе работ. Появится, когда заданы оба снимка.
const COMPARE = {
  before: '',   // например 'works/before.jpg'
  after: '',    // например 'works/after.jpg'
};

// Работы. category: 'web', 'design' или 'motion'.
// image — обложка, full — картинка целиком для окна, link — ссылка на проект.
// locked: true — показывать вместо работы окно-«ошибку» с контактами.
const WORKS = [
  { category: 'design',
    image: 'https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/15b8ed223823805.Y3JvcCwxMTQ4LDg5OCw0OTEsMTUw.jpeg',
    full: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/d55af1223823805.67ffbdd89d9b7.png',
    link: 'https://www.behance.net/gallery/223823805/portfolio-bannerov',
    title: { ru: 'Портфолио баннеров', kk: 'Баннерлер портфолиосы', en: 'Banner portfolio' },
    text:  { ru: 'Обложки и баннеры. Полный проект открыт на Behance.', kk: 'Мұқабалар мен баннерлер. Толық жоба Behance-те.', en: 'Covers and banners. The full project is on Behance.' } },
  { category: 'web', locked: true,
    title: { ru: 'Сайты', kk: 'Сайттар', en: 'Websites' } },
  { category: 'motion', locked: true,
    title: { ru: 'Моушн', kk: 'Моушн', en: 'Motion' } },
];
