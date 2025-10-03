document.addEventListener('DOMContentLoaded', () => {

    // Seleção de elementos do DOM
    const body = document.body;
    // NOTA: Certifique-se de que seu HTML tem id="nav-menu" e id="mobile-menu-toggle"
    const navMenu = document.getElementById('nav-menu');
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const headerActions = document.querySelector('.header-actions');
    const navLinks = navMenu ? navMenu.querySelectorAll('a') : [];
    const pricingCards = document.querySelectorAll('.pricing-card'); // <-- SELEÇÃO PARA O NOVO EFEITO

    // Criação do botão de alternância de tema (Modo Escuro/Claro)
    const themeToggleButton = document.createElement('button');
    themeToggleButton.textContent = 'Modo Escuro';
    themeToggleButton.classList.add('cta-button', 'theme-toggle-button');
    
    // Inserir o botão no header, antes do botão do menu mobile
    if (headerActions) {
        headerActions.prepend(themeToggleButton);
    }


    // -----------------------------------------------------------------
    // --- Lógica para o Tema (Modo Escuro) ---
    // -----------------------------------------------------------------
    if (themeToggleButton) {
        themeToggleButton.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            // Altera o texto do botão com base na classe 'dark-mode'
            if (body.classList.contains('dark-mode')) {
                themeToggleButton.textContent = 'Modo Claro';
                localStorage.setItem('theme', 'dark'); // Salva a preferência
            } else {
                themeToggleButton.textContent = 'Modo Escuro';
                localStorage.setItem('theme', 'light'); // Salva a preferência
            }
        });
    }

    // --- Manter o tema selecionado ao recarregar a página ---
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        if (themeToggleButton) {
            themeToggleButton.textContent = 'Modo Claro';
        }
    } else {
        body.classList.remove('dark-mode');
        if (themeToggleButton) {
            themeToggleButton.textContent = 'Modo Escuro';
        }
    }


    // -----------------------------------------------------------------
    // --- Lógica para o Menu Mobile ---
    // -----------------------------------------------------------------
    if (mobileMenuToggle && navMenu) {
        // Alterna a classe 'active' no menu de navegação ao clicar no botão
        mobileMenuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            // Adiciona um ícone de 'X' ou '☰' dependendo do estado do menu
            const icon = mobileMenuToggle.querySelector('i');
            if (icon) {
                if (navMenu.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                } 
            }
        });

        // Fecha o menu mobile quando um link é clicado para navegação
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    const icon = mobileMenuToggle.querySelector('i');
                    if (icon) {
                        icon.classList.remove('fa-times');
                        icon.classList.add('fa-bars');
                    }
                }
            });
        });
    }


    // -----------------------------------------------------------------
    // --- Lógica para o Efeito Thanos (Pixel Dust) ---
    // -----------------------------------------------------------------
    const PIXEL_SIZE = 2; // Tamanho do "pixel" em px

    function iniciarDesintegracao(element) {
        // Verifica se o elemento já está em processo de animação para evitar bugs
        if (element.dataset.animating === 'true') {
            return;
        }
        element.dataset.animating = 'true';

        const rect = element.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        // Captura a cor de fundo (ou use uma cor fixa)
        const cardColor = window.getComputedStyle(element).backgroundColor; 

        // Cria o container de pixels e o anexa ao pai
        const pixelContainer = document.createElement('div');
        pixelContainer.classList.add('pixel-container');
        pixelContainer.style.width = `${width}px`;
        pixelContainer.style.height = `${height}px`;
        pixelContainer.style.position = 'absolute';
        pixelContainer.style.top = `${element.offsetTop}px`;
        pixelContainer.style.left = `${element.offsetLeft}px`;
        element.parentElement.appendChild(pixelContainer);
        
        // Oculta o cartão original para que apenas os pixels sejam visíveis
        element.classList.add('desintegrando');
        
        // Adiciona um pequeno delay para garantir que o cartão foi ocultado antes de criar a massa de pixels
        setTimeout(() => {
            for (let y = 0; y < height; y += PIXEL_SIZE) {
                for (let x = 0; x < width; x += PIXEL_SIZE) {
                    const pixel = document.createElement('div');
                    pixel.classList.add('pixel');
                    
                    // Posiciona o pixel
                    pixel.style.left = `${x}px`;
                    pixel.style.top = `${y}px`;
                    pixel.style.backgroundColor = cardColor; 
                    pixel.style.width = `${PIXEL_SIZE}px`;
                    pixel.style.height = `${PIXEL_SIZE}px`;
                    
                    // Valores aleatórios para a dispersão (dispersão mais focada para cima e para fora)
                    const randX = (Math.random() - 0.5) * 200; // -100px a 100px
                    const randY = (Math.random() * -150) - 50; // -50px a -200px (subindo)
                    const randXEnd = randX * 2;
                    const randYEnd = randY * 2;
                    
                    // Aplica as variáveis CSS (definidas no seu CSS global)
                    pixel.style.setProperty('--dir-x', `${randX}px`);
                    pixel.style.setProperty('--dir-y', `${randY}px`);
                    pixel.style.setProperty('--dir-x-end', `${randXEnd}px`);
                    pixel.style.setProperty('--dir-y-end', `${randYEnd}px`);

                    // Adiciona um pequeno delay aleatório para um efeito de dispersão mais natural
                    const delay = Math.random() * 0.5;
                    pixel.style.animationDelay = `${delay}s`;
                    pixelContainer.appendChild(pixel);
                }
            }
        }, 10); 
        
        // Remove o container de pixels e reverte o estado (reaparecer)
        // O tempo deve ser igual ou maior que a duração da animação total.
        setTimeout(() => {
            pixelContainer.remove();
            element.classList.remove('desintegrando');
            element.dataset.animating = 'false';

            // Para garantir que o reaparecimento tenha uma transição suave (se o CSS permitir)
            element.style.opacity = '0';
            setTimeout(() => {
                element.style.opacity = '1';
            }, 50); 
            
        }, 2000); // Duração total da animação: 1.5s (desintegrar) + 0.5s (delay máx) = 2s
    }

    // --- Aplica o efeito aos botões CTA dos cartões de preço ---
    pricingCards.forEach(card => {
        const ctaButton = card.querySelector('.cta-button');

        if (ctaButton) {
            ctaButton.addEventListener('click', (e) => {
                // Remove o comportamento padrão se for um link (opcional, mas comum para efeitos)
                e.preventDefault(); 
                iniciarDesintegracao(card);
            });
        }
    });
});