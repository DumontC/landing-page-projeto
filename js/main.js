/**
 * ==========================================
 * INTERAÇÕES PRINCIPAIS - PYR TECH
 * ==========================================
 * Arquivo responsável por animações, scroll
 * e interações gerais da página
 */

$(document).ready(function() {
    
    // ==================== SCROLL SUAVE ====================
    $('.btn-saiba-mais').on('click', function() {
        $('html, body').animate({
            scrollTop: $('#sobre').offset().top - 80
        }, 1000);
    });
    
    $('.nav-link').on('click', function(e) {
        e.preventDefault();
        const target = $(this).attr('href');
        
        $('html, body').animate({
            scrollTop: $(target).offset().top - 80
        }, 800);
        
        // Fechar menu mobile
        $('.navbar-collapse').collapse('hide');
    });
    
    // ==================== NAVBAR SCROLL EFFECT ====================
    $(window).on('scroll', function() {
        if ($(this).scrollTop() > 50) {
            $('.navbar').addClass('scrolled');
        } else {
            $('.navbar').removeClass('scrolled');
        }
    });
    
    // ==================== TOGGLE DE DETALHES DOS CARDS ====================
    $('.toggle-details').on('click', function() {
        const targetId = $(this).data('target');
        const detailBox = $('#' + targetId);
        const icon = $(this).find('i');
        
        // Fechar outros detalhes abertos
        $('.detail-box').not(detailBox).slideUp(400);
        $('.toggle-details').not(this).each(function() {
            $(this).html('Ver Detalhes <i class="fas fa-chevron-down"></i>');
        });
        
        // Toggle do detalhe atual
        detailBox.slideToggle(400);
        
        if (detailBox.is(':visible')) {
            $(this).html('Ocultar <i class="fas fa-chevron-up"></i>');
        } else {
            $(this).html('Ver Detalhes <i class="fas fa-chevron-down"></i>');
        }
    });
    
    // ==================== ANIMAÇÕES DE ENTRADA ====================
    $('.animate-title').hide().fadeIn(1200);
    $('.animate-subtitle').hide().delay(400).fadeIn(1200);
    $('.btn-saiba-mais').hide().delay(800).fadeIn(1200);
    
    // ==================== LAZY LOADING DE IMAGENS ====================
    $('img').each(function() {
        $(this).attr('loading', 'lazy');
    });
    
    // ==================== PREVENÇÃO DE ENVIO DUPLO ====================
    $('#formContato').on('submit', function() {
        $(this).find('button[type="submit"]').prop('disabled', true);
        setTimeout(() => {
            $(this).find('button[type="submit"]').prop('disabled', false);
        }, 3000);
    });
    
    // ==================== CONSOLE LOG PERSONALIZADO ====================
    console.log('%c🔥 PYR TECH - Landing Page', 'color: #ff4500; font-size: 20px; font-weight: bold;');
    console.log('%cDesenvolvido com ❤️ e tecnologia de ponta', 'color: #666; font-size: 12px;');
    
});