# AI Context — Kitchen Hub

## Проект

Репозиторий содержит лендинг-шаблон (`src/`, `references/`) и новый чистый проект в `re-build/` для премиального лендинга домашней кухни.

---

## Итерация 1 — Базовый каркас лендинга (23.06.2026)

### Что сделано

Создан самостоятельный React-проект в папке `re-build/`:

**Стек:** Vite 6 + React 18 + TypeScript + Tailwind CSS 4

**Структура:**
```
re-build/
├── src/
│   ├── App.tsx                    # Сборка секций лендинга
│   ├── main.tsx
│   ├── data/content.ts          # Контент, изображения, блюда, шаги
│   ├── lib/utils.ts             # cn() helper
│   ├── styles/
│   │   ├── index.css            # Tailwind + theme
│   │   └── theme.css            # CSS-переменные палитры
│   └── components/
│       ├── layout/              # Navbar, Footer
│       ├── sections/            # Hero, Menu, Philosophy, AtmosphereBreak, HowItWorks, Booking
│       └── ui/                  # Button, SectionLabel, SectionHeading
├── index.html
├── vite.config.ts
├── package.json
└── tsconfig.*
```

**Цветовая палитра v2** (файл `colors/colors-1.txt`, переменные в `src/styles/theme.css`):
- Carbon Black `#1f1f1f`, Graphite `#2c2c2c`
- Dark Raspberry `#79143d` (primary), Toasted Almond `#c68e5e` (accent)
- Parchment `#f5f0e9`, Soft Linen `#ede6dc`
- Black Cherry `#520000` (secondary, destructive)
- Tailwind-классы: `bg-background`, `text-foreground`, `text-accent`, `bg-primary`, `bg-card` и др.

**Секции лендинга:**
1. **Navbar** — фиксированный, с мобильным меню
2. **Hero** — полноэкранный визуал, заголовок, два CTA
3. **Menu** — карточки блюд (4 позиции, Unsplash)
4. **Philosophy** — «Почему мы» с sticky-изображением
5. **AtmosphereBreak** — цитата на фоне стола
6. **HowItWorks** — 4 шага процесса
7. **Booking** — форма бронирования + контакты
8. **Footer**

**Бренд:** «Очаг» — премиальная домашняя кухня (русскоязычный контент).

**Шрифты:** Playfair Display (заголовки) + Lato (текст), подключены через Google Fonts.

### Команды

```bash
cd re-build
npm install
npm run dev      # dev-сервер
npm run build    # production-сборка
```

### Статус сборки

`npm run build` — успешно (проверено 23.06.2026).

---

## Итерация 2 — Hero-заголовок на мобильных (24.06.2026)

### Что исправлено

В `src/components/sections/Hero.tsx` улучшено отображение заголовка «Изысканная кухня, в вашем доме.»:

- Уменьшен минимальный размер шрифта: `clamp(2rem, 3.5vw + 1.125rem, 6rem)` вместо `clamp(2.8rem, 7vw, 6rem)` — заголовок не давит на узких экранах.
- Увеличен межстрочный интервал на мобильных (`leading-[1.18]`), плавно сужается к `1.05` на десктопе — убрано визуальное обрезание засечек Playfair Display.
- Добавлен `text-balance` для более гармоничных переносов.
- На мобильных «Изысканная» и «кухня,» выводятся отдельными строками; с `md` снова в одну строку — осознанный ритм вместо случайного переноса.
- Боковые отступы секции: `px-6` на малых экранах, `px-8` с `sm`.

---

## Итерация 3 — Обновление цветовой палитры (24.06.2026)

### Что изменено

Палитра обновлена с терракотовой на вишнёво-терракотовую (источник: `colors/colors-1.txt`):

| Роль | Было | Стало |
|------|------|-------|
| Primary | `#A85C3C` | Dark Raspberry `#79143d` |
| Accent | `#C68E5E` | Toasted Almond `#c68e5e` (без изменений) |
| Secondary | `#3A3028` | Black Cherry `#520000` |
| Muted text | `#A89880` | mix Toasted Almond + Soft Linen |

В `src/styles/theme.css` добавлены именованные переменные палитры (`--carbon-black`, `--dark-raspberry` и др.) и семантические токены через них. Градиенты и оверлеи в секциях переведены на `color-mix` / `var(--*)`. Hover кнопок: primary → accent с контрастным `accent-foreground`; outline — подсветка `primary/50`.

### Следующие шаги (не реализовано)

- Секция отзывов (есть в `references/App.tsx`, не входила в требования итерации 1)
- Анимации при скролле
- Локализация / переключение языка
- Интеграция формы с бэкендом
- Замена Unsplash-изображений на финальные ассеты