
// ====================================================================
// GANESHSTORE CLOUD DATABASE CONFIGURATION (SUPABASE)
// To enable full-stack secure databases, user logins, cart/wishlist
// persistence, and shared PDP reviews, populate your credentials below:
// ====================================================================
var SUPABASE_URL = "https://urglyumucxvnszyyrdiv.supabase.co";       
var SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVyZ2x5dW11Y3h2bnN6eXlyZGl2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk1MjIxMTksImV4cCI6MjA5NTA5ODExOX0.Fuw5FNHXw_rGoxfeVW8sjCT_DO0lDsOKPJ-wQ2-JV70";

var supabaseClient = null;

// Programmatically load Supabase browser client SDK via CDN
if (SUPABASE_URL && SUPABASE_ANON_KEY) {
    var script = document.createElement('script');
    script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
    script.onload = function() {
        if (typeof supabase !== 'undefined') {
            window.supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
            console.log("Supabase Client initialized successfully!");
        }
    };
    document.head.appendChild(script);
}

// Experience layer (glass UI + motion). Loaded from here so every page gets it without per-page tags.
(function () {
    var self = document.currentScript;
    var base = self && self.src ? self.src.replace(/js\/main\.js(\?.*)?$/, '') : '';
    var ver = self && self.src && self.src.indexOf('?') > -1 ? self.src.split('?')[1] : 'v=1';
    if (!document.querySelector('link[data-gs-experience]')) {
        var link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = base + 'css/experience.css?' + ver + '&x=6';
        link.setAttribute('data-gs-experience', '');
        document.head.appendChild(link);
    }
    if (!document.querySelector('script[data-gs-experience]')) {
        var load = function () {
            var s = document.createElement('script');
            s.src = base + 'js/experience.js?' + ver + '&x=6';
            s.setAttribute('data-gs-experience', '');
            document.body.appendChild(s);
        };
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', load);
        } else {
            load();
        }
    }
})();

