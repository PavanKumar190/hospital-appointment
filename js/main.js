// navbar function
$(document).ready(function(){

    $('.fa-bars').click(function(){
        $(this).toggleClass('fa-bars fa-times');
        $('.navbar').toggleClass('nav-toggle');

    });
    $(window).on('scroll load', function(){
        $('.fa-bars').removeClass('fa-bars fa-times');
        $('navbar').removeClass('nav-toggle');

        if($(window).scrollTop()>30){
            $('header').addClass('header-active');
        }else{
            $('header').removeClass('header-active');
        }
    });
});
