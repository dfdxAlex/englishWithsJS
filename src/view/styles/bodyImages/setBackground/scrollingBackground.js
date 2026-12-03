
export function scrollingBackground(id)
{
  id = 8;

    // После загрузки накидывается класс SCSS для прокрутки фонового изображения вправо-влево
      setTimeout((id) => {
        if (id === 1)
          document
          .getElementById('background-layer')
          .classList.add('bg-horizontal');
        else if (id === 2) 
          document
          .getElementById('background-layer')
          .classList.add('bg-camera');
        else if (id === 3) 
          document
          .getElementById('background-layer')
          .classList.add('bg-zoom');
        else if (id === 4) 
          document
          .getElementById('background-layer')
          .classList.add('bg-sway');
        else if (id === 5) 
          document
          .getElementById('background-layer')
          .classList.add('bg-breathe');
        else if (id === 6) 
          document
          .getElementById('background-layer')
          .classList.add('bg-orbit');
        else if (id === 7) 
          document
          .getElementById('background-layer')
          .classList.add('bg-fantasy');
        else if (id === 8) 
          document
          .getElementById('background-layer')
          .classList.add('bg-portal');
        

      console.log(document.body.className);
      }, 1000, id);
}