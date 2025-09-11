document.addEventListener('DOMContentLoaded', function() {
    const cases = document.querySelector('.research__cases');
    const accordionItems = document.querySelectorAll('.research__case');

    function initScript() {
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
    }
    
    // Проверка при загрузке
    if (window.innerWidth > 360) {
        initScript();
    }
    else{
        initSwiper();
    }

    // Проверка при изменении размера окна
    window.addEventListener('resize', function() {
        if (window.innerWidth > 360) {
            initScript();
        } else {
            initSwiper();
        }
    });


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


    function initSwiper() {
        cases.classList.add('swiper-wrapper');
        accordionItems.forEach(item => { 
            item.classList.add('swiper-slide');
        })

        const swiper = new Swiper(".mySwiper", {
            pagination: {
            el: ".swiper-pagination",
            },
      });
    }
});