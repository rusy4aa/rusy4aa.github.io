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
// page — страница сайта, которая откроется вместо окна.
// locked: true — показывать вместо работы окно-«ошибку» с контактами.
const WORKS = [
  { category: 'app',
    image: { ru: 'works/chess-ru.webp?v=20261227h', en: 'works/chess-en.webp?v=20261227h' },
    link: 'https://github.com/rusy4aa/chess-android',
    behance: { ru: 'https://www.behance.net/gallery/260528351/shahmaty-dlja-Android', en: 'https://www.behance.net/gallery/260532137/Chess-for-Android' },
    dribbble: { ru: 'https://dribbble.com/shots/28014650--Android', en: 'https://dribbble.com/shots/28014669-Chess-for-Android' },
    title: { ru: 'Шахматы для Android', kk: 'Android-ге арналған шахмат', en: 'Chess for Android' },
    text:  { ru: 'Играть можно и без интернета. 10 соперников, разбор каждого хода, 6354 задачи и 37 уроков, без рекламы. Скачать APK и посмотреть код можно на GitHub.', kk: 'Интернетсіз де ойнауға болады. 10 қарсылас, әр жүрісті талдау, 6354 есеп және 37 сабақ, жарнамасыз. APK файлын жүктеп, кодын көру үшін GitHub-қа өтіңіз.', en: 'No internet needed to play. 10 opponents, a review of every move, 6354 puzzles and 37 lessons, no ads. Get the APK and the code on GitHub.' } },
  { category: 'design', page: 'chess/',
    image: 'works/design.webp?v=20261227h',
    title: { ru: 'Дизайн игры «Шахматы»', kk: '«Шахмат» ойынының дизайны', en: 'Chess game design' } },
  { category: 'design',
    image: 'https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/15b8ed223823805.Y3JvcCwxMTQ4LDg5OCw0OTEsMTUw.jpeg',
    full: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/d55af1223823805.67ffbdd89d9b7.png',
    link: 'https://www.behance.net/gallery/223823805/portfolio-bannerov',
    title: { ru: 'Портфолио баннеров', kk: 'Баннерлер портфолиосы', en: 'Banner portfolio' },
    text:  { ru: 'Обложки и баннеры. Полный проект открыт на Behance.', kk: 'Мұқабалар мен баннерлер. Толық жоба Behance-те.', en: 'Covers and banners. The full project is on Behance.' } },
  { category: 'web', locked: true,
    title: { ru: 'Сайты', kk: 'Сайттар', en: 'Websites' } },
];

// Ролики в разделе «Моушн». Чтобы добавить ролик, положите в папку motion три файла:
// имя.mp4 (сам ролик), имя-mini.mp4 (короткий отрывок без звука), имя.webp (обложка),
// и добавьте строку ниже. file — имя (одно или своё для языка), group: 'ad' реклама, 'game' анимации из игры.
const MOTION = [
  { group: 'ad', file: 'kon',
    title: { ru: 'Конь ходит буквой Г', kk: 'Ат Г әрпімен жүреді', en: 'The knight moves in an L' },
    text: { ru: 'Буква Г превращается в клетки доски. Конь скачет по ним и за четыре прыжка ставит мат.', kk: 'Г әрпі тақта шаршыларына айналады. Ат солармен секіріп, төрт секіргенде мат қояды.', en: 'A letter turns into squares on the board. The knight hops across them and mates in four jumps.' } },
  { group: 'ad', file: 'peshka',
    title: { ru: 'Пешка мечтает стать ферзём', kk: 'Пешка уәзір болуды армандайды', en: 'A pawn dreams of being a queen' },
    text: { ru: 'Яркие цвета, крупные буквы и пешка с большими планами.', kk: 'Ашық түстер, ірі әріптер және үлкен арманы бар пешка.', en: 'Bright colors, big type and a pawn with big plans.' } },
  { group: 'ad', file: 'hod',
    title: { ru: 'Каждый ход оживает', kk: 'Әр жүріс жанданады', en: 'Every move comes alive' },
    text: { ru: 'Одна и та же жертва ферзя: сначала в обычных шахматах, потом в этой игре.', kk: 'Уәзірді құрбан ету: алдымен кәдімгі шахматта, сосын осы ойында.', en: 'The same queen sacrifice twice: in ordinary chess, then in this game.' } },
  { group: 'ad', file: 'ferz',
    title: { ru: 'Отдать ферзя?', kk: 'Уәзірді беру керек пе?', en: 'Give up the queen?' },
    text: { ru: 'Пятнадцать секунд о ходе, на который страшно решиться.', kk: 'Батылы бара бермейтін жүріс туралы он бес секунд.', en: 'Fifteen seconds about a move that takes some nerve.' } },
  { group: 'ad', file: 'mat',
    title: { ru: 'Мат в 2 хода', kk: '2 жүрісте мат', en: 'Mate in 2' },
    text: { ru: 'Загадка для сторис: сначала позиция, потом решение.', kk: 'Сториске арналған жұмбақ: алдымен позиция, сосын шешімі.', en: 'A riddle for stories: first the position, then the answer.' } },
  { group: 'game', file: { ru: 'ocenki-ru', en: 'ocenki-en' },
    title: { ru: 'Оценки ходов', kk: 'Жүріс бағалары', en: 'Move ratings' },
    text: { ru: 'Удачный ход сияет, а от ошибки фигура трескается. Пять оценок в пяти темах.', kk: 'Сәтті жүріс жарқырайды, ал қателескенде фигура жарылады. Бес тақырыптағы бес баға.', en: 'A good move shines, and a mistake cracks the piece. Five ratings in five themes.' } },
  { group: 'game', file: 'finaly',
    title: { ru: 'Победа, поражение, ничья', kk: 'Жеңіс, жеңіліс, тең ойын', en: 'Win, loss, draw' },
    text: { ru: 'У каждого итога партии своя короткая сценка.', kk: 'Партияның әр нәтижесіне өз көрінісі бар.', en: 'Each result gets its own short scene.' } },
  { group: 'game', file: { ru: 'igra-ru', en: 'igra-en' },
    title: { ru: 'Игра в работе', kk: 'Ойын іс жүзінде', en: 'The game in action' },
    text: { ru: 'Партия, разбор, задача и урок. Записано с экрана игры.', kk: 'Партия, талдау, есеп және сабақ. Ойын экранынан жазылған.', en: 'A game, its review, a puzzle and a lesson, recorded from the screen.' } },
  { group: 'game', file: { ru: 'okno-ru', en: 'okno-en' },
    title: { ru: 'Окно обновления', kk: 'Жаңарту терезесі', en: 'Update window' },
    text: { ru: 'Алмаз собирается из граней и превращается в иконку игры.', kk: 'Алмас қырларынан құралып, ойын белгішесіне айналады.', en: 'A diamond builds itself from facets and turns into the game icon.' } },
];
