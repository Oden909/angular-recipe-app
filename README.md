# Recipe App - Angular приложение рецептов

Это Angular приложение для просмотра рецептов с фильтрацией по категориям и сложности.

## Установка и запуск

### 1. Установка зависимостей
```bash
npm install
```

### 2. Запуск приложения
```bash
npm start
# или
ng serve
```

Приложение будет доступно по адресу: http://localhost:4200

## Функциональность

- ✅ Просмотр списка рецептов
- ✅ Фильтрация по категориям (Breakfast/Lunch/Dinner)  
- ✅ Фильтрация по сложности (All/Easy/Medium)
- ✅ Детальный просмотр рецепта с инструкциями
- ✅ Адаптивный дизайн
- ✅ Роутинг между страницами

## Структура проекта

```
src/
├── app/
│   ├── components/
│   │   ├── recipes/              # Главная страница со списком рецептов
│   │   └── recipe-detail/        # Страница детального просмотра
│   ├── models/
│   │   └── recipe.interface.ts   # Интерфейс рецепта
│   ├── services/
│   │   └── recipe.service.ts     # Сервис для работы с API
│   ├── app-routing.module.ts     # Настройка роутинга
│   └── app.module.ts            # Главный модуль приложения
└── styles.css                  # Глобальные стили
```

## API

Приложение использует бесплатный API dummyjson.com:
- Список рецептов: https://dummyjson.com/recipes?limit=50
- Конкретный рецепт: https://dummyjson.com/recipes/{id}

## Роутинг

- `/` - редирект на `/breakfast/all`
- `/breakfast/:difficulty` - рецепты завтрака с фильтром сложности
- `/lunch/:difficulty` - рецепты обеда с фильтром сложности  
- `/dinner/:difficulty` - рецепты ужина с фильтром сложности
- `/recipe/:id` - детальный просмотр рецепта

## Технологии

- Angular 18+
- TypeScript
- Bootstrap 5
- RxJS
- Angular Router
