# Техническая спецификация — Ветклиника "Хвост и Лапа"

## Зависимости

| Пакет | Версия | Назначение |
|-------|--------|------------|
| react | ^19.1 | UI-фреймворк |
| react-dom | ^19.1 | React DOM рендеринг |
| gsap | ^3.13 | Анимации, ScrollTrigger, SplitText, DrawSVG |
| lenis | ^1.3 | Плавный скролл (React-поддержка) |
| imagesloaded | ^5.0 | Предзагрузка изображений для Flip-состояний |
| tailwindcss | ^4.1 | Утилитарные CSS-стили |
| @tailwindcss/vite | ^4.1 | Интеграция Tailwind с Vite |
| vite | ^6.3 | Сборщик |
| @vitejs/plugin-react | ^4.5 | React-поддержка в Vite |
| typescript | ^5.8 | Типизация |
| @types/react | ^19.1 | Типы React |
| @types/react-dom | ^19.1 | Типы React DOM |

**Библиотеки компонентов не используются** — дизайн полностью кастомный, все компоненты (кнопки, карточки, навигация, карусель) реализуются вручную через Tailwind CSS.

**Yandex Maps API** загружается через асинхронный `<script>` в `index.html` (не через npm). Ключ API подставляется при деплое.

---

## Компоненты

### Layout

| Компонент | Источник | Переиспользование |
|-----------|----------|-------------------|
| Navigation | Кастомный | Глобальный, fixed top, изменяет фон при скролле |
| Footer | Кастомный | Глобальный |

### Секции

| Компонент | Источник | Примечания |
|-----------|----------|------------|
| HeroSection | Кастомный | Полноэкранный, 2-колоночный асимметричный лейаут |
| PinnedServicesSection | Кастомный | ScrollTrigger pin, 300vh, 6 карточек с кроссфейдом |
| StatsBandSection | Кастомный | 4 счётчика с анимацией |
| TeamSection | Кастомный | 3 карточки врачей |
| ServicesGridSection | Кастомный | 6 карточек услуг в сетке |
| TestimonialsSection | Кастомный | Карусель с авто-перелистыванием |
| EmergencyStripSection | Кастомный | Пульсирующий фон, золотой баннер |
| ContactMapSection | Кастомный | 2 колонки: контакты + интерактивная карта Yandex |

### Переиспользуемые компоненты

| Компонент | Источник | Где используется |
|-----------|----------|-----------------|
| ServiceCard | Кастомный | ServicesGridSection (×6) — карточка услуги с иконкой, описанием, ценой |
| DoctorCard | Кастомный | TeamSection (×3) — карточка врача с фото, именем, специализацией, био |
| TestimonialCard | Кастомный | TestimonialsSection (×3) — карточка отзыва с рейтингом, цитатой, автором |
| SectionHeader | Кастомный | TeamSection, ServicesGridSection, TestimonialsSection — единый паттерн: eyebrow + headline + subline |
| DecorativeBlobs | Кастомный | HeroSection — 2 CSS-анимированных blob-формы на фоне |
| PawPrintTrail | Кастомный | Декоративный разделитель между секциями |
| CountUpNumber | Кастомный | StatsBandSection (×3) — анимированный счётчик с GSAP |

### Хуки

| Хук | Назначение |
|-----|------------|
| useScrollReveal | GSAP ScrollTrigger fade-in (opacity 0→1, y: 40→0) с настраиваемыми параметрами. Используется во всех секциях для входных анимаций |
| useLenis | Инициализация Lenis, интеграция с GSAP ScrollTrigger |

---

## Анимационные реализации

| Анимация | Библиотека | Подход | Сложность |
|----------|-----------|--------|-----------|
| Плавный скролл | Lenis | Глобальная инициализация, связь с GSAP ticker | Low |
| Scroll-triggered fade-in | GSAP + ScrollTrigger | useScrollReveal hook — reusable для всех секций | Low |
| Hero parallax (изображение) | GSAP + ScrollTrigger | scrub: true, yPercent: -8 на изображении | Low |
| Hero blob floating | CSS keyframes | Чисто CSS, y: ±15–20px, 7–8s infinite ease-in-out | Low |
| **Pinned services showcase** | GSAP + ScrollTrigger | Pin sticky-контейнера на 300vh, scrub: 1, timeline с 6 сегментами, crossfade opacity + scale картинок | **High** |
| Counter animation (stats) | GSAP + ScrollTrigger | Отдельный tween на каждый счётчик, innerText с шагом, "+" suffix с scale-pop | Medium |
| **Testimonial carousel** | CSS transitions + React state | translateX + opacity, 0.4s ease-in-out; auto-advance setInterval 5s; manual: стрелки/точки | **Medium** |
| Emergency strip pulse | CSS keyframes | Radial-gradient, scale 0→1.5, opacity 0.15→0, 3s infinite | Low |
| Card hover (lift + shadow) | CSS transitions | translateY + box-shadow, cubic-bezier(0.4, 0, 0.2, 1) | Low |
| Nav background transition | ScrollTrigger | ScrollTrigger на 50px порог, toggle класса для backdrop-filter blur | Low |
| Page load sequence | GSAP timeline | Последовательный timeline: bg → headline → subline → CTAs → image → nav | Low |

---

## Состояние и логика

**Карусель отзывов (TestimonialsSection)** — управляет `activeIndex` через `useState`. Логика:
- Auto-advance: `setInterval` каждые 5000ms, сбрасывается при ручном переключении
- Переход: CSS-классы с `translateX` + `opacity`, таймаут 400ms совпадает с CSS transition
- Безостановочный цикл: `(prev + 1) % total`

**Адаптив pinned-секции:** на мобильных (≤479px) ScrollTrigger pin отключается — карточки услуг рендерятся как обычный вертикальный список с fade-in анимациями. Определяется через `matchMedia` в ScrollTrigger.

**Lenis + ScrollTrigger интеграция:** единая точка инициализации — Lenis обновляет ScrollTrigger через `lenis.on('scroll', ScrollTrigger.update)` и GSAP ticker вызывает `lenis.raf`. Без этого pinning и scrub не будут работать корректно.

---

## Прочие решения

**Шрифт Inter** — загружается через Google Fonts CDN в `index.html` (веса 300, 400, 500, 600, 700). Не через npm, т.к. это variable-font и веб-подключение оптимальнее.

**Иконки** — inline SVG-компоненты, не библиотека. 12 кастомных иконок (стетоскоп, скальпель, шприц, ножницы, монитор, кровать, телефон, MapPin, часы, звезда, chevron, меню/закрыть). Переиспользуемый `Icon` компонент с пропсами `name`, `size`, `color`.

**Карта Yandex** — загружается через `<script src="https://api-maps.yandex.ru/...">` в `index.html`. React-компонент `YandexMap` инициализирует карту в `useEffect` через `ymaps.ready()`. Кастомный маркер — paw print иконка. Падбэк: статичная карта-изображение при недоступности API.
