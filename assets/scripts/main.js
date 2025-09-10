document.addEventListener('DOMContentLoaded', function() {
    const accordionItems = document.querySelectorAll('.research__case');
    
    accordionItems.forEach(item => {
        const header = item.querySelector('.case__header');
        
        header.addEventListener('click', function() {
            // Закрываем все остальные элементы
            accordionItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Переключаем текущий элемент
            item.classList.toggle('active');
        });
    });
    
    // Автоматически открываем первый элемент
    if (accordionItems.length > 0) {
        accordionItems[1].classList.add('active');
    }


    const btnMore = document.querySelector("#btn-more")
    const btnHide = document.querySelector("#btn-hide")
    const subList = document.querySelector(".text__sublist")

    btnMore.addEventListener('click', function() {
        subList.classList.add('open');
        subList.classList.remove('close');
    })
    btnHide.addEventListener('click', function() {
        subList.classList.add('close');
        subList.classList.remove('open');
    })
});