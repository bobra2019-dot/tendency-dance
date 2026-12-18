export const VK_URL = "https://vk.ru/tendency_dance";
export const PHONE = "+7 (999) 123-45-67";
export const PHONE_HREF = "tel:+79991234567";
export const ADDRESS = "Москва, ул. Тверская, 12";

export const IMAGES = {
  heroPoster:
    "images/hero-poster.jpg",
  heroVideo:
    "media/hero.mp4",
  about1:
    "images/about-1.jpg",
  about2:
    "images/about-2.jpg",
  about3:
    "images/about-3.jpg",
  cta:
    "images/gallery-1.jpg",
};

export interface StyleItem {
  id: string;
  name: string;
  en: string;
  desc: string;
  age: string;
  level: string;
  image: string;
}

export const STYLES: StyleItem[] = [
  {
    id: "hiphop",
    name: "Хип-хоп",
    en: "HIP-HOP",
    desc: "Энергия улиц: кач, грув и фирменный стиль. Учимся слышать бит и двигаться так, будто музыка — часть тебя.",
    age: "12+",
    level: "С нуля",
    image:
      "images/style-hiphop.jpg",
  },
  {
    id: "contemporary",
    name: "Контемпорари",
    en: "CONTEMPORARY",
    desc: "Пластика, импровизация и эмоции. Современный танец, в котором главное — не поза, а чувство.",
    age: "12+",
    level: "С нуля / профи",
    image:
      "images/style-contemporary.jpg",
  },
  {
    id: "heels",
    name: "Хилс",
    en: "HEELS",
    desc: "Женственность, уверенность и контроль над телом на каблуках. Раскрой свою сексуальность через движение.",
    age: "16+",
    level: "С нуля",
    image:
      "images/style-heels.jpg",
  },
  {
    id: "jazzfunk",
    name: "Джаз-фанк",
    en: "JAZZ-FUNK",
    desc: "Дерзость джаза и драйв фанка в одном флаконе. Яркие связки, которые хочется танцевать снова и снова.",
    age: "12+",
    level: "С нуля / профи",
    image:
      "images/style-jazzfunk.jpg",
  },
  {
    id: "breaking",
    name: "Брейкинг",
    en: "BREAKING",
    desc: "Топ-рок, фризы и акробатика. Сила, координация и характер — в каждой тренировке.",
    age: "10+",
    level: "С нуля",
    image:
      "images/style-breaking.jpg",
  },
  {
    id: "kpop",
    name: "K-Pop",
    en: "K-POP",
    desc: "Хореографии любимых айдолов: отработка до мелочей, синхронность и командный вайб.",
    age: "10+",
    level: "С нуля",
    image:
      "images/style-kpop.jpg",
  },
  {
    id: "ballet",
    name: "Балет",
    en: "BALLET",
    desc: "Классика, которая формирует осанку, грацию и выносливость. База для любого танцевального пути.",
    age: "4+",
    level: "С нуля",
    image:
      "images/style-ballet.jpg",
  },
  {
    id: "stretching",
    name: "Стретчинг",
    en: "STRETCHING",
    desc: "Гибкость, здоровое тело и снятие зажимов. Мягкая работа с мышцами и суставами для всех уровней.",
    age: "16+",
    level: "Все уровни",
    image:
      "images/style-stretching.jpg",
  },
];

export interface Trainer {
  name: string;
  styles: string[];
  exp: string;
  quote: string;
  image: string;
}

export const TRAINERS: Trainer[] = [
  {
    name: "Анна Соколова",
    styles: ["Contemporary", "Heels"],
    exp: "10 лет опыта",
    quote: "Танец начинается там, где заканчивается страх ошибиться.",
    image:
      "images/trainer-1.jpg",
  },
  {
    name: "Дмитрий Ким",
    styles: ["Hip-Hop", "Breaking"],
    exp: "8 лет опыта",
    quote: "Грув нельзя выучить по учебнику — его нужно прожить.",
    image:
      "images/trainer-2.jpg",
  },
  {
    name: "Мария Волкова",
    styles: ["Jazz-Funk", "K-Pop"],
    exp: "7 лет опыта",
    quote: "Каждая связка — это маленькая история. Расскажи свою.",
    image:
      "images/trainer-3.jpg",
  },
  {
    name: "Игорь Лебедев",
    styles: ["Breaking", "Hip-Hop"],
    exp: "12 лет опыта",
    quote: "Сила приходит через повторение. Характер — через падение.",
    image:
      "images/trainer-4.jpg",
  },
  {
    name: "Елена Морозова",
    styles: ["Балет", "Стретчинг"],
    exp: "15 лет опыта",
    quote: "Грация — это дисциплина, доведённая до красоты.",
    image:
      "images/trainer-5.jpg",
  },
  {
    name: "Артём Громов",
    styles: ["Contemporary", "Hip-Hop"],
    exp: "9 лет опыта",
    quote: "Не копируй движение. Найди своё.",
    image:
      "images/trainer-6.jpg",
  },
];

