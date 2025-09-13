# React + Node.js + Tailwind CSS Project

Полнофункциональное веб-приложение с React frontend, Node.js backend и Tailwind CSS для стилизации.

## 🚀 Возможности

- **Frontend**: React 18 с Vite для быстрой разработки
- **Backend**: Node.js с Express.js
- **Стилизация**: Tailwind CSS
- **API**: RESTful API с CORS поддержкой
- **Todo List**: Полнофункциональное приложение для управления задачами

## 📁 Структура проекта

```
├── frontend/          # React приложение
│   ├── src/
│   │   ├── App.jsx    # Главный компонент
│   │   ├── main.jsx   # Точка входа
│   │   └── index.css  # Стили с Tailwind
│   ├── package.json
│   └── vite.config.js
├── backend/           # Node.js сервер
│   ├── server.js      # Express сервер
│   └── package.json
└── package.json       # Корневой package.json
```

## 🛠 Установка и запуск

### 1. Установка всех зависимостей

```bash
npm run install-all
```

### 2. Запуск в режиме разработки

```bash
npm run dev
```

Это запустит:
- Frontend на http://localhost:3000
- Backend на http://localhost:5000

### 3. Альтернативный запуск

#### Запуск только frontend:
```bash
npm run client
```

#### Запуск только backend:
```bash
npm run server
```

## 📡 API Endpoints

- `GET /api/hello` - Приветственное сообщение
- `GET /api/todos` - Получить все задачи
- `POST /api/todos` - Создать новую задачу
- `PUT /api/todos/:id` - Обновить задачу
- `DELETE /api/todos/:id` - Удалить задачу
- `GET /api/health` - Проверка состояния сервера

## 🎨 Используемые технологии

### Frontend
- React 18
- Vite
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express.js
- CORS
- dotenv

## 🔧 Разработка

### Добавление новых зависимостей

**Frontend:**
```bash
cd frontend
npm install package-name
```

**Backend:**
```bash
cd backend
npm install package-name
```

### Сборка для продакшена

```bash
npm run build
```

## 📝 Примеры использования

### Создание новой задачи
```javascript
const response = await axios.post('/api/todos', { 
  text: 'Новая задача' 
})
```

### Получение всех задач
```javascript
const response = await axios.get('/api/todos')
console.log(response.data)
```

## 🤝 Вклад в проект

1. Форкните репозиторий
2. Создайте ветку для новой функции
3. Внесите изменения
4. Создайте Pull Request

## 📄 Лицензия

MIT License
