# Pro Calculator

Тестовый React Native MVP на Expo + TypeScript с простым paywall-flow:

- первый запуск ведет в onboarding;
- после onboarding пользователь попадает на paywall;
- "покупка" подписки эмулируется;
- после покупки при следующем запуске сразу открывается главный экран;
- главный экран содержит платный калькулятор.

## Stack

- Expo
- React Native
- TypeScript
- React Navigation
- React Native Reanimated
- AsyncStorage

## Запуск

```bash
pnpm install
pnpm expo start -c
```

Дополнительно:

```bash
pnpm expo run:ios
pnpm expo run:android
pnpm tsc --noEmit
```

## Архитектура

Приложение построено вокруг простого корневого flow без сложных guard-веток.

Основная идея:

- `App.tsx` поднимает базовые провайдеры;
- `AppNavigator` читает сохраненное состояние из `AsyncStorage`;
- в зависимости от флагов выбирается стартовый экран:
  - `Onboarding`
  - `Paywall`
  - `Home`

Храним два флага:

- `hasCompletedOnboarding`
- `hasActiveSubscription`

Логика входа в приложение:

1. Если подписка активна, открывается `Home`.
2. Если подписки нет, но onboarding уже пройден, открывается `Paywall`.
3. Если это первый запуск, открывается `Onboarding`.

### Слои

- `screens/` содержат screen-level UI и orchestration-логику;
- `components/` содержат переиспользуемые UI-блоки;
- `storage/` изолирует работу с `AsyncStorage`;
- `utils/` содержат чистую бизнес-логику калькулятора и layout клавиатуры;
- `types/` содержат типы и константы навигации;
- `theme/` содержит базовые дизайн-токены.

Такой подход помогает держать UI и state-flow раздельно:

- навигация не знает деталей экрана;
- экран не хранит storage-логику напрямую;
- калькуляторная логика вынесена из JSX в helper-функции.

## Структура проекта

```text
.
├── App.tsx
├── app.json
├── babel.config.js
├── index.js
├── package.json
├── tsconfig.json
└── src
    ├── components
    │   ├── AppLoader.tsx
    │   ├── CalculatorKeyboard.tsx
    │   ├── PlanCard.tsx
    │   └── PrimaryButton.tsx
    ├── navigation
    │   └── AppNavigator.tsx
    ├── screens
    │   ├── HomeScreen.tsx
    │   ├── OnboardingScreen.tsx
    │   └── PaywallScreen.tsx
    ├── storage
    │   └── appStorage.ts
    ├── theme
    │   ├── colors.ts
    │   └── spacing.ts
    ├── types
    │   └── navigation.ts
    └── utils
        ├── calculator.ts
        └── calculatorLayout.ts
```

## Основные экраны

### Onboarding

- знакомит с ценностью продукта;
- сохраняет факт прохождения onboarding;
- переводит пользователя на paywall.

### Paywall

- показывает 2 плана;
- поддерживает выбор плана;
- эмулирует покупку;
- после "покупки" сохраняет подписку и переводит на главный экран;
- поддерживает возврат назад.

### Home

- показывает калькулятор;
- поддерживает базовые операции: `+`, `-`, `x`, `/`, `.`, `C`, `=`;
- содержит кнопку выхода, которая очищает onboarding и подписку.

## Что бы улучшил при большем времени

- Добавил бы тесты:
  - unit-тесты для `calculator.ts`
  - тесты для storage-слоя
  - integration/UI tests для основного flow

- Разделил бы app-flow и presentation еще сильнее:
  - отдельный `useAppBootstrap`
  - отдельный `useCalculator`
  - более явные domain-типизации для paywall и purchase state

- Улучшил бы UX:
  - более богатый onboarding на 2 шага
  - loading/error states для покупки
  - haptics на нажатия клавиатуры
  - анимации переходов между состояниями

- Добавил бы реальную монетизацию:
  - StoreKit / Google Play Billing abstraction
  - восстановление покупок
  - валидацию purchase state

- Усилил бы устойчивость:
  - централизованный error boundary
  - логирование неожиданных ошибок
  - защита от race conditions при bootstrap/purchase/reset

- Подготовил бы проект к масштабированию:
  - линтер и formatter конфиги
  - env-конфигурацию
  - CI для typecheck и tests
  - feature-oriented folder structure, если приложение начнет расти
