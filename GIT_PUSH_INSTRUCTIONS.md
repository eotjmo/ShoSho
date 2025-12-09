# Інструкція для push змін на сервер через Git

## Крок 1: Перевірте поточний стан

```bash
git status
```

## Крок 2: Додайте змінені файли

Якщо є незбережені зміни, додайте їх:

```bash
git add backend/server.js
git add frontend/script.js
git add frontend/menu.js
git add frontend/index.html
git add frontend/menu.html
```

Або додайте всі зміни:

```bash
git add .
```

## Крок 3: Створіть commit

```bash
git commit -m "Додано CORS, автоматичний імпорт меню та виправлення для VPS"
```

## Крок 4: Синхронізуйте з віддаленим репозиторієм

Якщо є розбіжності (як показав `git status`), спочатку зробіть pull:

```bash
git pull origin main --rebase
```

Або якщо хочете злити зміни:

```bash
git pull origin main
```

## Крок 5: Push на сервер

```bash
git push origin main
```

Якщо виникають проблеми з push, використайте force (обережно!):

```bash
git push origin main --force
```

## Альтернатива: Якщо потрібно push на VPS напряму

Якщо ваш VPS має git репозиторій, ви можете:

1. **Через SSH на VPS:**
```bash
ssh user@31.56.39.226
cd /шлях/до/проекту
git pull origin main
```

2. **Або налаштуйте автоматичний deploy через git hook** (post-receive hook на сервері)

## Важливо:

- Переконайтеся, що файл `ShoSho.Menu.json` також є в репозиторії (якщо потрібно)
- Переконайтеся, що `node_modules` не включені в git (додайте до `.gitignore` якщо потрібно)
- Після push на VPS перезапустіть сервер

## Перевірка після push:

На VPS виконайте:

```bash
cd /шлях/до/проекту
git pull
cd backend
node server.js
```

Або якщо використовуєте PM2:

```bash
cd /шлях/до/проекту
git pull
pm2 restart shosho-backend
```

