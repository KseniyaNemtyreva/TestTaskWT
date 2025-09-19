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
    if (window.innerWidth > 576) {
        initScript();
    }
    else{
        initSwiper();
    }

    // Проверка при изменении размера окна
    window.addEventListener('resize', function() {
        if (window.innerWidth > 576) {
            initScript();
        } else {
            initSwiper();
        }
    });

    if(window.location.pathname!='/'){
        const header = document.querySelector('.header')
        header.classList.add('header--default')
    }


    const btnMore = document.querySelector("#btn-more")
    const btnHide = document.querySelector("#btn-hide")
    const subList = document.querySelector(".text__sublist")

    btnMore.addEventListener('click', function() {
        btnMore.classList.add('d-none')
        subList.classList.add('open');
        subList.classList.remove('close');
    })
    btnHide.addEventListener('click', function() {
        subList.classList.add('close');
        subList.classList.remove('open');
        btnMore.classList.remove('d-none')
    })


    function initSwiper() {
        cases.classList.add('swiper-wrapper');
        accordionItems.forEach(item => { 
            item.classList.add('swiper-slide');
        })

        const swiper = new Swiper(".mySwiper", {
            slidesPerView: 1.03,
            spaceBetween: 10,
            pagination: {
            el: ".swiper-pagination",
            },
      });
    }

    function initBurgerMenu(){
        const burgerMenuButton = document.querySelector('.header__burger-btn');
        const searchButton = document.querySelector('.header__search');
        const burgerMenuWrapper = document.querySelector('.modal-menu');
        const burgerMenuList = document.querySelector('.modal-menu__wrapper');
        const burgerMenuClose = document.querySelector('.modal-menu-btn');

        document.addEventListener('click', (e) => {
            const onButton = e.composedPath().includes(burgerMenuButton);
            const onButtonSearch = e.composedPath().includes(searchButton);
            const onBurgerList = e.composedPath().includes(burgerMenuList);
            const onBurgerClose = e.composedPath().includes(burgerMenuClose);
            let open = false;

            if (burgerMenuWrapper) {
                if (onButton) {
                    burgerMenuWrapper.classList.add('open', 'burger');
                    burgerMenuWrapper.classList.remove('close');
                    open = true;
                } 
                else if(onButtonSearch){
                    burgerMenuWrapper.classList.add('open', 'search');
                    burgerMenuWrapper.classList.remove('close');
                    open = true;
                }
                else {
                    if (onBurgerList) {
                        if (onBurgerClose) {
                            burgerMenuWrapper.classList.remove('open', 'burger', 'search');
                            burgerMenuWrapper.classList.add('close');
                            open = false;
                        }
                        return;
                    } else {
                        burgerMenuWrapper.classList.remove('open', 'burger', 'search');
                        burgerMenuWrapper.classList.add('close');
                        open = false;
                    }
                }
            }
        });
    }
    
   
    const modalRegistration = document.getElementById('modalRegistration2')
    if (modalRegistration) {
        modalRegistration.addEventListener('show.bs.modal', event => {
            // Button that triggered the modal
            const button = event.relatedTarget
            // Extract info from data-bs-* attributes
            const recipient = button.getAttribute('data-bs-whatever')
            // If necessary, you could initiate an Ajax request here
            // and then do the updating in a callback.

            // Update the modal's content
            const attribute = document.createAttribute("modal-type")
            attribute.value = recipient
            modalRegistration.setAttributeNode(attribute)
        })
        modalRegistration.addEventListener('hidden.bs.modal', event => {
            modalRegistration.removeAttribute("modal-type");
        })
    }
    initBurgerMenu()
});