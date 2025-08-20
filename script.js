    document.addEventListener('DOMContentLoaded', () => {

        // --- Animação de Entrada ao Rolar (Geral e Escalonada) ---
        const animationObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                // Quando o elemento entra na tela
                if (entry.isIntersecting) {
                    // Verifica se é um container com itens para animar em escada
                    if (entry.target.classList.contains('tech-list') || entry.target.classList.contains('projetos-grid')) {
                        const itemsToStagger = entry.target.querySelectorAll('.tech-item, .projeto-item');
                        itemsToStagger.forEach((item, index) => {
                            setTimeout(() => {
                                item.classList.add('appear');
                            }, index * 100);
                        });
                    } else {
                        // É um elemento com animação simples
                        entry.target.classList.add('appear');
                    }
                } 
                // Quando o elemento sai da tela, reseta a animação
                else {
                    if (entry.target.classList.contains('tech-list') || entry.target.classList.contains('projetos-grid')) {
                        const itemsToStagger = entry.target.querySelectorAll('.tech-item, .projeto-item');
                        itemsToStagger.forEach(item => {
                            item.classList.remove('appear');
                        });
                    } else {
                        entry.target.classList.remove('appear');
                    }
                }
            });
        }, { threshold: 0.1 });

        // Observa os elementos com animação simples
        document.querySelectorAll('.animate-on-scroll').forEach(item => {
            animationObserver.observe(item);
        });

        // Observa os containers com animação escalonada
        document.querySelectorAll('.tech-list, .projetos-grid').forEach(container => {
            animationObserver.observe(container);
        });

        // --- Indicador de Seção Ativa na Navegação ---
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = document.querySelectorAll('section[id]');
        
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.dataset.section === id) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }, { rootMargin: '-50% 0px -50% 0px' });

        sections.forEach(section => sectionObserver.observe(section));

    });
