document.addEventListener('DOMContentLoaded', () => {
    // 1. Manejo del Preloader o Animación Inicial
    const preloader = document.getElementById('preloader');
    
    // Forzamos un tiempo de espera de 1.8 segundos para la animación
    setTimeout(() => {
        if (preloader) {
            preloader.classList.add('hide');
        }
        document.body.classList.remove('loading');
    }, 1800);

    // 2. Control del Menú de Navegación en Scroll
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }, { passive: true });

    // 3. Scroll Suave para los links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Restar el offset del header
                const offsetTop = targetElement.offsetTop - 80; 
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. Animaciones on Scroll (Intersection Observer)
    const animElements = document.querySelectorAll('.scroll-anim');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -10% 0px', // Gatilla un poco antes de llegar abajo
        threshold: 0.1
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Solo animar una vez
            }
        });
    }, observerOptions);

    animElements.forEach(el => {
        scrollObserver.observe(el);
    });

    // 5. Testimonial Carousel
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    if(testimonialSlides.length > 0) {
        let currentSlide = 0;
        setInterval(() => {
            testimonialSlides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % testimonialSlides.length;
            testimonialSlides[currentSlide].classList.add('active');
        }, 5000);
    }
});
