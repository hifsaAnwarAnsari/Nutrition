$(document).ready(function () {



    anime({
        targets: '.navlogo ',
        opacity: [0, 1],
        duration: 3000,
        easing: 'easeOutSine',
        delay: 500
    });


    anime({
        targets: '.left li',
        translateX: [20, 0],
        opacity: [0, 1],
        duration: 1050,
        delay: anime.stagger(120, { start: 750, from: 'first' }),
        easing: 'easeInOutExpo'
    })

    anime({
        targets: '.rightnav li',
        translateX: [20, 0],
        opacity: [0, 1],
        duration: 1050,
        delay: anime.stagger(120, { start: 850, from: 'first' }),
        easing: 'easeInOutExpo'
    })


    $(".data-heading").lettering();

    anime({
        targets: '.data-heading',
        translateX: [200, 0],
        opacity: [0, 1],
        duration: 3000,
        delay: anime.stagger(200, { start: 1280, from: 'first' }),
        easing: 'easeInOutExpo'
    });

    anime({
        targets: '.data-text-sm',
        translateX: [200, 0],
        opacity: [0, 1],
        duration: 3000,
        delay: anime.stagger(200, { start: 1380, from: 'first' }),
        easing: 'easeInOutExpo'
    });
    anime({
        targets: '.input-box',
        translateX: [200, 0],
        opacity: [0, 1],
        duration: 3000,
        delay: anime.stagger(150, { start: 1380, from: 'last' }),
        easing: 'easeInOutExpo'
    });
    anime({
        targets: '.dailytask-container',
        translateX: [100, 0],
        opacity: [0, 1],
        duration: 3000,
        delay: anime.stagger(100, { start: 1450, from: 'last' }),
        easing: 'easeInOutExpo'
    });
    anime({
        targets: '.Report-container',
        translateX: [100, 0],
        opacity: [0, 1],
        duration: 3000,
        delay: anime.stagger(100, { start: 1455, from: 'last' }),
        easing: 'easeInOutExpo'
    });
    anime({
        targets: '.Daily-Intake-container',
        translateX: [100, 0],
        opacity: [0, 1],
        duration: 3000,
        delay: anime.stagger(100, { start: 1560, from: 'last' }),
        easing: 'easeInOutExpo'
    }); anime({
        targets: '.ShoppingList-container',
        translateX: [100, 0],
        opacity: [0, 1],
        duration: 3000,
        delay: anime.stagger(100, { start: 1565, from: 'last' }),
        easing: 'easeInOutExpo'
    }); anime({
        targets: '.Activity-container',
        translateX: [100, 0],
        opacity: [0, 1],
        duration: 3000,
        delay: anime.stagger(100, { start: 1670, from: 'last' }),
        easing: 'easeInOutExpo'
    }); anime({
        targets: '.Add-container',
        translateX: [100, 0],
        opacity: [0, 1],
        duration: 3000,
        delay: anime.stagger(100, { start: 1675, from: 'last' }),
        easing: 'easeInOutExpo'
    }); anime({
        targets: '.recipe-card',
        translateX: [100, 0],
        opacity: [0, 1],
        duration: 3000,
        delay: anime.stagger(100, { start: 1780, from: 'last' }),
        easing: 'easeInOutExpo'
    });

    //  2nd sec page
    // text
    anime({
        targets: '.anim-data',
        translateY: [-15, 0],
        opacity: [0, 1],
        duration: 2000,
        delay: anime.stagger(100, { start: 550, from: 'last' }),
        easing: 'easeInOutExpo'
    });
    // image
    anime({
        targets: '.anim-data-img',
        translateX: [150, 0],
        scale: [0.5, 1],
        duration: 3050,
        delay: anime.stagger(100, { start: 350, from: 'first' }),
        easing: 'easeInOutExpo'
    });
    // slider
    anime({
        targets: '.anim-data-x',
        translateX: [100, 0],
        opacity: [0, 1],
        duration: 2000,
        delay: anime.stagger(100, { start: 400, from: 'last' }),
        easing: 'easeInOutExpo'
    });
    // 3rd page
    // slider
    anime({
        targets: '.anim-data-slider',
        translateX: [100, 0],
        opacity: [0, 1],
        duration: 2000,
        delay: anime.stagger(100, { start: 900, from: 'last' }),
        easing: 'easeInOutExpo'
    });
    anime({
        targets: '.anim-data-slider-2',
        translateX: [100, 0],
        opacity: [0, 1],
        duration: 2000,
        delay: anime.stagger(100, { start: 900, from: 'last' }),
        easing: 'easeInOutExpo'
    });
    // nav
    anime({
        targets: '.dat-nav-anim',
        translateX: [100, 0],
        opacity: [0, 1],
        duration: 2000,
        delay: anime.stagger(100, { start: 900, from: 'last' }),
        easing: 'easeInOutExpo'
    });
    // banner and card
    anime({
        targets: '.div-data-anime',
        translateX: [20, 0],
        opacity: [0, 1],
        duration: 2000,
        delay: anime.stagger(50, { start: 900, from: 'last' }),
        easing: 'easeInOutExpo'
    });
});

