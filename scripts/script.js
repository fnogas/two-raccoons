// Aguarda o DOM carregar completamente
document.addEventListener('DOMContentLoaded', function() {
    // Loader
    setTimeout(() => {
        const loader = document.querySelector('.loader');
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 2000);

    // Menu Mobile
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    burger.addEventListener('click', () => {
        // Toggle Nav
        nav.classList.toggle('nav-active');
        
        // Animate Links
        navLinks.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });

        // Burger Animation
        burger.classList.toggle('toggle');
    });

    // Fecha o menu mobile ao clicar em um link
    navLinks.forEach(item => {
        const link = item.querySelector('a');
        if (!link) return;
        link.addEventListener('click', () => {
            if (nav.classList.contains('nav-active')) {
                nav.classList.remove('nav-active');
                burger.classList.remove('toggle');
                navLinks.forEach(li => { li.style.animation = ''; });
            }
        });
    });

   

    // Toque (mobile): o 1º toque aplica o efeito de hover, o 2º toque
    // (ou tocar em qualquer outro lugar) desfaz, como sair do hover no desktop
    const touchToggleSelector = '.service-card, .team-photo, .demo-card, .timeline-item';
    if (window.matchMedia('(hover: none)').matches) {
        document.addEventListener('click', (e) => {
            const card = e.target.closest(touchToggleSelector);
            const interactive = e.target.closest('a, button, audio, input, select, textarea');

            // Link/botão dentro de um card já ativo: deixa o clique seguir normalmente
            if (card && interactive && card.contains(interactive) && card.classList.contains('is-active')) {
                return;
            }

            document.querySelectorAll(touchToggleSelector + '.is-active').forEach(el => {
                if (el !== card) el.classList.remove('is-active');
            });

            if (!card) return;
            // Botões de play nos cards de demo funcionam sem precisar ativar o card antes
            if (interactive && card.classList.contains('demo-card')) return;
            // Num card virado, o link do verso não deve disparar antes do card abrir
            if (interactive && !card.classList.contains('is-active')) e.preventDefault();
            card.classList.toggle('is-active');
        });
    }

    // Scroll Animation
    const sections = document.querySelectorAll('section');
    const options = {
        threshold: 0.3
    };

    const observer = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, options);

    sections.forEach(section => {
        observer.observe(section);
    });

   
    // Easter Eggs
    let konami = '';
    const konamiCode = 'ArrowUpArrowUpArrowDownArrowDownArrowLeftArrowRightArrowLeftArrowRightba';
    
    document.addEventListener('keydown', (e) => {
        konami += e.key;
        if (konami.includes(konamiCode)) {
            document.body.style.transform = 'rotate(360deg)';
            setTimeout(() => {
                document.body.style.transform = 'none';
            }, 1000);
            konami = '';
        }
    });

    // Newsletter Form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = newsletterForm.querySelector('input');
            const button = newsletterForm.querySelector('button');
            
            button.innerHTML = '<i class="fas fa-check"></i>';
            input.value = 'Thanks for subscribing!';
            input.disabled = true;
            
            setTimeout(() => {
                input.value = '';
                input.disabled = false;
                button.innerHTML = '<i class="fas fa-arrow-right"></i>';
            }, 3000);
        });
    }

    // Shapes Animation
    const shapes = document.querySelectorAll('.shape');
    shapes.forEach(shape => {
        setInterval(() => {
            const x = Math.random() * 10 - 5;
            const y = Math.random() * 10 - 5;
            shape.style.transform = `translate(${x}px, ${y}px)`;
        }, 2000);
    });
});


const logoHeader = document.getElementById('lopo-header');
logoHeader.addEventListener('click', () => {
    window.location.reload();
});

logoHeader.addEventListener('mouseover', () => {
    logoHeader.style.cursor = 'pointer';
});


