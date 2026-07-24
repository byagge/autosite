# Деплой Auto.Hunt → autohunt.monocode.app

База `data/db` лежит в git и приезжает на сервер вместе с кодом.

---

## На сервере (по шагам)

### 1. Node.js 20 + PM2 + Nginx + Certbot

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs nginx git
sudo npm install -g pm2
sudo apt-get install -y certbot python3-certbot-nginx
node -v
npm -v
```

### 2. Клон и пакеты

```bash
sudo mkdir -p /var/www
cd /var/www
sudo git clone <URL_РЕПОЗИТОРИЯ> autocars
sudo chown -R $USER:$USER /var/www/autocars
cd /var/www/autocars
npm ci
mkdir -p public/uploads/cars
chmod -R u+rwX data public/uploads
```

### 3. `.env`

```bash
cp .env.example .env
nano .env
```

Вставьте:

```env
NODE_ENV=production
PORT=3000
ADMIN_PASSWORD=<пароль_от_12_символов>
ADMIN_SECRET=<сгенерировать_командой_ниже>
```

Секрет:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

### 4. Сборка и PM2

```bash
cd /var/www/autocars
npm run build
pm2 start npm --name autohunt -- start
pm2 save
pm2 startup
```

Выполните команду, которую выведет `pm2 startup`.

### 5. DNS

A-запись: `autohunt` → IP сервера (зона `monocode.app`).

```bash
dig +short autohunt.monocode.app
```

### 6. Nginx

```bash
sudo nano /etc/nginx/sites-available/autohunt.monocode.app
```

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name autohunt.monocode.app;

    client_max_body_size 25M;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
sudo ln -sf /etc/nginx/sites-available/autohunt.monocode.app /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### 7. HTTPS

```bash
sudo certbot --nginx -d autohunt.monocode.app
```

Сайт: https://autohunt.monocode.app  
Админка: https://autohunt.monocode.app/admin

### 8. Обновление (с новой базой из git)

```bash
cd /var/www/autocars
git pull
npm ci
npm run build
pm2 restart autohunt
```

`public/uploads/cars` в git не лежит — картинки остаются на сервере (или заливайте отдельно).

### Пароль в `.env`

Значения со спецсимволами (`#`, пробелы, `$`) — **в кавычках**:

```env
ADMIN_PASSWORD="your#password"
```

Без кавычек `#` обрезает значение (это комментарий).
