export const BRAND = {
  name: "Очаг",
  tagline: "Домашняя кухня",
  email: "hello@ochag.ru",
  phone: "+7 495 000 00 00",
  instagram: "@ochag_dining",
};

export const NAV_ITEMS = [
  { label: "Меню", href: "#menu" },
  { label: "Философия", href: "#philosophy" },
  { label: "Процесс", href: "#process" },
  { label: "Бронь", href: "#reserve" },
] as const;

export const IMAGES = {
  hero: "https://images.unsplash.com/photo-1663530761401-15eefb544889?w=1800&h=1100&fit=crop&auto=format",
  philosophy: "https://images.unsplash.com/photo-1636647511729-6703539ba71f?w=900&h=1100&fit=crop&auto=format",
  atmosphere: "https://images.unsplash.com/photo-1731941465921-eb4285693713?w=1400&h=700&fit=crop&auto=format",
} as const;

export const DISHES = [
  {
    id: 1,
    name: "Томлёные говяжьи рёбрышки",
    subtitle: "Красное вино · Корнеплоды · Тимьян",
    tag: "Фирменное",
    img: "https://images.unsplash.com/photo-1546964124-0cce460f38ef?w=600&h=720&fit=crop&auto=format",
    price: "6 800 ₽",
  },
  {
    id: 2,
    name: "Лосось в масле",
    subtitle: "Бёль-блан · Икра · Фенхель",
    tag: "Сезонное",
    img: "https://images.unsplash.com/photo-1712334562767-5d366d0c40d9?w=600&h=720&fit=crop&auto=format",
    price: "5 800 ₽",
  },
  {
    id: 3,
    name: "Крем-суп из белых грибов",
    subtitle: "Трюфельный крем · Бриошь · Шнитт-лук",
    tag: "Закуска",
    img: "https://images.unsplash.com/photo-1619860859762-0569749bc607?w=600&h=720&fit=crop&auto=format",
    price: "3 400 ₽",
  },
  {
    id: 4,
    name: "Каре ягнёнка с травами",
    subtitle: "Ореховая корочка · Рататуй · Соус",
    tag: "Выбор шефа",
    img: "https://images.unsplash.com/photo-1692106914421-e04e1066bd62?w=600&h=720&fit=crop&auto=format",
    price: "7 400 ₽",
  },
] as const;

export const ADVANTAGES = [
  {
    number: "01",
    title: "Продукты с утреннего рынка",
    body: "Каждое блюдо начинается с фермерского рынка. Мы работаем напрямую с небольшими производителями — без посредников и компромиссов.",
  },
  {
    number: "02",
    title: "Частный шеф в вашей кухне",
    body: "Наши повара готовят, подают и сервируют у вас дома. Вы принимаете гостей — мы берём на себя всё от mise en place до последней тарелки.",
  },
  {
    number: "03",
    title: "Меню, созданное для вас",
    body: "Диетические предпочтения, любимое блюдо из детства, философия винных пар — каждая деталь учитывается и адаптируется.",
  },
  {
    number: "04",
    title: "Ресторанное качество. Без ресторанного шума.",
    body: "Тишина приватного вечера, тепло собственного стола и еда, достойная мишленовского упоминания.",
  },
] as const;

export const STEPS = [
  {
    step: "I",
    title: "Консультация",
    body: "Обсуждаем гостей, повод, предпочтения и диетические ограничения. Не форма — настоящий разговор.",
  },
  {
    step: "II",
    title: "Предложение меню",
    body: "В течение 24 часов шеф присылает сезонное персональное меню из 4–6 блюд с рекомендациями по винам.",
  },
  {
    step: "III",
    title: "Мы приезжаем к вам",
    body: "Вечером шеф приезжает за два часа, тихо всё подготавливает — и ваша кухня становится его сценой.",
  },
  {
    step: "IV",
    title: "Вы просто наслаждаетесь",
    body: "Блюдо за блюдом разворачивается ваш вечер. Мы уезжаем, оставив кухню безупречно чистой.",
  },
] as const;