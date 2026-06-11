## О проекте

В папке должен лежать только один файл `.env.production`, так как конфиг `envFilePath: ['.env.development', '.env.production']`
берёт файлы по порядку. Если первого нет, берётся второй.

## Команды bash

- `pm2 list` - смотреть все процессы, запущенные в фоном
- `htop` - смотреть все процессы в системе
- `ncdu` - посмотреть память на жестком диске
- `df -h` - сколько всего доступно места на VDS
- `sudo systemctl restart nginx` - перезапустить nginx
- `nano filename` - открыть файл текстовым редактором. `Ctrl-O` > `Enter` - записать файл, `Ctrl-X` - выйти из редактора

## Команды Postgres

- `sudo -i -u postgres psql` - войти в консоль Postgres
- `\c mg_db` - подключиться к базе данных mg_db
- `\conninfo` - информация о подключении
- `GRANT ALL PRIVILEGES ON SCHEMA public TO mg_admin;` - дать привилегии учетной записи
- `\l` - список всех баз данных
- `\du` - список всех пользователей
- `\dt` - список таблиц
- `TABLE users;` - открыть таблицу users. Выйти `q`
- `\q` - выйти из Postgres
- `UPDATE users SET "isEmailConfirmed" = true WHERE email = 'gladosq@gmail.com';`
  Апдейт значения, когда столбец не в snake_case;

Запуск первого процесса в pm2 (nest)
`pm2 start npm --name "mg-backend-nest" -- run "start:prod"`

### Создание квизов

На эндпоинте `/create` в массиве `files` файлы связаны с полем `content` через ключ `-path-`.

Для основного заголовка используется ключ `-mainImage` в конце имени файла, для вопросов `-path-{questionNumber}`. Например: `quizImage-fullhd-mainImage.png` или `quiz-img-path-2.mp4` (на конце - 2, значит связан со вторым вопросом).'