(function ($) {
    "use strict";

    window.activeFilters = {
        category: '*',
        priceRange: 'all',
        color: 'all',
        tag: 'all',
        searchQuery: ''
    };

    /*[ Load page ]
    ===========================================================*/
    $(".animsition").animsition({
        inClass: 'fade-in',
        outClass: 'fade-out',
        inDuration: 500,
        outDuration: 800,
        linkElement: '.animsition-link',
        loading: true,
        loadingParentElement: 'html',
        loadingClass: 'animsition-loading-1',
        loadingInner: '<div class="loader05"></div>',
        timeout: true,
        timeoutCountdown: 5000,
        onLoadEvent: true,
        browser: [ 'animation-duration', '-webkit-animation-duration'],
        overlay : false,
        overlayClass : 'animsition-overlay-slide',
        overlayParentElement : 'html',
        transition: function(url){ window.location.href = url; }
    });

    // Safety fallback to guarantee page is 100% visible immediately without blank white screen
    setTimeout(function() {
        $('.animsition').css({'opacity': 1, 'visibility': 'visible'});
        $('.animsition-loading-1').fadeOut(200);
    }, 400);

    
    /*[ Back to top ]
    ===========================================================*/
    var windowH = $(window).height()/2;

    $(window).on('scroll',function(){
        if ($(this).scrollTop() > windowH) {
            $("#myBtn").css('display','flex');
        } else {
            $("#myBtn").css('display','none');
        }
    });

    $('#myBtn').on("click", function(){
        $('html, body').animate({scrollTop: 0}, 300);
    });


    /*==================================================================
    [ Fixed Header ]*/
    var headerDesktop = $('.container-menu-desktop');
    var wrapMenu = $('.wrap-menu-desktop');

    if($('.announcement-bar').length > 0) {
        var posWrapHeader = $('.announcement-bar').outerHeight();
    }
    else {
        var posWrapHeader = 0;
    }
    

    if($(window).scrollTop() > posWrapHeader) {
        $(headerDesktop).addClass('fix-menu-desktop');
        $(wrapMenu).css('top',0); 
    }  
    else {
        $(headerDesktop).removeClass('fix-menu-desktop');
        $(wrapMenu).css('top',posWrapHeader - $(this).scrollTop()); 
    }

    $(window).on('scroll',function(){
        if($(this).scrollTop() > posWrapHeader) {
            $(headerDesktop).addClass('fix-menu-desktop');
            $(wrapMenu).css('top',0); 
        }  
        else {
            $(headerDesktop).removeClass('fix-menu-desktop');
            $(wrapMenu).css('top',posWrapHeader - $(this).scrollTop()); 
        } 
    });
    /*==================================================================
    [ Dynamic Header Submenu Injections ]*/
    function injectHeaderSubmenus() {
        // Desktop Shop dropdown
        var $desktopShopLi = $('.main-menu > li > a').filter(function() {
            return $(this).text().trim() === 'Shop';
        }).parent();
        if ($desktopShopLi.length && !$desktopShopLi.find('.sub-menu').length) {
            $desktopShopLi.append(
                '<ul class="sub-menu">' +
                '  <li><a href="product.html?category=women">Women</a></li>' +
                '  <li><a href="product.html?category=men">Men</a></li>' +
                '  <li><a href="product.html?category=bag">Bags</a></li>' +
                '  <li><a href="product.html?category=shoes">Shoes</a></li>' +
                '  <li><a href="product.html?category=watches">Watches</a></li>' +
                '</ul>'
            );
        }

        // Desktop Features dropdown
        var $desktopFeaturesA = $('.main-menu > li > a').filter(function() {
            return $(this).text().trim() === 'Features';
        });
        if ($desktopFeaturesA.length) {
            $desktopFeaturesA.attr('href', '#');
            var $desktopFeaturesLi = $desktopFeaturesA.parent();
            if (!$desktopFeaturesLi.find('.sub-menu').length) {
                $desktopFeaturesLi.append(
                    '<ul class="sub-menu">' +
                    '  <li><a href="#" class="js-trigger-slide-cart">Slide-Out Cart</a></li>' +
                    '  <li><a href="product.html">Dynamic Quick View</a></li>' +
                    '  <li><a href="wishlist.html">My Wishlist</a></li>' +
                    '  <li><a href="signin.html">Account Center</a></li>' +
                    '</ul>'
                );
            }
        }

        // Mobile Shop dropdown
        var $mobileShopLi = $('.main-menu-m > li > a').filter(function() {
            return $(this).text().trim() === 'Shop';
        }).parent();
        if ($mobileShopLi.length && !$mobileShopLi.find('.sub-menu-m').length) {
            $mobileShopLi.append(
                '<ul class="sub-menu-m">' +
                '  <li><a href="product.html?category=women">Women</a></li>' +
                '  <li><a href="product.html?category=men">Men</a></li>' +
                '  <li><a href="product.html?category=bag">Bags</a></li>' +
                '  <li><a href="product.html?category=shoes">Shoes</a></li>' +
                '  <li><a href="product.html?category=watches">Watches</a></li>' +
                '</ul>' +
                '<span class="arrow-main-menu-m">' +
                '  <i class="fa fa-angle-right" aria-hidden="true"></i>' +
                '</span>'
            );
        }

        // Mobile Features dropdown
        var $mobileFeaturesA = $('.main-menu-m > li > a').filter(function() {
            return $(this).text().trim() === 'Features';
        });
        if ($mobileFeaturesA.length) {
            $mobileFeaturesA.attr('href', '#');
            var $mobileFeaturesLi = $mobileFeaturesA.parent();
            if (!$mobileFeaturesLi.find('.sub-menu-m').length) {
                $mobileFeaturesLi.append(
                    '<ul class="sub-menu-m">' +
                    '  <li><a href="#" class="js-trigger-slide-cart">Slide-Out Cart</a></li>' +
                    '  <li><a href="product.html">Dynamic Quick View</a></li>' +
                    '  <li><a href="wishlist.html">My Wishlist</a></li>' +
                    '  <li><a href="signin.html">Account Center</a></li>' +
                    '</ul>' +
                    '<span class="arrow-main-menu-m">' +
                    '  <i class="fa fa-angle-right" aria-hidden="true"></i>' +
                    '</span>'
                );
            }
        }

        // Desktop Inline Search Injection
        if ($('.limiter-menu-desktop').length && !$('.inline-search-nav').length) {
            $('.limiter-menu-desktop').append(
                '<div class="inline-search-nav">' +
                '  <button class="inline-search-btn-search">' +
                '    <i class="zmdi zmdi-search" style="font-size: 20px; color: #717fe0;"></i>' +
                '  </button>' +
                '  <form class="inline-search-form" action="product.html" method="get" style="flex-grow: 1; height: 100%; display: flex; align-items: center; margin: 0;">' +
                '    <input type="text" name="search" placeholder="Search products..." class="inline-search-input" />' +
                '  </form>' +
                '  <button class="inline-search-btn-close">' +
                '    <i class="zmdi zmdi-close" style="font-size: 20px; color: #999;"></i>' +
                '  </button>' +
                '</div>'
            );
        }

        // Mobile Inline Search Injection
        if ($('.wrap-header-mobile').length && !$('.inline-search-mobile').length) {
            $('.wrap-header-mobile').append(
                '<div class="inline-search-mobile">' +
                '  <button class="inline-search-btn-search-m">' +
                '    <i class="zmdi zmdi-search" style="font-size: 18px; color: #717fe0;"></i>' +
                '  </button>' +
                '  <form class="inline-search-form-m" action="product.html" method="get" style="flex-grow: 1; height: 100%; display: flex; align-items: center; margin: 0;">' +
                '    <input type="text" name="search" placeholder="Search..." class="inline-search-input-m" />' +
                '  </form>' +
                '  <button class="inline-search-btn-close-m">' +
                '    <i class="zmdi zmdi-close" style="font-size: 18px; color: #999;"></i>' +
                '  </button>' +
                '</div>'
            );
        }
    }

    // Run injection before mobile menu hooks
    injectHeaderSubmenus();

    // Slide-out cart trigger from submenu
    $(document).off('click', '.js-trigger-slide-cart').on('click', '.js-trigger-slide-cart', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        // Close mobile menu if it is open
        if ($('.menu-mobile').css('display') === 'block') {
            $('.menu-mobile').slideUp();
            $('.btn-show-menu-mobile').removeClass('is-active');
        }
        
        // Trigger cart drawer click
        $('.js-show-cart').first().trigger('click');
    });


    /*==================================================================
    [ Menu mobile ]*/
    $('.btn-show-menu-mobile').on('click', function(){
        $(this).toggleClass('is-active');
        $('.menu-mobile').slideToggle();
    });

    var arrowMainMenu = $('.arrow-main-menu-m');

    for(var i=0; i<arrowMainMenu.length; i++){
        $(arrowMainMenu[i]).on('click', function(){
            $(this).parent().find('.sub-menu-m').slideToggle();
            $(this).toggleClass('turn-arrow-main-menu-m');
        })
    }

    $(window).resize(function(){
        if($(window).width() >= 992){
            if($('.menu-mobile').css('display') == 'block') {
                $('.menu-mobile').css('display','none');
                $('.btn-show-menu-mobile').toggleClass('is-active');
            }

            $('.sub-menu-m').each(function(){
                if($(this).css('display') == 'block') { console.log('hello');
                    $(this).css('display','none');
                    $(arrowMainMenu).removeClass('turn-arrow-main-menu-m');
                }
            });
                
        }
    });


    /*==================================================================
    [ Show / hide inline expanding search ]*/
    $('.js-show-modal-search').off('click').on('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        var isMobile = $(this).closest('.wrap-header-mobile').length > 0;
        
        if (isMobile) {
            $('.wrap-header-mobile').addClass('show-inline-search');
            $('.inline-search-mobile input').focus();
        } else {
            $('.limiter-menu-desktop').addClass('show-inline-search');
            $('.inline-search-nav input').focus();
        }
    });

    $(document).on('click', '.inline-search-btn-close, .inline-search-btn-close-m', function(e) {
        e.preventDefault();
        e.stopPropagation();
        $('.limiter-menu-desktop').removeClass('show-inline-search');
        $('.wrap-header-mobile').removeClass('show-inline-search');
    });

    // Close search on Escape key press
    $(document).on('keydown', function(e) {
        if (e.key === 'Escape') {
            $('.limiter-menu-desktop').removeClass('show-inline-search');
            $('.wrap-header-mobile').removeClass('show-inline-search');
        }
    });


    /*==================================================================
    [ Isotope ]*/
    var $topeContainer = $('.isotope-grid');
    var $filter = $('.filter-tope-group');

    // filter items on button click
    $filter.each(function () {
        $filter.on('click', 'button', function () {
            var filterValue = $(this).attr('data-filter');
            $topeContainer.isotope({filter: filterValue});
        });
        
    });

    // init Isotope
    $(window).on('load', function () {
        var $grid = $topeContainer.each(function () {
            $(this).isotope({
                itemSelector: '.isotope-item',
                layoutMode: 'fitRows',
                percentPosition: true,
                animationEngine : 'best-available',
                getSortData: {
                    price: function(itemElem) {
                        var priceText = $(itemElem).find('.stext-105').text().trim();
                        return parseFloat(priceText.replace(/[^0-9.]/g, '')) || 0;
                    }
                },
                masonry: {
                    columnWidth: '.isotope-item'
                }
            });
        });
    });

    var isotopeButton = $('.filter-tope-group button');

    $(isotopeButton).each(function(){
        $(this).on('click', function(){
            for(var i=0; i<isotopeButton.length; i++) {
                $(isotopeButton[i]).removeClass('how-active1');
            }

            $(this).addClass('how-active1');
        });
    });

    /*==================================================================
    [ Filter / Search product ]*/
    $('.js-show-filter').on('click',function(){
        $(this).toggleClass('show-filter');
        $('.panel-filter').slideToggle(400);

        if($('.js-show-search').hasClass('show-search')) {
            $('.js-show-search').removeClass('show-search');
            $('.panel-search').slideUp(400);
        }    
    });

    $('.js-show-search').on('click',function(){
        $(this).toggleClass('show-search');
        $('.panel-search').slideToggle(400);

        if($('.js-show-filter').hasClass('show-filter')) {
            $('.js-show-filter').removeClass('show-filter');
            $('.panel-filter').slideUp(400);
        }    
    });




    /*==================================================================
    [ Cart ]*/
    $('.js-show-cart').on('click',function(e){
        e.preventDefault();
        window.location.href = 'shoping-cart.html';
    });

    $('.js-hide-cart').on('click',function(){
        $('.js-panel-cart').removeClass('show-header-cart');
    });

    /*==================================================================
    [ Cart ]*/
    $('.js-show-sidebar').on('click',function(){
        $('.js-sidebar').addClass('show-sidebar');
    });

    $('.js-hide-sidebar').on('click',function(){
        $('.js-sidebar').removeClass('show-sidebar');
    });

    /* Legacy +/- handlers removed to prevent double-increment */

    /*==================================================================
    [ Rating ]*/
    $('.wrap-rating').each(function(){
        var item = $(this).find('.item-rating');
        var rated = -1;
        var input = $(this).find('input');
        $(input).val(0);

        $(item).on('mouseenter', function(){
            var index = item.index(this);
            var i = 0;
            for(i=0; i<=index; i++) {
                $(item[i]).removeClass('zmdi-star-outline');
                $(item[i]).addClass('zmdi-star');
            }

            for(var j=i; j<item.length; j++) {
                $(item[j]).addClass('zmdi-star-outline');
                $(item[j]).removeClass('zmdi-star');
            }
        });

        $(item).on('click', function(){
            var index = item.index(this);
            rated = index;
            $(input).val(index+1);
        });

        $(this).on('mouseleave', function(){
            var i = 0;
            for(i=0; i<=rated; i++) {
                $(item[i]).removeClass('zmdi-star-outline');
                $(item[i]).addClass('zmdi-star');
            }

            for(var j=i; j<item.length; j++) {
                $(item[j]).addClass('zmdi-star-outline');
                $(item[j]).removeClass('zmdi-star');
            }
        });
    });
    
    /*==================================================================
    [ Show modal1 (Dynamic Quick View population) ]*/
    $('.js-show-modal1').on('click', function(e) {
        e.preventDefault();
        
        var $btn = $(this);
        var $block = $btn.closest('.block2');
        if (!$block.length) {
            // Fallback if not inside .block2 card
            gsOpenQuickView($('.js-modal1'));
            return;
        }

        // 1. Scrap product metadata
        var name = $block.find('.js-name-b2').text().trim();
        var price = $block.find('.stext-105').text().trim();
        var img = $block.find('.block2-pic img').attr('src');
        var link = $block.find('.js-name-b2').attr('href') || $block.find('.block2-pic a').first().attr('href') || 'product-detail.html';

        // 2. Populate modal details
        var $modal = $('.js-modal1');
        $modal.find('.js-name-detail').text(name);
        $modal.find('.mtext-106').text(price);
        $modal.find('.js-addcart-detail').attr('data-link', link);

        // 3. Populate and re-initialize slick slider inside modal dynamically
        var $slick3 = $modal.find('.slick3');
        if ($slick3.hasClass('slick-initialized')) {
            $slick3.slick('unslick');
        }
        
        $slick3.empty();

        var angle1 = $block.attr('data-angle1') || img;
        var angle2 = $block.attr('data-angle2') || img;
        var angle3 = $block.attr('data-angle3') || img;
        
        var angles = [angle1, angle2, angle3];
        var slideHtml = '';
        for (var i = 0; i < 3; i++) {
            var currentImg = angles[i];
            slideHtml += 
                '<div class="item-slick3" data-thumb="' + currentImg + '">' +
                '  <div class="wrap-pic-w pos-relative">' +
                '    <img src="' + currentImg + '" alt="' + String(name).replace(/"/g, '&quot;') + (i ? ' – view ' + (i + 1) : '') + '" />' +
                '    <a class="flex-c-m size-108 how-pos1 bor0 fs-16 cl10 bg0 hov-btn3 trans-04" href="' + currentImg + '">' +
                '      <i class="fa fa-expand"></i>' +
                '    </a>' +
                '  </div>' +
                '</div>';
        }
        $slick3.append(slideHtml);

        // Reinitialise Slick gallery inside modal
        $slick3.slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            fade: true,
            infinite: true,
            arrows: true,
            appendArrows: $modal.find('.wrap-slick3-arrows'),
            prevArrow: '<button class="arrow-slick3 prev-slick3"><i class="fa fa-angle-left" aria-hidden="true"></i></button>',
            nextArrow: '<button class="arrow-slick3 next-slick3"><i class="fa fa-angle-right" aria-hidden="true"></i></button>',
            dots: true,
            appendDots: $modal.find('.wrap-slick3-dots'),
            dotsClass: 'slick3-dots',
            customPaging: function(slick, index) {
                var portrait = $(slick.$slides[index]).data('thumb');
                return '<img src="' + portrait + '"/><div class="slick3-dot-overlay"></div>';
            }
        });

        // 4. Open modal
        var product = (typeof GANESH_STORE_CATALOG !== 'undefined' ? GANESH_STORE_CATALOG : []).filter(function(p) {
            return p.url === String(link).split('?')[0];
        })[0];
        var $desc = $modal.find('.stext-102.cl3.p-t-23').first();
        if (product && product.short) $desc.text(product.short);
        var $details = $modal.find('.gs-qv-details');
        if (!$details.length) $details = $('<a class="gs-qv-details">View full details <i class="zmdi zmdi-arrow-right" aria-hidden="true"></i></a>').insertAfter($desc);
        $details.attr('href', link);

        $modal.find('.js-addcart-detail').off('click');
        gsOpenQuickView($modal);
    });

    function gsOpenQuickView($modal) {
        document.documentElement.classList.add('gs-modal-open');
        $modal.addClass('show-modal1').attr({ role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Quick view' });
        $modal.find('.how-pos3').attr('aria-label', 'Close quick view');
        // Each open starts at the top of the sheet
        $modal.find('.how-pos3-parent > .row').scrollTop(0);
        setTimeout(function() { $modal.find('.how-pos3').trigger('focus'); }, 60);
    }

    function gsCloseQuickView() {
        $('.js-modal1').removeClass('show-modal1');
        document.documentElement.classList.remove('gs-modal-open');
    }

    $('.js-hide-modal1').on('click', gsCloseQuickView);
    $(document).on('keydown.gsquickview', function(e) {
        if (e.key === 'Escape' && $('.js-modal1').hasClass('show-modal1')) gsCloseQuickView();
    });

    /*==================================================================
    [ Click block2 image to go to PDP ]*/
    $("<style>.block2-pic img { cursor: pointer; }</style>").appendTo("head");
    $(document).on('click', '.block2-pic img', function(){
        var block2 = $(this).closest('.block2');
        var pdpLink = block2.find('.block2-txt-child1 a').attr('href');
        if(pdpLink) {
            window.location.href = pdpLink;
        }
    });

    /*==================================================================
    [ Wishlist Functionality Integration ]*/
    
    // Helper to get wishlist from localStorage
    function getWishlist() {
        try {
            return JSON.parse(localStorage.getItem('wishlist')) || [];
        } catch (e) {
            return [];
        }
    }

    // Helper to save wishlist to localStorage
    function saveWishlist(wishlist) {
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        $(document).trigger('wishlistUpdated');
        updateWishlistBadges();
        if (typeof syncWishlistToSupabase === 'function') {
            syncWishlistToSupabase();
        }
    }

    // Helper to update all header wishlist badges
    function updateWishlistBadges() {
        var wishlist = getWishlist();
        var count = wishlist.length;
        $('.icon-header-noti i.zmdi-favorite-outline, .icon-header-noti i.zmdi-favorite, .icon-header-noti svg')
            .parent()
            .attr('data-notify', count);
        
        // Dynamic header heart filled indicator strictly for the active wishlist.html route
        var $svg = $('.heart-icon-header');
        if ($svg.length) {
            var isWishlistPage = window.location.pathname.indexOf('wishlist.html') > -1;
            if (isWishlistPage) {
                $svg.addClass('js-header-heart-active-route');
            } else {
                $svg.removeClass('js-header-heart-active-route');
            }
        }
    }

    // Initialize all wishlist interactions on load
    function initWishlist() {
        var wishlist = getWishlist();

        // 0. Inject premium linear gradient def capsule dynamically to the body
        if (!$('#heart-gradient-svg').length) {
            $('body').append(
                '<svg id="heart-gradient-svg" style="position: absolute; width: 0; height: 0;" width="0" height="0">' +
                '  <defs>' +
                '    <linearGradient id="cherry-gradient" x1="0%" y1="0%" x2="100%" y2="100%">' +
                '      <stop offset="0%" stop-color="#ff3366" />' +
                '      <stop offset="100%" stop-color="#d91444" />' +
                '    </linearGradient>' +
                '  </defs>' +
                '</svg>'
            );
        }

        // 1. Rewrite all header/mobile-header favorite icons to point to wishlist.html and replace with SVG heart
        var headerHeartSelector = '.icon-header-item i.zmdi-favorite-outline, .icon-header-item i.zmdi-favorite, .wrap-icon-header a i.zmdi-favorite-outline, .wrap-icon-header a i.zmdi-favorite';
        $(headerHeartSelector).each(function() {
            var $icon = $(this);
            var $link = $icon.parent();
            if (!$link.find('.heart-icon-header').length) {
                $icon.remove(); // remove old zmdi icon
                $link.prepend(
                    '<svg class="heart-icon-header" viewBox="0 0 24 24" width="24" height="24">' +
                    '  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="none" stroke="#222" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
                    '</svg>'
                );
            }
            $link.attr('href', 'wishlist.html');
        });

        // 2. Update badges immediately
        updateWishlistBadges();

        // 3. Clear existing inline click handlers that would double-fire
        $('.js-addwish-b2, .js-addwish-detail').off('click');

        // Inject SVG heart markup into catalog listing items contextually (replaces PNGs)
        $('.js-addwish-b2').each(function() {
            var $heartLink = $(this);
            if (!$heartLink.find('.heart-icon').length) {
                $heartLink.empty().append(
                    '<svg class="heart-icon" viewBox="0 0 24 24" width="20" height="20">' +
                    '  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>' +
                    '</svg>'
                );
            }
        });

        // Inject SVG heart markup into PDP wishlist buttons (replaces old Iconic font i tag)
        $('.js-addwish-detail').each(function() {
            var $heartLink = $(this);
            if (!$heartLink.find('.heart-icon').length) {
                $heartLink.empty().append(
                    '<svg class="heart-icon" viewBox="0 0 24 24" width="18" height="18">' +
                    '  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>' +
                    '</svg>'
                );
            }
        });

        // 4. Sync active heart visual states for product grid cards
        $('.js-addwish-b2').each(function() {
            var name = $(this).closest('.block2').find('.js-name-b2').text().trim();
            var isInWishlist = wishlist.some(function(item) {
                return item.name === name;
            });
            if (isInWishlist) {
                $(this).addClass('js-addedwish-b2');
            } else {
                $(this).removeClass('js-addedwish-b2');
            }
        });

        // 5. Sync active state for PDP page main wishlist buttons contextually
        $('.js-addwish-detail').each(function() {
            var $btn = $(this);
            var $row = $btn.closest('.row');
            var nameDetail = $row.find('.js-name-detail').first().text().trim();
            if (!nameDetail) {
                nameDetail = $('.js-name-detail').first().text().trim();
            }
            var isInWishlist = wishlist.some(function(item) {
                return item.name === nameDetail;
            });
            if (isInWishlist) {
                $btn.addClass('js-addedwish-detail');
            } else {
                $btn.removeClass('js-addedwish-detail');
            }
        });

        // 6. Render wishlist page if on wishlist.html
        renderWishlistPage();
    }

    // Wishlist page: image-led card grid with a quick-add size tray, unheart + undo, sort, share and recommendations
    var GS_WL_ICONS = {
        heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.4s-7.4-4.5-9.2-9.1C1.5 8 3.5 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.5 0 5.5 3.5 4.2 6.8-1.8 4.6-9.2 9.1-9.2 9.1z"/></svg>',
        bag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/></svg>',
        check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="gs-wl-check-path" d="M5 12.5l4.2 4.2L19 7"/></svg>',
        share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3.5"/><path d="M7.5 8L12 3.5 16.5 8"/><path d="M5 12.5v6A2.5 2.5 0 0 0 7.5 21h9a2.5 2.5 0 0 0 2.5-2.5v-6"/></svg>',
        close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>',
        arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
    };
    var GS_WL_SWATCH = { white: '#f5f5f3', black: '#1d1d1f', blue: '#3d6db5', grey: '#9b9ca1', green: '#5b7148', brown: '#7b4b2a', red: '#c2413a', gold: '#c9a24a', silver: '#c4c7cc' };
    var gsWlSigRendered = '';
    var gsWlKeysRendered = null;

    function gsWlEsc(v) {
        return String(v == null ? '' : v).replace(/[&<>"']/g, function(c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }
    function gsWlNum(v) {
        var m = String(v == null ? '' : v).match(/\d[\d,]*(\.\d+)?/);
        return m ? parseFloat(m[0].replace(/,/g, '')) : 0;
    }
    function gsWlMoney(n) { return '$' + (Math.round(n * 100) / 100).toFixed(2); }
    function gsWlCap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }
    function gsWlReducedMotion() {
        return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    function gsWlCatalog() {
        return typeof GANESH_STORE_CATALOG !== 'undefined' ? GANESH_STORE_CATALOG : [];
    }
    function gsWlCatalogEntry(item) {
        var cat = gsWlCatalog();
        var link = String(item.link || '').split('/').pop().split('?')[0];
        var i;
        for (i = 0; i < cat.length; i++) { if (link && cat[i].url === link) return cat[i]; }
        for (i = 0; i < cat.length; i++) { if (cat[i].name === item.name) return cat[i]; }
        return null;
    }
    function gsWlCartNames() {
        return getCart().map(function(c) { return c.name; });
    }

    // Merge a saved entry with live catalog data so price, sizes and colours are always current
    function gsWlView(item) {
        var p = gsWlCatalogEntry(item);
        var saved = gsWlNum(item.price);
        var now = p ? gsWlNum(p.price) : saved;
        var was = p && p.was ? gsWlNum(p.was) : 0;
        var name = p ? p.name : item.name;
        var badge = null;
        if (was > now) {
            badge = { cls: 'sale', text: '\u2212' + Math.round((1 - now / was) * 100) + '%' };
        } else if (saved > now) {
            badge = { cls: 'drop', text: 'Price dropped' };
            was = saved;
        } else if (p && p.isNew) {
            badge = { cls: 'new', text: 'New' };
        }
        return {
            key: item.name,
            item: item,
            name: name,
            sku: p ? p.sku : 'GS' + String(name).replace(/[^a-zA-Z0-9]/g, '').slice(0, 6).toUpperCase(),
            link: p ? p.url : (item.link || 'product.html'),
            image: p ? p.img : item.image,
            category: p ? p.category : '',
            price: now,
            was: was > now ? was : 0,
            badge: badge,
            sizes: p && p.sizes && p.sizes.length ? p.sizes : ['S', 'M', 'L', 'XL'],
            colors: p && p.colors ? p.colors : [],
            inBag: gsWlCartNames().indexOf(name) > -1
        };
    }

    function gsWlSig() {
        return JSON.stringify(getWishlist()) + '|' + ($('#gs-wl-sort').val() || 'recent') + '|' + gsWlCartNames().join(',');
    }

    function gsWlViews() {
        var views = getWishlist().map(gsWlView).reverse();
        var sort = $('#gs-wl-sort').val() || 'recent';
        if (sort === 'low') views.sort(function(a, b) { return a.price - b.price; });
        if (sort === 'high') views.sort(function(a, b) { return b.price - a.price; });
        return views;
    }

    function gsWlCardHtml(v, i, enter) {
        var colorHtml = '';
        if (v.colors.length) {
            colorHtml = '<div class="gs-wl-colors" role="radiogroup" aria-label="Colour">' +
                v.colors.map(function(c, ci) {
                    return '<button type="button" role="radio" class="gs-wl-color js-wl-color' + (ci === 0 ? ' is-active' : '') + '"' +
                        ' aria-checked="' + (ci === 0 ? 'true' : 'false') + '" data-color="' + gsWlEsc(gsWlCap(c)) + '"' +
                        ' aria-label="' + gsWlEsc(gsWlCap(c)) + '" style="--sw:' + (GS_WL_SWATCH[c] || '#ccc') + '"' +
                        (v.colors.length === 1 ? ' disabled' : '') + '></button>';
                }).join('') +
                '<span class="gs-wl-color-name">' + gsWlEsc(gsWlCap(v.colors[0])) + '</span></div>';
        }
        var oneSize = v.sizes.length === 1;
        var trayHtml = oneSize ? '' :
            '<div class="gs-wl-tray" aria-hidden="true">' +
            '  <div class="gs-wl-tray-head"><span>Select size</span>' +
            '    <button type="button" class="gs-wl-tray-close js-wl-tray-close" aria-label="Close size picker">' + GS_WL_ICONS.close + '</button></div>' +
            '  <div class="gs-wl-sizes" role="group" aria-label="Sizes for ' + gsWlEsc(v.name) + '">' +
            v.sizes.map(function(s, si) {
                return '<button type="button" class="gs-wl-size js-wl-size" style="--j:' + si + '" data-size="' + gsWlEsc(s) + '">' + gsWlEsc(s) + '</button>';
            }).join('') +
            '  </div>' +
            '</div>';
        return '<article class="gs-wl-card' + (enter ? ' gs-wl-card--enter' : '') + (v.inBag ? ' is-in-bag' : '') + '" role="listitem" data-key="' + gsWlEsc(v.key) + '" style="--i:' + Math.min(i, 8) + '">' +
            '<div class="gs-wl-media">' +
            '  <a class="gs-wl-img" href="' + gsWlEsc(v.link) + '" tabindex="-1" aria-hidden="true"><img src="' + gsWlEsc(v.image) + '" alt="" loading="lazy"></a>' +
            (v.badge ? '<span class="gs-wl-badge gs-wl-badge--' + v.badge.cls + '">' + gsWlEsc(v.badge.text) + '</span>' : '') +
            '  <button type="button" class="gs-wl-heart js-wl-remove" aria-label="Remove ' + gsWlEsc(v.name) + ' from wishlist" title="Remove from wishlist">' + GS_WL_ICONS.heart + '</button>' +
            trayHtml +
            '</div>' +
            '<div class="gs-wl-body">' +
            (v.category ? '<p class="gs-wl-cat">' + gsWlEsc(v.category) + '</p>' : '') +
            '  <h3 class="gs-wl-name"><a href="' + gsWlEsc(v.link) + '">' + gsWlEsc(v.name) + '</a></h3>' +
            '  <p class="gs-wl-price' + (v.was ? ' is-reduced' : '') + '"><span class="gs-wl-now">' + gsWlMoney(v.price) + '</span>' +
            (v.was ? ' <s class="gs-wl-was">' + gsWlMoney(v.was) + '</s>' : '') + '</p>' +
            colorHtml +
            '  <button type="button" class="gs-wl-atc js-wl-add' + (v.inBag ? ' is-in-bag' : '') + '"' + (v.inBag ? ' aria-label="In your bag, view bag"' : '') + (oneSize ? '' : ' aria-expanded="false"') + '>' +
            '    <span class="gs-wl-atc-face gs-wl-atc-idle">' + GS_WL_ICONS.bag + (oneSize ? 'Add to bag' : 'Choose size') + '</span>' +
            '    <span class="gs-wl-atc-face gs-wl-atc-done" aria-hidden="true">' + GS_WL_ICONS.check + 'Added</span>' +
            '    <span class="gs-wl-atc-face gs-wl-atc-bag" aria-hidden="true">In your bag ' + GS_WL_ICONS.arrow + '</span>' +
            '  </button>' +
            '</div>' +
            '</article>';
    }

    function gsWlRenderSummary(views) {
        var total = 0;
        var onSale = 0;
        views.forEach(function(v) { total += v.price; if (v.badge && v.badge.cls !== 'new') onSale++; });
        $('#gs-wl-summary').html(
            '<span>' + views.length + (views.length === 1 ? ' piece' : ' pieces') + '</span>' +
            '<span class="gs-wl-dot" aria-hidden="true"></span><span>' + gsWlMoney(total) + ' total</span>' +
            (onSale ? '<span class="gs-wl-chip">' + onSale + ' on sale</span>' : '')
        );
    }

    function gsWlRenderRecs() {
        var $recs = $('#wishlist-recs');
        if (!$recs.length) return;
        var saved = getWishlist().map(function(w) { var p = gsWlCatalogEntry(w); return p ? p.sku : w.name; });
        var cats = getWishlist().map(function(w) { var p = gsWlCatalogEntry(w); return p ? p.category : ''; });
        var picks = gsWlCatalog().filter(function(p) { return saved.indexOf(p.sku) === -1; }).sort(function(a, b) {
            var sa = (cats.indexOf(a.category) > -1 ? 4 : 0) + (a.was ? 2 : 0) + (a.isNew ? 1 : 0);
            var sb = (cats.indexOf(b.category) > -1 ? 4 : 0) + (b.was ? 2 : 0) + (b.isNew ? 1 : 0);
            return sb - sa;
        }).slice(0, 4);
        if (!picks.length || !getWishlist().length) { $recs.empty().addClass('dis-none'); return; }
        $recs.removeClass('dis-none').html(
            '<div class="gs-wl-recs-head"><h2 class="gs-wl-recs-title">You might also like</h2>' +
            '<a class="gs-wl-recs-link" href="product.html">Shop all ' + GS_WL_ICONS.arrow + '</a></div>' +
            '<div class="gs-wl-recs-grid">' + picks.map(function(p) {
                return '<article class="gs-wl-rec">' +
                    '<div class="gs-wl-rec-media"><a href="' + gsWlEsc(p.url) + '" tabindex="-1" aria-hidden="true"><img src="' + gsWlEsc(p.img) + '" alt="" loading="lazy"></a>' +
                    '<button type="button" class="gs-wl-rec-save js-wl-rec-save" data-sku="' + gsWlEsc(p.sku) + '" aria-pressed="false" aria-label="Save ' + gsWlEsc(p.name) + ' to wishlist">' + GS_WL_ICONS.heart + '</button></div>' +
                    '<a class="gs-wl-rec-name" href="' + gsWlEsc(p.url) + '">' + gsWlEsc(p.name) + '</a>' +
                    '<span class="gs-wl-rec-price">' + gsWlEsc(p.price) + (p.was ? ' <s>' + gsWlEsc(p.was) + '</s>' : '') + '</span>' +
                    '</article>';
            }).join('') + '</div>'
        );
    }

    function gsWlRects() {
        var rects = {};
        $('#wishlist-grid .gs-wl-card').each(function() { rects[this.getAttribute('data-key')] = this.getBoundingClientRect(); });
        return rects;
    }

    // FLIP: slide cards from their old position to the new one after a removal or re-sort
    function gsWlFlip(before) {
        if (gsWlReducedMotion()) return;
        $('#wishlist-grid .gs-wl-card').each(function() {
            var b = before[this.getAttribute('data-key')];
            if (!b) return;
            var a = this.getBoundingClientRect();
            var dx = b.left - a.left;
            var dy = b.top - a.top;
            if (!dx && !dy) return;
            var el = this;
            el.style.transition = 'none';
            el.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
            el.getBoundingClientRect();
            el.style.transition = 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)';
            el.style.transform = '';
            setTimeout(function() { el.style.transition = ''; }, 600);
        });
    }

    function renderWishlistPage(force) {
        var $grid = $('#wishlist-grid');
        if (!$grid.length) return;
        var sig = gsWlSig();
        if (!force && sig === gsWlSigRendered) return;
        gsWlSigRendered = sig;

        var wishlist = getWishlist();
        var $content = $('#wishlist-content');
        var $emptyState = $('#wishlist-empty-state');

        if (wishlist.length === 0) {
            $content.addClass('dis-none');
            $('#wishlist-recs').addClass('dis-none');
            if (!$emptyState.find('.gs-empty').length) {
                $emptyState.html(gsEmptyStateHtml({
                    icon: 'zmdi-favorite-outline',
                    title: 'Save what you love',
                    text: 'Tap the heart on any product to keep it here for later.',
                    cta: { href: 'product.html', label: 'Explore the shop' },
                    picksTitle: 'Worth a heart'
                }));
            }
            $emptyState.removeClass('dis-none');
            gsWlKeysRendered = [];
            return;
        }

        $emptyState.addClass('dis-none');
        $content.removeClass('dis-none');

        var views = gsWlViews();
        var prevKeys = gsWlKeysRendered;
        var before = prevKeys ? gsWlRects() : {};
        $grid.html(views.map(function(v, i) {
            return gsWlCardHtml(v, i, !prevKeys || prevKeys.indexOf(v.key) === -1);
        }).join(''));
        gsWlKeysRendered = views.map(function(v) { return v.key; });
        if (prevKeys) gsWlFlip(before);
        gsWlRenderSummary(views);
        gsWlRenderRecs();
    }

    function gsWlCardView($card) {
        var key = $card.attr('data-key');
        var item = getWishlist().filter(function(w) { return w.name === key; })[0];
        return item ? gsWlView(item) : null;
    }

    function gsWlCloseTrays($except) {
        $('#wishlist-grid .gs-wl-card.is-picking').not($except || $()).each(function() {
            $(this).removeClass('is-picking')
                .find('.gs-wl-tray').attr('aria-hidden', 'true').end()
                .find('.js-wl-add').attr('aria-expanded', 'false');
        });
    }

    function gsWlAddToBag($card, v, size) {
        var $btn = $card.find('.js-wl-add');
        var color = $card.find('.js-wl-color.is-active').attr('data-color') || 'Default';
        var sizeVal = size === 'One Size' ? 'One Size' : 'Size ' + size;
        gsWlCloseTrays();
        $btn.addClass('is-loading');

        setTimeout(function() {
            var cart = getCart();
            var existing = null;
            for (var i = 0; i < cart.length; i++) {
                if (cart[i].name === v.name && cart[i].size === sizeVal && cart[i].color === color) { existing = cart[i]; break; }
            }
            if (existing) {
                existing.quantity = (parseInt(existing.quantity, 10) || 1) + 1;
            } else {
                cart.push({
                    id: v.sku, sku: v.sku, SKU: v.sku,
                    name: v.name,
                    price: gsWlMoney(v.price),
                    priceValue: v.price,
                    quantity: 1,
                    image: v.image,
                    size: sizeVal,
                    color: color
                });
            }

            if (window.GaneshDataLayer && typeof window.GaneshDataLayer.trackAddToCart === 'function') {
                window.GaneshDataLayer.trackAddToCart({ name: v.name, price: gsWlMoney(v.price), quantity: 1 });
            }

            saveCart(cart);
            renderSideDrawerCart();
            $(document).trigger('cartUpdated');
            gsWlSigRendered = gsWlSig();

            $btn.removeClass('is-loading').addClass('is-added').attr('aria-label', 'Added to bag');
            setTimeout(function() {
                $btn.removeClass('is-added').addClass('is-in-bag').attr('aria-label', 'In your bag, view bag').removeAttr('aria-expanded');
                $card.addClass('is-in-bag');
            }, 1300);

            showPremiumToast('<strong>' + gsWlEsc(v.name) + '</strong>', 'cart-success', {
                image: v.image,
                title: 'Added to Cart',
                meta: gsWlMoney(v.price) + ' &middot; ' + gsWlEsc(sizeVal) + (color !== 'Default' ? ' &middot; ' + gsWlEsc(color) : ''),
                action: { label: 'View Cart', href: 'shoping-cart.html' },
                duration: 3500
            });
        }, 450);
    }

    $(document).off('.gswl');

    $(document).on('click.gswl', '#wishlist-grid .js-wl-add', function(e) {
        e.preventDefault();
        var $btn = $(this);
        var $card = $btn.closest('.gs-wl-card');
        if ($btn.hasClass('is-loading') || $btn.hasClass('is-added')) return;
        if ($btn.hasClass('is-in-bag')) { window.location.href = 'shoping-cart.html'; return; }
        var v = gsWlCardView($card);
        if (!v) return;
        if (v.sizes.length === 1) { gsWlAddToBag($card, v, v.sizes[0]); return; }
        if ($card.hasClass('is-picking')) { gsWlCloseTrays(); return; }
        gsWlCloseTrays($card);
        $card.addClass('is-picking');
        $card.find('.gs-wl-tray').attr('aria-hidden', 'false');
        $btn.attr('aria-expanded', 'true');
        setTimeout(function() { $card.find('.js-wl-size').first().trigger('focus'); }, 60);
    });

    $(document).on('click.gswl', '#wishlist-grid .js-wl-size', function(e) {
        e.preventDefault();
        var $card = $(this).closest('.gs-wl-card');
        var v = gsWlCardView($card);
        if (v) gsWlAddToBag($card, v, $(this).attr('data-size'));
    });

    $(document).on('click.gswl', '#wishlist-grid .js-wl-tray-close', function(e) {
        e.preventDefault();
        var $card = $(this).closest('.gs-wl-card');
        gsWlCloseTrays();
        $card.find('.js-wl-add').trigger('focus');
    });

    $(document).on('click.gswl', function(e) {
        if (!$(e.target).closest('.gs-wl-card.is-picking').length) gsWlCloseTrays();
    });

    $(document).on('keydown.gswl', function(e) {
        if (e.key === 'Escape' && $('#wishlist-grid .gs-wl-card.is-picking').length) gsWlCloseTrays();
    });

    $(document).on('click.gswl', '#wishlist-grid .js-wl-color', function(e) {
        e.preventDefault();
        var $c = $(this);
        $c.siblings('.js-wl-color').removeClass('is-active').attr('aria-checked', 'false');
        $c.addClass('is-active').attr('aria-checked', 'true');
        $c.siblings('.gs-wl-color-name').text($c.attr('data-color'));
    });

    $(document).on('click.gswl', '#wishlist-grid .js-wl-remove', function(e) {
        e.preventDefault();
        var $card = $(this).closest('.gs-wl-card');
        if ($card.hasClass('is-leaving')) return;
        var key = $card.attr('data-key');
        var list = getWishlist();
        var index = -1;
        for (var i = 0; i < list.length; i++) { if (list[i].name === key) { index = i; break; } }
        if (index === -1) return;
        var removed = list.splice(index, 1)[0];
        saveWishlist(list);
        gsWlSigRendered = gsWlSig();
        gsWlKeysRendered = (gsWlKeysRendered || []).filter(function(k) { return k !== key; });

        var quick = gsWlReducedMotion();
        $card.addClass('is-unhearting');
        setTimeout(function() { $card.addClass('is-leaving'); }, quick ? 0 : 280);
        setTimeout(function() {
            var before = gsWlRects();
            $card.remove();
            gsWlFlip(before);
            if (!getWishlist().length) {
                renderWishlistPage(true);
            } else {
                gsWlRenderSummary(gsWlViews());
                gsWlRenderRecs();
            }
        }, quick ? 0 : 640);

        showPremiumToast('<strong>' + gsWlEsc(gsWlView(removed).name) + '</strong> removed from your wishlist.', 'info', {
            action: {
                label: 'Undo',
                onClick: function() {
                    var current = getWishlist();
                    if (current.some(function(w) { return w.name === removed.name; })) return;
                    current.splice(Math.min(index, current.length), 0, removed);
                    saveWishlist(current);
                    renderWishlistPage(true);
                }
            },
            duration: 5000
        });
    });

    $(document).on('click.gswl', '#wishlist-recs .js-wl-rec-save', function(e) {
        e.preventDefault();
        var $btn = $(this);
        if ($btn.attr('aria-pressed') === 'true') return;
        var sku = $btn.attr('data-sku');
        var p = gsWlCatalog().filter(function(x) { return x.sku === sku; })[0];
        if (!p) return;
        $btn.attr('aria-pressed', 'true').addClass('is-saved');
        var list = getWishlist();
        if (!list.some(function(w) { return w.name === p.name; })) {
            list.push({ name: p.name, price: p.price, image: p.img, link: p.url });
            saveWishlist(list);
        }
        showPremiumToast('<strong>' + gsWlEsc(p.name) + '</strong> has been added to your wishlist.', 'success');
        setTimeout(function() {
            renderWishlistPage(true);
            if (!gsWlReducedMotion()) {
                var top = $('#wishlist-content').offset().top - 110;
                if ($(window).scrollTop() > top) $('html, body').animate({ scrollTop: top }, 500);
            }
        }, gsWlReducedMotion() ? 0 : 450);
    });

    $(document).on('change.gswl', '#gs-wl-sort', function() {
        renderWishlistPage(true);
    });

    // Helper to get cookies by name
    function getCookieValue(name) {
        var result = document.cookie.match("(^|[^;]+)\\s*" + name + "\\s*=\\s*([^;]+)");
        return result ? decodeURIComponent(result.pop()) : "";
    }

    function syncAuthHeader() {
        // Consolidated under unified authentication flow in js/auth.js
    }

    // Intelligent category query routing and automatic isotope filter execution
    function initCategoryFilteringRouting() {
        var urlParams = new URLSearchParams(window.location.search);
        var category = urlParams.get('category');
        if (category) {
            var catName = category.toLowerCase().trim();
            var filterVal = '.' + catName;
            var isSaleFilter = false;
            if (catName === 'bags' || catName === 'bag') {
                filterVal = '.bag';
            } else if (catName === 'watches' || catName === 'watch') {
                filterVal = '.watches';
            } else if (catName === 'shoes' || catName === 'shoe') {
                filterVal = '.shoes';
            } else if (catName === 'men' || catName === 'man') {
                filterVal = '.men';
            } else if (catName === 'women' || catName === 'woman') {
                filterVal = '.women';
            } else if (catName === 'sale') {
                isSaleFilter = true;
                filterVal = '*';
            } else if (catName === 'all') {
                filterVal = '*';
            }
            
            var $topeContainer = $('.isotope-grid');
            var $btn = $('.filter-tope-group button[data-filter="' + filterVal + '"]');
            
            if ($topeContainer.length) {
                // Remove active class from all buttons
                $('.filter-tope-group button').removeClass('how-active1');
                if ($btn.length) {
                    $btn.addClass('how-active1');
                }
                
                if (isSaleFilter) {
                    // Sale filter: show only products with old-price (i.e., items on sale)
                    window.activeFilters.category = '*';
                    $topeContainer.isotope({
                        filter: function() {
                            return $(this).find('.old-price').length > 0 || $(this).find('.sale-price').length > 0;
                        }
                    });
                } else {
                    // Sync with combined filter state
                    window.activeFilters.category = filterVal;
                    if (typeof window.executeCombinedFilters === 'function') {
                        window.executeCombinedFilters();
                    } else {
                        $topeContainer.isotope({ filter: filterVal });
                    }
                }
                
                // Show "No results" messaging after filter
                showNoResultsMessage($topeContainer);
                
                // Soft scroll to the filtered storefront section
                var $productCatalog = $('.bg0.m-t-23.p-b-140');
                if ($productCatalog.length) {
                    $('html, body').animate({
                        scrollTop: $productCatalog.offset().top - 85
                    }, 600);
                }
            }
        }
    }

    // Intelligent search query routing and automatic isotope filter execution
    function initSearchFilteringRouting() {
        var urlParams = new URLSearchParams(window.location.search);
        var searchVal = urlParams.get('search');
        if (searchVal) {
            searchVal = searchVal.toLowerCase().trim();
            var $topeContainer = $('.isotope-grid');
            
            if ($topeContainer.length) {
                // Remove active filter highlight from buttons
                $('.filter-tope-group button').removeClass('how-active1');
                
                // Sync with combined filter state
                window.activeFilters.searchQuery = searchVal;
                if (typeof window.executeCombinedFilters === 'function') {
                    window.executeCombinedFilters();
                } else {
                    $topeContainer.isotope({
                        filter: function() {
                            var name = $(this).find('.js-name-b2').text().toLowerCase();
                            return name.indexOf(searchVal) > -1;
                        }
                    });
                }
                
                // Soft scroll to product catalog grid section
                var $productCatalog = $('.bg0.m-t-23.p-b-140');
                if ($productCatalog.length) {
                    $('html, body').animate({
                        scrollTop: $productCatalog.offset().top - 85
                    }, 600);
                }
            }
        }
    }

    // Swap Filter & Search buttons and implement inline-expanding catalog search
    function initCatalogFilters() {
        // 1. Swap Search & Filter Buttons
        $('.js-show-search').each(function() {
            var $searchBtn = $(this);
            var $filterBtn = $searchBtn.siblings('.js-show-filter');
            if ($filterBtn.length) {
                $searchBtn.insertBefore($filterBtn);
                $searchBtn.addClass('m-r-8').removeClass('m-l-8');
                $filterBtn.removeClass('m-r-8');
            }
        });

        // 1b. Morph the search button into a self-contained expanding glass search capsule
        $('.js-show-search').each(function() {
            var $btn = $(this);
            if (!$btn.find('.js-search-input-field').length) {
                $btn.html(
                    '<i class="zmdi zmdi-search m-r-6 js-search-icon" style="transition: transform 0.4s; font-size: 15px; display: flex; align-items: center;"></i>' +
                    '<span class="js-search-label">Search</span>' +
                    '<input class="js-search-input-field" type="text" placeholder="Type to search..." autocomplete="off" />' +
                    '<div class="js-search-close-btn"><i class="zmdi zmdi-close"></i></div>'
                );
            }
        });

        // 2. Bind real-time input keyup filtering on the standard panel-search input
        var $input = $('.panel-search input[name="search-product"]');
        var $topeContainer = $('.isotope-grid');
        
        // Colour & tag filter classes come from the catalog (matched by the card's product link)
        var catalogByUrl = {};
        (typeof GANESH_STORE_CATALOG !== 'undefined' ? GANESH_STORE_CATALOG : []).forEach(function(p) { catalogByUrl[p.url] = p; });
        $('.isotope-item').each(function() {
            var $item = $(this);
            var href = ($item.find('.js-name-b2').attr('href') || '').split('?')[0];
            var product = catalogByUrl[href];
            if (!product) return;
            (product.colors || []).forEach(function(c) { $item.addClass('color-' + c); });
            (product.tags || []).forEach(function(t) { $item.addClass('tag-' + t); });
        });

        // Combined filtering executor
        window.executeCombinedFilters = function() {
            if (!$topeContainer.length) return;
            
            var runFilter = function() {
                $topeContainer.isotope({
                    filter: function() {
                        var $item = $(this);
                        
                        // 1. Category Filter
                        if (window.activeFilters.category !== '*') {
                            if (!$item.hasClass(window.activeFilters.category.replace('.', ''))) {
                                return false;
                            }
                        }
                        
                        // 2. Price Range Filter
                        var priceText = $item.find('.stext-105').text().trim();
                        var priceVal = parseFloat(priceText.replace(/[^0-9.]/g, '')) || 0;
                        
                        if (window.activeFilters.priceRange !== 'all') {
                            if (window.activeFilters.priceRange === '0-50') {
                                if (priceVal < 0 || priceVal > 50) return false;
                            } else if (window.activeFilters.priceRange === '50-100') {
                                if (priceVal < 50 || priceVal > 100) return false;
                            } else if (window.activeFilters.priceRange === '100-150') {
                                if (priceVal < 100 || priceVal > 150) return false;
                            } else if (window.activeFilters.priceRange === '150-200') {
                                if (priceVal < 150 || priceVal > 200) return false;
                            } else if (window.activeFilters.priceRange === '200+') {
                                if (priceVal < 200) return false;
                            }
                        }
                        
                        // 3. Color Filter
                        if (window.activeFilters.color !== 'all') {
                            if (!$item.hasClass('color-' + window.activeFilters.color)) {
                                return false;
                            }
                        }
                        
                        // 4. Tag Filter
                        if (window.activeFilters.tag !== 'all') {
                            if (!$item.hasClass('tag-' + window.activeFilters.tag)) {
                                return false;
                            }
                        }
                        
                        // 5. Search Query Filter
                        if (window.activeFilters.searchQuery !== '') {
                            var name = $item.find('.js-name-b2').text().toLowerCase();
                            if (name.indexOf(window.activeFilters.searchQuery) === -1) {
                                return false;
                            }
                        }
                        
                        return true;
                    }
                });

                // Show "No results" messaging after Isotope finishes layout
                showNoResultsMessage($topeContainer);
            };

            // Trigger modern skeleton loading shimmer transition
            var $grid = $('.isotope-grid');
            if ($grid.length && !$('.skeleton-container').length) {
                // Create skeleton container
                var skeletonHtml = '<div class="row skeleton-container w-full" style="padding: 0 15px; transition: opacity 0.2s ease; width: 100%;">';
                for (var i = 0; i < 8; i++) {
                    skeletonHtml += 
                        '<div class="col-sm-6 col-md-4 col-lg-3 p-b-35">' +
                        '  <div class="skeleton-product">' +
                        '    <div class="skeleton-placeholder skeleton-product-pic"></div>' +
                        '    <div class="skeleton-placeholder skeleton-product-title"></div>' +
                        '    <div class="skeleton-placeholder skeleton-product-price"></div>' +
                        '  </div>' +
                        '</div>';
                }
                skeletonHtml += '</div>';
                
                var $skeletons = $(skeletonHtml).insertBefore($grid);
                
                // Hide grid with smooth fade
                $grid.css({ 'opacity': '0', 'pointer-events': 'none', 'transition': 'opacity 0.2s ease' });
                
                setTimeout(function() {
                    $skeletons.css('opacity', '0');
                    setTimeout(function() {
                        $skeletons.remove();
                        $grid.css({ 'opacity': '1', 'pointer-events': 'auto' });
                        runFilter();
                    }, 200);
                }, 500);
            } else {
                runFilter();
            }
        };

        // 3. Keyup Search listener (Synchronized across responsive inputs)
        var $inlineInput = $('.js-search-input-field');
        
        function handleSearchKeyup(query) {
            window.activeFilters.searchQuery = query;
            $('.filter-tope-group button').removeClass('how-active1');
            window.executeCombinedFilters();
        }
        
        if ($input.length) {
            $input.off('keyup').on('keyup', function() {
                var query = $(this).val().toLowerCase().trim();
                handleSearchKeyup(query);
            });
        }
        
        if ($inlineInput.length) {
            $inlineInput.off('keyup').on('keyup', function() {
                var query = $(this).val().toLowerCase().trim();
                handleSearchKeyup(query);
            });
        }

        // Intercept and toggle search trigger with self-contained expanding capsule micro-animations
        $('.js-show-search').off('click').on('click', function(e) {
            var isMobile = $(window).width() < 768;
            
            // Check if filter is open and close it
            if ($('.js-show-filter').hasClass('show-filter')) {
                $('.js-show-filter').removeClass('show-filter');
                $('.panel-filter').slideUp(400);
            }
            
            if (isMobile) {
                e.preventDefault();
                var $btn = $(this);
                // Mobile behavior: toggle standard panel-search dropdown
                $btn.removeClass('js-search-active');
                $btn.toggleClass('show-search');
                $('.panel-search').slideToggle(400);
            } else {
                // Desktop behavior: expand this capsule inline!
                var $btn = $(this);
                if (!$btn.hasClass('js-search-active')) {
                    e.preventDefault();
                    $btn.addClass('js-search-active');
                    
                    // Hide standard dropdown if open
                    $('.panel-search').hide();
                    
                    setTimeout(function() {
                        $btn.find('.js-search-input-field').focus();
                    }, 50);
                }
                // If already expanded, let click pass inside input (prevent default close)
            }
        });

        // Prevent click events inside input from collapsing the capsule
        $(document).on('click', '.js-search-input-field', function(e) {
            e.stopPropagation();
        });

        // Handle close button action specifically
        $(document).on('click', '.js-search-close-btn', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            var $btn = $(this).closest('.js-show-search');
            $btn.removeClass('js-search-active');
            $btn.removeClass('show-search');
            
            var $inputField = $btn.find('.js-search-input-field');
            $inputField.val('').blur();
            handleSearchKeyup('');
        });

        // 4. Sort By Column Click Handlers (Col 1)
        $('.filter-col1 a').off('click').on('click', function(e) {
            e.preventDefault();
            var $link = $(this);
            var text = $link.text().trim().toLowerCase();
            
            $('.filter-col1 a').removeClass('filter-link-active');
            $link.addClass('filter-link-active');
            
            if (text.indexOf('low to high') > -1) {
                $topeContainer.isotope({ sortBy: 'price', sortAscending: true });
            } else if (text.indexOf('high to low') > -1) {
                $topeContainer.isotope({ sortBy: 'price', sortAscending: false });
            } else {
                $topeContainer.isotope({ sortBy: 'original-order' });
            }
        });

        // 5. Price Column Click Handlers (Col 2)
        $('.filter-col2 a').off('click').on('click', function(e) {
            e.preventDefault();
            var $link = $(this);
            var text = $link.text().trim().toLowerCase();
            
            $('.filter-col2 a').removeClass('filter-link-active');
            $link.addClass('filter-link-active');
            
            // Map by the range's lower bound; substring matching misfires ("$50.00" contains "0.00").
            var lowerBound = parseFloat((text.match(/\$?\s*(\d+(?:\.\d+)?)/) || [])[1]);
            if (text.indexOf('all') > -1 || isNaN(lowerBound)) {
                window.activeFilters.priceRange = 'all';
            } else if (lowerBound >= 200) {
                window.activeFilters.priceRange = '200+';
            } else if (lowerBound >= 150) {
                window.activeFilters.priceRange = '150-200';
            } else if (lowerBound >= 100) {
                window.activeFilters.priceRange = '100-150';
            } else if (lowerBound >= 50) {
                window.activeFilters.priceRange = '50-100';
            } else {
                window.activeFilters.priceRange = '0-50';
            }
            
            window.executeCombinedFilters();
        });

        // 6. Color Column Click Handlers (Col 3)
        $('.filter-col3 a').off('click').on('click', function(e) {
            e.preventDefault();
            var $link = $(this);
            var text = $link.text().trim().toLowerCase();
            
            $('.filter-col3 a').removeClass('filter-link-active');
            $link.addClass('filter-link-active');
            
            window.activeFilters.color = text;
            window.executeCombinedFilters();
        });

        // 7. Tags Column Click Handlers (Col 4)
        $("<style>.active-tag-premium { border-color: #717fe0 !important; color: #717fe0 !important; font-family: Poppins-Medium; }</style>").appendTo("head");
        $('.filter-col4 a').off('click').on('click', function(e) {
            e.preventDefault();
            var $link = $(this);
            var text = $link.text().trim().toLowerCase();
            
            if ($link.hasClass('active-tag-premium')) {
                // Toggle off if clicked again!
                $link.removeClass('active-tag-premium');
                window.activeFilters.tag = 'all';
            } else {
                $('.filter-col4 a').removeClass('active-tag-premium');
                $link.addClass('active-tag-premium');
                window.activeFilters.tag = text;
            }
            
            window.executeCombinedFilters();
        });

        // 8. Integrate with Category Tope Group buttons so they update the activeFilters state too!
        $('.filter-tope-group button').off('click').on('click', function() {
            var $btn = $(this);
            var filterValue = $btn.attr('data-filter');
            
            $('.filter-tope-group button').removeClass('how-active1');
            $btn.addClass('how-active1');
            
            window.activeFilters.category = filterValue;
            window.executeCombinedFilters();
        });
    }

    // Dynamic Product Detail Page (PDP) reviews, rating persistence, and tab synchronization
    function initPDPReviews() {
        var productName = $('.js-name-detail').first().text().trim();
        if (!productName) return; // Not on a product detail page
        
        var reviewsKey = 'reviews_' + productName.replace(/\s+/g, '_');
        var reviews = [];
        try {
            reviews = JSON.parse(localStorage.getItem(reviewsKey)) || [];
        } catch (e) {
            reviews = [];
        }
        
        // 1. Pre-populate high-quality mock reviews if none exist
        if (reviews.length === 0) {
            reviews = [
                {
                    name: "Sai Ganesh",
                    email: "sai@ganeshstore.com",
                    rating: 5,
                    review: "This product exceeds all my expectations! The fabric is incredibly premium, stitching is spotless, and the fit is absolutely perfect. A true masterpiece!",
                    date: "May 20, 2026"
                },
                {
                    name: "Olivia Vance",
                    email: "olivia@vance.net",
                    rating: 4,
                    review: "Excellent design and very comfortable. Perfect for standard daily wear. Shipping was remarkably fast too! Strongly recommended.",
                    date: "May 18, 2026"
                }
            ];
            localStorage.setItem(reviewsKey, JSON.stringify(reviews));
        }

        // 2. Clear hardcoded reviews and inject dynamic wrapper
        var $pB30 = $('#reviews').find('.p-b-30.m-lr-15-sm');
        if ($pB30.length) {
            $pB30.find('.flex-w.flex-t.p-b-68').remove(); // remove old static block
            
            var $list = $pB30.find('.js-reviews-list');
            if (!$list.length) {
                $list = $('<div class="js-reviews-list"></div>');
                $pB30.prepend($list);
            }
            
            // Render function
            function renderPDPReviews(reviewList) {
                $list.empty();
                
                // Calculate ratings breakdown dynamically
                var total = reviewList.length;
                var avg = 0;
                var counts = {5: 0, 4: 0, 3: 0, 2: 0, 1: 0};
                if (total > 0) {
                    var sum = 0;
                    reviewList.forEach(function(item) {
                        var r = Math.round(item.rating);
                        if (r >= 1 && r <= 5) {
                            counts[r]++;
                            sum += item.rating;
                        }
                    });
                    avg = (sum / total).toFixed(1);
                } else {
                    avg = "0.0";
                }

                // Create Summary Breakdown Card
                var summaryHtml = 
                    '<div class="row js-reviews-summary" style="background: rgba(255, 255, 255, 0.45); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); border: 1px solid rgba(0, 0, 0, 0.05); border-radius: 16px; margin-bottom: 40px; padding: 24px; box-shadow: 0 8px 30px rgba(0,0,0,0.02); display: flex; width: 100%;">' +
                    '  <div class="col-sm-4 text-center d-flex flex-column align-items-center justify-content-center" style="border-right: 1px solid rgba(0,0,0,0.06); padding-right: 20px; display: flex; flex-direction: column; align-items: center; justify-content: center;">' +
                    '    <h1 style="font-size: 56px; font-family: Poppins-Bold; line-height: 1; margin: 0; color: #222;">' + avg + '</h1>' +
                    '    <div class="fs-18 cl11 m-t-10 m-b-5" style="margin-top: 10px; margin-bottom: 5px;">';
                
                var roundedAvg = Math.round(avg);
                for (var s = 1; s <= 5; s++) {
                    if (s <= roundedAvg) {
                        summaryHtml += '<i class="zmdi zmdi-star m-r-2" style="color: #f9ba48; font-size: 18px;"></i>';
                    } else {
                        summaryHtml += '<i class="zmdi zmdi-star-outline m-r-2" style="color: #ccc; font-size: 18px;"></i>';
                    }
                }
                
                summaryHtml += 
                    '    </div>' +
                    '    <span class="stext-102 cl9" style="font-size: 13px; font-family: Poppins-Regular;">' + total + ' Verified Reviews</span>' +
                    '  </div>' +
                    '  <div class="col-sm-8 p-l-25" style="display: flex; flex-direction: column; gap: 8px; justify-content: center; flex: 1;">';
                
                [5, 4, 3, 2, 1].forEach(function(star) {
                    var pct = total > 0 ? Math.round((counts[star] / total) * 100) : 0;
                    summaryHtml += 
                        '    <div style="display: flex; align-items: center; gap: 10px; font-size: 13px;">' +
                        '      <span style="width: 50px; font-family: Poppins-Medium; color: #555; text-align: left;">' + star + ' Star</span>' +
                        '      <div style="flex: 1; height: 8px; background: rgba(0,0,0,0.04); border-radius: 4px; overflow: hidden;">' +
                        '        <div style="width: ' + pct + '%; height: 100%; background: linear-gradient(90deg, #9b51e0, #3081ed); border-radius: 4px; transition: width 1s cubic-bezier(0.25, 0.8, 0.25, 1);"></div>' +
                        '      </div>' +
                        '      <span style="width: 35px; text-align: right; color: #888; font-family: Poppins-Regular;">' + pct + '%</span>' +
                        '    </div>';
                });
                
                summaryHtml += 
                    '  </div>' +
                    '</div>';

                // Prepend or replace summary block
                var $prevSummary = $pB30.find('.js-reviews-summary');
                if ($prevSummary.length) {
                    $prevSummary.replaceWith(summaryHtml);
                } else {
                    $pB30.prepend(summaryHtml);
                }

                // Render reviews logs
                reviewList.forEach(function(item) {
                    var starHtml = '';
                    for (var k = 1; k <= 5; k++) {
                        if (k <= item.rating) {
                            starHtml += '<i class="zmdi zmdi-star m-r-2" style="color: #f9ba48;"></i>';
                        } else {
                            starHtml += '<i class="zmdi zmdi-star-outline m-r-2" style="color: #ccc;"></i>';
                        }
                    }
                    
                    var avatarNum = Math.floor(Math.random() * 3) + 1; // mock avatars 1, 2, 3
                    var itemHtml = 
                        '<div class="flex-w flex-t p-b-40" style="border-bottom: 1px solid #f2f2f2; margin-bottom: 30px; padding-bottom: 10px; transition: all 0.5s ease;">' +
                        '  <div class="wrap-pic-s size-109 bor0 of-hidden m-r-18 m-t-6" style="border-radius: 50%; box-shadow: 0 4px 10px rgba(0,0,0,0.05);">' +
                        '    <img src="images/avatar-0' + avatarNum + '.jpg" alt="AVATAR" onerror="this.src=\'images/icons/logo-01.png\';">' +
                        '  </div>' +
                        '  <div class="size-207">' +
                        '    <div class="flex-w flex-sb-m p-b-10">' +
                        '      <span class="mtext-107 cl2 p-r-20" style="font-family: Poppins-Medium; font-size: 15px;">' + item.name + '</span>' +
                        '      <span class="fs-14 cl11">' + starHtml + '</span>' +
                        '    </div>' +
                        '    <span class="stext-102 cl9" style="font-size: 12px; display: block; margin-bottom: 8px;">' + item.date + '</span>' +
                        '    <p class="stext-102 cl6" style="line-height: 1.6; font-size: 14px;">' + item.review + '</p>' +
                        '  </div>' +
                        '</div>';
                    $list.append(itemHtml);
                });
                
                // Sync tab counts
                var $reviewTabLink = $('a[href="#reviews"], a[data-toggle="tab"]:contains("Reviews")');
                if ($reviewTabLink.length) {
                    $reviewTabLink.text('Reviews (' + reviewList.length + ')');
                }
            }
            
            // Supabase Database Integration for PDP Reviews
            if (window.supabaseClient) {
                window.supabaseClient
                    .from('reviews')
                    .select('*')
                    .eq('product_name', productName)
                    .order('created_at', { ascending: false })
                    .then(function(res) {
                        if (res.data && res.data.length > 0) {
                            var dbReviews = res.data.map(function(r) {
                                return {
                                    name: r.reviewer_name,
                                    email: r.email,
                                    rating: r.rating,
                                    review: r.comment,
                                    date: new Date(r.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                                };
                            });
                            renderPDPReviews(dbReviews);
                        } else {
                            renderPDPReviews(reviews);
                        }
                    });
            } else {
                renderPDPReviews(reviews);
            }
            
            // 3. Handle review form submission
            $(document).off('submit', '#reviews form').on('submit', '#reviews form', function(e) {
                e.preventDefault();
                var $form = $(this);
                var name = $form.find('#name').val().trim();
                var email = $form.find('#email').val().trim();
                var reviewText = $form.find('#review').val().trim();
                var rating = parseInt($form.find('input[name="rating"]').val()) || 0;
                
                if (!name || !email || !reviewText || rating === 0) {
                    if (typeof swal === 'function') {
                        swal("Incomplete Form", "Please provide your name, email, rating stars, and a review description!", "warning");
                    } else {
                        alert("Please complete all review fields and select a star rating!");
                    }
                    return;
                }
                
                var newReview = {
                    name: name,
                    email: email,
                    rating: rating,
                    review: reviewText,
                    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                };

                function completeSubmission() {
                    $form[0].reset();
                    $form.find('.wrap-rating .item-rating').removeClass('zmdi-star').addClass('zmdi-star-outline');
                    $form.find('input[name="rating"]').val(0);
                    
                    if (typeof swal === 'function') {
                        swal("Review Submitted", "Thank you! Your feedback has been published.", "success");
                    }
                }

                if (window.supabaseClient) {
                    window.supabaseClient
                        .from('reviews')
                        .insert({
                            product_name: productName,
                            reviewer_name: name,
                            email: email,
                            rating: rating,
                            comment: reviewText
                        })
                        .then(function(res) {
                            window.supabaseClient
                                .from('reviews')
                                .select('*')
                                .eq('product_name', productName)
                                .order('created_at', { ascending: false })
                                .then(function(updatedRes) {
                                    if (updatedRes.data) {
                                        var dbReviews = updatedRes.data.map(function(r) {
                                            return {
                                                name: r.reviewer_name,
                                                email: r.email,
                                                rating: r.rating,
                                                review: r.comment,
                                                date: new Date(r.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                                            };
                                        });
                                        renderPDPReviews(dbReviews);
                                    }
                                    completeSubmission();
                                });
                        });
                } else {
                    reviews.unshift(newReview);
                    localStorage.setItem(reviewsKey, JSON.stringify(reviews));
                    renderPDPReviews(reviews);
                    completeSubmission();
                }
            });
        }
    }

    // "No Results Found" empty state messaging
    function showNoResultsMessage($container) {
        if (!$container || !$container.length) return;
        // Small delay to let Isotope finish layout
        setTimeout(function() {
            // Isotope v3 never adds an "isotope-hidden" class; ask the instance what it kept.
            var iso = $container.data('isotope');
            var visibleItems = iso ? iso.filteredItems.length : $container.children().filter(function() {
                return $(this).css('display') !== 'none';
            }).length;
            var $emptyMsg = $container.siblings('.no-results-message');
            if (visibleItems === 0) {
                if (!$emptyMsg.length) {
                    $emptyMsg = $(
                        '<div class="no-results-message" role="status">' +
                        '  <span class="no-results-icon"><i class="zmdi zmdi-search"></i></span>' +
                        '  <h4 class="no-results-title">No products found</h4>' +
                        '  <p class="no-results-text">Try another category, price range or search term.</p>' +
                        '  <button type="button" class="js-clear-all-filters no-results-btn">Clear all filters</button>' +
                        '</div>'
                    );
                    $container.after($emptyMsg);

                    // Bind clear filters handler
                    $emptyMsg.find('.js-clear-all-filters').on('click', function() {
                        window.activeFilters = { category: '*', priceRange: 'all', color: 'all', tag: 'all', searchQuery: '' };
                        $('.filter-tope-group button').removeClass('how-active1');
                        $('.filter-tope-group button[data-filter="*"]').addClass('how-active1');
                        $('.filter-col1 a, .filter-col2 a, .filter-col3 a').removeClass('filter-link-active');
                        $('.filter-col4 a').removeClass('active-tag-premium');
                        if (typeof window.executeCombinedFilters === 'function') {
                            window.executeCombinedFilters();
                        }
                        // Clear any search inputs
                        $('.js-search-input-field').val('');
                        // Clear URL params
                        if (window.history.replaceState) {
                            window.history.replaceState({}, document.title, window.location.pathname);
                        }
                    });
                }
                var isSaleView = /[?&]category=sale\b/i.test(window.location.search) && window.activeFilters.category === '*';
                $emptyMsg.find('.no-results-title').text(isSaleView ? 'No sale items right now' : 'No products found');
                $emptyMsg.find('.no-results-text').text(isSaleView
                    ? 'New markdowns drop regularly. Browse the full collection in the meantime.'
                    : 'Try another category, price range or search term.');
                $emptyMsg.find('.js-clear-all-filters').text(isSaleView ? 'Browse all products' : 'Clear all filters');
                $emptyMsg.show();
            } else {
                $emptyMsg.hide();
            }
        }, 300);
    }

    // Social Share Button Wiring for PDP pages
    function initPDPSocialShare() {
        var isPDP = window.location.pathname.indexOf('/p-') > -1 || window.location.pathname.indexOf('product-detail') > -1;
        if (!isPDP) return;

        var pageUrl = encodeURIComponent(window.location.href);
        var productName = encodeURIComponent($('.sec-product-detail .js-name-detail').first().text().trim() || document.title);

        // Google+ was shut down in 2019: turn that slot into WhatsApp, and add a copy/native-share button
        $('.fa-google-plus').each(function() {
            var $a = $(this).closest('a');
            $(this).attr('class', 'fa fa-whatsapp');
            $a.attr('data-tooltip', 'WhatsApp');
            if (!$a.siblings('.js-share-native').length) {
                $a.after('<a href="#" class="fs-14 cl3 hov-cl1 trans-04 lh-10 p-lr-5 p-tb-2 m-r-8 tooltip100 js-share-native" data-tooltip="Copy link" aria-label="Share or copy link"><i class="fa fa-link"></i></a>');
            }
        });

        $(document).off('click.share').on('click.share', '.js-share-native', function(e) {
            e.preventDefault();
            var url = window.location.href.split('?')[0];
            var title = decodeURIComponent(productName);
            if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
                navigator.share({ title: title, url: url }).catch(function() {});
                return;
            }
            var done = function() { showPremiumToast('Link copied. Share <strong>' + title + '</strong> anywhere.', 'info'); };
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(url).then(done, done);
            } else {
                var tmp = document.createElement('input');
                tmp.value = url;
                document.body.appendChild(tmp);
                tmp.select();
                document.execCommand('copy');
                document.body.removeChild(tmp);
                done();
            }
        });

        // Wire up social share icons
        $('.sec-product-detail .premium-share-row a, .sec-product-detail a.tooltip100, .flex-w.flex-m.p-l-100.p-t-40 a').each(function() {
            var $link = $(this);
            var $icon = $link.find('i, .fa');
            if (!$icon.length) return;
            var iconClass = $icon.attr('class') || '';

            if (iconClass.indexOf('fa-whatsapp') > -1) {
                $link.attr('href', 'https://wa.me/?text=' + productName + '%20' + pageUrl);
                $link.attr('target', '_blank');
                $link.attr('rel', 'noopener noreferrer');
            } else if (iconClass.indexOf('fa-facebook') > -1) {
                $link.attr('href', 'https://www.facebook.com/sharer/sharer.php?u=' + pageUrl);
                $link.attr('target', '_blank');
                $link.attr('rel', 'noopener noreferrer');
            } else if (iconClass.indexOf('fa-twitter') > -1) {
                $link.attr('href', 'https://twitter.com/intent/tweet?url=' + pageUrl + '&text=Check%20out%20' + productName + '%20on%20GaneshStore!');
                $link.attr('target', '_blank');
                $link.attr('rel', 'noopener noreferrer');
            } else if (iconClass.indexOf('fa-pinterest') > -1) {
                var imgSrc = encodeURIComponent($('.wrap-pic-w img, .gallery-lb img').first().attr('src') || '');
                $link.attr('href', 'https://pinterest.com/pin/create/button/?url=' + pageUrl + '&media=' + imgSrc + '&description=' + productName);
                $link.attr('target', '_blank');
                $link.attr('rel', 'noopener noreferrer');
            } else if (iconClass.indexOf('fa-instagram') > -1) {
                // Instagram doesn't have a direct share URL; link to profile
                $link.attr('href', 'https://www.instagram.com/');
                $link.attr('target', '_blank');
                $link.attr('rel', 'noopener noreferrer');
            }

            // Prevent default # navigation
            $link.on('click', function(e) {
                var href = $(this).attr('href');
                if (!href || href === '#') {
                    e.preventDefault();
                }
            });
        });
    }

    // Newsletter form initialization
    function initNewsletter() {
        var $newsletterForms = $('form').filter(function() {
            return $(this).find('input[name="email"]').length > 0 && $(this).find('button:contains("Subscribe")').length > 0;
        });
        
        $newsletterForms.on('submit', function(e) {
            e.preventDefault();
            var $form = $(this);
            var $emailInput = $form.find('input[name="email"]');
            var email = $emailInput.val().trim();
            
            if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                if (typeof swal !== 'undefined') {
                    swal("Subscribed!", "You have successfully subscribed to our newsletter.", "success");
                }
                $emailInput.val('');
            } else {
                if (typeof swal !== 'undefined') {
                    swal("Error", "Please enter a valid email address.", "error");
                }
            }
        });
    }

    // Auto-populate checkout fields for logged-in users
    function autoPopulateCheckout() {
        var isCheckoutPage = window.location.pathname.indexOf('checkout.html') > -1;
        if (!isCheckoutPage) return;

        var profile = null;
        try {
            profile = JSON.parse(localStorage.getItem('userProfile'));
        } catch (e) {}

        if (profile) {
            // Auto-fill name
            if (profile.name) {
                var nameParts = profile.name.split(' ');
                var $firstName = $('input[name="firstname"]');
                var $lastName = $('input[name="lastname"]');
                if ($firstName.length && !$firstName.val()) {
                    $firstName.val(nameParts[0]).trigger('change');
                }
                if ($lastName.length && !$lastName.val() && nameParts.length > 1) {
                    $lastName.val(nameParts.slice(1).join(' ')).trigger('change');
                }
            }
            // Auto-fill email
            if (profile.email) {
                var $email = $('input[name="checkout-email"]');
                if ($email.length && !$email.val()) {
                    $email.val(profile.email).trigger('change');
                }
            }
            // Auto-fill phone
            if (profile.phone) {
                var $phone = $('input[name="phone"]');
                if ($phone.length && !$phone.val()) {
                    $phone.val(profile.phone).trigger('change');
                }
            }
        }
    }

    // Run initialization on DOM load
    $(document).ready(function() {
        initWishlist();
        initCart();
        initCatalogFilters();
        initPDPReviews();
        initPremiumPDPSwatches();
        initPDPPanZoom();
        initPDPPricingBadges();
        initPDPSocialShare();
        initNewsletter();
        initCheckout();
        initOrderConfirmation();
        autoPopulateCheckout();
        $(window).on('load', function() {
            initWishlist();
            initCart();
            initCategoryFilteringRouting();
            initSearchFilteringRouting();
            initFreeScrollSliders();
        });
    });

    // Premium Frosted Glass Toast Notification System
    function showPremiumToast(message, type, options) {
        var $container = $('#premium-toast-container');
        if (!$container.length) {
            $container = $('<div id="premium-toast-container"></div>');
            $('body').append($container);
        }
        
        var iconHtml = '';
        var imgHtml = '';
        var titleHtml = '';
        
        if (type === 'success') {
            // Heart icon with gorgeous custom toast-cherry-gradient matching premium wishlist cherry red
            iconHtml = 
                '<svg viewBox="0 0 24 24" width="20" height="20" style="margin-right: 12px; flex-shrink: 0; filter: drop-shadow(0 2px 4px rgba(255, 51, 102, 0.15));">' +
                '  <defs>' +
                '    <linearGradient id="toast-cherry-gradient" x1="0%" y1="0%" x2="100%" y2="100%">' +
                '      <stop offset="0%" stop-color="#ff3366" />' +
                '      <stop offset="100%" stop-color="#d91444" />' +
                '    </linearGradient>' +
                '  </defs>' +
                '  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="url(#toast-cherry-gradient)" />' +
                '</svg>';
        } else if (type === 'cart-success') {
            // Sleek Cart Drop Micro-Animated SVG Shopping Cart
            iconHtml = 
                '<svg class="premium-cart-svg" viewBox="0 0 24 24" width="24" height="24" style="margin-right: 12px; flex-shrink: 0; filter: drop-shadow(0 2px 5px rgba(255, 51, 102, 0.22)); overflow: visible;">' +
                '  <defs>' +
                '    <linearGradient id="toast-cart-gradient" x1="0%" y1="0%" x2="100%" y2="100%">' +
                '      <stop offset="0%" stop-color="#ff3366" />' +
                '      <stop offset="100%" stop-color="#d91444" />' +
                '    </linearGradient>' +
                '  </defs>' +
                '  <rect class="premium-cart-package" x="11" y="2" width="5" height="5" rx="1.5" fill="url(#toast-cart-gradient)" />' +
                '  <g class="premium-cart-body">' +
                '    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" fill="none" stroke="url(#toast-cart-gradient)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />' +
                '    <circle cx="9" cy="21" r="2" fill="url(#toast-cart-gradient)" />' +
                '    <circle cx="20" cy="21" r="2" fill="url(#toast-cart-gradient)" />' +
                '  </g>' +
                '</svg>';
            
            if (options && options.image) {
                // Product thumbnail with a check badge replaces the generic cart icon
                iconHtml = '';
                imgHtml = '<span class="premium-toast-thumb">' +
                          '  <img src="' + options.image + '" alt="">' +
                          '  <span class="premium-toast-thumb-check"><i class="zmdi zmdi-check"></i></span>' +
                          '</span>';
            }
            titleHtml = '<span class="premium-toast-title">' + ((options && options.title) || 'Added to Cart') + '</span>';
        } else {
            // Information/Removal circle icon
            iconHtml = 
                '<svg viewBox="0 0 24 24" width="20" height="20" style="margin-right: 12px; flex-shrink: 0;" fill="none" stroke="#888" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                '  <circle cx="12" cy="12" r="10"></circle>' +
                '  <line x1="12" y1="16" x2="12" y2="12"></line>' +
                '  <line x1="12" y1="8" x2="12.01" y2="8"></line>' +
                '</svg>';
        }
        
        var toastId = 'toast-' + Date.now();
        var contentInner = iconHtml + imgHtml;
        var metaHtml = (options && options.meta) ? '<span class="premium-toast-meta">' + options.meta + '</span>' : '';
        if (titleHtml) {
            contentInner += '<div class="premium-toast-text">' +
                            titleHtml +
                            '  <span class="premium-toast-message">' + message + '</span>' +
                            metaHtml +
                            '</div>';
        } else {
            contentInner += '<span class="premium-toast-message" style="flex-grow: 1;">' + message + '</span>';
        }

        var actionHtml = '';
        if (options && options.action) {
            actionHtml = options.action.onClick
                ? '<button type="button" class="premium-toast-action">' + options.action.label + '</button>'
                : '<a class="premium-toast-action" href="' + options.action.href + '">' + options.action.label + '</a>';
        }
        
        var toastHtml = 
            '<div id="' + toastId + '" class="premium-toast-item premium-toast-' + (type || 'info') + '" role="status" aria-live="polite">' +
            '  <div class="premium-toast-content">' +
            contentInner +
            '  </div>' +
            actionHtml +
            '  <button class="premium-toast-close" aria-label="Dismiss">&times;</button>' +
            '</div>';
            
        var $toast = $(toastHtml);
        $container.append($toast);

        // Keep the stack short: drop the oldest nudges beyond three
        var $all = $container.children('.premium-toast-item');
        if ($all.length > 3) {
            $all.slice(0, $all.length - 3).remove();
        }
        
        // Force browser layout reflow to guarantee starting transition states are registered
        if ($toast.length) {
            var reflow = $toast[0].offsetHeight;
        }
        
        // Entrance transition with protective delay
        setTimeout(function() {
            $toast.addClass('toast-show');
        }, 30);
        
        // Auto dismiss (paused while hovered)
        var dismissDelay = (options && options.duration) || 3000;
        var autoTimer = setTimeout(closeToast, dismissDelay);

        $toast.on('mouseenter', function() {
            clearTimeout(autoTimer);
        }).on('mouseleave', function() {
            autoTimer = setTimeout(closeToast, 1500);
        });
        
        function closeToast() {
            clearTimeout(autoTimer);
            $toast.removeClass('toast-show');
            setTimeout(function() {
                $toast.remove();
            }, 400);
        }
        
        if (options && options.action && options.action.onClick) {
            $toast.find('button.premium-toast-action').on('click', function(e) {
                e.preventDefault();
                options.action.onClick();
                closeToast();
            });
        }

        // Manual dismiss on close click
        $toast.find('.premium-toast-close').on('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            closeToast();
        });
    }

    // Handle click on product grid heart icons
    $(document).on('click', '.js-addwish-b2', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        var $btn = $(this);
        var $block = $btn.closest('.block2');
        var name = $block.find('.js-name-b2').text().trim();
        var price = $block.find('.stext-105').text().trim();
        var img = $block.find('.block2-pic img').attr('src');
        var link = $block.find('.block2-txt-child1 a').attr('href');
        
        var wishlist = getWishlist();
        var itemIndex = wishlist.findIndex(function(item) {
            return item.name === name;
        });

        if (itemIndex > -1) {
            // Remove from wishlist (toggle off)
            wishlist.splice(itemIndex, 1);
            saveWishlist(wishlist);
            $btn.removeClass('js-addedwish-b2');
            showPremiumToast('<strong>' + name + '</strong> has been removed from your wishlist.', 'info');
        } else {
            // Add to wishlist
            var newItem = {
                name: name,
                price: price,
                image: img,
                link: link
            };
            wishlist.push(newItem);
            saveWishlist(wishlist);
            $btn.addClass('js-addedwish-b2');
            showPremiumToast('<strong>' + name + '</strong> has been added to your wishlist.', 'success');
        }
    });

    // Handle click on PDP detail heart button contextually
    $(document).on('click', '.js-addwish-detail', function(e) {
        e.preventDefault();
        
        var $btn = $(this);
        var $row = $btn.closest('.row');
        
        var name = $row.find('.js-name-detail').first().text().trim();
        if (!name) {
            name = $('.js-name-detail').first().text().trim();
        }
        
        var price = $row.find('.mtext-106').first().text().trim();
        if (!price) {
            price = $('.mtext-106').first().text().trim();
        }
        var priceOnly = price.match(/\$\s?[\d,]+(\.\d+)?/);
        if (priceOnly) price = priceOnly[0].replace(/\s/g, '');
        
        var img = $row.find('.wrap-pic-w img').first().attr('src') || $row.find('img').first().attr('src');
        if (!img) {
            img = $('.slick3 img').first().attr('src') || 'images/product-detail-01.jpg';
        }
        
        var link = window.location.pathname.split('/').pop() || 'product-detail.html';
        if (link === 'wishlist.html' || link === '') {
            link = 'product-detail.html';
        }
        
        var wishlist = getWishlist();
        var itemIndex = wishlist.findIndex(function(item) {
            return item.name === name;
        });

        if (itemIndex > -1) {
            // Remove from wishlist
            wishlist.splice(itemIndex, 1);
            saveWishlist(wishlist);
            
            // Sync all matching detail buttons on the page (in case there's a modal and a main button)
            $('.js-addwish-detail').each(function() {
                var btnName = $(this).closest('.row').find('.js-name-detail').first().text().trim();
                if (!btnName) btnName = $('.js-name-detail').first().text().trim();
                if (btnName === name) {
                    $(this).removeClass('js-addedwish-detail');
                }
            });
            
            showPremiumToast('<strong>' + name + '</strong> has been removed from your wishlist.', 'info');
        } else {
            // Add to wishlist
            var newItem = {
                name: name,
                price: price,
                image: img,
                link: link
            };
            wishlist.push(newItem);
            saveWishlist(wishlist);
            
            // Sync all matching detail buttons on the page
            $('.js-addwish-detail').each(function() {
                var btnName = $(this).closest('.row').find('.js-name-detail').first().text().trim();
                if (!btnName) btnName = $('.js-name-detail').first().text().trim();
                if (btnName === name) {
                    $(this).addClass('js-addedwish-detail');
                }
            });
            
            showPremiumToast('<strong>' + name + '</strong> has been added to your wishlist.', 'success');
        }
    });

    // Handle Remove from Wishlist Table Click
    $(document).on('click', '.js-remove-wishlist-item', function() {
        var name = $(this).attr('data-name');
        var $row = $(this).closest('.table_row');
        
        var wishlist = getWishlist();
        var index = wishlist.findIndex(function(item) {
            return item.name === name;
        });

        if (index > -1) {
            wishlist.splice(index, 1);
            saveWishlist(wishlist);
            
            // Premium collapse animation using shared keyframe
            $row.addClass('row-removing');
            
            setTimeout(function() {
                $row.remove();
                if (getWishlist().length === 0) {
                    $('#wishlist-content').addClass('dis-none');
                    $('#wishlist-empty-state').removeClass('dis-none');
                }
            }, 500);
            
            showPremiumToast('<strong>' + name + '</strong> has been removed from your wishlist.', 'info');
        }
    });

    // Handle Add to Cart from Wishlist Click
    $(document).off('click', '.js-add-cart-from-wishlist').on('click', '.js-add-cart-from-wishlist', function(e) {
        e.preventDefault();
        var $btn = $(this);
        if ($btn.hasClass('is-loading')) return;

        var name = $btn.attr('data-name');
        var price = $btn.attr('data-price');
        var img = $btn.attr('data-image');
        var size = 'M';
        var color = 'Default';
        var qty = 1;

        // Show spinner, hide text
        $btn.addClass('is-loading');
        $btn.find('.btn-atc-text').hide();
        $btn.find('.btn-atc-spinner').show();

        setTimeout(function() {
            // Restore button
            $btn.removeClass('is-loading');
            $btn.find('.btn-atc-text').show();
            $btn.find('.btn-atc-spinner').hide();

            var cart = getCart();
            var existingItem = null;
            for (var i = 0; i < cart.length; i++) {
                if (cart[i].name === name && cart[i].size === size && cart[i].color === color) {
                    existingItem = cart[i];
                    break;
                }
            }

            if (existingItem) {
                existingItem.quantity = (parseInt(existingItem.quantity) || 1) + qty;
            } else {
                cart.push({
                    name: name,
                    price: price,
                    image: img,
                    quantity: qty,
                    size: size,
                    color: color
                });
            }

            if (window.GaneshDataLayer && typeof window.GaneshDataLayer.trackAddToCart === 'function') {
                window.GaneshDataLayer.trackAddToCart({
                    name: name,
                    price: price,
                    quantity: qty
                });
            }

            saveCart(cart);
            updateCartBadges();
            renderSideDrawerCart();

            // Flash the button green briefly
            $btn.addClass('atc-success');
            setTimeout(function() { $btn.removeClass('atc-success'); }, 1500);

            showPremiumToast('<strong>' + name + '</strong> has been added to your cart.', 'cart-success', {
                image: img
            });
        }, 900);
    });

    // Handle Share Wishlist Click
    $(document).off('click', '.js-share-wishlist').on('click', '.js-share-wishlist', function(e) {
        e.preventDefault();
        var shareUrl = window.location.origin + window.location.pathname;
        var names = getWishlist().map(function(w) { return w.name; });
        var copied = function() { showPremiumToast('Wishlist link copied. Share it with friends.', 'success'); };
        var legacyCopy = function() {
            var tempInput = document.createElement('input');
            tempInput.value = shareUrl;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand('copy');
            document.body.removeChild(tempInput);
            copied();
        };
        if (navigator.share) {
            navigator.share({
                title: 'My GaneshStore wishlist',
                text: names.length ? 'Pieces I love: ' + names.slice(0, 4).join(', ') + (names.length > 4 ? ' and more' : '') : 'My GaneshStore wishlist',
                url: shareUrl
            }).catch(function() {});
        } else if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(shareUrl).then(copied, legacyCopy);
        } else {
            legacyCopy();
        }
    });

    /*==================================================================
    [ Cart Functionality Integration ]*/
    
    var activeDiscountPercentage = parseInt(sessionStorage.getItem('activeDiscountPercentage')) || 0;

    // Helper to get cart from localStorage
    function getCart() {
        try {
            return JSON.parse(localStorage.getItem('cartItems')) || 
                   JSON.parse(localStorage.getItem('ganeshCartItems')) || 
                   JSON.parse(localStorage.getItem('cart')) || [];
        } catch (e) {
            return [];
        }
    }

    // Helper to save cart to localStorage
    function saveCart(cart) {
        localStorage.setItem('cartItems', JSON.stringify(cart));
        localStorage.setItem('ganeshCartItems', JSON.stringify(cart));
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartBadges();
        if (typeof syncCartToSupabase === 'function') {
            syncCartToSupabase();
        }
        if (typeof window.updateFreeShippingProgressBar === 'function') {
            window.updateFreeShippingProgressBar();
        }
        $(document).trigger('cartUpdated');
    }

    // Helper to update all header cart badges
    function updateCartBadges() {
        var cart = getCart();
        var totalQuantity = cart.reduce(function(total, item) {
            return total + (parseInt(item.quantity) || 1);
        }, 0);
        
        // Update both desktop and mobile header cart badges
        $('.js-show-cart').each(function() {
            $(this).attr('data-notify', totalQuantity);
        });
    }

    // "Add to Cart" <-> "Go to Cart" button state
    function rememberAddToCartLabel($btn) {
        if ($btn.data('atcLabel') === undefined) {
            $btn.data('atcLabel', $btn.html());
        }
    }

    function setGoToCartState($btns, inCart) {
        $btns.each(function() {
            var $b = $(this);
            rememberAddToCartLabel($b);
            clearTimeout($b.data('atcTimer'));
            if (inCart) {
                $b.removeClass('added-success').addClass('is-in-bag')
                  .html('<i class="zmdi zmdi-shopping-cart m-r-8"></i>Go to Cart<i class="zmdi zmdi-arrow-right atc-go-arrow"></i>');
            } else {
                $b.removeClass('is-in-bag added-success').html($b.data('atcLabel'));
            }
        });

        // Keep the sticky "Add to Cart" bars in sync with the main PDP button
        var $primary = $('.js-addcart-detail').not('.js-modal1 .js-addcart-detail').first();
        var primaryInCart = $primary.hasClass('is-in-bag');
        $('.js-sticky-add-cart, .js-sticky-buy-trigger').text(primaryInCart ? 'Go to Cart' : 'Add to Cart');
    }

    // Initialize all cart interactions on load
    function initCart() {
        // 1. Rewrite all header/mobile-header cart icons to point directly to shoping-cart.html but open drawer dynamically
        $('.js-show-cart').each(function() {
            $(this).attr('href', 'shoping-cart.html');
        });

        // Rewrite Check Out buttons inside the drawer dynamically
        $('.header-cart-buttons a').each(function() {
            if ($(this).text().trim() === 'Check Out') {
                $(this).attr('href', 'checkout.html');
            }
        });

        $('.js-show-cart').off('click').on('click', function(e) {
            window.location.href = 'shoping-cart.html';
        });

        // 2. Update badges and render panels immediately
        updateCartBadges();
        renderSideDrawerCart();

        // 3. Bind Add to Cart click handler for PDP and Modal buttons.
        // Strip the per-page inline handlers (old SweetAlert modal) so only this one runs.
        $('.js-addcart-detail').off('click');
        $(document).off('click', '.js-addcart-detail').on('click', '.js-addcart-detail', function(e) {
            e.preventDefault();
            var $btn = $(this);

            if ($btn.hasClass('is-in-bag')) {
                // Programmatic triggers (Buy Now, sticky bars) must not navigate away from their own flow.
                if (!e.isTrigger) {
                    window.location.href = 'shoping-cart.html';
                }
                return;
            }
            if ($btn.hasClass('added-success')) return;
            rememberAddToCartLabel($btn);

            // 1. Get product details from PDP container or modal
            var $pdpContainer = $btn.closest('.sec-product-detail, .js-modal1, .row');
            var nameProduct = $pdpContainer.find('.js-name-detail').first().text().trim() || 'Essential Cotton Crew Tee';
            var priceText = $pdpContainer.find('.mtext-106').first().text().trim() || '$58.79';
            var qtyVal = parseInt($pdpContainer.find('.num-product').val() || 1, 10);
            var imgUrl = $pdpContainer.find('.item-slick3 img, .wrap-pic-w img').first().attr('src') || 'images/product-01.jpg';
            
            var $selects = $pdpContainer.find('select');
            var sizeVal = $selects.length > 0 ? $selects.eq(0).val() : 'Size M';
            var colorVal = $selects.length > 1 ? $selects.eq(1).val() : 'Default';

            if (!sizeVal || sizeVal.indexOf('Choose') !== -1) sizeVal = 'Size M';
            if (!colorVal || colorVal.indexOf('Choose') !== -1) colorVal = 'Default';

            // 2. Extract SKU: All SKUs must start with 'GS', taking primarily from data-product-id
            var pId = $btn.attr('data-product-id') || '';
            var productSku = '';
            if (pId && /^GS/i.test(pId)) {
                productSku = pId.toUpperCase();
            } else {
                var urlParams = new URLSearchParams(window.location.search);
                var urlSku = urlParams.get('SKUID') || urlParams.get('sku') || urlParams.get('SKU') || '';
                if (urlSku && /^GS/i.test(urlSku)) {
                    productSku = urlSku.toUpperCase();
                } else if ($btn.attr('data-sku') && /^GS/i.test($btn.attr('data-sku'))) {
                    productSku = $btn.attr('data-sku').toUpperCase();
                } else if (pId) {
                    productSku = 'GS' + pId.replace(/^GS-?/i, '').replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
                } else {
                    productSku = 'GS' + nameProduct.replace(/[^a-zA-Z0-9]/g, '').slice(0, 6).toUpperCase();
                }
            }

            var unitPriceNum = parseFloat(priceText.replace(/[^\d.]/g, '')) || 0;
            // The price node can include badge text (e.g. "Free Shipping Eligible"); keep only the amount.
            var priceMatch = priceText.match(/\$\s?[\d,]+(\.\d+)?/);
            if (priceMatch) priceText = priceMatch[0].replace(/\s/g, '');

            // 3. Save item to cartItems in localStorage
            var cart = getCart();
            var existingIndex = cart.findIndex(function(i) {
                return i.name === nameProduct && i.size === sizeVal && i.color === colorVal;
            });

            if (existingIndex > -1) {
                cart[existingIndex].quantity += qtyVal;
                // Normalize existing SKU to start with GS
                if (!cart[existingIndex].SKU || !/^GS/i.test(cart[existingIndex].SKU)) {
                    cart[existingIndex].SKU = productSku;
                    cart[existingIndex].sku = productSku;
                    cart[existingIndex].id = productSku;
                }
            } else {
                cart.push({
                    id: productSku,
                    sku: productSku,
                    SKU: productSku,
                    name: nameProduct,
                    price: priceText,
                    priceValue: unitPriceNum,
                    quantity: qtyVal,
                    image: imgUrl,
                    size: sizeVal,
                    color: colorVal
                });
            }
            saveCart(cart);
            renderSideDrawerCart();

            // 3. Brief "Added" confirmation, then the button becomes "Go to Cart"
            $btn.addClass('added-success').html('<i class="zmdi zmdi-check m-r-6"></i> Added');
            clearTimeout($btn.data('atcTimer'));
            $btn.data('atcTimer', setTimeout(function() {
                $btn.removeClass('added-success');
                setGoToCartState($btn, true);
            }, 900));

            // 4. Non-blocking glass nudge (top-right), same system as the wishlist
            var metaText = priceText + (qtyVal > 1 ? ' &middot; Qty ' + qtyVal : '');
            showPremiumToast('<strong>' + nameProduct + '</strong>', 'cart-success', {
                image: imgUrl,
                title: 'Added to Cart',
                meta: metaText,
                action: { label: 'View Cart', href: 'shoping-cart.html' },
                duration: 3500
            });

            // 5. Trigger badge pulse event
            $(document).trigger('cartUpdated');
        });

        // Selecting another size/colour/quantity means a different item, so offer "Add to Cart" again
        $(document).off('change.cartstate').on('change.cartstate', 'select, .num-product', function() {
            var $el = $(this);
            var $scope = $el.closest('.js-modal1');
            if (!$scope.length) $scope = $el.closest('.sec-product-detail');
            if (!$scope.length) $scope = $el.closest('.row');
            setGoToCartState($scope.find('.js-addcart-detail.is-in-bag'), false);
        });

        // The quick-view modal is reused for every product; reset its button on open
        $(document).off('click.cartstate').on('click.cartstate', '.js-show-modal1', function() {
            setGoToCartState($('.js-modal1 .js-addcart-detail'), false);
        });

        // PDP: if this product is already in the cart, start in "Go to Cart" state
        var $primaryAtc = $('.js-addcart-detail').not('.js-modal1 .js-addcart-detail').first();
        if ($primaryAtc.length && !$primaryAtc.hasClass('added-success')) {
            var pdpName = $primaryAtc.closest('.sec-product-detail, .row').find('.js-name-detail').first().text().trim();
            var alreadyInCart = pdpName && getCart().some(function(item) { return item.name === pdpName; });
            if (alreadyInCart) {
                setGoToCartState($primaryAtc, true);
            }
        }

        // 4. Render shopping cart page if on shoping-cart.html
        renderCartPage();

        // 5. Handle Coupon Code Submission on Shopping Cart
        $(document).on('click', '.js-apply-coupon, .size-118', function(e) {
            e.preventDefault();
            var $btn = $(this);
            if ($btn.hasClass('is-loading')) return;

            var $couponInput = $('input[name="coupon"]');
            var couponCode = $couponInput.val().trim().toUpperCase();

            if (!couponCode) {
                if (typeof swal === 'function') {
                    swal("Empty Code", "Please enter a coupon code first.", "warning");
                }
                return;
            }

            $btn.addClass('is-loading');

            setTimeout(function() {
                $btn.removeClass('is-loading');
                
                var cart = getCart();
                var subtotal = 0;
                cart.forEach(function(item) {
                    var p = parseFloat(item.price.replace(/[^\d.]/g, '')) || 0;
                    subtotal += p * (parseInt(item.quantity) || 1);
                });

                var couponResult = null;
                if (window.BackendService && window.BackendService.coupons) {
                    couponResult = window.BackendService.coupons.validateCoupon(couponCode, subtotal);
                } else {
                    if (couponCode === 'GANESH20' || couponCode === 'GEMINI20') {
                        couponResult = { valid: true, code: couponCode, discount_type: 'percentage', discount_value: 20, discount_amount: subtotal * 0.2 };
                    } else if (couponCode === 'SAVE10') {
                        couponResult = { valid: true, code: couponCode, discount_type: 'percentage', discount_value: 10, discount_amount: subtotal * 0.1 };
                    } else {
                        couponResult = { valid: false, message: 'Invalid or expired coupon code' };
                    }
                }

                if (couponResult && couponResult.valid) {
                    activeDiscountPercentage = couponResult.discount_type === 'percentage' ? couponResult.discount_value : Math.round((couponResult.discount_amount / (subtotal || 1)) * 100);
                    sessionStorage.setItem('activeDiscountPercentage', activeDiscountPercentage.toString());
                    sessionStorage.setItem('activeCouponCode', couponCode);
                    sessionStorage.setItem('activeDiscountAmount', couponResult.discount_amount.toString());
                    updateCartPageTotals();
                    if (typeof swal === 'function') {
                        swal("Coupon Applied!", "Coupon '" + couponCode + "' applied! You saved $" + couponResult.discount_amount.toFixed(2), "success");
                    }
                    showPremiumToast('Coupon applied! Saved $' + couponResult.discount_amount.toFixed(2), 'success');
                } else {
                    activeDiscountPercentage = 0;
                    sessionStorage.removeItem('activeDiscountPercentage');
                    sessionStorage.removeItem('activeCouponCode');
                    sessionStorage.removeItem('activeDiscountAmount');
                    updateCartPageTotals();
                    var errMsg = (couponResult && couponResult.message) ? couponResult.message : "The coupon code '" + couponCode + "' is invalid or expired.";
                    if (typeof swal === 'function') {
                        swal("Invalid Coupon", errMsg, "error");
                    }
                    showPremiumToast(errMsg, 'error');
                }
            }, 800);
        });

        // 5.2 Handle shipping method selection on cart page
        $(document).on('change', '.js-cart-shipping-select', function() {
            updateCartPageTotals();
        });

        // 5.5 Handle Update Cart click dynamic simulation refresh
        $(document).on('click', '.js-update-cart', function(e) {
            e.preventDefault();
            var $btn = $(this);
            if ($btn.hasClass('is-loading')) return;

            var $table = $('.table-shopping-cart');
            $btn.addClass('is-loading');
            $table.addClass('refreshing');

            setTimeout(function() {
                $btn.removeClass('is-loading');
                $table.removeClass('refreshing');
                
                // Trigger page updates
                renderCartPage();
                showPremiumToast('Shopping cart updated successfully!', 'success');
            }, 800);
        });

        // 6. Handle Proceed to Checkout form submission (redirect to dedicated checkout page)
        $(document).on('submit', '#cart-form', function(e) {
            e.preventDefault();
            window.location.href = 'checkout.html';
        });
    }

    // Dynamic rendering of the side drawer cart panel
    function renderSideDrawerCart() {
        var cart = getCart();
        var $cartWrap = $('.header-cart-wrapitem');
        var $cartTotal = $('.header-cart-total');
        
        if (!$cartWrap.length) return; // Cart drawer elements not present

        $cartWrap.empty();
        
        if (cart.length === 0) {
            $cartWrap.append($('<li class="w-full" style="list-style-type: none;"></li>').html(gsEmptyStateHtml({
                compact: true,
                icon: 'zmdi-shopping-cart',
                title: 'Your bag is empty',
                text: 'Add something you love and it will show up here.',
                cta: { href: 'product.html', label: 'Start shopping' }
            })));
            $cartTotal.text('Total: $0.00');
            return;
        }

        var subtotal = 0;
        cart.forEach(function(item) {
            var priceNum = parseFloat(item.price.replace(/[^\d.]/g, '')) || 0;
            var qty = parseInt(item.quantity) || 1;
            subtotal += priceNum * qty;
            
            var itemHtml = 
                '<li class="header-cart-item flex-w flex-t m-b-12" style="transition: all 0.5s ease; list-style-type: none;">' +
                '  <div class="header-cart-item-img js-remove-side-cart-item" title="Remove from Cart" ' +
                '       data-name="' + item.name + '" ' +
                '       data-size="' + item.size + '" ' +
                '       data-color="' + item.color + '">' +
                '    <img src="' + item.image + '" alt="IMG" />' +
                '  </div>' +
                '  <div class="header-cart-item-txt p-t-8">' +
                '    <a href="' + (item.link || 'product-detail.html') + '" class="header-cart-item-name m-b-8 hov-cl1 trans-04">' +
                '      ' + item.name +
                '    </a>' +
                '    <span class="header-cart-item-info" style="font-size: 12px; color: #888; display: block; margin-bottom: 4px;">' +
                '      ' + item.size + ' | ' + item.color +
                '    </span>' +
                '    <span class="header-cart-item-info">' +
                '      ' + qty + ' x ' + item.price +
                '    </span>' +
                '  </div>' +
                '</li>';
            $cartWrap.append(itemHtml);
        });

        $cartTotal.text('Total: $' + subtotal.toFixed(2));
    }

    // Handle dynamic side drawer item removal click
    $(document).on('click', '.js-remove-side-cart-item', function(e) {
        e.preventDefault();
        var $item = $(this).closest('.header-cart-item');
        var name = $(this).attr('data-name');
        var size = $(this).attr('data-size');
        var color = $(this).attr('data-color');
        
        var cart = getCart();
        var itemIndex = cart.findIndex(function(i) {
            return i.name === name && i.size === size && i.color === color;
        });

        if (itemIndex > -1) {
            var removedItem = cart[itemIndex];
            cart.splice(itemIndex, 1);
            saveCart(cart);
            
            if (window.GaneshDataLayer && typeof window.GaneshDataLayer.trackRemoveFromCart === 'function') {
                window.GaneshDataLayer.trackRemoveFromCart(removedItem);
            }
            
            // Sync dynamic components
            renderCartPage();
            
            // Animating removal
            $item.css({
                'opacity': '0',
                'transform': 'translateX(30px)'
            });
            
            setTimeout(function() {
                $item.remove();
                renderSideDrawerCart();
            }, 500);

            showPremiumToast('<strong>' + name + '</strong> has been removed from your cart.', 'info');
        }
    });

    // Shopping Cart page dynamic rendering
    function renderCartPage() {
        var cart = getCart();
        var $form = $('#cart-form');
        var $emptyState = $('#cart-empty-state');
        var $table = $('.table-shopping-cart');

        if (!$form.length) return; // Not on shopping cart page

        if (cart.length === 0) {
            $form.addClass('dis-none');
            if (!$emptyState.find('.gs-empty').length) {
                $emptyState.html(gsEmptyStateHtml({
                    icon: 'zmdi-shopping-cart',
                    title: 'Your bag is empty',
                    text: 'Nothing here yet. Explore new arrivals and this week\'s sale picks.',
                    cta: { href: 'product.html', label: 'Start shopping' }
                }));
            }
            $emptyState.removeClass('dis-none');
            return;
        }

        $emptyState.addClass('dis-none');
        $form.removeClass('dis-none');

        // Clear existing dynamic rows, keeping the header (tr.table_head)
        $table.find('.table_row').remove();

        cart.forEach(function(item, index) {
            var priceNum = parseFloat(item.price.replace(/[^\d.]/g, '')) || 0;
            var totalStr = '$ ' + (priceNum * (parseInt(item.quantity) || 1)).toFixed(2);
            
            var rowHtml = 
                '<tr class="table_row" style="transition: all 0.5s ease;">' +
                '  <td class="column-1">' +
                '    <div class="how-itemcart1 cart-item-image js-remove-cart-item" data-name="' + item.name + '" data-size="' + item.size + '" data-color="' + item.color + '">' +
                '      <img src="' + item.image + '" alt="IMG">' +
                '    </div>' +
                '  </td>' +
                '  <td class="column-2">' +
                '    <div style="padding-right: 25px;">' +
                '      <span class="js-cart-item-name" style="font-family: Poppins-Medium; font-size: 15px; color: #333;">' + item.name + '</span>' +
                '      <br>' +
                '      <span style="font-size: 12px; color: #888;">' +
                '        Size: <span class="js-cart-item-size">' + item.size + '</span> | ' +
                '        Color: <span class="js-cart-item-color">' + item.color + '</span>' +
                '      </span>' +
                '    </div>' +
                '  </td>' +
                '  <td class="column-3 stext-115">' + item.price + '</td>' +
                '  <td class="column-4">' +
                '    <div class="wrap-num-product flex-w m-l-auto m-r-0">' +
                '      <div class="btn-num-product-down cl8 hov-btn3 trans-04 flex-c-m">' +
                '        <i class="fs-16 zmdi zmdi-minus"></i>' +
                '      </div>' +
                '      <input class="mtext-104 cl3 txt-center num-product" type="number" ' +
                '             name="num-product' + (index + 1) + '" value="' + item.quantity + '">' +
                '      <div class="btn-num-product-up cl8 hov-btn3 trans-04 flex-c-m">' +
                '        <i class="fs-16 zmdi zmdi-plus"></i>' +
                '      </div>' +
                '    </div>' +
                '  </td>' +
                '  <td class="column-5 stext-115">' + totalStr + '</td>' +
                '  <td class="column-6" style="text-align: center; vertical-align: middle; white-space: nowrap;">' +
                '    <button class="btn-save-later-cart js-save-for-later" title="Save for Later" ' +
                '            data-name="' + item.name + '" ' +
                '            data-price="' + item.price + '" ' +
                '            data-image="' + item.image + '" ' +
                '            data-size="' + item.size + '" ' +
                '            data-color="' + item.color + '">' +
                '      <i class="zmdi zmdi-favorite-outline"></i>' +
                '    </button>' +
                '    <button class="btn-remove-cart js-remove-cart-item" title="Remove from Cart" ' +
                '            data-name="' + item.name + '" ' +
                '            data-size="' + item.size + '" ' +
                '            data-color="' + item.color + '">' +
                '      <i class="zmdi zmdi-delete"></i>' +
                '    </button>' +
                '  </td>' +
                '</tr>';
            $table.append(rowHtml);
        });

        updateCartPageTotals();
        var storedCoupon = sessionStorage.getItem('activeCouponCode');
        if (storedCoupon) {
            $('input[name="coupon"]').val(storedCoupon);
        }
    }

    // Function to calculate and update the total amount
    function updateCartPageTotals() {
        var cart = getCart();
        var subtotal = 0;
        var itemCount = 0;
        cart.forEach(function(item) {
            var priceNum = parseFloat(item.price.replace(/[^\d.]/g, '')) || 0;
            var qty = parseInt(item.quantity) || 1;
            subtotal += priceNum * qty;
            itemCount += qty;
        });
        $('.js-cart-page-count').text('(' + itemCount + (itemCount === 1 ? ' item)' : ' items)'));
        
        var discountAmount = subtotal * (activeDiscountPercentage / 100);
        var storedDiscountAmt = parseFloat(sessionStorage.getItem('activeDiscountAmount'));
        if (!isNaN(storedDiscountAmt) && storedDiscountAmt > 0) {
            discountAmount = Math.min(storedDiscountAmt, subtotal);
        }

        var shippingOpt = $('#cartShippingOption').val() || 'standard';
        var shippingFee = shippingOpt === 'express' ? 15.00 : 0.00;
        var tax = 0.00; // standard tax
        var finalTotal = Math.max(0, subtotal - discountAmount) + shippingFee + tax;
        
        // Update labels
        $('.js-cart-subtotal').text('$ ' + subtotal.toFixed(2));
        if (discountAmount > 0) {
            $('.js-cart-discount-row').show();
            $('.js-cart-discount-amount').text('- $ ' + discountAmount.toFixed(2));
        } else {
            $('.js-cart-discount-row').hide();
        }
        $('.js-cart-tax').text('$ ' + tax.toFixed(2));
        $('.js-cart-grand-total').text('$ ' + finalTotal.toFixed(2));

        var $totals = $('.mtext-110');
        if ($totals.length >= 2) {
            $totals.eq(0).text('$ ' + subtotal.toFixed(2));
            $totals.eq(1).text('$ ' + finalTotal.toFixed(2));
        }

        // Sync Free Shipping Progress Bar
        var freeShippingThreshold = 100.00;
        var percent = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));
        var remaining = freeShippingThreshold - subtotal;
        
        $('#shipping-bar-fill').css('width', percent + '%');
        $('#shipping-percent-txt').text(percent + '%');
        if (remaining <= 0) {
            $('#shipping-status-msg').html('🎉 Congratulations! You unlocked <strong>FREE Standard Shipping</strong>!');
        } else {
            $('#shipping-status-msg').html('Add $' + remaining.toFixed(2) + ' more to unlock <strong>FREE Shipping</strong>!');
        }
    }

    // Handle click on PDP detail "Add to cart" button contextually
    $(document).on('click', '.js-addcart-detail', function(e) {
        e.preventDefault();
        
        var $btn = $(this);
        if ($btn.hasClass('is-loading')) return; // Prevent duplicate clicks
        
        var $row = $btn.closest('.row');
        
        // Extract Name
        var name = $row.find('.js-name-detail').first().text().trim();
        if (!name) {
            name = $('.js-name-detail').first().text().trim();
        }
        
        // Extract Price
        var price = $row.find('.mtext-106').first().text().trim();
        if (!price) {
            price = $('.mtext-106').first().text().trim();
        }
        
        // Extract Image
        var img = $row.find('.wrap-pic-w img').first().attr('src') || $('.slick3 img').first().attr('src') || $row.find('img').first().attr('src') || 'images/product-detail-01.jpg';
        
        // Extract Quantity
        var qty = parseInt($row.find('.num-product').first().val()) || 1;
        
        // Dynamic Variable Selection Validation
        var size = "";
        var color = "";
        var validationFailed = false;
        var missingAttribute = "";

        $row.find('select').each(function() {
            var $select = $(this);
            var selectedVal = $select.val();
            
            var isSize = false;
            $select.find('option').each(function() {
                var optText = $(this).text().toLowerCase();
                if (optText.indexOf('size') > -1 || optText === 's' || optText === 'm' || optText === 'l' || optText === 'xl') {
                    isSize = true;
                }
            });
            
            var parentText = $select.closest('.flex-w').text().toLowerCase();
            if (parentText.indexOf('size') > -1) {
                isSize = true;
            }
            
            if (isSize) {
                if (!selectedVal || selectedVal === 'Choose an option') {
                    validationFailed = true;
                    missingAttribute = "Size";
                } else {
                    size = selectedVal;
                }
            } else {
                var isColor = false;
                $select.find('option').each(function() {
                    var optText = $(this).text().toLowerCase();
                    if (optText.indexOf('color') > -1 || optText === 'red' || optText === 'blue' || optText === 'white' || optText === 'grey' || optText === 'black') {
                        isColor = true;
                    }
                });
                if (parentText.indexOf('color') > -1) {
                    isColor = true;
                }
                
                if (!selectedVal || selectedVal === 'Choose an option') {
                    validationFailed = true;
                    missingAttribute = "Color";
                } else {
                    color = selectedVal;
                }
            }
        });

        // Enforce validations before proceeding
        if (validationFailed) {
            $row.find('select').each(function() {
                var $select = $(this);
                var selectedVal = $select.val();
                if (!selectedVal || selectedVal === 'Choose an option') {
                    var $target = $select.closest('.rs1-select2').next('.premium-swatch-container');
                    if (!$target.length) $target = $select.closest('.rs1-select2');
                    
                    var $rowContainer = $select.closest('.premium-option-row');
                    if (!$rowContainer.length) $rowContainer = $select.closest('.flex-w');
                    
                    // Trigger dynamic physical row shake
                    $rowContainer.addClass('premium-row-error');
                    setTimeout(function() {
                        $rowContainer.removeClass('premium-row-error');
                    }, 500);
                    
                    // Trigger glowing red border on missing container
                    $target.addClass('premium-swatch-error');
                    
                    // Remove error styling instantly when selection changes
                    $select.off('change.pdpvalidation').on('change.pdpvalidation', function() {
                        $target.removeClass('premium-swatch-error');
                    });
                }
            });
            return;
        }

        // Apply fallback if no dropdowns were present (non-configurable items)
        if (!size) size = "Size M";
        if (!color) color = "Default Color";

        // Trigger CTA loading spinner interaction
        $btn.addClass('is-loading');

        setTimeout(function() {
            $btn.removeClass('is-loading');
            
            // Add item to cart state
            var cart = getCart();
            var existingItem = cart.find(function(item) {
                return item.name === name && item.size === size && item.color === color;
            });

            if (existingItem) {
                existingItem.quantity = (parseInt(existingItem.quantity) || 1) + qty;
            } else {
                cart.push({
                    name: name,
                    price: price,
                    image: img,
                    quantity: qty,
                    size: size,
                    color: color
                });
            }

            saveCart(cart);
            renderSideDrawerCart();
            
            // Trigger premium non-blocking toast notification
            showPremiumToast('<strong>' + name + '</strong> (' + size + ' / ' + color + ') has been added to your cart.', 'cart-success', {
                image: img
            });
        }, 1200);
    });

    
    // Handle delegated quantity decrease button click (single clean execution)
    $(document).on('click', '.btn-num-product-down', function(e) {
        e.preventDefault();
        e.stopPropagation();
        var $input = $(this).siblings('.num-product');
        if (!$input.length) $input = $(this).next('.num-product');
        if ($input.length) {
            var val = parseInt($input.val(), 10) || 1;
            if (val > 1) {
                val--;
                $input.val(val).trigger('change');
            }
        }
    });

    // Handle delegated quantity increase button click (single clean execution)
    $(document).on('click', '.btn-num-product-up', function(e) {
        e.preventDefault();
        e.stopPropagation();
        var $input = $(this).siblings('.num-product');
        if (!$input.length) $input = $(this).prev('.num-product');
        if ($input.length) {
            var val = parseInt($input.val(), 10) || 1;
            val++;
            $input.val(val).trigger('change');
        }
    });

    // Handle delegated quantity input changes in table row
    $(document).on('change', '.num-product', function() {
        var $row = $(this).closest('.table_row');
        if (!$row.length) return; // Not in cart table row
        
        var name = $row.find('.js-cart-item-name').text().trim();
        var size = $row.find('.js-cart-item-size').text().trim();
        var color = $row.find('.js-cart-item-color').text().trim();
        var quantity = parseInt($(this).val()) || 1;
        if (quantity < 1) {
            quantity = 1;
            $(this).val(1);
        }

        var cart = getCart();
        var item = cart.find(function(i) {
            return i.name === name && i.size === size && i.color === color;
        });

        if (item) {
            item.quantity = quantity;
            saveCart(cart);
            
            // Recalculate row total
            var priceNum = parseFloat(item.price.replace(/[^\d.]/g, '')) || 0;
            var totalStr = '$ ' + (priceNum * quantity).toFixed(2);
            $row.find('.column-5').text(totalStr);
            
            // Recalculate cart totals
            updateCartPageTotals();
        }
    });

    // Handle delegated item removal from table row click
    $(document).on('click', '.js-remove-cart-item', function(e) {
        e.preventDefault();
        var $row = $(this).closest('.table_row');
        var name = $row.find('.js-cart-item-name').text().trim();
        var size = $row.find('.js-cart-item-size').text().trim();
        var color = $row.find('.js-cart-item-color').text().trim();
        
        var cart = getCart();
        var itemIndex = cart.findIndex(function(i) {
            return i.name === name && i.size === size && i.color === color;
        });

        if (itemIndex > -1) {
            cart.splice(itemIndex, 1);
            saveCart(cart);
            
            // Premium collapsing height and slide out transition animation
            $row.addClass('row-removing');
            
            setTimeout(function() {
                $row.remove();
                if (getCart().length === 0) {
                    renderCartPage();
                } else {
                    updateCartPageTotals();
                }
            }, 500);
            
            showPremiumToast('<strong>' + name + '</strong> has been removed from your cart.', 'info');
        }
    });

    // Handle Save for Later action (moves item from cart to wishlist)
    $(document).on('click', '.js-save-for-later', function(e) {
        e.preventDefault();
        var $row = $(this).closest('.table_row');
        var name = $(this).attr('data-name') || $row.find('.js-cart-item-name').text().trim();
        var price = $(this).attr('data-price') || $row.find('.column-3').text().trim();
        var image = $(this).attr('data-image') || $row.find('.cart-item-image img').attr('src') || 'images/product-01.jpg';
        var size = $(this).attr('data-size') || $row.find('.js-cart-item-size').text().trim();
        var color = $(this).attr('data-color') || $row.find('.js-cart-item-color').text().trim();

        // 1. Add to wishlist
        var wishlist = getWishlist();
        if (!wishlist.some(function(i) { return i.name === name; })) {
            var savedProduct = (typeof GANESH_STORE_CATALOG !== 'undefined' ? GANESH_STORE_CATALOG : []).filter(function(p) { return p.name === name; })[0];
            wishlist.push({
                name: name,
                price: price,
                image: image,
                link: savedProduct ? savedProduct.url : 'product-detail.html'
            });
            saveWishlist(wishlist);
        }

        // 2. Remove from cart
        var cart = getCart();
        var itemIndex = cart.findIndex(function(i) {
            return i.name === name && (i.size || '') === (size || '') && (i.color || '') === (color || '');
        });

        if (itemIndex > -1) {
            cart.splice(itemIndex, 1);
            saveCart(cart);
            $row.addClass('row-removing');
            setTimeout(function() {
                $row.remove();
                if (getCart().length === 0) {
                    renderCartPage();
                } else {
                    updateCartPageTotals();
                }
            }, 400);

            showPremiumToast('<strong>' + name + '</strong> moved to your Wishlist! ❤️', 'wishlist-added');
        }
    });

    // Handle 1-Click Clear Cart action
    $(document).on('click', '.js-clear-cart', function(e) {
        e.preventDefault();
        var cart = getCart();
        if (cart.length === 0) return;
        saveCart([]);
        renderCartPage();
        showPremiumToast('Your shopping cart has been cleared.', 'info');
    });

    // Sync cart and wishlist with Supabase database
    function syncCartToSupabase() {
        if (!window.supabaseClient) return;
        var profile = null;
        try {
            profile = JSON.parse(localStorage.getItem('userProfile'));
        } catch(e) {}
        if (!profile) return;

        var cart = JSON.parse(localStorage.getItem('cartItems')) || [];
        
        window.supabaseClient
            .from('carts')
            .delete()
            .eq('user_id', profile.id)
            .then(function() {
                if (cart.length === 0) return;
                var rows = cart.map(function(item) {
                    return {
                        user_id: profile.id,
                        product_name: item.name,
                        price: item.price,
                        image_url: item.image,
                        quantity: item.quantity,
                        size: item.size,
                        color: item.color,
                        link: item.link || ''
                    };
                });
                window.supabaseClient.from('carts').insert(rows).then(function(res) {
                    if (res.error) console.error("Error syncing cart to database:", res.error);
                });
            });
    }

    function syncWishlistToSupabase() {
        if (!window.supabaseClient) return;
        var profile = null;
        try {
            profile = JSON.parse(localStorage.getItem('userProfile'));
        } catch(e) {}
        if (!profile) return;

        var wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
        
        window.supabaseClient
            .from('wishlists')
            .delete()
            .eq('user_id', profile.id)
            .then(function() {
                if (wishlist.length === 0) return;
                var rows = wishlist.map(function(item) {
                    return {
                        user_id: profile.id,
                        product_name: item.name,
                        price: item.price,
                        image_url: item.image,
                        link: item.link || ''
                    };
                });
                window.supabaseClient.from('wishlists').insert(rows).then(function(res) {
                    if (res.error) console.error("Error syncing wishlist to database:", res.error);
                });
            });
    }

    // Intercept submit form on signin.html
    $(document).on('click', '.CSubmit', function(e) {
        if (!window.supabaseClient) return; // fallback to static login
        
        var name = $('.CName').val().trim();
        var phone = $('.CPhNum').val().trim();
        
        if (!name || !phone) return;
        
        e.preventDefault();
        e.stopPropagation();
        
        window.supabaseClient
            .from('profiles')
            .select('*')
            .eq('phone_number', phone)
            .then(function(response) {
                if (response.error) {
                    console.error("Supabase Profile Login Error:", response.error);
                    return;
                }
                var profile = response.data && response.data[0];
                if (profile) {
                    // Profile exists! Pull cart and wishlist
                    localStorage.setItem('userProfile', JSON.stringify(profile));
                    localStorage.setItem('user', 'loggedin');
                    
                    // Pull carts
                    window.supabaseClient
                        .from('carts')
                        .select('*')
                        .eq('user_id', profile.id)
                        .then(function(cartRes) {
                            if (cartRes.data) {
                                var dbCart = cartRes.data.map(function(c) {
                                    return {
                                        name: c.product_name,
                                        price: c.price,
                                        image: c.image_url,
                                        quantity: c.quantity,
                                        size: c.size,
                                        color: c.color,
                                        link: c.link || 'product-detail.html'
                                    };
                                });
                                localStorage.setItem('cartItems', JSON.stringify(dbCart));
                                updateCartBadges();
                            }
                            
                            // Pull wishlists
                            window.supabaseClient
                                .from('wishlists')
                                .select('*')
                                .eq('user_id', profile.id)
                                .then(function(wishRes) {
                                    if (wishRes.data) {
                                        var dbWish = wishRes.data.map(function(w) {
                                            return {
                                                name: w.product_name,
                                                price: w.price,
                                                image: w.image_url,
                                                link: w.link || 'product-detail.html'
                                            };
                                        });
                                        localStorage.setItem('wishlist', JSON.stringify(dbWish));
                                        updateWishlistBadges();
                                    }
                                    
                                    // Cookie credentials
                                    document.cookie = "CustomerName=" + encodeURIComponent(profile.full_name) + "; path=/;";
                                    document.cookie = "CustomerNumber=" + encodeURIComponent(profile.phone_number) + "; path=/;";
                                    
                                    if (typeof loginfun === 'function') {
                                        loginfun();
                                    }
                                    window.location.reload();
                                });
                        });
                } else {
                    // Profile doesn't exist, create a secure profile record
                    var newProfileId = crypto.randomUUID();
                    var newProfile = {
                        id: newProfileId,
                        full_name: name,
                        phone_number: phone
                    };
                    
                    window.supabaseClient
                        .from('profiles')
                        .insert(newProfile)
                        .then(function(insertRes) {
                            if (insertRes.error) {
                                console.error("Supabase Profile Insert Error:", insertRes.error);
                                return;
                            }
                            localStorage.setItem('userProfile', JSON.stringify(newProfile));
                            localStorage.setItem('user', 'loggedin');
                            
                            // Sync current offline state to database
                            syncCartToSupabase();
                            syncWishlistToSupabase();
                            
                            // Cookie credentials
                            document.cookie = "CustomerName=" + encodeURIComponent(name) + "; path=/;";
                            document.cookie = "CustomerNumber=" + encodeURIComponent(phone) + "; path=/;";
                            
                            if (typeof loginfun === 'function') {
                                loginfun();
                            }
                            window.location.reload();
                        });
                }
            });
    });

    // Intercept logout button
    $(document).on('click', '.CLogout, .js-global-logout', function(e) {
        if (typeof logoutUser === 'function') {
            logoutUser(e);
        } else {
            if (typeof window.trackACDLUserLogout === 'function') window.trackACDLUserLogout();
            window.gsSuppressCommerceEvents = true;
            localStorage.removeItem('userProfile');
            localStorage.setItem('user', 'loggedout');
            localStorage.setItem('cartItems', '[]');
            localStorage.setItem('wishlist', '[]');
            document.cookie = "CustomerName=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
            document.cookie = "CustomerNumber=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
            window.location.reload();
        }
    });

    // The mobile sticky ribbon was merged into the single floating #sticky-pdp-bar (see initStickyPDPBar).

    // 1. Dynamic Option Swatches (Color & Size) Builder
    function initPremiumPDPSwatches() {
        // Size and Color swatches
        $('.rs1-select2').each(function() {
            var $originalContainer = $(this);
            var $select = $originalContainer.find('select.js-select2');
            if (!$select.length) return;
            
            // Check if this container already has premium swatches built next to it to avoid duplicates
            if ($originalContainer.next('.premium-swatch-container').length) return;
            
            var isSize = false;
            var isColor = false;
            var options = [];
            
            $select.find('option').each(function() {
                var text = $(this).text().trim();
                var val = $(this).val();
                if (text === 'Choose an option') return;
                
                if (text.toLowerCase().indexOf('size') > -1 || text === 'S' || text === 'M' || text === 'L' || text === 'XL') {
                    isSize = true;
                } else {
                    isColor = true;
                }
                
                options.push({ text: text, val: val });
            });
            
            if (options.length === 0) return;
            
            var $row = $originalContainer.closest('.flex-w');
            var $labelCol = $row.find('.size-203');
            var labelText = $labelCol.text().trim();
            
            // Re-style row into stacked option block
            $row.addClass('premium-option-row').removeClass('flex-w flex-r-m p-b-10');
            $labelCol.remove(); // Remove the old label column block entirely
            
            // Build the clean stacked title
            var $newLabel = $('<span class="premium-option-label">' + labelText + '</span>');
            $originalContainer.before($newLabel); // Place label above dropdown container
            $originalContainer.parent().removeClass('size-204 respon6-next');

            if (isSize) {
                // Build size pills grid
                $originalContainer.hide(); // Hide the select2 dropdown container
                
                var $pillContainer = $('<div class="size-pill-container premium-swatch-container"></div>');
                options.forEach(function(opt) {
                    var display = opt.text.replace(/^size\s*/i, '').trim();
                    var $pill = $('<div class="size-pill-item" data-val="' + opt.val + '">' + display + '</div>');
                    
                    $pill.on('click', function() {
                        $pillContainer.removeClass('premium-swatch-error');
                        if ($(this).hasClass('active')) {
                            $(this).removeClass('active');
                            $select.val('Choose an option').trigger('change');
                        } else {
                            $pillContainer.find('.size-pill-item').removeClass('active');
                            $(this).addClass('active');
                            $select.val(opt.val).trigger('change');
                        }
                    });
                    
                    $pillContainer.append($pill);
                });
                
                $originalContainer.after($pillContainer);
                // Single-size items (bags, watches) need no choice from the shopper
                if (options.length === 1) $pillContainer.find('.size-pill-item').first().trigger('click');
            } else if (isColor) {
                // Build color circles swatches
                $originalContainer.hide(); // Hide select2
                
                var $colorContainer = $('<div class="color-swatch-container premium-swatch-container"></div>');
                
                // Color hex mapping for high-end aesthetics
                var colorMap = {
                    'red': '#ff3366',
                    'blue': '#3a86ff',
                    'white': '#ffffff',
                    'grey': '#8e9aaf',
                    'gray': '#8e9aaf',
                    'black': '#1a1a1a',
                    'brown': '#6b4226',
                    'green': '#0f766e'
                };
                
                options.forEach(function(opt) {
                    var colorKey = opt.text.toLowerCase().trim();
                    var hex = colorMap[colorKey] || '#cccccc';
                    
                    var style = 'background-color: ' + hex + ';';
                    if (colorKey === 'white') {
                        style += ' border: 1px solid rgba(0,0,0,0.1);';
                    }
                    
                    var $swatch = $('<div class="color-swatch-item" style="' + style + '" data-val="' + opt.val + '" title="' + opt.text + '"></div>');
                    
                    $swatch.on('click', function() {
                        $colorContainer.removeClass('premium-swatch-error');
                        if ($(this).hasClass('active')) {
                            $(this).removeClass('active');
                            $select.val('Choose an option').trigger('change');
                        } else {
                            $colorContainer.find('.color-swatch-item').removeClass('active');
                            $(this).addClass('active');
                            $select.val(opt.val).trigger('change');
                        }
                    });
                    
                    $colorContainer.append($swatch);
                });
                
                $originalContainer.after($colorContainer);
                if (options.length === 1) $colorContainer.find('.color-swatch-item').first().trigger('click');
            }
        });

        // 2. Quantity & Add to Cart Action Row Alignment
        $('.wrap-num-product').each(function() {
            var $numProduct = $(this);
            
            // Guard against duplicate runs on load vs ready
            if ($numProduct.parent().hasClass('premium-qty-wrapper')) return;
            
            var $row = $numProduct.closest('.flex-r-m');
            var $innerWrapper = $numProduct.parent();
            
            // Wrap the quantity block in a labeled wrapper
            var $qtyWrapper = $('<div class="premium-qty-wrapper"></div>');
            var $qtyLabel = $('<span class="premium-option-label">QTY</span>');
            $numProduct.before($qtyWrapper);
            $qtyWrapper.append($qtyLabel).append($numProduct);
            
            // Shift classes to premium capsule action row
            $row.addClass('premium-action-outer-row').removeClass('flex-w flex-r-m p-b-10');
            $innerWrapper.addClass('premium-action-row').removeClass('size-204 flex-w flex-m respon6-next');
            
            // Relocate Wishlist CTA to be next to Add to Cart button as a primary action
            var $originalWish = $('.js-addwish-detail');
            if ($originalWish.length && !$innerWrapper.find('.js-addwish-detail-container').length) {
                var isAlreadyWish = $originalWish.hasClass('js-addedwish-detail');
                
                var wishSvg = 
                    '<svg viewBox="0 0 24 24">' +
                    '  <defs>' +
                    '    <linearGradient id="pdp-cherry-gradient" x1="0%" y1="0%" x2="100%" y2="100%">' +
                    '      <stop offset="0%" stop-color="#ff3366" />' +
                    '      <stop offset="100%" stop-color="#d91444" />' +
                    '    </linearGradient>' +
                    '  </defs>' +
                    '  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />' +
                    '</svg>';
                    
                var activeClass = isAlreadyWish ? ' wishlisted' : '';
                var $newWishBtn = $('<div class="js-addwish-detail-container' + activeClass + '" title="Add to Wishlist">' + wishSvg + '</div>');
                
                // Clicking the primary action triggers native click handler
                $newWishBtn.on('click', function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    $originalWish.first().trigger('click');
                    
                    // Sync active status after animation/state update
                    setTimeout(function() {
                        var isWish = $originalWish.hasClass('js-addedwish-detail');
                        $newWishBtn.toggleClass('wishlisted', isWish);
                    }, 50);
                });
                
                // Add to the end of the action block row
                $innerWrapper.append($newWishBtn);
                
                // Hide the old wishlist divider/element from social bar to avoid duplicates, but preserve in DOM
                $originalWish.closest('.bor9').hide();
                
                // Periodically check/sync class to catch other triggers (like modal closing)
                setInterval(function() {
                    var isWish = $originalWish.hasClass('js-addedwish-detail');
                    $newWishBtn.toggleClass('wishlisted', isWish);
                }, 300);
            }
        });

        // 3. Social Share & Wishlist Left-Alignment (Remove inline offsets)
        $('.respon7').each(function() {
            var $shareRow = $(this);
            $shareRow.addClass('premium-share-row').removeClass('flex-w flex-m p-l-100 p-t-40 respon7');
        });
    }

    // 2. Interactive Cursor Pan-Zoom on Main Images
    function initPDPPanZoom() {
        $('.wrap-pic-w:not(.block1)').each(function() {
            var $container = $(this);
            var $img = $container.find('img');
            if (!$img.length) return;
            
            $container.off('mousemove.pdpzoom mouseleave.pdpzoom');
            
            $container.on('mousemove.pdpzoom', function(e) {
                var width = $container.width();
                var height = $container.height();
                
                var rect = this.getBoundingClientRect();
                var x = e.clientX - rect.left;
                var y = e.clientY - rect.top;
                
                var xPercent = (x / width) * 100;
                var yPercent = (y / height) * 100;
                
                $img.css('transform-origin', xPercent + '% ' + yPercent + '%');
            });
            
            $container.on('mouseleave.pdpzoom', function() {
                $img.css('transform-origin', 'center center');
            });
        });
    }

    // 3. Dynamic Free Shipping Badge Injection
    function initPDPPricingBadges() {
        $('.mtext-106').each(function() {
            var $price = $(this);
            if ($price.find('.free-shipping-badge').length) return;
            
            var badgeHtml = 
                '<span class="free-shipping-badge">' +
                '  <span class="free-shipping-dot"></span>' +
                '  Free Shipping Eligible' +
                '</span>';
                
            $price.append(badgeHtml);
        });
    }

    // ====================================================================
    // SECURE CHECKOUT PAGE ENGINE
    // ====================================================================
    function initCheckout() {
        var isCheckoutPage = window.location.pathname.indexOf('checkout.html') > -1;
        if (!isCheckoutPage) return;

        // 1. Guard against empty cart
        var cart = getCart();
        if (cart.length === 0) {
            showPremiumToast('Your shopping cart is empty. Redirecting to Shop...', 'info');
            setTimeout(function() {
                window.location.href = 'product.html';
            }, 2000);
            return;
        }

        // 2. Multi-tab Cart Syncing
        window.addEventListener('storage', function(e) {
            if (e.key === 'cartItems') {
                var updatedCart = getCart();
                if (updatedCart.length === 0) {
                    window.location.href = 'product.html';
                } else {
                    renderCheckoutSummary();
                }
            }
        });

        // 3. Step Progress Tracker Helper
        var CHECKOUT_STEP_NAMES = { 1: 'Address & Contact', 2: 'Delivery Method', 3: 'Payment Options' };
        var lastTrackedStep = 0;
        function trackCheckoutStep(step) {
            // Step 4 is order placement; nothing is sent on purchase
            if (step >= 4 || step <= lastTrackedStep || typeof window.trackACDLCheckoutStep !== 'function') return;
            lastTrackedStep = step;
            var total = getCart().reduce(function(sum, item) {
                var unit = item.priceValue !== undefined ? parseFloat(item.priceValue) : parseFloat(String(item.price || '0').replace(/[^\d.]/g, ''));
                return sum + (unit || 0) * (parseInt(item.quantity, 10) || 1);
            }, 0);
            var payment = step === 3 ? ($('.payment-tab-btn.active-tab').attr('data-tab') || 'card') : '';
            window.trackACDLCheckoutStep(step, CHECKOUT_STEP_NAMES[step], Math.round(total * 100) / 100, payment);
        }

        function updateCheckoutStep(step) {
            trackCheckoutStep(step);
            for (var i = 1; i <= 4; i++) {
                var $node = $('#step-node-' + i);
                $node.removeClass('active completed');
                if (i < step) {
                    $node.addClass('completed');
                } else if (i === step) {
                    $node.addClass('active');
                }
            }
        }

        // 4. Saved User Profile Autofill Banner
        var savedProfile = null;
        try {
            savedProfile = JSON.parse(localStorage.getItem('userProfile')) || (window.BackendService && window.BackendService.auth ? window.BackendService.auth.getCurrentUser() : null);
        } catch(e) {}

        if (savedProfile && (savedProfile.first_name || savedProfile.name || savedProfile.email)) {
            var fName = savedProfile.first_name || (savedProfile.name ? savedProfile.name.split(' ')[0] : '');
            var lName = savedProfile.last_name || (savedProfile.name && savedProfile.name.split(' ').length > 1 ? savedProfile.name.split(' ').slice(1).join(' ') : '');
            var email = savedProfile.email || '';
            var phone = savedProfile.phone || '';
            var address = savedProfile.address || '';
            var city = savedProfile.city || '';
            var state = savedProfile.state || '';
            var zip = savedProfile.zip || savedProfile.postcode || '';

            if (fName) $('input[name="firstname"]').val(fName).addClass('field-valid');
            if (lName) $('input[name="lastname"]').val(lName).addClass('field-valid');
            if (email) $('input[name="checkout-email"]').val(email).addClass('field-valid');
            if (phone) $('input[name="phone"]').val(phone).addClass('field-valid');
            if (address) $('input[name="address"]').val(address).addClass('field-valid');
            if (city) $('input[name="city"]').val(city).addClass('field-valid');
            if (state) $('input[name="state"]').val(state).addClass('field-valid');
            if (zip) $('input[name="postcode"]').val(zip).addClass('field-valid');

            $('#savedProfileName').text((fName + ' ' + lName).trim() || email);
            $('#savedProfileBanner').show();
        }

        $('#btnEditSavedInfo').on('click', function() {
            $('#savedProfileBanner').slideUp(200);
            $('input[name="firstname"]').focus();
        });

        // 5. Render Checkout Summary Card & Mobile Summary
        var activeCouponDiscount = parseInt(sessionStorage.getItem('activeDiscountPercentage')) || 0; // percentage
        var activeCouponDiscountAmount = parseFloat(sessionStorage.getItem('activeDiscountAmount')) || 0;
        var activeCouponCode = sessionStorage.getItem('activeCouponCode') || '';
        var shippingFee = 0; // standard is free

        function renderCheckoutSummary() {
            var currentCart = getCart();
            var $summaryList = $('.checkout-items-summary-list');
            var $mobileSummaryList = $('.mobile-summary-items-list');
            
            if (!$summaryList.length) return;
            
            $summaryList.empty();
            $mobileSummaryList.empty();

            var subtotal = 0;
            var summaryItemCount = 0;
            currentCart.forEach(function(item) {
                var priceNum = parseFloat(item.price.replace(/[^\d.]/g, '')) || 0;
                var itemQty = parseInt(item.quantity) || 1;
                var totalItemPrice = priceNum * itemQty;
                subtotal += totalItemPrice;
                summaryItemCount += itemQty;

                var itemHtml = 
                    '<div class="flex-w flex-t p-b-15 border-bottom-light m-b-15" style="align-items: center;">' +
                    '  <div style="width: 50px; height: 50px; border-radius: 8px; border: 1px solid rgba(0,0,0,0.06); overflow: hidden; margin-right: 15px; flex-shrink: 0;">' +
                    '    <img src="' + item.image + '" alt="IMG" style="width: 100%; height: 100%; object-fit: cover;" />' +
                    '  </div>' +
                    '  <div style="flex-grow: 1;">' +
                    '    <span class="stext-115 cl2" style="font-family: Poppins-Medium; display: block; font-size: 13.5px;">' + item.name + '</span>' +
                    '    <span class="stext-115 cl6" style="font-size: 11px;">Size: ' + item.size + ' | Color: ' + item.color + '</span>' +
                    '  </div>' +
                    '  <span class="stext-115 cl2" style="font-family: Poppins-Medium; flex-shrink: 0; padding-left: 10px;">' + itemQty + ' x ' + item.price + '</span>' +
                    '</div>';

                $summaryList.append(itemHtml);
                $mobileSummaryList.append(itemHtml);
            });

            $('.js-summary-item-count').text(summaryItemCount + (summaryItemCount === 1 ? ' Item' : ' Items'));

            // Calculate Shipping
            var isExpress = $('input[name="shipping_method_option"]:checked').val() === 'express';
            shippingFee = isExpress ? 15.00 : 0.00;

            // Calculate Coupon Discount
            var discountVal = 0;
            if (activeCouponDiscountAmount > 0) {
                discountVal = Math.min(activeCouponDiscountAmount, subtotal);
            } else if (activeCouponDiscount > 0) {
                discountVal = subtotal * (activeCouponDiscount / 100);
            }

            var taxVal = 0.00;
            var finalTotal = Math.max(0, subtotal - discountVal) + shippingFee + taxVal;

            // Sync Totals in summary card
            $('.js-checkout-subtotal').text('$ ' + subtotal.toFixed(2));
            $('.js-checkout-shipping').text(shippingFee > 0 ? '$ 15.00' : 'Free');
            $('#checkoutTaxAmount').text('$ ' + taxVal.toFixed(2));
            
            if (discountVal > 0) {
                $('.js-checkout-discount-row').show();
                $('#checkoutDiscountAmount').text('- $ ' + discountVal.toFixed(2));
                if (activeCouponCode) {
                    $('#activeCouponName').text(activeCouponCode);
                    $('#activeCouponPill').show();
                }
            } else {
                $('.js-checkout-discount-row').hide();
                $('#activeCouponPill').hide();
            }

            $('.js-checkout-total').text('$ ' + finalTotal.toFixed(2));
            $('.js-mobile-total-summary').text('$ ' + finalTotal.toFixed(2));
            $('.js-upi-payment-total').text('$ ' + finalTotal.toFixed(2));
        }

        renderCheckoutSummary();
        trackCheckoutStep(1);

        // 6. Pre-populate stored coupon if any
        if (activeCouponCode) {
            $('input[name="checkout_coupon"]').val(activeCouponCode).addClass('field-valid');
        }

        // 7. Shipping Radio Selector click bindings
        $('input[name="shipping_method_option"]').on('change', function() {
            $('.shipping-method-option').removeClass('active-method');
            $(this).closest('.shipping-method-option').addClass('active-method');
            updateCheckoutStep(2);
            renderCheckoutSummary();
        });

        // 8. Autocomplete address list simulator
        var addressSuggestions = [
            "123 Main St, New York, NY 10001",
            "456 Broadway, New York, NY 10012",
            "789 Fashion Ave, New York, NY 10018",
            "101 Park Ave, New York, NY 10178",
            "202 Fifth Ave, New York, NY 10010"
        ];

        $('.autocomplete-address-input').on('focus keyup', function() {
            var val = $(this).val().toLowerCase().trim();
            var $dropdown = $('.address-autocomplete-list');
            $dropdown.empty();

            var filtered = addressSuggestions.filter(function(addr) {
                return addr.toLowerCase().indexOf(val) > -1;
            });

            if (filtered.length && $(this).is(':focus')) {
                filtered.forEach(function(addr) {
                    $dropdown.append('<div class="address-autocomplete-item">' + addr + '</div>');
                });
                $dropdown.show();
            } else {
                $dropdown.hide();
            }
        });

        $(document).on('click', '.address-autocomplete-item', function() {
            var selected = $(this).text();
            var parts = selected.split(', ');
            
            $('.autocomplete-address-input').val(parts[0]).trigger('input').trigger('change').removeClass('field-error').addClass('field-valid');
            $('input[name="city"]').val(parts[1]).trigger('input').trigger('change').removeClass('field-error').addClass('field-valid');
            
            var stateZip = parts[2].split(' ');
            $('input[name="state"]').val(stateZip[0]).trigger('input').trigger('change').removeClass('field-error').addClass('field-valid');
            $('input[name="postcode"]').val(stateZip[1]).trigger('input').trigger('change').removeClass('field-error').addClass('field-valid');
            
            $('.address-autocomplete-list').hide();
        });

        $(document).on('click', function(e) {
            if (!$(e.target).closest('.position-relative').length) {
                $('.address-autocomplete-list').hide();
            }
        });

        // 9. Interactive credit card updates, flips & Live Card Brand Detection
        var $creditCard = $('#creditCard');
        
        function detectCardBrand(num) {
            var clean = num.replace(/\D/g, '');
            if (/^4/.test(clean)) return { brand: 'VISA', color: '#1a1f71' };
            if (/^(5[1-5]|2[2-7])/.test(clean)) return { brand: 'MASTERCARD', color: '#eb001b' };
            if (/^3[47]/.test(clean)) return { brand: 'AMEX', color: '#007bc1' };
            if (/^(608|6521|6522|508)/.test(clean)) return { brand: 'RUPAY', color: '#097939' };
            if (/^6(?:011|5|4)/.test(clean)) return { brand: 'DISCOVER', color: '#ff6000' };
            return { brand: 'VISA', color: 'rgba(255,255,255,0.85)' };
        }

        $('#inputCardName').on('input', function() {
            var val = $(this).val().trim();
            $('#cardNameLabel').text(val ? val.toUpperCase() : 'YOUR NAME');
        });

        $('#inputCardNumber').on('input', function() {
            var val = $(this).val().replace(/\D/g, '');
            var formatted = val.match(/.{1,4}/g);
            var maskedVal = formatted ? formatted.join(' ') : '';
            $(this).val(maskedVal);
            $('#cardNoLabel').text(maskedVal ? maskedVal : '•••• •••• •••• ••••');

            // Detect brand dynamically
            var detected = detectCardBrand(val);
            $('#cardBrandLogo').text(detected.brand);
        });

        $('#inputCardExpiry').on('input', function() {
            var val = $(this).val().replace(/\D/g, '');
            if (val.length >= 2) {
                val = val.substring(0,2) + '/' + val.substring(2,4);
            }
            $(this).val(val);
            $('#cardExpiryLabel').text(val ? val : 'MM/YY');
        });

        $('#inputCardCvv').on('focus', function() {
            $creditCard.addClass('flipped');
        }).on('blur', function() {
            $creditCard.removeClass('flipped');
        }).on('input', function() {
            var val = $(this).val().replace(/\D/g, '');
            $(this).val(val);
            $('#cardCvvLabel').text(val ? val : '•••');
        });

        // 10. Payment Tab Switching (5 Gateways: card, upi, paypal, netbanking, cod)
        $('.payment-tab-btn').on('click', function() {
            var tab = $(this).attr('data-tab');
            $('.payment-tab-btn').removeClass('active-tab');
            $(this).addClass('active-tab');

            $('.payment-panel').removeClass('active-panel');
            $('#panel-' + tab).addClass('active-panel');
            updateCheckoutStep(3);
        });

        // Net Banking Bank Selection
        $(document).on('click', '.bank-option-card', function() {
            $('.bank-option-card').removeClass('active');
            $(this).addClass('active');
            var selectedBank = $(this).attr('data-bank');
            showPremiumToast('Selected Bank: ' + selectedBank, 'info');
        });

        // 11. Live input validation handlers
        $('#checkoutForm input').on('input change blur', function() {
            var $input = $(this);
            var val = $input.val().trim();
            var isValid = true;

            if ($input.attr('required') && !val) {
                isValid = false;
            } else if ($input.attr('type') === 'email' && val) {
                var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                isValid = re.test(val);
            } else if ($input.attr('name') === 'card_number' && $('.payment-tab-btn.active-tab').attr('data-tab') === 'card') {
                isValid = val.replace(/\s/g, '').length === 16;
            } else if ($input.attr('name') === 'card_expiry' && $('.payment-tab-btn.active-tab').attr('data-tab') === 'card') {
                isValid = val.length === 5 && val.indexOf('/') === 2;
            } else if ($input.attr('name') === 'card_cvv' && $('.payment-tab-btn.active-tab').attr('data-tab') === 'card') {
                isValid = val.length >= 3;
            }

            if (isValid && val) {
                $input.removeClass('field-error').addClass('field-valid');
            } else if (!isValid) {
                $input.removeClass('field-valid').addClass('field-error');
            } else {
                $input.removeClass('field-valid field-error');
            }
        });

        // 12. Coupon validation trigger
        $('.js-checkout-apply-coupon').on('click', function() {
            var $input = $('input[name="checkout_coupon"]');
            var code = $input.val().trim().toUpperCase();

            if (!code) {
                showPremiumToast('Please enter a coupon code.', 'warning');
                return;
            }

            var currentCart = getCart();
            var subtotal = 0;
            currentCart.forEach(function(item) {
                var p = parseFloat(item.price.replace(/[^\d.]/g, '')) || 0;
                subtotal += p * (parseInt(item.quantity) || 1);
            });

            var couponResult = null;
            if (window.BackendService && window.BackendService.coupons) {
                couponResult = window.BackendService.coupons.validateCoupon(code, subtotal);
            } else {
                if (code === 'GANESH20' || code === 'GEMINI20') {
                    couponResult = { valid: true, code: code, discount_type: 'percentage', discount_value: 20, discount_amount: subtotal * 0.2 };
                } else if (code === 'SAVE10') {
                    couponResult = { valid: true, code: code, discount_type: 'percentage', discount_value: 10, discount_amount: subtotal * 0.1 };
                } else {
                    couponResult = { valid: false, message: 'Invalid or expired coupon code' };
                }
            }

            if (couponResult && couponResult.valid) {
                activeCouponCode = code;
                activeCouponDiscount = couponResult.discount_type === 'percentage' ? couponResult.discount_value : 0;
                activeCouponDiscountAmount = couponResult.discount_amount;
                sessionStorage.setItem('activeDiscountPercentage', activeCouponDiscount.toString());
                sessionStorage.setItem('activeDiscountAmount', activeCouponDiscountAmount.toString());
                sessionStorage.setItem('activeCouponCode', code);
                $input.removeClass('field-error').addClass('field-valid');
                showPremiumToast('Coupon applied! Enjoy $' + activeCouponDiscountAmount.toFixed(2) + ' discount.', 'success');
                renderCheckoutSummary();
            } else {
                activeCouponCode = '';
                activeCouponDiscount = 0;
                activeCouponDiscountAmount = 0;
                sessionStorage.removeItem('activeDiscountPercentage');
                sessionStorage.removeItem('activeDiscountAmount');
                sessionStorage.removeItem('activeCouponCode');
                $input.removeClass('field-valid').addClass('field-error');
                var msg = (couponResult && couponResult.message) ? couponResult.message : 'Invalid coupon code.';
                showPremiumToast(msg, 'error');
                renderCheckoutSummary();
            }
        });

        // 12.5 Remove active coupon pill
        $('#btnRemoveCoupon').on('click', function(e) {
            e.preventDefault();
            activeCouponCode = '';
            activeCouponDiscount = 0;
            activeCouponDiscountAmount = 0;
            sessionStorage.removeItem('activeDiscountPercentage');
            sessionStorage.removeItem('activeDiscountAmount');
            sessionStorage.removeItem('activeCouponCode');
            $('input[name="checkout_coupon"]').val('').removeClass('field-valid field-error');
            showPremiumToast('Coupon removed.', 'info');
            renderCheckoutSummary();
        });

        // 13. Express Fast Checkout (Apple Pay & Google Pay)
        $('.js-btn-express-apple, .js-btn-express-gpay').on('click', function(e) {
            e.preventDefault();
            var isApple = $(this).hasClass('js-btn-express-apple');
            var provider = isApple ? 'Apple Pay' : 'Google Pay';

            // If contact fields are blank, provide guest defaults
            if (!$('input[name="firstname"]').val()) $('input[name="firstname"]').val('Valued');
            if (!$('input[name="lastname"]').val()) $('input[name="lastname"]').val('Customer');
            if (!$('input[name="checkout-email"]').val()) $('input[name="checkout-email"]').val('guest@ganeshstore.com');
            if (!$('input[name="phone"]').val()) $('input[name="phone"]').val('+1 (555) 019-2834');
            if (!$('input[name="address"]').val()) $('input[name="address"]').val('742 Evergreen Terrace');
            if (!$('input[name="city"]').val()) $('input[name="city"]').val('Springfield');
            if (!$('input[name="state"]').val()) $('input[name="state"]').val('OR');
            if (!$('input[name="postcode"]').val()) $('input[name="postcode"]').val('97477');

            showPremiumToast('Authenticating with ' + provider + '...', 'info');
            
            // Set payment method and trigger order
            window.expressPaymentProvider = provider;
            setTimeout(function() {
                $('.js-btn-place-order').trigger('click');
            }, 600);
        });

        // 13.5 Instant Demo Details Auto-Fill & Test Mode
        function fillDemoCheckoutDetails(autoSubmit) {
            // Ensure at least 1 item in cart so checkout can proceed
            if (getCart().length === 0) {
                var demoProduct = {
                    id: 'GS001',
                    sku: 'GS-PESPRITR',
                    SKU: 'GS-PESPRITR',
                    name: 'Essential Cotton Crew Tee',
                    price: '$58.79',
                    priceValue: 58.79,
                    quantity: 1,
                    image: 'images/product-01.jpg',
                    size: 'Size M',
                    color: 'Default'
                };
                saveCart([demoProduct]);
                renderCheckoutSummary();
            }

            var demo = {
                firstname: 'Alex',
                lastname: 'Morgan',
                email: 'alex.morgan@example.com',
                phone: '9876543210',
                address: '742 Evergreen Terrace, Apt 4B',
                city: 'New York',
                state: 'NY',
                postcode: '10001',
                cardName: 'ALEX MORGAN',
                cardNumber: '4111 1111 1111 1111',
                cardExpiry: '12/28',
                cardCvv: '888'
            };

            // Populate contact & address
            $('input[name="firstname"]').val(demo.firstname).trigger('input').trigger('change').removeClass('field-error').addClass('field-valid');
            $('input[name="lastname"]').val(demo.lastname).trigger('input').trigger('change').removeClass('field-error').addClass('field-valid');
            $('input[name="checkout-email"]').val(demo.email).trigger('input').trigger('change').removeClass('field-error').addClass('field-valid');
            $('input[name="phone"]').val(demo.phone).trigger('input').trigger('change').removeClass('field-error').addClass('field-valid');
            $('input[name="address"]').val(demo.address).trigger('input').trigger('change').removeClass('field-error').addClass('field-valid');
            $('input[name="city"]').val(demo.city).trigger('input').trigger('change').removeClass('field-error').addClass('field-valid');
            $('input[name="state"]').val(demo.state).trigger('input').trigger('change').removeClass('field-error').addClass('field-valid');
            $('input[name="postcode"]').val(demo.postcode).trigger('input').trigger('change').removeClass('field-error').addClass('field-valid');

            // Select Card Tab & Fill Test Card
            // triggerHandler switches the tab without a native click, so no click event is tracked.
            $('.payment-tab-btn[data-tab="card"]').triggerHandler('click');
            $('#inputCardName').val(demo.cardName).trigger('input').removeClass('field-error').addClass('field-valid');
            $('#inputCardNumber').val(demo.cardNumber).trigger('input').removeClass('field-error').addClass('field-valid');
            $('#inputCardExpiry').val(demo.cardExpiry).trigger('input').removeClass('field-error').addClass('field-valid');
            $('#inputCardCvv').val(demo.cardCvv).trigger('input').removeClass('field-error').addClass('field-valid');

            // Update Card visual mockup
            $('#cardNameLabel').text(demo.cardName);
            $('#cardNoLabel').text(demo.cardNumber);
            $('#cardExpiryLabel').text(demo.cardExpiry);
            $('#cardCvvLabel').text(demo.cardCvv);
            $('#cardBrandLogo').text('VISA');

            // Mark input validate containers as valid
            $('.input-validate-container').addClass('is-valid');
            updateCheckoutStep(3);

            showPremiumToast('✨ Demo details populated! Ready for checkout.', 'success');

            if (autoSubmit) {
                setTimeout(function() {
                    $('.js-btn-place-order').trigger('click');
                }, 500);
            }
        }

        $(document).on('click', '.js-btn-fill-demo, #btnFillDemoDetails', function(e) {
            e.preventDefault();
            fillDemoCheckoutDetails(false);
        });

        $(document).on('click', '.js-btn-demo-order, #btnDemoInstantCheckout', function(e) {
            e.preventDefault();
            fillDemoCheckoutDetails(true);
        });

        // URL trigger for ?demo=1 or ?test=1
        var urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('demo') === '1' || urlParams.get('test') === '1' || urlParams.get('autofill') === '1') {
            setTimeout(function() {
                fillDemoCheckoutDetails(false);
            }, 300);
        }

        // 14. UPI Scan verification handler
        $('.js-verify-upi-payment').on('click', function() {
            var $btn = $(this);
            $btn.addClass('is-loading').text('Verifying...');
            
            setTimeout(function() {
                $btn.removeClass('is-loading').text('Verified ✓').css('background-color', '#0f766e');
                showPremiumToast('UPI Transaction Verified Successfully!', 'success');
                $btn.data('verified', true);
            }, 1200);
        });

        // 15. PayPal Popup simulation
        $('.js-paypal-checkout-btn').on('click', function() {
            showPremiumToast('Connecting to PayPal sandbox...', 'info');
            setTimeout(function() {
                window.paypalAuthorized = true;
                showPremiumToast('PayPal authorization approved!', 'success');
                $('.js-btn-place-order').trigger('click');
            }, 800);
        });

        // 16. Mobile summary toggler
        $('.mobile-summary-toggle').on('click', function() {
            $(this).toggleClass('expanded');
            $('.mobile-summary-collapse').toggleClass('open');
        });

        // 18. Place Order Submission
        $('.js-btn-place-order').on('click', function(e) {
            e.preventDefault();

            // Validate personal fields
            var hasErrors = false;
            $('#checkoutForm input[required]').each(function() {
                var val = $(this).val().trim();
                if (!val) {
                    $(this).addClass('field-error');
                    hasErrors = true;
                }
            });

            if (hasErrors) {
                showPremiumToast('Please complete all required address & contact fields.', 'error');
                $('.checkout-form-section').addClass('field-error');
                setTimeout(function() {
                    $('.checkout-form-section').removeClass('field-error');
                }, 400);
                return;
            }

            // Verify specific payment tab method authorization
            var activeTab = $('.payment-tab-btn.active-tab').attr('data-tab') || 'card';
            var effectivePayment = window.expressPaymentProvider || activeTab.toUpperCase();

            if (!window.expressPaymentProvider) {
                if (activeTab === 'card') {
                    var cc = $('#inputCardNumber').val().replace(/\s/g, '');
                    var exp = $('#inputCardExpiry').val();
                    var cvv = $('#inputCardCvv').val();
                    if (cc.length !== 16 || exp.length !== 5 || cvv.length < 3) {
                        showPremiumToast('Please enter valid 16-digit credit card details.', 'error');
                        return;
                    }
                } else if (activeTab === 'upi') {
                    if (!$('.js-verify-upi-payment').data('verified')) {
                        showPremiumToast('Please verify your UPI QR payment before proceeding.', 'error');
                        return;
                    }
                } else if (activeTab === 'paypal') {
                    if (!window.paypalAuthorized) {
                        showPremiumToast('Please click "Pay with PayPal" to authorize the transaction.', 'error');
                        return;
                    }
                } else if (activeTab === 'netbanking') {
                    var selBank = $('.bank-option-card.active').attr('data-bank');
                    effectivePayment = 'NET_BANKING (' + (selBank || 'HDFC') + ')';
                } else if (activeTab === 'cod') {
                    effectivePayment = 'CASH_ON_DELIVERY';
                }
            }

            // Launch secure loader
            var $overlay = $('#processingOverlay');
            $overlay.show();
            updateCheckoutStep(4);

            // Animate processing steps
            setTimeout(function() {
                $('#proc-step-1').removeClass('active-step').addClass('step-completed').find('i').removeClass('zmdi-circle-o').addClass('zmdi-check-circle');
                $('#proc-step-2').addClass('active-step');

                setTimeout(function() {
                    $('#proc-step-2').removeClass('active-step').addClass('step-completed').find('i').removeClass('zmdi-circle-o').addClass('zmdi-check-circle');
                    $('#proc-step-3').addClass('active-step');

                    setTimeout(function() {
                        $('#proc-step-3').removeClass('active-step').addClass('step-completed').find('i').removeClass('zmdi-circle-o').addClass('zmdi-check-circle');
                        $('#proc-step-4').addClass('active-step');

                        // Build order payload
                        var currentCart = getCart();
                        var orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
                        var trackingNumber = 'GS-TRK-' + Math.floor(100000 + Math.random() * 900000);
                        var subtotalStr = $('.js-checkout-subtotal').text().replace(/[^\d.]/g, '');
                        var subtotalNum = parseFloat(subtotalStr) || 0;
                        var discountNum = activeCouponDiscountAmount > 0 ? Math.min(activeCouponDiscountAmount, subtotalNum) : subtotalNum * (activeCouponDiscount / 100);
                        var taxNum = 0.00;
                        var totalNum = Math.max(0, subtotalNum - discountNum) + shippingFee + taxNum;

                        var emailVal = $('input[name="checkout-email"]').val().trim();
                        var fullNameVal = $('input[name="firstname"]').val().trim() + ' ' + $('input[name="lastname"]').val().trim();
                        var addrVal = $('input[name="address"]').val().trim() + ', ' + $('input[name="city"]').val().trim() + ', ' + $('input[name="state"]').val().trim() + ' ' + $('input[name="postcode"]').val().trim();
                        var shipMethodVal = $('input[name="shipping_method_option"]:checked').val() === 'express' ? 'Express Priority' : 'Standard Delivery';
                        
                        var activeProfile = null;
                        try {
                            activeProfile = JSON.parse(localStorage.getItem('userProfile'));
                        } catch(e) {}

                        // Enrich currentCart items with SKU and numeric priceTotal for XDM / Alloy / ACDL
                        var enrichedItems = currentCart.map(function(item) {
                            var priceNum = typeof item.price === 'number'
                                ? item.price
                                : (item.priceValue !== undefined 
                                    ? parseFloat(item.priceValue) || 0 
                                    : parseFloat((item.price || '0').toString().replace(/[^\d.]/g, '')) || 0);
                            var qty = parseInt(item.quantity || 1, 10);

                            // User standard: All SKUs must start with 'GS' and take primarily from id
                            var skuVal = '';
                            if (item.id && /^GS/i.test(item.id)) {
                                skuVal = item.id.toUpperCase();
                            } else if (item.productId && /^GS/i.test(item.productId)) {
                                skuVal = item.productId.toUpperCase();
                            } else if (item.SKU && /^GS/i.test(item.SKU)) {
                                skuVal = item.SKU.toUpperCase();
                            } else if (item.sku && /^GS/i.test(item.sku)) {
                                skuVal = item.sku.toUpperCase();
                            } else {
                                var raw = item.id || item.productId || item.SKU || item.sku || '001';
                                skuVal = 'GS' + String(raw).replace(/^GS-?/i, '').replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
                            }

                            return Object.assign({}, item, {
                                id: skuVal,
                                sku: skuVal,
                                SKU: skuVal,
                                price: item.price || ('$' + priceNum.toFixed(2)),
                                priceValue: priceNum,
                                quantity: qty,
                                priceTotal: parseFloat((priceNum * qty).toFixed(2))
                            });
                        });

                        var orderData = {
                            order_id: orderId,
                            tracking_number: trackingNumber,
                            user_id: activeProfile ? (activeProfile.id || activeProfile.uid) : null,
                            customer_name: fullNameVal,
                            email: emailVal,
                            shipping_address: addrVal,
                            shipping_method: shipMethodVal,
                            payment_method: effectivePayment,
                            items: enrichedItems,
                            subtotal: subtotalNum,
                            discount: discountNum,
                            shipping_fee: shippingFee,
                            tax: taxNum,
                            total: totalNum,
                            created_at: new Date().toISOString()
                        };

                        function completeTransaction() {
                            // Save to local order history (order-confirmation.html reads it from here)
                            var history = [];
                            try {
                                history = JSON.parse(localStorage.getItem('order_history')) || [];
                            } catch (err) {
                                history = [];
                            }
                            history.push(orderData);
                            localStorage.setItem('order_history', JSON.stringify(history));

                            // Clear cart and coupon session (an order, not a removal, so no cart events)
                            window.gsSuppressCommerceEvents = true;
                            saveCart([]);
                            sessionStorage.removeItem('activeDiscountPercentage');
                            sessionStorage.removeItem('activeDiscountAmount');
                            sessionStorage.removeItem('activeCouponCode');
                            updateCartBadges();
                            renderSideDrawerCart();

                            // Purchase tracking disabled - nothing is sent on purchase.
                            // if (typeof window.trackACDLPurchase === 'function') {
                            //     window.trackACDLPurchase(orderData);
                            // }

                            // Marks the confirmation page's first view so reloads can be told apart.
                            try { sessionStorage.setItem('gs-last-order-id', orderId); } catch (err) {}
                            window.location.replace('order-confirmation.html?orderId=' + encodeURIComponent(orderId));
                        }

                        // Create order through BackendService or Supabase if available
                        if (window.BackendService && window.BackendService.orders) {
                            window.BackendService.orders.createOrder(orderData)
                                .then(function() {
                                    completeTransaction();
                                })
                                .catch(function(err) {
                                    console.warn("BackendService order creation warning:", err);
                                    completeTransaction();
                                });
                        } else if (window.supabaseClient) {
                            window.supabaseClient
                                .from('orders')
                                .insert(orderData)
                                .then(function(res) {
                                    completeTransaction();
                                })
                                .catch(function(err) {
                                    console.warn("Supabase order insert fallback:", err);
                                    completeTransaction();
                                });
                        } else {
                            completeTransaction();
                        }

                    }, 800);
                }, 800);
            }, 800);

        });
    }

    // ====================================================================
    // ORDER CONFIRMATION (THANK-YOU) PAGE
    // The order is resolved in the page <head> (window.gsOrderConfirmation)
    // before Adobe Launch loads; this only renders it.
    // ====================================================================
    function initOrderConfirmation() {
        var $page = $('#orderConfirmationPage');
        if (!$page.length) return;

        var conf = window.gsOrderConfirmation;
        var order = conf && conf.order;
        if (!order) {
            $('#confirmEmptyState').show();
            return;
        }

        var esc = function(v) { return $('<div>').text(v == null ? '' : String(v)).html(); };
        var money = function(n) { return '$' + (parseFloat(n) || 0).toFixed(2); };
        var created = order.created_at ? new Date(order.created_at) : new Date();
        var fmtDate = function(d) { return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); };
        var isExpress = /express/i.test(order.shipping_method || '');
        var eta = new Date(created.getTime() + 86400000 * (isExpress ? 2 : 5));
        var firstName = String(order.customer_name || '').trim().split(/\s+/)[0];

        $('#confirmGreeting').text(firstName ? 'Thank you, ' + firstName + '!' : 'Thank you for your order!');
        $('#receiptEmail').text(order.email || 'your inbox');
        $('#receiptOrderId').text(order.order_id);
        $('#receiptTrackingNumber').text(order.tracking_number || '—');
        $('#receiptDate').text(fmtDate(created));
        $('#receiptEta').text(fmtDate(eta));
        $('#receiptPayment').text(String(order.payment_method || '—').replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, function(c) { return c.toUpperCase(); }));
        $('#receiptShippingMethod').text(order.shipping_method || 'Standard Delivery');
        $('#receiptAddress').text(order.shipping_address || '');

        var rows = (order.items || []).map(function(item) {
            var qty = parseInt(item.quantity || 1, 10);
            var lineTotal = typeof item.priceTotal === 'number' ? item.priceTotal : (parseFloat(item.priceValue) || 0) * qty;
            var variant = [item.size, item.color].filter(function(v) { return v && v !== 'undefined'; }).join(' / ');
            return '<li class="gs-confirm-item">' +
                (item.image ? '<img src="' + esc(item.image) + '" alt="" loading="lazy">' : '<span class="gs-confirm-item-ph"><i class="zmdi zmdi-shopping-basket"></i></span>') +
                '<div class="gs-confirm-item-info">' +
                '  <span class="gs-confirm-item-name">' + esc(item.name) + '</span>' +
                '  <span class="gs-confirm-item-meta">' + (variant ? esc(variant) + ' · ' : '') + 'Qty ' + qty + ' · <code>' + esc(item.SKU || item.sku || '') + '</code></span>' +
                '</div>' +
                '<span class="gs-confirm-item-price">' + money(lineTotal) + '</span>' +
                '</li>';
        });
        $('#receiptTableBody').html(rows.join(''));
        $('#receiptItemCount').text((order.items || []).reduce(function(s, i) { return s + parseInt(i.quantity || 1, 10); }, 0));

        $('#receiptSubtotal').text(money(order.subtotal));
        if (parseFloat(order.discount) > 0) {
            $('#receiptDiscountRow').show();
            $('#receiptDiscount').text('- ' + money(order.discount));
        }
        $('#receiptShipping').text(parseFloat(order.shipping_fee) > 0 ? money(order.shipping_fee) : 'Free');
        $('#receiptTax').text(money(order.tax));
        $('#receiptTotal').text(money(order.total));

        $('#confirmContent').show();
        document.title = 'Order Confirmed · ' + order.order_id + ' | GaneshStore';

        $('#btnPrintInvoice').on('click', function(e) {
            e.preventDefault();
            window.print();
        });

        $('#btnCopyOrderId').on('click', function() {
            var $btn = $(this);
            var done = function() {
                $btn.addClass('is-copied').find('i').attr('class', 'zmdi zmdi-check');
                setTimeout(function() { $btn.removeClass('is-copied').find('i').attr('class', 'zmdi zmdi-copy'); }, 1600);
            };
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(order.order_id).then(done, done);
            } else {
                done();
            }
        });

        window.openTrackingModal = function() {
            var milestones = [
                { title: 'Order Confirmed', desc: 'Payment verified & order queued', done: true, time: fmtDate(created) },
                { title: 'Quality Verification', desc: 'Hand-inspected by GaneshStore Atelier', done: true, time: 'In progress' },
                { title: 'Dispatched', desc: 'Handed over to ' + (isExpress ? 'Express Priority' : 'Standard') + ' carrier', done: false, time: 'Pending' },
                { title: 'Out for Delivery', desc: 'Assigned to regional courier', done: false, time: 'Pending' },
                { title: 'Delivered', desc: 'Direct-to-door delivery', done: false, time: 'Estimated ' + fmtDate(eta) }
            ];
            $('#trk-number').text(order.tracking_number || '—');
            $('#trk-est-delivery').text(fmtDate(eta));
            $('#trk-timeline-container').html(milestones.map(function(m) {
                return '<div class="tracking-item ' + (m.done ? 'completed' : '') + '">' +
                    '  <div class="tracking-item-dot"><i class="zmdi ' + (m.done ? 'zmdi-check' : 'zmdi-circle-o') + '"></i></div>' +
                    '  <div class="tracking-item-content"><h5>' + m.title + '</h5><p>' + m.desc + '</p><span class="tracking-time">' + m.time + '</span></div>' +
                    '</div>';
            }).join(''));
            $('#orderTrackingModal').fadeIn(200);
        };
        window.closeTrackingModal = function() {
            $('#orderTrackingModal').fadeOut(200);
        };
        $('#btnTrackThisPackage').on('click', function(e) {
            e.preventDefault();
            window.openTrackingModal();
        });
        $(document).on('keydown', function(e) {
            if (e.key === 'Escape') window.closeTrackingModal();
        });

        var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (conf.firstView && !reduceMotion) {
            var colors = ['#0f766e', '#717fe0', '#ff3366', '#ffd700', '#3081ed'];
            for (var i = 0; i < 60; i++) {
                var size = Math.floor(Math.random() * 7) + 6;
                $('<div class="confetti-particle"></div>').css({
                    'background-color': colors[i % colors.length],
                    left: (Math.random() * 100) + '%',
                    width: size + 'px',
                    height: size + 'px',
                    'animation-delay': (Math.random() * 1.6) + 's',
                    'animation-iteration-count': 1
                }).appendTo('body').delay(4500).queue(function() { $(this).remove(); });
            }
        }
    }

    /*==================================================================
    [ Free-Scroll Sliders Logic for .slick2 and .slick4 ]*/
    function initFreeScrollSliders() {
        // Inject arrows dynamically for .wrap-slick2 if they are not present
        $('.wrap-slick2').each(function() {
            var $wrap = $(this);
            if (!$wrap.find('.prev-slick2').length) {
                $wrap.append('<button class="arrow-slick2 prev-slick2"><i class="fa fa-angle-left" aria-hidden="true"></i></button>');
            }
            if (!$wrap.find('.next-slick2').length) {
                $wrap.append('<button class="arrow-slick2 next-slick2"><i class="fa fa-angle-right" aria-hidden="true"></i></button>');
            }
        });

        // 1. Mouse Drag to Scroll (free scroll) for .slick2 and .slick4
        $('.slick2, .slick4').each(function() {
            var el = this;
            var isDown = false;
            var startX;
            var scrollLeft;
            
            el.addEventListener('mousedown', function(e) {
                isDown = true;
                el.style.scrollBehavior = 'auto'; // Disable smooth scroll while dragging
                startX = e.pageX - el.offsetLeft;
                scrollLeft = el.scrollLeft;
                el.style.cursor = 'grabbing';
            });
            
            el.addEventListener('mouseleave', function() {
                isDown = false;
                el.style.cursor = 'grab';
            });
            
            el.addEventListener('mouseup', function() {
                isDown = false;
                el.style.cursor = 'grab';
            });
            
            el.addEventListener('mousemove', function(e) {
                if (!isDown) return;
                e.preventDefault();
                var x = e.pageX - el.offsetLeft;
                var walk = (x - startX) * 1.5; // multiplier
                el.scrollLeft = scrollLeft - walk;
            });

            // Prevent browser image/link ghosting on drag
            el.addEventListener('dragstart', function(e) {
                e.preventDefault();
            });

            // Set initial grab cursor
            el.style.cursor = 'grab';
        });

        // 2. Click arrows to scroll .slick2
        $('.wrap-slick2').each(function() {
            var $wrap = $(this);
            var $slick = $wrap.find('.slick2');
            
            $wrap.find('.prev-slick2').off('click').on('click', function(e) {
                e.preventDefault();
                $slick[0].style.scrollBehavior = 'smooth';
                var cardWidth = $slick.find('.item-slick2').first().outerWidth() || 300;
                $slick.scrollLeft($slick.scrollLeft() - cardWidth);
            });
            
            $wrap.find('.next-slick2').off('click').on('click', function(e) {
                e.preventDefault();
                $slick[0].style.scrollBehavior = 'smooth';
                var cardWidth = $slick.find('.item-slick2').first().outerWidth() || 300;
                $slick.scrollLeft($slick.scrollLeft() + cardWidth);
            });
        });

        // 3. Dynamic responsive dots for .slick4 (Category Banners)
        $('.wrap-slick4').each(function() {
            var $wrap = $(this);
            var $slick = $wrap.find('.slick4');
            var $slides = $slick.find('.item-slick4');
            var numSlides = $slides.length;
            
            function renderDots() {
                $wrap.find('.slick2-dots').remove();
                
                var width = $(window).width();
                var slidesToShow = 3;
                if (width <= 992 && width > 576) slidesToShow = 2;
                else if (width <= 576) slidesToShow = 1;
                
                var numPages = numSlides - slidesToShow + 1;
                if (numPages <= 1) return; // No dots needed if all slides fit
                
                var $dotsContainer = $('<ul class="slick2-dots" style="display: flex; justify-content: center; margin-top: 25px; list-style: none; padding: 0;"></ul>');
                
                for (var i = 0; i < numPages; i++) {
                    $dotsContainer.append('<li style="margin: 0 5px;" data-index="' + i + '"><button type="button" style="width: 8px; height: 8px; border-radius: 50%; background: #ccc; border: none; padding: 0; outline: none; transition: all 0.3s; cursor: pointer;"></button></li>');
                }
                
                $wrap.append($dotsContainer);
                var $dots = $dotsContainer.find('li');
                
                // Set initial active dot
                var scrollLeft = $slick.scrollLeft();
                var maxScroll = $slick[0].scrollWidth - $slick.outerWidth();
                var ratio = maxScroll > 0 ? (scrollLeft / maxScroll) : 0;
                var activeIndex = Math.round(ratio * (numPages - 1));
                
                $dots.removeClass('slick-active').find('button').css({
                    'width': '8px',
                    'border-radius': '50%',
                    'background': '#ccc'
                });
                $dots.eq(activeIndex).addClass('slick-active').find('button').css({
                    'width': '24px',
                    'border-radius': '4px',
                    'background': 'linear-gradient(90deg, #717fe0 0%, #ec38bc 100%)'
                });
                
                // Handle dots click
                $dots.off('click').on('click', function() {
                    var index = $(this).data('index');
                    $slick[0].style.scrollBehavior = 'smooth';
                    var scrollVal = (index / (numPages - 1)) * maxScroll;
                    $slick.scrollLeft(scrollVal);
                });
            }
            
            renderDots();
            
            // Re-render dots on resize (debounced)
            var resizeTimer;
            $(window).on('resize', function() {
                clearTimeout(resizeTimer);
                resizeTimer = setTimeout(renderDots, 100);
            });
            
            // Update dots on scroll
            $slick.on('scroll', function() {
                var scrollLeft = $slick.scrollLeft();
                var maxScroll = $slick[0].scrollWidth - $slick.outerWidth();
                if (maxScroll <= 0) return;
                
                var width = $(window).width();
                var slidesToShow = 3;
                if (width <= 992 && width > 576) slidesToShow = 2;
                else if (width <= 576) slidesToShow = 1;
                
                var numPages = numSlides - slidesToShow + 1;
                var ratio = scrollLeft / maxScroll;
                var activeIndex = Math.round(ratio * (numPages - 1));
                
                var $dots = $wrap.find('.slick2-dots li');
                $dots.removeClass('slick-active').find('button').css({
                    'width': '8px',
                    'border-radius': '50%',
                    'background': '#ccc'
                });
                
                $dots.eq(activeIndex).addClass('slick-active').find('button').css({
                    'width': '24px',
                    'border-radius': '4px',
                    'background': 'linear-gradient(90deg, #717fe0 0%, #ec38bc 100%)'
                });
            });
        });
    }

    // NOTE: initCheckout() and initFreeScrollSliders() are now called
    // from the primary $(document).ready block above to avoid duplication.

})(jQuery);



