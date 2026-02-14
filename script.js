// 1. Loader
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    
    // Aguarda 1.5 segundos exibindo a logo antes de sumir
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500); // Tempo da transição CSS
    }, 1500);
});

// 2. Menu Mobile
const btn = document.getElementById('mobile-menu-btn');
const menu = document.getElementById('mobile-menu');

btn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
});

// 3. Animação ao Rolar (Intersection Observer)
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target); // Anima apenas uma vez
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in-section').forEach(section => {
    observer.observe(section);
});

// 4. Integração Formulário -> WhatsApp
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const checkin = document.getElementById('checkin').value;
    const checkout = document.getElementById('checkout').value;
    const guests = document.getElementById('guests').value;
    
    // Formata a data para o padrão brasileiro
    const formatDate = (dateStr) => {
        if(!dateStr) return '';
        const [year, month, day] = dateStr.split('-');
        return `${day}/${month}/${year}`;
    };

    const message = `Olá! Me chamo *${name}*.%0A%0AGostaria de fazer uma reserva no Sítio Triunfo:%0A📅 Check-in: ${formatDate(checkin)}%0A📅 Check-out: ${formatDate(checkout)}%0A👥 Pessoas: ${guests}%0A%0AAguardando confirmação!`;
    
    const whatsappNumber = "5511999999999"; // Substitua pelo número real
    
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
});

// 5. Inicialização do Swiper (Carrossel)
var swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    breakpoints: {
        640: {
            slidesPerView: 1,
            spaceBetween: 20,
        },
        768: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        1024: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
    },
});

// 6. Inicialização do GLightbox
const lightbox = GLightbox({
    loop: true,
    touchNavigation: true,
    selector: '.glightbox',
    zoomable: true
});