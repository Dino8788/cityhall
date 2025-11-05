


function setCookie(name, value, hours) {
    const d = new Date();
    d.setTime(d.getTime() + (hours * 60 * 60 * 1000));
    document.cookie = `${name}=${value};expires=${d.toUTCString()};path=/`;
}

function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
}

// 페이지 로드 시 쿠키 확인
if (getCookie('notToday') === 'Y') {
    $('#topBanner').hide();
} else {
    $('#topBanner').show();
}


// 닫기 버튼 클릭 시
$('.btn-close').click(function () {
    if ($('#notToday').is(':checked')) {
        setCookie('notToday', 'Y', 24); // 24시간 유지
    }
    $('#topBanner').slideUp();
});







// visual h3
$('.sc-visual h3').click(function (e) {
    e.preventDefault();

    $('.sc-visual .slide').removeClass('active');
    $(this).closest('.slide').addClass('active');

})

const newsSlide = new Swiper('.sc-visual .news-swiper', {
    pagination: {
        el: '.sc-visual .news .fraction',
        type: 'fraction',
    },
    navigation: {
        nextEl: '.sc-visual .news .next',
        prevEl: '.sc-visual .news .prev',
    },
    loop: true,
    autoplay: {
        delay: 2000,
        disableOnInteraction: false,
    },
    allowTouchMove: false,
});

const citizenSlide = new Swiper('.sc-visual .citizen-swiper', {
    pagination: {
        el: '.sc-visual .citizen .fraction',
        type: 'fraction',
    },
    navigation: {
        nextEl: '.sc-visual .citizen .next',
        prevEl: '.sc-visual .citizen .prev',
    },
    loop: true,
    autoplay: {
        delay: 2000,
        disableOnInteraction: false,
    },
    allowTouchMove: false,
    observer: true,
    observeParents: true,
});



const bannerSlide = new Swiper('.sc-slide .swiper', {
    pagination: {
        el: '.sc-slide .fraction',
        type: 'fraction',
    },
    navigation: {
        nextEl: '.sc-slide .next',
        prevEl: '.sc-slide .prev',
    },
    loop: true,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    allowTouchMove: false,
    slidesPerView: 3,
    spaceBetween: 43
});

// 해당언어 선택후 버튼누르면 언어변경
$('.btn-select').click(function (e) {
    e.preventDefault();

    url = $('.lang').val();

    window.open(url)

})

// 공장
function toggleAutoplay(a, b) {
    if (a.hasClass('play')) {
        b.autoplay.stop();
        a.removeClass('play')
    } else {
        b.autoplay.start();
        a.addClass('play');
    }
}
// .sc-visual .news .autoplay
$('.sc-visual .news .autoplay').click(function () {
    toggleAutoplay($(this), newsSlide);
});

// .sc-visual .citizen .autoplay
$('.sc-visual .citizen .autoplay').click(function () {
    toggleAutoplay($(this), citizenSlide);
});

// .sc-slide .autoplay
$('.sc-slide .autoplay').click(function () {
    toggleAutoplay($(this), bannerSlide);
});


// 클릭시에 위로가는 버튼
$(window).scroll(function () {
    let curr = $(this).scrollTop();

    offsetArea = $('#header').height();


    if (curr >= offsetArea) {
        $('.btn-gotop').addClass('active');
    } else {
        $('.btn-gotop').removeClass('active');

    }
})

$('.btn-gotop').on('click', function (e) {
    e.preventDefault();
    $('html').animate({ scrollTop: 0 }, 500);
});



$('.sc-related .btn-more').click(function (e) {

    if ($(this).hasClass('arrow')) {
        e.preventDefault();

        // 토글 동작
        $(this).toggleClass('on')
            .closest('.related-item').find('.sub-area').stop().slideToggle(300);

        $('.sc-related .btn-more').not(this).removeClass('on')
            .closest('.related-item').find('.sub-area').stop().slideUp(300);
    }
});







