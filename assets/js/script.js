/* ============================================
   SCRIPT PRINCIPAL
   ============================================
   Funcionalidades gerais do site
   ============================================ */

// Aguarda o DOM estar completamente carregado
document.addEventListener('DOMContentLoaded', function() {

    const whatsappLinks = document.querySelectorAll('.whatsapp');

    whatsappLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const numero = this.dataset.numero;
            const mensagem = this.dataset.mensagem;

            const url = criarLinkWhatsApp(numero, mensagem);

            window.open(url);
        });
    });
    
    // ========================================
    // SMOOTH SCROLL para links internos
    // ========================================
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Ignora links vazios ou só com #
            if (href === '#' || href === '') return;
            
            e.preventDefault();
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    
    // ========================================
    // HEADER SCROLL (adiciona sombra ao rolar)
    // ========================================
    const header = document.querySelector('.header');
    
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                header.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.4)';
            } else {
                header.style.boxShadow = 'none';
            }
        });
    }
    
    
    // ========================================
    // ANIMAÇÃO DE ENTRADA (fade in ao rolar)
    // ========================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Aplica animação aos cards de benefícios
    const benefitCards = document.querySelectorAll('.benefit-card');
    benefitCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
    
    // Aplica animação aos steps
    const steps = document.querySelectorAll('.step');
    steps.forEach((step, index) => {
        step.style.opacity = '0';
        step.style.transform = 'translateY(30px)';
        step.style.transition = `all 0.6s ease ${index * 0.2}s`;
        observer.observe(step);
    });
    
    // Aplica animação aos cards de modelo
    const modeloCards = document.querySelectorAll('.modelo-card');
    modeloCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
    
    
    console.log('✅ SuaWebPage carregado com sucesso!');
});


/* ============================================
   FUNÇÕES UTILITÁRIAS
   ============================================ */

// Formata preço em Real
function formatarPreco(valor) {
    return valor.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

// Valida email
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Cria link do WhatsApp
function criarLinkWhatsApp(numero, mensagem) {
    const numeroLimpo = numero.replace(/\D/g, '');
    const mensagemEncoded = encodeURIComponent(mensagem);
    return `https://wa.me/${numeroLimpo}?text=${mensagemEncoded}`;
}