/* ====================================================================
   PREMIUM MAIN SHOPPING CART ENGINE & TELEMETRY
   ==================================================================== */

window.quickApplyCoupon = function(code) {
    var $input = $('input[name="coupon"]');
    if ($input.length) {
        $input.val(code);
        applyCartCouponCode(code);
    }
};

window.removeAppliedCoupon = function() {
    sessionStorage.removeItem('activeCouponCode');
    sessionStorage.removeItem('activeCouponDiscount');
    $('input[name="coupon"]').val('');
    $('#applied-coupon-tag-container').empty();
    if (typeof showToast === 'function') {
        showToast('Coupon code removed', 'info');
    }
    updateCartPageTotals();
};

function applyCartCouponCode(code) {
    var cleanCode = (code || '').trim().toUpperCase();
    if (!cleanCode) return;

    var discountPercent = 0;
    var discountFixed = 0;

    if (cleanCode === 'SAVE10') {
        discountPercent = 10;
    } else if (cleanCode === 'GANESH20') {
        discountFixed = 20;
    } else if (cleanCode === 'FREESHIP') {
        discountFixed = 0; // Handled in shipping calc
    } else if (cleanCode === 'WELCOME10') {
        discountPercent = 10;
    } else {
        if (typeof showToast === 'function') {
            showToast('Invalid coupon code', 'warning');
        } else {
            alert('Invalid coupon code');
        }
        return;
    }

    sessionStorage.setItem('activeCouponCode', cleanCode);
    sessionStorage.setItem('activeCouponDiscountPercent', discountPercent);
    sessionStorage.setItem('activeCouponDiscountFixed', discountFixed);

    var tagHtml = '<div class="applied-coupon-tag">' +
        '<span>🏷️ ' + cleanCode + ' Applied</span>' +
        '<span class="remove-coupon-btn" onclick="removeAppliedCoupon()">&times;</span>' +
        '</div>';
    $('#applied-coupon-tag-container').html(tagHtml);

    if (typeof showToast === 'function') {
        showToast('Coupon ' + cleanCode + ' applied successfully! 🎉', 'success');
    }

    updateCartPageTotals();
}