export interface ClassSlot {
  time: string;
  style: string;
  trainer: string;
  level: string;
  spots: number;
}

export const SCHEDULE: Record<string, ClassSlot[]> = {
  "Пн": [
    { time: "17:00", style: "Балет (дети)", trainer: "Е. Морозова", level: "4–7 лет", spots: 4 },
    { time: "18:00", style: "Hip-Hop", trainer: "Д. Ким", level: "С нуля", spots: 6 },
    { time: "19:00", style: "Contemporary", trainer: "А. Соколова", level: "С нуля", spots: 3 },
    { time: "20:00", style: "Heels", trainer: "А. Соколова", level: "С нуля", spots: 2 },
    { time: "21:00", style: "Стретчинг", trainer: "Е. Морозова", level: "Все уровни", spots: 8 },
  ],
  "Вт": [
    { time: "17:00", style: "K-Pop (дети)", trainer: "М. Волкова", level: "8–12 лет", spots: 5 },
    { time: "18:00", style: "Jazz-Funk", trainer: "М. Волкова", level: "С нуля", spots: 4 },
    { time: "19:00", style: "Breaking", trainer: "И. Лебедев", level: "С нуля", spots: 3 },
    { time: "20:00", style: "Hip-Hop", trainer: "А. Громов", level: "Профи", spots: 7 },
    { time: "21:00", style: "Heels", trainer: "А. Соколова", level: "Профи", spots: 5 },
  ],
  "Ср": [
    { time: "17:00", style: "Балет (дети)", trainer: "Е. Морозова", level: "8–12 лет", spots: 6 },
    { time: "18:00", style: "Contemporary", trainer: "А. Громов", level: "С нуля", spots: 4 },
    { time: "19:00", style: "K-Pop", trainer: "М. Волкова", level: "С нуля", spots: 2 },
    { time: "20:00", style: "Jazz-Funk", trainer: "М. Волкова", level: "Профи", spots: 6 },
    { time: "21:00", style: "Стретчинг", trainer: "Е. Морозова", level: "Все уровни", spots: 9 },
  ],
  "Чт": [
    { time: "17:00", style: "Breaking (дети)", trainer: "И. Лебедев", level: "8–12 лет", spots: 3 },
    { time: "18:00", style: "Hip-Hop", trainer: "Д. Ким", level: "С нуля", spots: 5 },
    { time: "19:00", style: "Heels", trainer: "А. Соколова", level: "С нуля", spots: 4 },
    { time: "20:00", style: "Contemporary", trainer: "А. Соколова", level: "Профи", spots: 6 },
    { time: "21:00", style: "Jazz-Funk", trainer: "М. Волкова", level: "С нуля", spots: 3 },
  ],
  "Пт": [
    { time: "17:00", style: "K-Pop (дети)", trainer: "М. Волкова", level: "8–12 лет", spots: 7 },
    { time: "18:00", style: "Breaking", trainer: "И. Лебедев", level: "Профи", spots: 4 },
    { time: "19:00", style: "Hip-Hop", trainer: "А. Громов", level: "С нуля", spots: 2 },
    { time: "20:00", style: "Heels", trainer: "А. Соколова", level: "Профи", spots: 5 },
    { time: "21:00", style: "Стретчинг", trainer: "Е. Морозова", level: "Все уровни", spots: 8 },
  ],
  "Сб": [
    { time: "11:00", style: "Балет (дети)", trainer: "Е. Морозова", level: "4–7 лет", spots: 5 },
    { time: "12:00", style: "Hip-Hop (дети)", trainer: "Д. Ким", level: "8–12 лет", spots: 4 },
    { time: "13:00", style: "Contemporary", trainer: "А. Громов", level: "С нуля", spots: 6 },
    { time: "14:00", style: "K-Pop", trainer: "М. Волкова", level: "С нуля", spots: 3 },
    { time: "15:00", style: "Jazz-Funk", trainer: "М. Волкова", level: "С нуля", spots: 7 },
  ],
  "Вс": [
    { time: "12:00", style: "Стретчинг", trainer: "Е. Морозова", level: "Все уровни", spots: 10 },
    { time: "13:00", style: "Heels", trainer: "А. Соколова", level: "С нуля", spots: 4 },
    { time: "14:00", style: "Breaking", trainer: "И. Лебедев", level: "С нуля", spots: 5 },
    { time: "15:00", style: "Hip-Hop", trainer: "Д. Ким", level: "Профи", spots: 6 },
    { time: "16:00", style: "Contemporary", trainer: "А. Соколова", level: "С нуля", spots: 3 },
  ],
};

export interface Plan {
  name: string;
  price: string;
  per: string;
  features: string[];
  featured?: boolean;
  cta: string;
}

