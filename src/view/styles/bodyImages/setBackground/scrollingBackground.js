
export function scrollingBackground(id)
{
  id = 4;

    // После загрузки накидывается класс SCSS для прокрутки фонового изображения вправо-влево
      setTimeout((id) => {
        if (id === 1)
          document.body.classList.add('addForBackground');
        else if (id === 2) 
          document.body.classList.add('addForBackground-vertical');
        else if (id === 3) 
          document.body.classList.add('addForBackground-diagonal');
        else if (id === 4) 
          document.body.classList.add('addForBackground-square');

      console.log(document.body.className);
      }, 1000, id);
}