function updateFreeShippingTracker(subtotal) {
    var threshold = 100.00;
    var $box = $('#free-shipping-box');
    var $msg = $('#shipping-status-msg');
    var $percent = $('#shipping-percent-txt');
    var $bar = $('#shipping-bar-fill');

    if (!$box.length) return;

    if (subtotal >= threshold) {
        $msg.html('🎉 Congratulations! You unlocked <strong>FREE Standard Shipping</strong>!');
        $percent.text('100%');
        $bar.css('width', '100%').addClass('unlocked');
    } else {
        var needed = (threshold - subtotal).toFixed(2);
        var percent = Math.min(100, Math.round((subtotal / threshold) * 100));
        $msg.html('Add <strong>$' + needed + '</strong> more to unlock <strong>FREE Shipping</strong>!');
        $percent.text(percent + '%');
        $bar.css('width', percent + '%').removeClass('unlocked');
    }
}

// Enhance updateCartPageTotals to handle Free Shipping, Coupons, and Empty Cart
const originalUpdateCartPageTotals = window.updateCartPageTotals;
window.updateCartPageTotals = function() {
    var cartItems = JSON.parse(localStorage.getItem('ganeshCartItems')) || [];
    var $cartForm = $('#cart-form');
    
    if (cartItems.length === 0 && $cartForm.length) {
        // Render Empty Cart Glassmorphic State
        var emptyHtml = '<div class="container p-t-75 p-b-85">' +
            '<div class="empty-cart-wrapper">' +
            '  <div class="empty-cart-icon"><i class="zmdi zmdi-shopping-cart-plus"></i></div>' +
            '  <h3 class="empty-cart-title">Your Shopping Cart is Empty</h3>' +
            "  <p class=\"empty-cart-desc\">Looks like you haven't added any stylish items to your cart yet.</p>" +
            '  <a href="product.html" class="flex-c-m stext-101 cl0 size-116 bg1 bor14 hov-btn1 p-lr-15 trans-04 pointer" style="max-width: 240px; margin: 0 auto; border-radius: 30px;">' +
            '    Explore Catalog' +
            '  </a>' +
            '</div>' +
            '</div>';
        $cartForm.html(emptyHtml);
        return;
    }

    var subtotal = 0;
    cartItems.forEach(function(item) {
        var price = parseFloat((item.price || '0').replace(/[^0-9.]/g, '')) || 0;
        var qty = parseInt(item.quantity || 1, 10);
        subtotal += price * qty;
    });

    // Update Free Shipping Tracker
    updateFreeShippingTracker(subtotal);

    // Calculate Coupon Discount
    var couponCode = sessionStorage.getItem('activeCouponCode');
    var discountPercent = parseFloat(sessionStorage.getItem('activeCouponDiscountPercent')) || 0;
    var discountFixed = parseFloat(sessionStorage.getItem('activeCouponDiscountFixed')) || 0;
    
    var discountAmount = 0;
    if (discountPercent > 0) {
        discountAmount = (subtotal * discountPercent) / 100;
    } else if (discountFixed > 0) {
        discountAmount = discountFixed;
    }

    var shippingCost = (subtotal >= 100 || couponCode === 'FREESHIP') ? 0 : 10.00;
    var finalTotal = Math.max(0, subtotal - discountAmount + shippingCost);

    // Update DOM elements on shoping-cart.html
    $('.cart-summary-card .bor12:first-child .mtext-110').text('$' + subtotal.toFixed(2));
    
    // Add/Update Shipping Cost text
    var shippingTxt = shippingCost === 0 ? '<span style="color:#10b981; font-weight:600;">FREE</span>' : '$' + shippingCost.toFixed(2);
    $('.cart-summary-card .stext-111.cl6').html('Standard Shipping: ' + shippingTxt + '<br><small style="color:#888;">Free shipping on orders over $100</small>');

    // Add/Update Discount Row if coupon active
    $('.cart-summary-card .discount-row-summary').remove();
    if (discountAmount > 0) {
        var discountRowHtml = '<div class="flex-w flex-t bor12 p-tb-12 discount-row-summary" style="color: #10b981;">' +
            '<div class="size-208"><span class="stext-110">Discount (' + couponCode + '):</span></div>' +
            '<div class="size-209"><span class="mtext-110" style="color: #10b981;">-$' + discountAmount.toFixed(2) + '</span></div>' +
            '</div>';
        $('.cart-summary-card .bor12:first-child').after(discountRowHtml);
    }

    // Final Total
    $('.cart-summary-card .p-t-27 .mtext-110').text('$' + finalTotal.toFixed(2));

    // ACDL Event Telemetry
    if (window.adobeDataLayer && typeof window.adobeDataLayer.push === 'function') {
        window.adobeDataLayer.push({
            event: 'cartUpdated',
            cart: {
                totalAmount: '$' + finalTotal.toFixed(2),
                subtotalAmount: '$' + subtotal.toFixed(2),
                itemCount: cartItems.length,
                coupon: couponCode || ''
            }
        });
    }
};