export const PLANS: Plan[] = [
  {
    name: "Пробное",
    price: "0 ₽",
    per: "первое занятие",
    features: [
      "1 занятие любого направления",
      "Знакомство с тренером",
      "Подбор группы по уровню",
      "Без обязательств",
    ],
    cta: "Записаться бесплатно",
  },
  {
    name: "Стандарт",
    price: "4 900 ₽",
    per: "8 занятий / месяц",
    features: [
      "8 занятий в месяц",
      "Любые направления",
      "Заморозка до 7 дней",
      "Доступ в закрытый чат студии",
      "Скидка 10% на мастер-классы",
    ],
    featured: true,
    cta: "Выбрать Стандарт",
  },
  {
    name: "Безлимит",
    price: "12 000 ₽",
    per: "месяц без ограничений",
    features: [
      "Безлимит занятий",
      "Все направления и уровни",
      "2 индивидуальных занятия",
      "Заморозка до 14 дней",
      "Приоритетная запись на ивенты",
    ],
    cta: "Выбрать Безлимит",
  },
];

export const GALLERY: { src: string; caption: string }[] = [
  {
    src: "images/gallery-1.jpg",
    caption: "Вечерний перформанс",
  },
  {
    src: "images/gallery-2.jpg",
    caption: "Балетная группа",
  },
  {
    src: "images/gallery-3.jpg",
    caption: "Парный танец",
  },
  {
    src: "images/gallery-4.jpg",
    caption: "У станка",
  },
  {
    src: "images/gallery-5.jpg",
    caption: "Брейкинг-джем",
  },
  {
    src: "images/gallery-6.jpg",
    caption: "Соло на сцене",
  },
  {
    src: "images/gallery-7.jpg",
    caption: "Детская группа",
  },
  {
    src: "images/gallery-8.jpg",
    caption: "Классика",
  },
  {
    src: "images/gallery-9.jpg",
    caption: "Heels-класс",
  },
  {
    src: "images/gallery-10.jpg",
    caption: "Тренировка сверху",
  },
  {
    src: "images/gallery-11.jpg",
    caption: "Уличный стиль",
  },
  {
    src: "images/gallery-12.jpg",
    caption: "Разминка",
  },
];

export interface Review {
  name: string;
  role: string;
  text: string;
  stars: number;
}

export const REVIEWS: Review[] = [
  {
    name: "Ксения Р.",
    role: "Heels, 8 месяцев",
    text: "Пришла с нулевым опытом и двумя левыми ногами. Через полгода танцевала на отчётном концерте. Анна — волшебница: объясняет так, что тело само всё понимает.",
    stars: 5,
  },
  {
    name: "Тимур А.",
    role: "Breaking, 1 год",
    text: "Игорь ставит технику как в спорте: разминка, база, прогрессия. За год освоил фризы, о которых мечтал с детства. Атмосфера в зале — огонь.",
    stars: 5,
  },
  {
    name: "Ольга В.",
    role: "Балет для дочери, 6 лет",
    text: "Дочка бежит на занятия с радостью. Елена Петровна — педагог от Бога: дисциплина без слёз, результат без стресса. Отдельное спасибо за отчёты родителям.",
    stars: 5,
  },
  {
    name: "Дарья М.",
    role: "Contemporary, 5 месяцев",
    text: "Я боялась, что «не моё» и «уже поздно». Оказалось — самое моё. Группа тёплая, тренеры внимательные, а после занятия будто перезагрузка.",
    stars: 5,
  },
  {
    name: "Максим С.",
    role: "Hip-Hop, 3 месяца",
    text: "Записался на пробное из любопытства, остался на абонемент. Дмитрий разбирает каждую связку по косточкам — прогресс виден с каждой недели.",
    stars: 5,
  },
];

export const FAQ = [
  {
    q: "Я никогда не танцевал. Мне подойдёт?",
    a: "Конечно. Большинство наших учеников пришли с нуля. Группы «С нуля» построены так, чтобы вы освоили базу в комфортном темпе: тренер разбирает каждое движение и даёт вариации под разный уровень.",
  },
  {
    q: "Что взять с собой на первое занятие?",
    a: "Удобную одежду, в которой легко двигаться, сменную обувь или носки и воду. Для хилса нужны каблуки на устойчивом каблуке — если их нет, первое занятие можно пройти в кроссовках.",
  },
  {
    q: "С какого возраста можно заниматься?",
    a: "Детские группы — с 4 лет (балет, ритмика, K-Pop, брейкинг). Взрослые направления — с 12–16 лет в зависимости от стиля. Точную возрастную категорию смотрите в расписании.",
  },
  {
    q: "Можно ли заморозить абонемент?",
    a: "Да. По абонементу «Стандарт» доступна заморозка до 7 дней, по «Безлимиту» — до 14 дней. Просто напишите нам в VK, и мы приостановим срок действия.",
  },
  {
    q: "Как записаться на бесплатное пробное?",
    a: "Оставьте заявку в форме на этой странице или напишите в нашу группу VK. Мы перезвоним, подберём удобное время и направление — и ждём вас в зале.",
  },
];
