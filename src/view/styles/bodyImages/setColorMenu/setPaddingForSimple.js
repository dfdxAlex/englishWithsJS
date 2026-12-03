// По названию функция устанавливает бордер радиус

export function setPaddingForSimple(list, padding = '15px')
{
    list.forEach((el)=>{
        const selectEl = document.getElementById(el);
        if (selectEl) {
            selectEl.style.padding = '15px' + padding;
        }
    });
}