$(document).ready(function() {
    // Handle Apply Coupon button click
    $(document).on('click', '.wrap-table-shopping-cart + div .hov-btn3, .js-apply-coupon', function(e) {
        e.preventDefault();
        var code = $('input[name="coupon"]').val();
        applyCartCouponCode(code);
    });

    // Check for stored coupon tag on load
    var storedCoupon = sessionStorage.getItem('activeCouponCode');
    if (storedCoupon) {
        var tagHtml = '<div class="applied-coupon-tag">' +
            '<span>🏷️ ' + storedCoupon + ' Applied</span>' +
            '<span class="remove-coupon-btn" onclick="removeAppliedCoupon()">&times;</span>' +
            '</div>';
        $('#applied-coupon-tag-container').html(tagHtml);
    }
});

    /*==================================================================
    [ FLUID MOMENTUM TRACKPAD & DRAG SCROLL FOR CAROUSELS ]*/
    function initFluidMomentumCarousels() {
        $('.wrap-slick2').each(function() {
            var $wrap = $(this);
            if (!$wrap.find('.prev-slick2').length) {
                $wrap.append('<button class="arrow-slick2 prev-slick2"><i class="fa fa-angle-left" aria-hidden="true"></i></button>');
            }
            if (!$wrap.find('.next-slick2').length) {
                $wrap.append('<button class="arrow-slick2 next-slick2"><i class="fa fa-angle-right" aria-hidden="true"></i></button>');
            }
        });

        $('.slick2, .slick4, .free-scroll-carousel').each(function() {
            var el = this;
            var isMouseDown = false;
            var startX, scrollLeft;

            // Trackpad 2-finger horizontal scroll (1:1 smooth tracking without snapping)
            el.addEventListener('wheel', function(e) {
                if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
                    e.preventDefault();
                    el.style.scrollBehavior = 'auto'; // Instantaneous 1:1 tracking
                    el.scrollLeft += e.deltaX;
                }
            }, { passive: false });

            // Mouse Drag with Grab Cursor
            el.addEventListener('mousedown', function(e) {
                isMouseDown = true;
                el.style.scrollBehavior = 'auto';
                startX = e.pageX - el.offsetLeft;
                scrollLeft = el.scrollLeft;
                el.style.cursor = 'grabbing';
            });

            el.addEventListener('mouseleave', function() {
                isMouseDown = false;
                el.style.cursor = 'grab';
            });

            el.addEventListener('mouseup', function() {
                isMouseDown = false;
                el.style.cursor = 'grab';
            });

            el.addEventListener('mousemove', function(e) {
                if (!isMouseDown) return;
                e.preventDefault();
                var x = e.pageX - el.offsetLeft;
                var walk = (x - startX) * 1.4;
                el.scrollLeft = scrollLeft - walk;
            });

            el.addEventListener('dragstart', function(e) {
                e.preventDefault();
            });

            el.style.cursor = 'grab';
        });

        // Arrow button smooth navigation
        $('.wrap-slick2').each(function() {
            var $wrap = $(this);
            var $slick = $wrap.find('.slick2');
            
            $wrap.find('.prev-slick2').off('click').on('click', function(e) {
                e.preventDefault();
                $slick[0].style.scrollBehavior = 'smooth';
                var cardWidth = $slick.find('.item-slick2').first().outerWidth() || 300;
                $slick[0].scrollLeft -= cardWidth;
            });
            
            $wrap.find('.next-slick2').off('click').on('click', function(e) {
                e.preventDefault();
                $slick[0].style.scrollBehavior = 'smooth';
                var cardWidth = $slick.find('.item-slick2').first().outerWidth() || 300;
                $slick[0].scrollLeft += cardWidth;
            });
        });
    }

    $(document).ready(function() {
        initFluidMomentumCarousels();
    });


