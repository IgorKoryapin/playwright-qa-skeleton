# Бесплатный шаблон автоматизации тестирования на Playwright + TypeScript

[English quickstart](README.en.md)

Небольшой стартовый шаблон для автоматизации тестирования на Playwright + TypeScript — бесплатная урезанная версия [QA Automation Starter Kit](https://qa-automation-store.web.app/?utm_source=github&utm_medium=referral&utm_campaign=launch_2026_12&utm_content=repo_intro).

Два сьюта, и не нужно учить новый фреймворк: UI-тесты лежат в `tests/ui`, API-тесты — в `tests/api`. Page Object'ы заведены только для переиспользуемого поведения, а фикстуры сами готовят своё состояние. Поэтому проект остаётся читаемым, когда тестов становится больше.

## Обратная связь: пилот QA Skeleton

Попробуйте установить зависимости и запустить API-тесты (без браузера). UI-тесты — по желанию. Поделитесь результатом в [теме обратной связи](https://github.com/IgorKoryapin/playwright-qa-skeleton/issues/2). Даже неудачный запуск полезен: по замечаниям будем улучшать документацию и код. Условия набора первых 10 участников описаны в теме.

## Для кого

Для начинающих QA-инженеров и ручных тестировщиков, которые переходят в автоматизацию и хотят увидеть, как устроен настоящий проект на Playwright, прежде чем заводить собственный.

## Почему проект выглядит именно так

Три решения держат его в порядке со временем:

1. **UI- и API-сьюты разделены по папкам** (`tests/ui`, `tests/api`). Они падают по разным причинам, и разбирать их нужно отдельно.
2. **Page Object — только для переиспользуемого поведения.** Селектор, который нужен один раз, остаётся в тесте; селектор, который ходит из теста в тест, переезжает в page object.
3. **Фикстуры владеют подготовкой.** Тест, который получает `homePage` или `api`, гарантированно стартует в готовом состоянии — не нужно следить за порядком `beforeEach`.

## Требования

- Node.js 22.20+ (LTS)
- npm 10+

Каждая зависимость намеренно закреплена на одной точной версии — `@playwright/test` 1.65.1, `typescript` 6.0.3, `@types/node` 22.20.7. Никаких диапазонов с `^`: они уползают на версию, которую никто не запускал. Версии в бесплатной и полной версиях могут различаться: актуальные требования к полной версии смотрите на сайте.

Chromium нужен только для UI-сьюта; API-сьют работает без браузера.

## Быстрый старт

```bash
git clone https://github.com/IgorKoryapin/playwright-qa-skeleton.git
cd playwright-qa-skeleton
npm ci
npm run test:api
```

Если хотите попробовать UI-тесты, установите Chromium отдельно:

```bash
npx playwright install chromium
npm run test:ui
```

## Запуск сьютов

```bash
npm run test:api    # браузер не нужен — тесты ходят в публичный REST API
npm run test:ui     # нужен Chromium — тесты проверяют playwright.dev
npm run test        # оба сьюта
npm run typecheck   # строгий tsc, без неиспользуемых локальных переменных
npm run report      # открыть последний HTML-отчёт
```

API-сьют работает без браузера и обращается к публичному демо-API JSONPlaceholder. Если внешний сервис недоступен, это не обязательно ошибка настройки проекта.

## Структура

```
.
├── playwright.config.ts      # два проекта: ui + api
├── tsconfig.json             # строгий TypeScript
├── pages/
│   ├── BasePage.ts           # общие правила навигации и ожиданий
│   └── PlaywrightHomePage.ts # селекторы для playwright.dev
├── fixtures/
│   ├── test.ts               # фикстура для UI
│   └── api.ts                # фикстура для API (без браузера)
├── helpers/
│   └── apiClient.ts          # тонкая обёртка над APIRequestContext
└── tests/
    ├── ui/home.spec.ts       # smoke-тесты
    └── api/posts.spec.ts     # контрактные тесты
```

`BASE_URL` и `API_URL` по умолчанию указывают на публичные сайты, поэтому тесты работают сразу после установки. Переопределите их через переменные окружения, чтобы направить сьюты на своё приложение и API.

## Бесплатный шаблон и полная версия: в чём разница

| Возможность | Бесплатный шаблон | QA Automation Starter Kit |
| --- | --- | --- |
| Playwright + TypeScript | Да | Да |
| UI- и API-тесты | Да | Да |
| Page Object Model и fixtures | Да | Да |
| Тесты с PostgreSQL | Нет | Да |
| Docker Compose для локальной БД | Нет | Да |
| GitHub Actions: 5 шардов и объединённый HTML-отчёт | Нет | Да |
| Документация по установке и запуску на RU/EN | README репозитория | Да |
| 30 AI-промптов для QA Automation | Нет | Да |

Начните с бесплатного шаблона, если нужно разобраться в UI- и API-тестировании. Если для первого проекта дополнительно нужны проверка базы данных, инфраструктура в Docker и готовый пример CI, посмотрите полную версию.

**[Посмотреть полный комплект и цену](https://qa-automation-store.web.app/?utm_source=github&utm_medium=referral&utm_campaign=launch_2026_12&utm_content=repo_readme#included)**

## Бесплатные практические материалы

- [Пять шардов Playwright: реальные CI-замеры и методика сравнения](docs/sharding-benchmark-ru.md) — три успешных прогона, CSV и честные ограничения замера.


- [Чек-лист отладки нестабильных Playwright-тестов (EN)](docs/playwright-debugging-checklist.md) — диагностика UI/API, Trace Viewer, параллельность и CI.

- [Playwright с нуля: пошаговый гайд с примерами](https://qa-automation-store.web.app/blog/playwright-s-nulya-avtotesty.html?utm_source=github&utm_medium=referral&utm_campaign=launch_2026_12&utm_content=repo_guide_playwright)
- [API-тесты на Playwright: request, авторизация и схемы](https://qa-automation-store.web.app/blog/api-testy-na-playwright.html?utm_source=github&utm_medium=referral&utm_campaign=launch_2026_12&utm_content=repo_guide_api)
- [Как стать QA Automation с нуля: план на три месяца](https://qa-automation-store.web.app/blog/kak-stat-qa-avtomatizatorom.html?utm_source=github&utm_medium=referral&utm_campaign=launch_2026_12&utm_content=repo_guide_career)

## Лицензия

MIT — см. [LICENSE](LICENSE).
