# Паросток

Односторінковий сайт інтернет-магазину кімнатних рослин «Паросток». На сторінці є банер, каталог із шести рослин з пошуком за назвою, лічильник кошика, блок про доставку і контакти.

**Сайт:** https://imsyrexx.github.io/parostok/

## Технології

- React 19
- Vite 8
- CSS (змінні, Flexbox, Grid, медіазапити)
- oxlint
- GitHub Actions і GitHub Pages

## Структура проєкту

```
parostok/
├── .github/workflows/deploy.yml   сценарій збирання і публікації
├── public/                        файли, що копіюються без змін
│   ├── images/                    фотографії рослин і credits.txt
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/                Header, Hero, Catalog, Card, Section, Footer
│   ├── data/products.js           дані каталогу
│   ├── App.jsx
│   ├── main.jsx
│   ├── variables.css
│   └── style.css
├── index.html
├── package.json
└── vite.config.js
```

## Запуск на локальному комп'ютері

Потрібен Node.js 20.19 або новіший.

```
npm install
npm run dev
```

Сайт відкриється за адресою http://localhost:5173/parostok/.

Збирання робочої версії: `npm run build`, результат з'являється в теці `dist`.

## Публікація

Після кожного `git push` у гілку `main` сценарій `deploy.yml` встановлює залежності, збирає проєкт і публікує теку `dist` на GitHub Pages. У `vite.config.js` задано `base: '/parostok/'`, бо сайт працює в підтеці репозиторію.

## Автор

Осипенко Денис, 2026