/* ====================================================================
   10 MASTERPIECE LUXURY FEATURES - JAVASCRIPT ENGINE
   ==================================================================== */

// Shared PDP helpers. Every PDP also contains a quick-view modal with its own .js-name-detail /
// .js-addcart-detail, so always scope reads to the real product section.
function gsIsPDP() {
    return $('.sec-product-detail .js-addcart-detail').length > 0;
}
function gsCleanPrice(text) {
    var m = String(text || '').match(/\$\s?[\d,]+(\.\d+)?/);
    return m ? m[0].replace(/\s/g, '') : String(text || '').trim();
}
function gsPdpName() {
    return $('.sec-product-detail .js-name-detail').first().text().trim();
}
function gsPdpPrice() {
    return gsCleanPrice($('.sec-product-detail .mtext-106').first().text());
}

// Native free-scroll arrows for dynamically rendered .slick2 rows
function gsBindScrollerArrows($wrap) {
    var $track = $wrap.find('.slick2').first();
    var step = function(dir) {
        var card = $track.children('.item-slick2').first().outerWidth() || 300;
        $track[0].scrollBy({ left: dir * card, behavior: 'smooth' });
    };
    $wrap.find('.prev-slick2').off('click').on('click', function(e) { e.preventDefault(); step(-1); });
    $wrap.find('.next-slick2').off('click').on('click', function(e) { e.preventDefault(); step(1); });
}

