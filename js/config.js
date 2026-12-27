// ЗДЕСЬ МЕНЯЮТСЯ ВАШИ ДАННЫЕ. Остальной код трогать не нужно.
// Пустые поля не ломают сайт: кнопка покажет «скоро», лишнее скроется.
const CONFIG = {
  telegram: 'rusy4aa',      // имя пользователя без @
  whatsapp: '',   // номер только цифрами с кодом страны; пусто — кнопка предложит написать в Telegram
  github: 'rusy4aa', // имя пользователя GitHub
  instagram: '',  // имя пользователя Instagram
  behance: 'wexoph', // имя пользователя Behance
  dribbble: 'wexoph', // имя пользователя Dribbble
  email: '',      // почта; пусто — кнопка не показывается
  photo: '',      // своё фото вместо рисунка, например 'works/photo.jpg' (пропорции 5:6)
  sketch: '',     // эскиз или исходник того же фото, например 'works/sketch.jpg'
};

// Слайдер «до и после» в разделе работ. Появится, когда заданы оба снимка.
const COMPARE = {
  before: '',   // например 'works/before.jpg'
  after: '',    // например 'works/after.jpg'
};

// Работы. category: 'app', 'web', 'design' или 'motion'.
// image — обложка (одна или своя для языка: { ru: '…', en: '…' }), full — картинка целиком для окна, link — ссылка на проект, behance и dribbble — кнопки на эти площадки (одна ссылка или своя для языка).
// locked: true — показывать вместо работы окно-«ошибку» с контактами.
const WORKS = [
  { category: 'app',
    image: { ru: 'works/chess-ru.webp?v=20261227g', en: 'works/chess-en.webp?v=20261227g' },
    link: 'https://github.com/rusy4aa/chess-android',
    behance: { ru: 'https://www.behance.net/gallery/260528351/shahmaty-dlja-Android', en: 'https://www.behance.net/gallery/260532137/Chess-for-Android' },
    dribbble: { ru: 'https://dribbble.com/shots/28014650--Android', en: 'https://dribbble.com/shots/28014669-Chess-for-Android' },
    title: { ru: 'Шахматы для Android', kk: 'Android-ге арналған шахмат', en: 'Chess for Android' },
    text:  { ru: 'Играть можно и без интернета. 10 соперников, разбор каждого хода, 6354 задачи и 37 уроков, без рекламы. Скачать APK и посмотреть код можно на GitHub.', kk: 'Интернетсіз де ойнауға болады. 10 қарсылас, әр жүрісті талдау, 6354 есеп және 37 сабақ, жарнамасыз. APK файлын жүктеп, кодын көру үшін GitHub-қа өтіңіз.', en: 'No internet needed to play. 10 opponents, a review of every move, 6354 puzzles and 37 lessons, no ads. Get the APK and the code on GitHub.' } },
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
