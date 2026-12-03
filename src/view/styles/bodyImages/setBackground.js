// функция помещает случайный фон на страницу
import { DataSet } from '../../../services/data/DataSet.js';
import { setColorMenu } from './setColorMenu.js';
import { closeNavbar } from './setBackground/closeNavbar.js';
import { scrollingBackground } from './setBackground/scrollingBackground.js';

 // Асинхронно устанавливает случайный фоновый рисунок для страницы.
 // Ждёт полной загрузки изображения, чтобы избежать моргания или пустого фона.
export async function setBackground() {

  // Сформировать полный путь к изображению
  const numberImg = Math.floor(Math.random() * 113) + 1;
  const imageUrl = `css/images/background${numberImg}.jpg`;

  // Запомнить номер последнего выбранного фона, используется в других функциях
  DataSet.numberBackground = numberImg;

  // Получить ссылку на <body>
  const tegBody = document.body;

  // Добавить плавный переход между фонами
  tegBody.style.transition = "background-image 1s ease-in-out";

  // Предварительно загрузить картинку через объект Image
  // и ждать, пока она полностью загрузится. Картинка не используется на прямую
  // а вытягивается из кеша по ссылке из объекта Image. Это реализовано в браузере
await new Promise((resolve) => {
  const img = new Image();
  img.src = imageUrl;

  // Если картинка загрузилась — ставим фон
  img.onload = () => {
    // document.body.style.backgroundImage = `url('${imageUrl}')`;
    document
    .getElementById('background-layer')
    .style.backgroundImage = `url('${imageUrl}')`;
    resolve();
  };

  // Если не удалось загрузить картинку — всё равно ставим фон и не падаем
  img.onerror = () => {
    console.warn('Не удалось загрузить изображение, ставим фон в любом случае:', imageUrl);
    document.body.style.backgroundImage = `url('${imageUrl}')`;
    resolve();
  };
});

  // Когда загрузка завершена — применить фон к body
  tegBody.style.backgroundSize = "cover";
  tegBody.style.backgroundRepeat = "no-repeat";
  tegBody.style.backgroundPosition = "center center";

    setColorMenu();

    // Прикомандирована функция для закрытия пунктов гамбургер меню.
    closeNavbar();

};