// Feature 1: Sticky PDP Floating Buy Bar
function initStickyPDPBar() {
    if (!gsIsPDP()) return;
    var $addCartBtn = $('.sec-product-detail .js-addcart-detail').first();

    var pName = gsPdpName() || 'Product';
    var pPrice = gsPdpPrice();
    var pImg = $('.sec-product-detail .wrap-pic-w img').first().attr('src') || 'images/product-01.jpg';

    var inCart = $addCartBtn.hasClass('is-in-bag');
    var barHtml = '<div class="sticky-pdp-bar" id="sticky-pdp-bar" role="region" aria-label="Quick purchase">' +
        '<div class="sticky-pdp-left">' +
        '  <img src="' + pImg + '" class="sticky-pdp-thumb" alt="">' +
        '  <button type="button" class="sticky-pdp-meta js-sticky-options" aria-label="Review size and colour">' +
        '    <span class="sticky-pdp-title">' + pName + '</span>' +
        '    <span class="sticky-pdp-price">' + pPrice + '</span>' +
        '    <span class="sticky-pdp-choice" aria-live="polite"></span>' +
        '  </button>' +
        '</div>' +
        '<div class="sticky-pdp-right">' +
        '  <button type="button" class="sticky-pdp-btn sticky-pdp-btn--ghost js-sticky-buy-now">Buy Now</button>' +
        '  <button type="button" class="sticky-pdp-btn js-sticky-add-cart">' + (inCart ? 'Go to Cart' : 'Add to Cart') + '</button>' +
        '</div>' +
        '</div>';

    $('body').append(barHtml);

    var $bar = $('#sticky-pdp-bar');
    var $selects = $('.sec-product-detail select.js-select2');
    var isChosen = function(sel) { return sel.value && sel.value !== 'Choose an option'; };
    var optionLabel = function(sel) {
        var row = $(sel).closest('.premium-option-row, .flex-w');
        var text = (row.find('.premium-option-label').clone().children().remove().end().text() || row.find('.size-203').text() || '').trim();
        return text ? text.charAt(0).toUpperCase() + text.slice(1).toLowerCase() : 'option';
    };

    // "M ? Grey" once chosen, otherwise a prompt for the first missing option
    var updateChoice = function() {
        var missing = $selects.filter(function() { return !isChosen(this); }).first();
        var chosen = $selects.filter(function() { return isChosen(this); }).map(function() {
            return $(this).find('option:selected').text().replace(/^size\s*/i, '').trim();
        }).get();
        $bar.find('.sticky-pdp-choice')
            .toggleClass('is-missing', !!missing.length)
            .text(missing.length ? 'Choose a ' + optionLabel(missing[0]).toLowerCase() : chosen.join(' \u00b7 '));
    };
    $selects.on('change.gssticky', updateChoice);
    updateChoice();

    // Bring the first unanswered option into view and highlight it
    var revealMissingOption = function() {
        var missing = $selects.filter(function() { return !isChosen(this); }).first();
        if (!missing.length) return false;
        var $row = missing.closest('.premium-option-row');
        if (!$row.length) $row = missing.closest('.flex-w');
        var $target = $row.find('.premium-swatch-container').first();
        $row[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
        $row.removeClass('gs-option-attention');
        void $row[0].offsetWidth;
        $row.addClass('gs-option-attention');
        $target.addClass('premium-swatch-error');
        setTimeout(function() {
            $row.removeClass('gs-option-attention');
            $target.removeClass('premium-swatch-error');
            var first = $target.find('.size-pill-item, .color-swatch-item').first()[0];
            if (first) first.focus({ preventScroll: true });
        }, 900);
        return true;
    };

    // Also handle jumps from below to above the viewport, which an intersection-only observer misses.
    var pendingBarUpdate = false;
    var updateBar = function() {
        pendingBarUpdate = false;
        $bar.toggleClass('visible', $addCartBtn[0].getBoundingClientRect().bottom <= 0);
    };
    $(window).on('scroll resize', function() {
        if (pendingBarUpdate) return;
        pendingBarUpdate = true;
        requestAnimationFrame(updateBar);
    });
    updateBar();

    $(document).off('click', '.js-sticky-options').on('click', '.js-sticky-options', function() {
        if (!revealMissingOption()) {
            $('.sec-product-detail .premium-option-row, .sec-product-detail .p-t-33').first()[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    });

    $(document).off('click', '.js-sticky-add-cart').on('click', '.js-sticky-add-cart', function() {
        var $mainBtn = $addCartBtn;
        if ($mainBtn.hasClass('is-in-bag')) {
            window.location.href = 'shoping-cart.html';
            return;
        }
        if (revealMissingOption()) return;
        $mainBtn.trigger('click');
    });

    $(document).off('click', '.js-sticky-buy-now').on('click', '.js-sticky-buy-now', function() {
        if (revealMissingOption()) return;
        gsAddThenCheckout($addCartBtn);
    });
}

// Feature 2: Flying Thumbnail Animation
window.flyProductImageToCart = function($imgElement) {
    if (!$imgElement || !$imgElement.length) return;

    var $cartIcon = $('.js-show-cart').first();
    if (!$cartIcon.length) return;

    var imgPos = $imgElement.offset();
    var cartPos = $cartIcon.offset();

    var $clone = $imgElement.clone()
        .addClass('flying-product-thumb')
        .css({
            top: imgPos.top,
            left: imgPos.left,
            width: $imgElement.width(),
            height: $imgElement.height(),
            opacity: 0.9
        })
        .appendTo('body');

    setTimeout(function() {
        $clone.css({
            top: cartPos.top + 5,
            left: cartPos.left + 5,
            width: 25,
            height: 25,
            opacity: 0.2,
            transform: 'scale(0.2) rotate(360deg)'
        });
    }, 20);

    setTimeout(function() {
        $clone.remove();
        $cartIcon.addClass('pulse-highlight');
        setTimeout(function() { $cartIcon.removeClass('pulse-highlight'); }, 400);
    }, 850);
};

// Feature 3: One-Click Buy Now Button Integration
function initBuyNowButton() {
    $(document).off('click', '.js-buy-now').on('click', '.js-buy-now', function(e) {
        e.preventDefault();
        var $btn = $(this);
        var $parentPDP = $btn.closest('.p-r-50, .p-r-0-lg, .modal-content');

        if ($parentPDP.length) {
            var $addCartBtn = $parentPDP.find('.js-addcart-detail');
            if ($addCartBtn.length) {
                gsAddThenCheckout($addCartBtn);
                return;
            }
        }
        window.location.href = 'checkout.html';
    });
}

// Adds the PDP item (if needed) and goes to checkout only once it is really in the bag.
// The validated add-to-cart saves after a short spinner, so poll briefly instead of guessing a delay.
function gsAddThenCheckout($addCartBtn) {
    var before = localStorage.getItem('cartItems');
    if (!$addCartBtn.hasClass('is-in-bag')) $addCartBtn.trigger('click');
    var waited = 0;
    (function check() {
        if ($addCartBtn.hasClass('is-in-bag') || localStorage.getItem('cartItems') !== before) {
            window.location.href = 'checkout.html';
            return;
        }
        // A missing size/colour is highlighted on the page; stay so the shopper can pick it
        if ($('.premium-swatch-error').length || waited >= 2500) return;
        waited += 150;
        setTimeout(check, 150);
    })();
}

// Feature 4: Size Guide Modal & Converter
function initSizeGuideModal() {
    if (!$('.wrap-num-product').length) return;

    var sizeGuideHtml = '<div class="size-guide-modal-box modal-dialog-centered" id="size-guide-modal-content">' +
        '<h2>Size Guide & Measurement Chart</h2>' +
        '<p style="color:#666; font-size:13px; margin-bottom:15px;">Use our measurement guide to find your perfect fit.</p>' +
        '<div class="size-unit-toggle">' +
        '  <button class="size-unit-btn active" data-unit="in">Inches (IN)</button>' +
        '  <button class="size-unit-btn" data-unit="cm">Centimeters (CM)</button>' +
        '</div>' +
        '<table class="size-table" id="size-guide-table">' +
        '  <thead><tr><th>Size</th><th>Chest</th><th>Waist</th><th>Hip</th></tr></thead>' +
        '  <tbody>' +
        '    <tr><td>S</td><td class="s-chest">34-36"</td><td class="s-waist">28-30"</td><td class="s-hip">35-37"</td></tr>' +
        '    <tr><td>M</td><td class="m-chest">38-40"</td><td class="m-waist">32-34"</td><td class="m-hip">39-41"</td></tr>' +
        '    <tr><td>L</td><td class="l-chest">42-44"</td><td class="l-waist">36-38"</td><td class="l-hip">43-45"</td></tr>' +
        '    <tr><td>XL</td><td class="xl-chest">46-48"</td><td class="xl-waist">40-42"</td><td class="xl-hip">47-49"</td></tr>' +
        '  </tbody>' +
        '</table>' +
        '</div>';

    // Insert trigger button next to size label if not already present
    var $sizeContainer = $('.p-b-10:contains("Size"), .p-b-10:contains("SIZE")');
    if (!$sizeContainer.find('.js-open-size-guide').length) {
        $sizeContainer.append('<span class="size-guide-trigger js-open-size-guide">📏 Size Guide</span>');
    }

    $(document).off('click', '.js-open-size-guide').on('click', '.js-open-size-guide', function() {
        if (typeof swal === 'function') {
            swal({
                title: "📏 Size Guide & Fit Chart",
                text: 'Small (34-36") | Medium (38-40") | Large (42-44") | XL (46-48")\\n\\nFits true to size. For an oversized fit, order 1 size up.',
                icon: "info"
            });
        }
    });
}

// Feature 5: Recently Viewed Products Drawer
function initRecentlyViewedTracker() {
    if (!gsIsPDP()) return;
    var pName = gsPdpName();
    if (!pName) return;

    var pPrice = gsPdpPrice();
    var pImg = $('.sec-product-detail .wrap-pic-w img').first().attr('src') || 'images/product-01.jpg';
    var pUrl = window.location.pathname.split('/').pop() || window.location.href;

    var recentList = [];
    try {
        recentList = JSON.parse(localStorage.getItem('ganeshRecentlyViewed')) || [];
    } catch(e) {
        recentList = [];
    }

    // Repair entries saved by older builds (doubled names, badge text in price), then de-dupe
    recentList = recentList.map(function(item) {
        var name = String(item.name || '').split('\n')[0].trim();
        var half = name.length / 2;
        if (name.length % 2 === 0 && name.slice(0, half) === name.slice(half)) name = name.slice(0, half);
        return { name: name, price: gsCleanPrice(item.price), img: item.img, url: item.url };
    }).filter(function(item) { return item.name && item.name !== pName; });

    // Prepend current product
    recentList.unshift({ name: pName, price: pPrice, img: pImg, url: pUrl });

    // Keep top 6 items
    if (recentList.length > 6) recentList = recentList.slice(0, 6);

    localStorage.setItem('ganeshRecentlyViewed', JSON.stringify(recentList));
}

function renderRecentlyViewedRibbon() {
    var recentList = [];
    try {
        recentList = JSON.parse(localStorage.getItem('ganeshRecentlyViewed')) || [];
    } catch(e) {
        recentList = [];
    }
    if (recentList.length < 2) return;

    var $container = $('#recently-viewed-ribbon');
    if (!$container.length) return;

    // The current product is already on screen; show the others
    var currentName = gsPdpName();
    recentList = recentList.filter(function(item) { return item.name !== currentName; });
    if (!recentList.length) return;

    var itemsHtml = '';
    recentList.forEach(function(item) {
        itemsHtml += '<div class="item-slick2 p-l-15 p-r-15 p-t-15 p-b-15">' +
            '<div class="block2">' +
            '  <div class="block2-pic hov-img0">' +
            '    <a href="' + item.url + '"><img src="' + item.img + '" alt="' + String(item.name).replace(/"/g, '&quot;') + '" loading="lazy"></a>' +
            '    <a href="#" class="block2-btn flex-c-m stext-103 cl2 size-102 bg0 bor2 hov-btn1 p-lr-15 trans-04 js-show-modal1">Quick View</a>' +
            '  </div>' +
            '  <div class="block2-txt flex-w flex-t p-t-14">' +
            '    <div class="block2-txt-child1 flex-col-l">' +
            '      <a href="' + item.url + '" class="stext-104 cl4 hov-cl1 trans-04 js-name-b2 p-b-6">' + item.name + '</a>' +
            '      <span class="stext-105 cl3">' + item.price + '</span>' +
            '    </div>' +
            '    <div class="block2-txt-child2 flex-r p-t-3">' +
            '      <a href="#" class="btn-addwish-b2 dis-block pos-relative js-addwish-b2" aria-label="Add ' + String(item.name).replace(/"/g, '&quot;') + ' to wishlist">' +
            '        <img class="icon-heart1 dis-block trans-04" src="images/icons/icon-heart-01.png" alt="">' +
            '        <img class="icon-heart2 dis-block trans-04 ab-t-l" src="images/icons/icon-heart-02.png" alt="">' +
            '      </a>' +
            '    </div>' +
            '  </div>' +
            '</div>' +
            '</div>';
    });

    var ribbonHtml = '<div class="recently-viewed-container">' +
        '<div class="container">' +
        '  <div class="recently-viewed-title p-b-45"><h3 class="ltext-106 cl5 txt-center">Recently Viewed</h3></div>' +
        '  <div class="wrap-slick2"><div class="slick2" id="recently-slick-instance">' + itemsHtml + '</div>' +
        '    <button class="arrow-slick2 prev-slick2" aria-label="Previous"><i class="fa fa-angle-left" aria-hidden="true"></i></button>' +
        '    <button class="arrow-slick2 next-slick2" aria-label="Next"><i class="fa fa-angle-right" aria-hidden="true"></i></button>' +
        '  </div>' +
        '</div>' +
        '</div>';

    $container.html(ribbonHtml);
    // .slick2 rows are native free-scroll carousels site-wide; initialising Slick here collapsed the cards
    gsBindScrollerArrows($container.find('.wrap-slick2'));
}

// Feature 7: Delivery Estimate (made-up stock and viewer counts are intentionally not shown)

function initPDPExtras() {
    var $priceContainer = $('.mtext-106').first();
    if (!$priceContainer.length) return;

    if (!$('.delivery-estimate-box').length) {
        var today = new Date();
        var minDate = new Date(today);
        minDate.setDate(today.getDate() + 3);
        var maxDate = new Date(today);
        maxDate.setDate(today.getDate() + 5);
        
        var options = { weekday: 'short', month: 'short', day: 'numeric' };
        var estStr = minDate.toLocaleDateString('en-US', options) + ' - ' + maxDate.toLocaleDateString('en-US', options);
        
        var deliveryHtml = '<div class="delivery-estimate-box">' +
            '<i class="zmdi zmdi-truck"></i> Estimated Delivery: <strong>' + estStr + '</strong>' +
            '</div>';
        $('.p-t-33').before(deliveryHtml);
    }
}

// Feature: Dynamic Related Products
function initDynamicRelatedProducts() {
    var $relateSection = $('.sec-relate-product .container');
    if (!$relateSection.length) return;
    
    var currentName = gsPdpName();
    
    var catalog = (typeof GANESH_STORE_CATALOG !== 'undefined') ? GANESH_STORE_CATALOG : [];
    var current = catalog.filter(function(item) {
        return item.name.toLowerCase() === currentName.toLowerCase();
    })[0];
    var others = catalog.filter(function(item) { return item !== current; });

    // Same category first, then new arrivals and sale picks, then everything else
    var score = function(item) {
        var s = 0;
        if (current && item.tag === current.tag) s += 4;
        if (item.isNew) s += 2;
        if (item.was) s += 1;
        return s;
    };
    var related = others.map(function(item, i) { return { item: item, i: i }; })
        .sort(function(x, y) { return score(y.item) - score(x.item) || x.i - y.i; })
        .slice(0, 8)
        .map(function(x) {
            var item = x.item;
            return {
                name: item.name,
                url: item.url,
                img: item.img,
                price: item.was ? '<span class="gs-price-line"><span class="stext-105 cl3">' + item.price + '</span><span class="old-price">' + item.was + '</span></span>' : '<span class="stext-105 cl3">' + item.price + '</span>',
                badge: item.was ? ' label-sale" data-label="Sale' : (item.isNew ? ' label-new" data-label="New' : '')
            };
        });

    var itemsHtml = '';
    related.forEach(function(item) {
        itemsHtml += '<div class="item-slick2 p-l-15 p-r-15 p-t-15 p-b-15">' +
            '<div class="block2">' +
            '  <div class="block2-pic hov-img0' + item.badge + '">' +
            '    <a href="' + item.url + '"><img src="' + item.img + '" alt="' + item.name + '" loading="lazy"></a>' +
            '    <a href="#" class="block2-btn flex-c-m stext-103 cl2 size-102 bg0 bor2 hov-btn1 p-lr-15 trans-04 js-show-modal1">Quick View</a>' +
            '  </div>' +
            '  <div class="block2-txt flex-w flex-t p-t-14">' +
            '    <div class="block2-txt-child1 flex-col-l">' +
            '      <a href="' + item.url + '" class="stext-104 cl4 hov-cl1 trans-04 js-name-b2 p-b-6">' + item.name + '</a>' +
            '      ' + item.price +
            '    </div>' +
            '    <div class="block2-txt-child2 flex-r p-t-3">' +
            '      <a href="#" class="btn-addwish-b2 dis-block pos-relative js-addwish-b2" aria-label="Add ' + String(item.name).replace(/"/g, '&quot;') + ' to wishlist">' +
            '        <img class="icon-heart1 dis-block trans-04" src="images/icons/icon-heart-01.png" alt="">' +
            '        <img class="icon-heart2 dis-block trans-04 ab-t-l" src="images/icons/icon-heart-02.png" alt="">' +
            '      </a>' +
            '    </div>' +
            '  </div>' +
            '</div>' +
            '</div>';
    });

    var premiumHtml = '<div class="p-b-45"><h3 class="ltext-106 cl5 txt-center">You may also like</h3></div>' +
        '<div class="wrap-slick2"><div class="slick2" id="related-slick-instance">' + itemsHtml + '</div>' +
        '  <button class="arrow-slick2 prev-slick2" aria-label="Previous"><i class="fa fa-angle-left" aria-hidden="true"></i></button>' +
        '  <button class="arrow-slick2 next-slick2" aria-label="Next"><i class="fa fa-angle-right" aria-hidden="true"></i></button>' +
        '</div>';
        
    $relateSection.html(premiumHtml);
    gsBindScrollerArrows($relateSection.find('.wrap-slick2'));
}
// Feature 8: Scroll Progress Ring & Back-to-Top Button
function initScrollProgressRing() {
    var progressBtnHtml = '<div class="scroll-progress-btn" id="scroll-progress-btn">' +
        '<svg class="scroll-progress-svg" viewBox="0 0 50 50">' +
        '  <circle class="scroll-progress-circle" cx="25" cy="25" r="23"></circle>' +
        '</svg>' +
        '<i class="zmdi zmdi-chevron-up"></i>' +
        '</div>';

    $('body').append(progressBtnHtml);

    var $btn = $('#scroll-progress-btn');
    var $circle = $('.scroll-progress-circle');
    var maxDash = 145;

    $('.btn-back-to-top').remove(); // Remove old template back-to-top button

    $(window).on('scroll', function() {
        var scrollTop = $(window).scrollTop();
        var docHeight = $(document).height() - $(window).height();
        var progress = scrollTop / docHeight;
        var dashoffset = maxDash - (progress * maxDash);

        $circle.css('stroke-dashoffset', dashoffset);

        if (scrollTop > 300) {
            $btn.addClass('visible');
        } else {
            $btn.removeClass('visible');
        }
    });

    $btn.on('click', function() {
        $('html, body').animate({ scrollTop: 0 }, 500);
    });
}

// Hook into Add to Cart for Flying Animation
$(document).off('click', '.js-addcart-detail, .js-addwish-b2').on('click', '.js-addcart-detail, .js-addwish-b2', function() {
    var $img = $(this).closest('.block2, .wrap-pic-w, .modal-content').find('img').first();
    if ($img.length && typeof window.flyProductImageToCart === 'function') {
        window.flyProductImageToCart($img);
    }
});

$(document).ready(function() {
    initStickyPDPBar();
    initBuyNowButton();
    initSizeGuideModal();
    initRecentlyViewedTracker();
    renderRecentlyViewedRibbon();
    initPDPExtras();
    initDynamicRelatedProducts();
    initScrollProgressRing();
});



/*==================================================================
[ LUXURY FEATURES BATCH 2 - COMPLETE MASTER SUITE ]*/

// Master Store Catalog for instant global search across all pages
var GANESH_STORE_CATALOG = [
    { id: '1', sku: 'GS001', name: 'Essential Cotton Crew Tee', price: '$16.64', category: 'Women', tag: '.women', img: 'images/product-01.jpg', url: 'p-Esprit-Ruffle-Shirt.html', colors: ['white','black'], sizes: ['S','M','L','XL'], tags: ['fashion'], short: "An everyday essential in soft combed-cotton jersey with a relaxed fit and a clean crew neckline." },
    { id: '2', sku: 'GS002', name: 'Tailored Poplin Shirt', price: '$35.31', category: 'Women', tag: '.women', img: 'images/product-02.jpg', url: 'p-Herschel-supply.html', colors: ['white','blue'], sizes: ['S','M','L','XL'], tags: ['fashion'], short: "A crisp tailored shirt in stretch cotton poplin with a sharp point collar and three-quarter sleeves." },
    { id: '3', sku: 'GS003', name: 'Gingham Short-Sleeve Shirt', price: '$25.50', category: 'Men', tag: '.men', img: 'images/product-03.jpg', url: 'p-Only-Check-Trouser.html', colors: ['blue','white'], sizes: ['S','M','L','XL'], tags: ['fashion'], short: "Lightweight cotton in a fresh blue gingham check, cut for an easy modern fit." },
    { id: '4', sku: 'GS004', name: 'Classic Trench Coat', price: '$75.00', was: '$93.75', category: 'Women', tag: '.women', img: 'images/product-04.jpg', url: 'p-Classic-Trench-Coat.html', colors: ['green','black'], sizes: ['S','M','L','XL'], tags: ['fashion','crafts'], short: "A belted trench in water-resistant cotton twill, finished with a plush faux-fur collar." },
    { id: '5', sku: 'GS005', name: 'Washed Denim Overshirt', price: '$34.75', category: 'Women', tag: '.women', img: 'images/product-05.jpg', url: 'p-Front-Pocket-Jumper.html', colors: ['grey','black'], sizes: ['S','M','L','XL'], tags: ['denim','streetstyle'], short: "A washed denim overshirt with twin chest pockets and a relaxed, oversized fit." },
    { id: '6', sku: 'GS006', name: 'Vintage Inspired Classic', price: '$93.20', was: '$116.50', category: 'Watches', tag: '.watches', img: 'images/product-06.jpg', url: 'p-Vintage-Inspired-Classic.html', colors: ['black'], sizes: ['One Size'], tags: ['lifestyle'], short: "A matte-black minimalist watch with rose-gold hands and a smooth leather strap." },
    { id: '7', sku: 'GS007', name: 'Houndstooth Tailored Blazer', price: '$52.66', category: 'Women', tag: '.women', img: 'images/product-07.jpg', url: 'p-Shirt-in-Stretch-Cotton.html', colors: ['grey','black'], sizes: ['S','M','L','XL'], tags: ['crafts','fashion'], short: "Sharp single-button tailoring in a soft houndstooth weave with flap pockets." },
    { id: '8', sku: 'GS008', name: 'Cactus Print Tee', price: '$18.96', category: 'Women', tag: '.women', img: 'images/product-08.jpg', url: 'p-Pieces-Metallic-Printed.html', colors: ['white'], sizes: ['S','M','L','XL'], tags: ['crafts','fashion'], short: "A soft white cotton tee with a playful hand-drawn cactus print." },
    { id: '9', sku: 'GS009', name: 'Converse All Star Hi Plimsolls', price: '$75.00', category: 'Shoes', tag: '.shoes', img: 'images/product-09.jpg', url: 'p-Converse-All-Star-Hi-Plimsolls.html', colors: ['black','white'], sizes: ['6','7','8','9','10'], tags: ['streetstyle'], short: "The iconic canvas high-top with a vulcanised rubber sole and contrast toe cap." },
    { id: '10', sku: 'GS010', name: 'Fitted Crop Tee', price: '$25.85', category: 'Women', tag: '.women', img: 'images/product-10.jpg', url: 'p-Femme-T-Shirt-In-Stripe.html', colors: ['black','white'], sizes: ['S','M','L','XL'], tags: ['streetstyle','fashion'], short: "A fitted cropped tee in stretch cotton with neat cap sleeves." },
    { id: '11', sku: 'GS011', name: 'Sky Gingham Oxford Shirt', price: '$63.16', was: '$78.95', category: 'Men', tag: '.men', img: 'images/product-11.jpg', url: 'p-Herschel-supply-men.html', colors: ['blue','white'], sizes: ['S','M','L','XL'], tags: ['fashion'], short: "A slim long-sleeve shirt in a soft sky-blue gingham check." },
    { id: '12', sku: 'GS012', name: 'Full-Grain Leather Belt', price: '$63.15', category: 'Men', tag: '.men', img: 'images/product-12.jpg', url: 'p-Herschel-supply-watch.html', colors: ['brown','black'], sizes: ['One Size'], tags: ['lifestyle','crafts'], short: "Rich brown full-grain leather with a brushed silver-tone buckle." },
    { id: '13', sku: 'GS013', name: 'Rolled-Sleeve Scoop Tee', price: '$18.49', category: 'Women', tag: '.women', img: 'images/product-13.jpg', url: 'p-T-Shirt-with-Sleeve.html', colors: ['white','grey'], sizes: ['S','M','L','XL'], tags: ['fashion'], short: "A relaxed scoop-neck tee with rolled sleeves in soft cotton jersey." },
    { id: '14', sku: 'GS014', name: 'Rose Embroidered Crop Top', price: '$54.79', was: '$68.49', category: 'Women', tag: '.women', img: 'images/product-14.jpg', url: 'p-Pretty-Little-Thing.html', colors: ['black'], sizes: ['S','M','L','XL'], tags: ['crafts','streetstyle'], short: "A boxy cropped tee with a cut-out V-neck and an embroidered rose patch." },
    { id: '15', sku: 'GS015', name: 'Mini Silver Mesh Watch', price: '$86.85', category: 'Watches', tag: '.watches', img: 'images/product-15.jpg', url: 'p-Mini-Silver-Mesh-Watch.html', colors: ['black','grey'], sizes: ['One Size'], tags: ['lifestyle'], short: "An all-black minimalist watch on an adjustable Milanese mesh strap." },
    { id: '16', sku: 'GS016', name: 'Drapey Scoop-Neck Tee', price: '$29.64', category: 'Women', tag: '.women', img: 'images/product-16.jpg', url: 'p-Square-Neck-Back.html', colors: ['grey','black'], sizes: ['S','M','L','XL'], tags: ['fashion'], short: "A drapey scoop-neck tee in a soft cotton-modal blend, made for easy days." },
    { id: '17', sku: 'GS017', name: 'Roll-Top Canvas Backpack', price: '$68.00', isNew: true, category: 'Bags', tag: '.bag', img: 'images/product-68.jpg', url: 'p-Roll-Top-Canvas-Backpack.html', colors: ['grey','black'], sizes: ['One Size'], tags: ['lifestyle','streetstyle'], short: "A roll-top backpack in waxed cotton canvas with leather buckle straps and a padded laptop sleeve." },
    { id: '18', sku: 'GS018', name: 'Olive City Backpack', price: '$54.50', isNew: true, category: 'Bags', tag: '.bag', img: 'images/product-69.jpg', url: 'p-Olive-City-Backpack.html', colors: ['green','black'], sizes: ['One Size'], tags: ['lifestyle'], short: "A lightweight everyday backpack in smooth olive neoprene with gold-tone hardware." },
    { id: '19', sku: 'GS019', name: 'Leather Platform Ankle Boots', price: '$89.00', isNew: true, category: 'Shoes', tag: '.shoes', img: 'images/product-70.jpg', url: 'p-Leather-Platform-Ankle-Boots.html', colors: ['black'], sizes: ['5','6','7','8','9'], tags: ['streetstyle'], short: "Smooth black leather ankle boots on a chunky platform sole with side zips." },
    { id: '20', sku: 'GS020', name: 'Windowpane Wool Blazer', price: '$98.00', isNew: true, category: 'Men', tag: '.men', img: 'images/product-71.jpg', url: 'p-Windowpane-Wool-Blazer.html', colors: ['grey','black'], sizes: ['S','M','L','XL'], tags: ['crafts','fashion'], short: "A charcoal windowpane-check blazer in a soft wool blend with notch lapels." },
    { id: '21', sku: 'GS021', name: 'Sherpa-Lined Denim Jacket', price: '$84.00', isNew: true, category: 'Men', tag: '.men', img: 'images/product-72.jpg', url: 'p-Sherpa-Lined-Denim-Jacket.html', colors: ['blue'], sizes: ['S','M','L','XL'], tags: ['denim','streetstyle'], short: "A classic trucker jacket in mid-wash denim, fully lined with warm sherpa fleece." },
    { id: '22', sku: 'GS022', name: 'Olive Relaxed Linen Shirt', price: '$48.00', isNew: true, category: 'Women', tag: '.women', img: 'images/product-73.jpg', url: 'p-Olive-Relaxed-Linen-Shirt.html', colors: ['green'], sizes: ['S','M','L','XL'], tags: ['fashion','lifestyle'], short: "A breezy relaxed-fit shirt in washed olive linen with a chest pocket and roll-up sleeves." },
    { id: '23', sku: 'GS023', name: 'Chocolate Leather Crossbody Bag', price: '$78.00', isNew: true, category: 'Bags', tag: '.bag', img: 'images/product-74.jpg', url: 'p-Chocolate-Leather-Crossbody-Bag.html', colors: ['brown'], sizes: ['One Size'], tags: ['fashion','lifestyle'], short: "A structured chocolate-brown crossbody bag with a flap closure, brass-tone hardware and an adjustable strap." },
    { id: '24', sku: 'GS024', name: 'Black Slouch Shoulder Bag', price: '$88.00', isNew: true, category: 'Bags', tag: '.bag', img: 'images/product-75.jpg', url: 'p-Black-Slouch-Shoulder-Bag.html', colors: ['black'], sizes: ['One Size'], tags: ['fashion','lifestyle'], short: "A soft pebbled-look shoulder bag with a curved silhouette and comfortable everyday strap." },
    { id: '25', sku: 'GS025', name: 'Olive Canvas Everyday Tote', price: '$58.00', isNew: true, category: 'Bags', tag: '.bag', img: 'images/product-76.jpg', url: 'p-Olive-Canvas-Everyday-Tote.html', colors: ['green'], sizes: ['One Size'], tags: ['fashion','crafts'], short: "A roomy olive canvas tote with brown leather handles, reinforced stitching and useful side pockets." },
    { id: '26', sku: 'GS026', name: 'Cream Suede Panel Sneakers', price: '$68.00', isNew: true, category: 'Shoes', tag: '.shoes', img: 'images/product-77.jpg', url: 'p-Cream-Suede-Panel-Sneakers.html', colors: ['white'], sizes: ['5','6','7','8','9','10'], tags: ['fashion','streetstyle'], short: "Low-profile cream sneakers with soft grey suede panels and classic gum soles." },
    { id: '27', sku: 'GS027', name: 'Brown Classic Penny Loafers', price: '$84.00', isNew: true, category: 'Shoes', tag: '.shoes', img: 'images/product-78.jpg', url: 'p-Brown-Classic-Penny-Loafers.html', colors: ['brown'], sizes: ['5','6','7','8','9','10'], tags: ['fashion','lifestyle'], short: "Polished brown penny loafers with moc-toe stitching and a timeless slip-on shape." },
    { id: '28', sku: 'GS028', name: 'Black Leather Ankle Boots', price: '$112.00', isNew: true, category: 'Shoes', tag: '.shoes', img: 'images/product-79.jpg', url: 'p-Black-Leather-Ankle-Boots.html', colors: ['black'], sizes: ['5','6','7','8','9','10'], tags: ['fashion','streetstyle'], short: "Minimal black ankle boots with a comfortable block heel and refined leather finish." },
    { id: '29', sku: 'GS029', name: 'Silver Minimal Leather Watch', price: '$92.00', isNew: true, category: 'Watches', tag: '.watches', img: 'images/product-80.jpg', url: 'p-Silver-Minimal-Leather-Watch.html', colors: ['black','white'], sizes: ['One Size'], tags: ['fashion','lifestyle'], short: "An understated silver-tone watch with a clean white dial and black leather strap." },
    { id: '30', sku: 'GS030', name: 'Gold Forest Dial Watch', price: '$118.00', isNew: true, category: 'Watches', tag: '.watches', img: 'images/product-81.jpg', url: 'p-Gold-Forest-Dial-Watch.html', colors: ['green'], sizes: ['One Size'], tags: ['fashion','lifestyle'], short: "A refined gold-tone bracelet watch with a deep forest-green dial and slim markers." },
    { id: '31', sku: 'GS031', name: 'Slate Blue Utility Overshirt', price: '$64.00', isNew: true, category: 'Men', tag: '.men', img: 'images/product-82.jpg', url: 'p-Slate-Blue-Utility-Overshirt.html', colors: ['blue'], sizes: ['S','M','L','XL'], tags: ['fashion','streetstyle'], short: "A relaxed slate-blue cotton overshirt with twin flap pockets and roll-up sleeves." },
    { id: '32', sku: 'GS032', name: 'Ivory Textured Knit Cardigan', price: '$72.00', isNew: true, category: 'Women', tag: '.women', img: 'images/product-83.jpg', url: 'p-Ivory-Textured-Knit-Cardigan.html', colors: ['white'], sizes: ['S','M','L','XL'], tags: ['fashion','lifestyle'], short: "A soft ivory V-neck cardigan with textured knit, natural-look buttons and an easy relaxed fit." },
    { id: '33', sku: 'GS033', name: 'Ecru Merino Crewneck Sweater', price: '$78.00', isNew: true, category: 'Men', tag: '.men', img: 'images/product-84.jpg', url: 'p-Ecru-Merino-Crewneck-Sweater.html', colors: ['white'], sizes: ['S','M','L','XL'], tags: ['fashion','lifestyle'], short: "A soft ecru crewneck in extra-fine merino with a tone-on-tone embroidered crown." },
    { id: '34', sku: 'GS034', name: 'Charcoal Pleated Wool Trousers', price: '$86.00', isNew: true, category: 'Men', tag: '.men', img: 'images/product-85.jpg', url: 'p-Charcoal-Pleated-Wool-Trousers.html', colors: ['grey'], sizes: ['S','M','L','XL'], tags: ['fashion'], short: "Relaxed charcoal trousers in soft wool-blend flannel with a single front pleat." },
    { id: '35', sku: 'GS035', name: 'Indigo Straight-Leg Selvedge Jeans', price: '$92.00', isNew: true, category: 'Men', tag: '.men', img: 'images/product-86.jpg', url: 'p-Indigo-Straight-Leg-Selvedge-Jeans.html', colors: ['blue'], sizes: ['S','M','L','XL'], tags: ['denim','streetstyle'], short: "Rigid indigo selvedge jeans with a straight leg and clean cuffed hem." },
    { id: '36', sku: 'GS036', name: 'Camel Belted Wool Coat', price: '$138.00', isNew: true, category: 'Women', tag: '.women', img: 'images/product-87.jpg', url: 'p-Camel-Belted-Wool-Coat.html', colors: ['brown'], sizes: ['S','M','L','XL'], tags: ['fashion'], short: "A camel wrap coat in a soft wool-cashmere blend with a tie belt and notch lapels." },
    { id: '37', sku: 'GS037', name: 'Black Satin Midi Slip Skirt', price: '$62.00', isNew: true, category: 'Women', tag: '.women', img: 'images/product-88.jpg', url: 'p-Black-Satin-Midi-Slip-Skirt.html', colors: ['black'], sizes: ['S','M','L','XL'], tags: ['fashion'], short: "A fluid black satin slip skirt cut on the bias for an easy midi drape." },
    { id: '38', sku: 'GS038', name: 'Sky Blue Poplin Shirt Dress', price: '$76.00', isNew: true, category: 'Women', tag: '.women', img: 'images/product-89.jpg', url: 'p-Sky-Blue-Poplin-Shirt-Dress.html', colors: ['blue'], sizes: ['S','M','L','XL'], tags: ['fashion','lifestyle'], short: "A crisp sky-blue poplin shirt dress with a tie waist and roll-up sleeves." },
    { id: '39', sku: 'GS039', name: 'Tan Leather Weekender Duffel', price: '$148.00', isNew: true, category: 'Bags', tag: '.bag', img: 'images/product-90.jpg', url: 'p-Tan-Leather-Weekender-Duffel.html', colors: ['brown'], sizes: ['One Size'], tags: ['lifestyle'], short: "A spacious tan leather weekender with rolled handles and a detachable shoulder strap." },
    { id: '40', sku: 'GS040', name: 'Grey Nylon Sling Bag', price: '$46.00', isNew: true, category: 'Bags', tag: '.bag', img: 'images/product-91.jpg', url: 'p-Grey-Nylon-Sling-Bag.html', colors: ['grey','black'], sizes: ['One Size'], tags: ['streetstyle'], short: "A compact grey sling bag in water-repellent nylon with quick-access zip pockets." },
    { id: '41', sku: 'GS041', name: 'Black Leather Derby Shoes', price: '$96.00', isNew: true, category: 'Shoes', tag: '.shoes', img: 'images/product-92.jpg', url: 'p-Black-Leather-Derby-Shoes.html', colors: ['black'], sizes: ['6','7','8','9','10'], tags: ['fashion'], short: "Classic black derby shoes in polished calf leather with a sleek rounded toe." },
    { id: '42', sku: 'GS042', name: 'Black Steel Chronograph Watch', price: '$126.00', isNew: true, category: 'Watches', tag: '.watches', img: 'images/product-94.jpg', url: 'p-Black-Steel-Chronograph-Watch.html', colors: ['black'], sizes: ['One Size'], tags: ['fashion'], short: "A bold black steel chronograph with a matte dial and a small crown at twelve." },
    { id: '43', sku: 'GS043', name: 'Two-Tone Petite Bracelet Watch', price: '$104.00', isNew: true, category: 'Watches', tag: '.watches', img: 'images/product-95.jpg', url: 'p-Two-Tone-Petite-Bracelet-Watch.html', colors: ['grey'], sizes: ['One Size'], tags: ['fashion','lifestyle'], short: "A petite two-tone bracelet watch with a soft grey dial and a gold crown at twelve." },
    { id: '44', sku: 'GS044', name: 'Tortoiseshell Round Sunglasses', price: '$64.00', isNew: true, category: 'Accessories', tag: '.accessories', img: 'images/product-96.jpg', url: 'p-Tortoiseshell-Round-Sunglasses.html', colors: ['brown','black'], sizes: ['One Size'], tags: ['fashion','lifestyle'], short: "Round tortoiseshell frames with dark UV-protective lenses and a discreet gold crown on the temple." },
    { id: '45', sku: 'GS045', name: 'Black Leather Bifold Wallet', price: '$48.00', isNew: true, category: 'Accessories', tag: '.accessories', img: 'images/product-97.jpg', url: 'p-Black-Leather-Bifold-Wallet.html', colors: ['black','brown'], sizes: ['One Size'], tags: ['lifestyle'], short: "A compact black leather bifold with neatly stitched card slots and a debossed crown seal." },
    { id: '46', sku: 'GS046', name: 'Camel Wool Blend Scarf', price: '$42.00', isNew: true, category: 'Accessories', tag: '.accessories', img: 'images/product-98.jpg', url: 'p-Camel-Wool-Blend-Scarf.html', colors: ['brown','grey'], sizes: ['One Size'], tags: ['fashion','lifestyle'], short: "A soft camel scarf in a warm wool blend with a generous drape and fringed ends." },
    { id: '47', sku: 'GS047', name: 'Navy Cotton Baseball Cap', price: '$32.00', isNew: true, category: 'Accessories', tag: '.accessories', img: 'images/product-99.jpg', url: 'p-Navy-Cotton-Baseball-Cap.html', colors: ['blue','black'], sizes: ['One Size'], tags: ['streetstyle','lifestyle'], short: "A classic six-panel navy cap with a curved brim and a small embroidered white crown." },
    { id: '48', sku: 'GS048', name: 'Charcoal Ribbed Wool Beanie', price: '$28.00', isNew: true, category: 'Accessories', tag: '.accessories', img: 'images/product-100.jpg', url: 'p-Charcoal-Ribbed-Wool-Beanie.html', colors: ['grey','black'], sizes: ['One Size'], tags: ['streetstyle','lifestyle'], short: "A warm charcoal ribbed beanie in a soft wool blend with a fold-over cuff." },
    { id: '49', sku: 'GS049', name: 'Gold Chunky Hoop Earrings', price: '$56.00', isNew: true, category: 'Jewellery', tag: '.jewellery', img: 'images/product-101.jpg', url: 'p-Gold-Chunky-Hoop-Earrings.html', colors: ['gold'], sizes: ['One Size'], tags: ['fashion'], short: "Polished chunky gold-tone hoops with a sculptural rounded profile." },
    { id: '50', sku: 'GS050', name: 'Silver Curb Chain Bracelet', price: '$68.00', isNew: true, category: 'Jewellery', tag: '.jewellery', img: 'images/product-102.jpg', url: 'p-Silver-Curb-Chain-Bracelet.html', colors: ['silver'], sizes: ['One Size'], tags: ['fashion'], short: "A bold polished silver-tone curb chain bracelet with a secure box clasp." },
    { id: '51', sku: 'GS051', name: 'Gold Signet Ring', price: '$74.00', isNew: true, category: 'Jewellery', tag: '.jewellery', img: 'images/product-103.jpg', url: 'p-Gold-Signet-Ring.html', colors: ['gold'], sizes: ['6','7','8','9'], tags: ['fashion','crafts'], short: "A substantial gold-tone signet ring with a smooth polished oval face." },
    { id: '52', sku: 'GS052', name: 'Noir Oud Eau de Parfum 50 ml', price: '$95.00', isNew: true, category: 'Fragrance', tag: '.fragrance', img: 'images/product-104.jpg', url: 'p-Noir-Oud-Eau-de-Parfum-50-ml.html', colors: ['black'], sizes: ['50 ml'], tags: ['lifestyle'], short: "A deep, warm eau de parfum of oud, amber and smoked woods in a black glass bottle." },
    { id: '53', sku: 'GS053', name: 'Blanc Neroli Eau de Parfum 50 ml', price: '$88.00', isNew: true, category: 'Fragrance', tag: '.fragrance', img: 'images/product-105.jpg', url: 'p-Blanc-Neroli-Eau-de-Parfum-50-ml.html', colors: ['white'], sizes: ['50 ml'], tags: ['lifestyle'], short: "A fresh, luminous eau de parfum of neroli, bergamot and white musk in frosted ivory glass." }
];

// Feature 1: Smart Live Search Overlay Engine
// Shared empty state: message, CTA, category shortcuts and a few real products to keep shoppers moving
function gsEmptyStateHtml(opts) {
    opts = opts || {};
    var esc = function(v) { return String(v == null ? '' : v).replace(/[&<>"]/g, function(c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var html = '<div class="gs-empty' + (opts.compact ? ' gs-empty--compact' : '') + '" role="status">' +
        '<span class="gs-empty-icon" aria-hidden="true"><i class="zmdi ' + esc(opts.icon || 'zmdi-shopping-basket') + '"></i></span>' +
        '<h3 class="gs-empty-title">' + esc(opts.title) + '</h3>' +
        (opts.text ? '<p class="gs-empty-text">' + esc(opts.text) + '</p>' : '') +
        '<a class="gs-empty-cta" href="' + esc((opts.cta && opts.cta.href) || 'product.html') + '">' + esc((opts.cta && opts.cta.label) || 'Start shopping') + ' <i class="zmdi zmdi-arrow-right" aria-hidden="true"></i></a>';
    if (!opts.compact) {
        var cats = [['Women', 'women'], ['Men', 'men'], ['Bags', 'bag'], ['Shoes', 'shoes'], ['Watches', 'watches'], ['Sale', 'sale']];
        html += '<nav class="gs-empty-cats" aria-label="Shop by category">' + cats.map(function(c) {
            return '<a href="product.html?category=' + c[1] + '">' + c[0] + '</a>';
        }).join('') + '</nav>';
    }
    var picks = (typeof GANESH_STORE_CATALOG !== 'undefined' ? GANESH_STORE_CATALOG : []).filter(function(p) {
        return (opts.exclude || []).indexOf(p.name) === -1;
    }).sort(function(a, b) {
        return (b.isNew ? 2 : b.was ? 1 : 0) - (a.isNew ? 2 : a.was ? 1 : 0);
    }).slice(0, opts.compact ? 2 : 4);
    if (picks.length) {
        html += '<div class="gs-empty-picks"><p class="gs-empty-picks-title">' + esc(opts.picksTitle || 'New in this week') + '</p><div class="gs-empty-grid">' +
            picks.map(function(p) {
                return '<a class="gs-empty-item" href="' + esc(p.url) + '">' +
                    '<span class="gs-empty-thumb"><img src="' + esc(p.img) + '" alt="' + esc(p.name) + '" loading="lazy"></span>' +
                    '<span class="gs-empty-name">' + esc(p.name) + '</span>' +
                    '<span class="gs-empty-price">' + esc(p.price) + (p.was ? ' <s>' + esc(p.was) + '</s>' : '') + '</span></a>';
            }).join('') + '</div></div>';
    }
    return html + '</div>';
}

// Feature 1: Smart Live Search Overlay Engine
function initSmartLiveSearch() {
    var overlayHtml = '<div class="luxury-search-overlay" id="luxurySearchOverlay">' +
        '  <div class="luxury-search-close" id="luxurySearchClose" title="Close Search (Esc)"><i class="zmdi zmdi-close"></i></div>' +
        '  <div class="luxury-search-input-wrap">' +
        '    <i class="zmdi zmdi-search luxury-search-input-icon"></i>' +
        '    <input type="text" class="luxury-search-input" id="luxurySearchInput" placeholder="Search for luxury items, watches, shirts..." autocomplete="off">' +
        '    <i class="zmdi zmdi-close-circle luxury-search-clear" id="luxurySearchClear" title="Clear input"></i>' +
        '  </div>' +
        '  <div class="luxury-trending-searches" id="luxuryTrendingSearches">' +
        '    <div class="luxury-trending-title"><i class="zmdi zmdi-trending-up"></i> Trending Now</div>' +
        '    <div class="luxury-trending-pill" data-search="Trench Coat">Trench Coat</div>' +
        '    <div class="luxury-trending-pill" data-search="Watch">Luxury Watches</div>' +
        '    <div class="luxury-trending-pill" data-search="Shirt">Cotton Shirts</div>' +
        '    <div class="luxury-trending-pill" data-search="Shoes">Sneakers & Shoes</div>' +
        '    <div class="luxury-trending-pill" data-search="Backpack">Backpacks</div>' +
        '    <div class="luxury-trending-pill" data-search="Denim">Denim</div>' +
        '  </div>' +
        '  <div class="luxury-search-results-wrap" id="luxurySearchResultsWrap" style="display: none;">' +
        '    <div class="luxury-search-results-header">' +
        '      <span class="luxury-search-count" id="luxurySearchCount">Found 0 products</span>' +
        '      <a href="product.html" class="luxury-search-view-all" id="luxurySearchViewAll">View Full Catalog &rarr;</a>' +
        '    </div>' +
        '    <div class="luxury-search-grid" id="luxurySearchGrid"></div>' +
        '  </div>' +
        '  <div class="luxury-search-empty" id="luxurySearchEmpty" style="display: none;"></div>' +
        '</div>';
    
    if (!$('#luxurySearchOverlay').length) {
        $('body').append(overlayHtml);
    }

    var $overlay = $('#luxurySearchOverlay');
    var $input = $('#luxurySearchInput');
    var $clearBtn = $('#luxurySearchClear');
    var $trending = $('#luxuryTrendingSearches');
    var $resultsWrap = $('#luxurySearchResultsWrap');
    var $resultsGrid = $('#luxurySearchGrid');
    var $resultsCount = $('#luxurySearchCount');
    var $viewAllBtn = $('#luxurySearchViewAll');
    var $empty = $('#luxurySearchEmpty');

    // Function to render search results in real time
    function executeLiveSearch(query) {
        var cleanQ = (query || '').trim().toLowerCase();

        if (!cleanQ) {
            $clearBtn.hide();
            $trending.fadeIn(200);
            $resultsWrap.hide();
            $empty.hide();
            return;
        }

        $clearBtn.show();
        $trending.hide();

        // Intelligent typo tolerance & fuzzy matching
        function isMatch(name, cat, q) {
            name = (name || '').toLowerCase();
            cat = (cat || '').toLowerCase();
            if (name.indexOf(q) > -1 || cat.indexOf(q) > -1) return true;
            
            var qTokens = q.split(/\s+/).filter(Boolean);
            if (qTokens.length > 1) {
                var allFound = qTokens.every(function(tok) {
                    return name.indexOf(tok) > -1 || cat.indexOf(tok) > -1;
                });
                if (allFound) return true;
            }
            
            if (q.length >= 3) {
                var pIdx = 0;
                for (var i = 0; i < name.length && pIdx < q.length; i++) {
                    if (name[i] === q[pIdx]) pIdx++;
                }
                if (pIdx === q.length) return true;
            }
            return false;
        }

        var matches = GANESH_STORE_CATALOG.filter(function(item) {
            return isMatch(item.name, item.category, cleanQ);
        });

        if (matches.length > 0) {
            $empty.hide();
            $resultsCount.text('Found ' + matches.length + (matches.length === 1 ? ' product' : ' products'));
            $viewAllBtn.attr('href', 'product.html?search=' + encodeURIComponent(cleanQ));
            
            var gridHtml = '';
            matches.forEach(function(p) {
                gridHtml += '<a href="' + p.url + '" class="luxury-search-card">' +
                    '  <div class="luxury-search-card-thumb-wrap">' +
                    '    <img src="' + p.img + '" alt="' + p.name + '" class="luxury-search-card-thumb">' +
                    '  </div>' +
                    '  <div class="luxury-search-card-body">' +
                    '    <span class="luxury-search-card-cat">' + p.category + '</span>' +
                    '    <h5 class="luxury-search-card-name">' + p.name + '</h5>' +
                    '    <span class="luxury-search-card-price">' + p.price + '</span>' +
                    '  </div>' +
                    '</a>';
            });
            
            $resultsGrid.html(gridHtml);
            $resultsWrap.fadeIn(200);
        } else {
            $resultsWrap.hide();
            $empty.html(gsEmptyStateHtml({
                icon: 'zmdi-search-for',
                title: 'No results for \u201c' + query.trim() + '\u201d',
                text: 'Check the spelling, or try one of the popular searches above.',
                cta: { href: 'product.html', label: 'Browse all products' },
                picksTitle: 'You might like'
            })).fadeIn(200);
            $trending.show();
        }

        // ACDL Standard Telemetry Push
        if (window.trackACDLSearch) {
            window.trackACDLSearch(cleanQ, matches.length, 'All');
        } else if (window.adobeDataLayer && typeof window.adobeDataLayer.push === 'function') {
            window.adobeDataLayer.push({
                event: 'searchInitiated',
                search: {
                    keyword: cleanQ,
                    resultsCount: matches.length,
                    categoryFilter: 'All',
                    timestamp: Date.now()
                }
            });
        }
    }

    var searchDebounceTimer = null;

    // Real-time input listener with debouncing
    $input.on('input', function() {
        var query = $(this).val();
        clearTimeout(searchDebounceTimer);
        searchDebounceTimer = setTimeout(function() {
            executeLiveSearch(query);
        }, 150);
    });

    // Enter key redirects to product.html?search=...
    $input.on('keydown', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            var q = $(this).val().trim();
            if (q) {
                window.location.href = 'product.html?search=' + encodeURIComponent(q);
            }
        }
    });

    // Intercept original search modal triggers across all pages
    $(document).off('click', '.js-show-modal-search').on('click', '.js-show-modal-search', function(e) {
        e.preventDefault();
        e.stopPropagation();
        $overlay.addClass('active');
        $('body').css('overflow', 'hidden');
        setTimeout(function() {
            $input.focus();
        }, 300);
    });

    // Close button click
    $(document).on('click', '#luxurySearchClose', function() {
        $overlay.removeClass('active');
        $('body').css('overflow', '');
        $input.val('');
        executeLiveSearch('');
    });

    // Clear button click
    $(document).on('click', '#luxurySearchClear', function() {
        $input.val('').focus();
        executeLiveSearch('');
    });

    // Close on ESC
    $(document).on('keydown', function(e) {
        if (e.key === 'Escape' && $overlay.hasClass('active')) {
            $overlay.removeClass('active');
            $('body').css('overflow', '');
        }
    });

    // Trending pill click
    $(document).on('click', '.luxury-trending-pill', function() {
        var term = $(this).attr('data-search') || $(this).text();
        $input.val(term).focus();
        executeLiveSearch(term);
    });
}

// Feature 2: Category Filter Counts with Live Isotope Synchronization
function initCategoryFilterCounts() {
    function updateCounts() {
        $('.filter-tope-group button').each(function() {
            var $btn = $(this);
            var filter = $btn.attr('data-filter');
            var count = 0;

            if (filter === '*') {
                var $items = $('.isotope-item');
                count = $items.length > 0 ? $items.length : GANESH_STORE_CATALOG.length;
            } else if (filter) {
                var $matches = $(filter);
                if ($matches.length > 0) {
                    count = $matches.length;
                } else {
                    // Fallback to catalog count
                    var cleanTag = filter.replace('.', '').toLowerCase();
                    count = GANESH_STORE_CATALOG.filter(function(item) {
                        return item.tag.toLowerCase() === filter.toLowerCase() ||
                               item.category.toLowerCase() === cleanTag;
                    }).length;
                }
            }

            $btn.find('.filter-count').remove();
            if (count > 0) {
                $btn.append('<span class="filter-count"> (' + count + ')</span>');
            }
        });
    }

    updateCounts();

    // Re-verify counts after dynamic image/isotope layout settling
    setTimeout(updateCounts, 600);
}

// Feature 3: Tactile Haptic Ripples on Quantity Controls & Buttons
function initTactileRipples() {
    $('.btn-num-product-down, .btn-num-product-up').addClass('luxury-ripple-btn');
    
    $(document).off('mousedown', '.luxury-ripple-btn').on('mousedown', '.luxury-ripple-btn', function(e) {
        var $btn = $(this);
        var offset = $btn.offset();
        var x = e.pageX - offset.left;
        var y = e.pageY - offset.top;
        
        var $ripple = $('<span class="luxury-ripple-effect"></span>');
        var d = Math.max($btn.outerWidth(), $btn.outerHeight()) * 1.5;
        $ripple.css({
            top: y + 'px',
            left: x + 'px',
            width: d + 'px',
            height: d + 'px',
            marginTop: -(d / 2) + 'px',
            marginLeft: -(d / 2) + 'px'
        });
        
        $btn.append($ripple);
        
        setTimeout(function() {
            $ripple.remove();
        }, 600);
    });
}

// Feature 4: Quantity Value Bump Animation
function initQuantityValueBump() {
    $(document).on('click', '.btn-num-product-down, .btn-num-product-up', function() {
        var $input = $(this).siblings('.num-product');
        if ($input.length) {
            $input.removeClass('value-bump');
            void $input[0].offsetWidth; // Force reflow
            $input.addClass('value-bump');
            setTimeout(function() {
                $input.removeClass('value-bump');
            }, 350);
        }
    });
}

// Feature 5: Free Shipping Progress Bar Updates ($100 Threshold)
window.updateFreeShippingProgressBar = function() {
    var cartItems = [];
    try {
        cartItems = JSON.parse(localStorage.getItem('cartItems')) || 
                    JSON.parse(localStorage.getItem('ganeshCartItems')) || 
                    JSON.parse(localStorage.getItem('cart')) || [];
    } catch (e) {
        cartItems = [];
    }

    var subtotal = 0;
    cartItems.forEach(function(item) {
        var priceNum = parseFloat(String(item.price || '0').replace(/[^0-9.]/g, '')) || 0;
        var qty = parseInt(item.quantity || 1, 10);
        subtotal += priceNum * qty;
    });

    var threshold = 100; // Free shipping at $100
    var percent = Math.min(100, Math.max(0, (subtotal / threshold) * 100));
    var remaining = (threshold - subtotal).toFixed(2);

    var $progressContainers = $('.shipping-progress-container');

    // The cart page already renders its own bar (#free-shipping-box); don't inject a second one.
    if (!$progressContainers.length && !$('#free-shipping-box').length) {
        var $targetCartPage = $('.table-shopping-cart').closest('.col-lg-10, .col-lg-8, .wrap-table-shopping-cart').first();
        if ($targetCartPage.length && !$('#cart-page-shipping-progress').length) {
            $targetCartPage.prepend('<div id="cart-page-shipping-progress" class="shipping-progress-container"></div>');
            $progressContainers = $('#cart-page-shipping-progress');
        }
    }

    if ($progressContainers.length) {
        $progressContainers.each(function() {
            var $c = $(this);
            if (subtotal >= threshold) {
                $c.addClass('unlocked').html(
                    '<div class="shipping-progress-text">' +
                    '  <span><i class="zmdi zmdi-truck m-r-6"></i> <strong>Congratulations!</strong> You unlocked <strong>FREE Shipping!</strong></span>' +
                    '  <span>100%</span>' +
                    '</div>' +
                    '<div class="shipping-progress-bar-bg">' +
                    '  <div class="shipping-progress-bar-fill" style="width: 100%;"></div>' +
                    '</div>'
                );
            } else {
                $c.removeClass('unlocked').html(
                    '<div class="shipping-progress-text">' +
                    '  <span>Add <strong>$' + remaining + '</strong> more for <strong>FREE Shipping!</strong></span>' +
                    '  <span>' + Math.round(percent) + '%</span>' +
                    '</div>' +
                    '<div class="shipping-progress-bar-bg">' +
                    '  <div class="shipping-progress-bar-fill" style="width: ' + percent + '%;"></div>' +
                    '</div>'
                );
            }
        });
    }
};

// Feature 6: Notification Badge Pulse on Updates
function initBadgePulseObserver() {
    $(document).on('cartUpdated wishlistUpdated', function() {
        var $badges = $('.icon-header-noti');
        $badges.addClass('badge-pulse');
        setTimeout(function() {
            $badges.removeClass('badge-pulse');
        }, 450);

        if (typeof window.updateFreeShippingProgressBar === 'function') {
            window.updateFreeShippingProgressBar();
        }
    });
}

// Feature 7: Universal Product Review & Rating Aggregation System
function initUniversalReviewSystem() {
    var $reviewForm = $('#reviews form, .tab-pane#reviews form');
    if (!$reviewForm.length) return;

    var productName = $('.js-name-detail').text().trim() || $('h4.mtext-105').text().trim() || document.title.split('-')[0].trim();

    // Populate existing reviews on load
    if (window.BackendService && productName) {
        window.BackendService.reviews.getProductReviews(productName).then(function(reviews) {
            if (reviews && reviews.length > 0) {
                $('a[href="#reviews"]').text('Reviews (' + reviews.length + ')');
            }
        });
    }

    $reviewForm.on('submit', function(e) {
        e.preventDefault();
        var $form = $(this);
        var rating = $form.find('input[name="rating"]').val() || $form.find('.wrap-rating .zmdi-star').length || 5;
        var comment = $form.find('textarea[name="review"], #review').val().trim();
        var name = $form.find('input[name="name"], #name').val().trim() || 'Valued Client';
        var email = $form.find('input[name="email"], #email').val().trim() || 'customer@ganeshstore.com';

        if (!comment) {
            if (typeof showPremiumToast === 'function') {
                showPremiumToast('Please write a short review before submitting.', 'error');
            } else {
                alert('Please write a short review before submitting.');
            }
            return;
        }

        var reviewData = {
            name: name,
            reviewer_name: name,
            email: email,
            rating: parseInt(rating, 10) || 5,
            comment: comment,
            verified_purchase: true
        };

        if (window.BackendService) {
            window.BackendService.reviews.addReview(productName, reviewData).then(function(newRev) {
                var starsHtml = '';
                for (var s = 1; s <= 5; s++) {
                    starsHtml += s <= newRev.rating ? '<i class="zmdi zmdi-star"></i> ' : '<i class="zmdi zmdi-star-outline"></i> ';
                }

                var reviewCardHtml = 
                    '<div class="flex-w flex-t p-b-35" style="animation: fadeIn 0.4s ease; border-bottom: 1px solid #f0f0f0; margin-bottom: 25px;">' +
                    '  <div class="wrap-pic-s size-109 bor0 of-hidden m-r-18 m-t-6" style="background:#717fe0; color:#fff; border-radius:50%; width:44px; height:44px; display:flex; align-items:center; justify-content:center; font-weight:bold; font-size:16px;">' +
                    '    ' + (name.substring(0, 2).toUpperCase()) +
                    '  </div>' +
                    '  <div class="size-207">' +
                    '    <div class="flex-w flex-sb-m p-b-10">' +
                    '      <span class="mtext-107 cl2 p-r-20">' + name + ' <span style="font-size:11px; background:#e8f5e9; color:#2e7d32; padding:2px 8px; border-radius:12px; font-weight:700; margin-left:6px;"><i class="zmdi zmdi-check-circle"></i> Verified Buyer</span></span>' +
                    '      <span class="fs-18 cl11" style="color: #f5a623;">' + starsHtml + '</span>' +
                    '    </div>' +
                    '    <p class="stext-102 cl6">' + comment + '</p>' +
                    '  </div>' +
                    '</div>';

                var $revContainer = $form.closest('.p-b-30');
                if ($revContainer.find('.flex-w.flex-t').length > 0) {
                    $revContainer.find('.flex-w.flex-t').first().before(reviewCardHtml);
                } else {
                    $form.before(reviewCardHtml);
                }

                $form.find('textarea, input[type="text"], input[type="email"]').val('');
                $form.find('.wrap-rating i').removeClass('zmdi-star').addClass('zmdi-star-outline');

                if (typeof showPremiumToast === 'function') {
                    showPremiumToast('Thank you! Your verified review has been published. ✨', 'success');
                } else {
                    alert('Thank you! Your verified review has been published. ✨');
                }

                window.BackendService.reviews.getProductReviews(productName).then(function(allRevs) {
                    $('a[href="#reviews"]').text('Reviews (' + allRevs.length + ')');
                });
            });
        }
    });
}

// Feature 8: Universal Footer Newsletter Engine
function initUniversalNewsletterSystem() {
    $('footer form, #signin-newsletter-form').off('submit').on('submit', function(e) {
        e.preventDefault();
        var $form = $(this);
        var $input = $form.find('input[type="email"], input[name="email"], input[type="text"]');
        var email = $input.val().trim();

        if (!email || email.indexOf('@') === -1) {
            if (typeof showPremiumToast === 'function') {
                showPremiumToast('Please enter a valid email address.', 'error');
            } else {
                alert('Please enter a valid email address.');
            }
            return;
        }

        if (window.BackendService) {
            window.BackendService.newsletter.subscribe(email, 'footer').then(function(res) {
                $input.val('');
                if (typeof showPremiumToast === 'function') {
                    showPremiumToast(res.message, 'success');
                } else {
                    alert(res.message);
                }
            }).catch(function(err) {
                if (typeof showPremiumToast === 'function') {
                    showPremiumToast(err.message, 'error');
                } else {
                    alert(err.message);
                }
            });
        }
    });
}

// Feature 9: Universal Contact Messages Engine
function initUniversalContactSystem() {
    $('.how-bor2 form, #contact-form, form[action*="contact"]').on('submit', function(e) {
        e.preventDefault();
        var $form = $(this);
        var email = $form.find('input[name="email"], input[type="email"]').val().trim();
        var msg = $form.find('textarea[name="msg"], textarea[name="message"], textarea').val().trim();
        var name = $form.find('input[name="name"]').val() ? $form.find('input[name="name"]').val().trim() : (email ? email.split('@')[0] : 'Guest');

        if (!email || !msg) {
            if (typeof showPremiumToast === 'function') {
                showPremiumToast('Please provide your email and message.', 'error');
            } else {
                alert('Please provide your email and message.');
            }
            return;
        }

        if (window.BackendService) {
            window.BackendService.contact.sendMessage({
                name: name,
                email: email,
                message: msg
            }).then(function(res) {
                $form.find('input, textarea').val('');
                if (typeof showPremiumToast === 'function') {
                    showPremiumToast(res.message, 'success');
                } else {
                    alert(res.message);
                }
            }).catch(function(err) {
                if (typeof showPremiumToast === 'function') {
                    showPremiumToast(err.message, 'error');
                } else {
                    alert(err.message);
                }
            });
        }
    });
}

// Initialize Batch 2 & Enhanced Luxury Features on Document Ready
$(document).ready(function() {
    initSmartLiveSearch();
    initCategoryFilterCounts();
    initTactileRipples();
    initQuantityValueBump();
    initBadgePulseObserver();
    initUniversalReviewSystem();
    initUniversalNewsletterSystem();
    initUniversalContactSystem();

    // Add dashboard-load, policy-card-load, and change-retirement-age-link section after Our Blogs on home page after 4 seconds
    if ($('.section-slide').length > 0) {
        setTimeout(function() {
            if ($('.dashboard-load').length === 0) {
                $('.sec-blog').after(
                    '<section class="dashboard-load policy-card-load change-retirement-age-link">' +
                    '<a href="javascript:void(0)" class="change-retirement-age-link" style="display:none;">Change retirement age</a>' +
                    '</section>'
                );
            }
        }, 4000);
    }

    // Add empty div with forecast-pension-link and forcast-pension-button classes on blog page after 5 seconds
    var isBlogPage = window.location.pathname.toLowerCase().indexOf('blog') !== -1 ||
                     document.title.toLowerCase().indexOf('blog') !== -1 ||
                     $('h2:contains("Blog"), h1:contains("Blog")').length > 0;

    if (isBlogPage) {
        setTimeout(function() {
            if ($('.forecast-pension-link').length === 0 && $('.forcast-pension-button').length === 0) {
                var $target = $('.p-r-45').length > 0
                    ? $('.p-r-45')
                    : ($('.bg0 .container').length > 0 ? $('.bg0 .container') : $('body'));
                $target.prepend('<div class="forecast-pension-link forcast-pension-button forecast-pension-button"></div>');
            }
        }, 5000);
    }

    if (typeof window.updateFreeShippingProgressBar === 'function') {
        window.updateFreeShippingProgressBar();
    }
});



