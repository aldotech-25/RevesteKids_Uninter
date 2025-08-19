// RevesteKids - Aplicação Principal
// JavaScript moderno para funcionalidades interativas

class RevesteKidsApp {
    constructor() {
        this.isMenuOpen = false;
        this.init();
    }

    init() {
        this.setupMobileMenu();
        this.setupSmoothScrolling();
        this.setupEnhancedHoverEffects();
        this.setupEntranceAnimations();
        this.setupFormValidation();
        this.setupMapInteraction();
        this.setupSearchFunctionality();
        this.setupParallaxEffects();
    }

    // Configuração do menu mobile
    setupMobileMenu() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        const navLinks = document.querySelectorAll('.nav-link');

        if (!hamburger || !navMenu) return;

        // Toggle do menu
        hamburger.addEventListener('click', () => {
            this.toggleMenu();
        });

        // Fechar menu ao clicar em um link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (this.isMenuOpen) {
                    this.closeMenu();
                }
            });
        });

        // Fechar menu ao clicar fora
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                this.closeMenu();
            }
        });

        // Fechar menu ao redimensionar a tela
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768 && this.isMenuOpen) {
                this.closeMenu();
            }
        });
    }

    toggleMenu() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        this.isMenuOpen = !this.isMenuOpen;
        
        if (this.isMenuOpen) {
            hamburger.classList.add('active');
            navMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
        } else {
            this.closeMenu();
        }
    }

    closeMenu() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        this.isMenuOpen = false;
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Rolagem suave para links internos
    setupSmoothScrolling() {
        const internalLinks = document.querySelectorAll('a[href^="#"]');
        
        internalLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    const headerHeight = document.querySelector('header').offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // Efeitos de hover aprimorados
    setupEnhancedHoverEffects() {
        const interactiveElements = document.querySelectorAll('.btn, .nav-link, .item-card, .stat-card, .feature');
        
        interactiveElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                element.style.transform = 'translateY(-2px)';
                element.style.boxShadow = 'var(--shadow-lg)';
            });
            
            element.addEventListener('mouseleave', () => {
                element.style.transform = 'translateY(0)';
                element.style.boxShadow = '';
            });
        });
    }

    // Animações de entrada
    setupEntranceAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                    
                    // Animar números do dashboard quando visível
                    if (entry.target.classList.contains('coverage-map')) {
                        this.animateDashboardNumbers();
                        this.animateChartBars();
                    }
                    
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        const animatedElements = document.querySelectorAll('.stat-card, .feature, .item-card, .form-group, .coverage-map');
        animatedElements.forEach(el => observer.observe(el));
    }

    // Validação de formulários
    setupFormValidation() {
        const donateForm = document.querySelector('.donate-form');
        const searchForm = document.querySelector('.search-filters');
        
        if (donateForm) {
            donateForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleDonateForm(donateForm);
            });
        }
        
        if (searchForm) {
            searchForm.addEventListener('input', (e) => {
                if (e.target.matches('input, select')) {
                    this.handleSearchInput(e.target);
                }
            });
        }
    }

    handleDonateForm(form) {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Validação básica
        if (!data.nome || !data.email || !data.telefone) {
            this.showNotification('Por favor, preencha todos os campos obrigatórios.', 'error');
            return;
        }
        
        // Simulação de envio
        this.showNotification('Formulário enviado com sucesso! Entraremos em contato em breve.', 'success');
        form.reset();
    }

    handleSearchInput(input) {
        const searchTerm = input.value.toLowerCase();
        const itemCards = document.querySelectorAll('.item-card');
        let visibleCount = 0;
        
        itemCards.forEach(card => {
            const itemText = card.textContent.toLowerCase();
            if (itemText.includes(searchTerm)) {
                card.style.display = '';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        const resultsCount = document.querySelector('.results-count');
        if (resultsCount) {
            resultsCount.textContent = `${visibleCount} itens encontrados`;
        }
    }

    // Interação com o mapa
    setupMapInteraction() {
        const mapContainer = document.querySelector('.map-container');
        const filterChips = document.querySelectorAll('.filter-chip');
        
        if (mapContainer) {
            mapContainer.addEventListener('click', () => {
                this.showNotification('Funcionalidade do mapa será implementada em breve!', 'info');
            });
        }
        
        filterChips.forEach(chip => {
            chip.addEventListener('click', () => {
                chip.classList.toggle('active');
            });
        });

        // Inicializar mapa de cobertura
        this.initCoverageMap();
        
        // Configurar funcionalidades adicionais do mapa
        this.setupMapSidebar();
    }

    // Inicializar mapa de cobertura
    initCoverageMap() {
        const mapContainer = document.getElementById('interactive-map');
        if (!mapContainer || typeof L === 'undefined') return;

        // Criar mapa centralizado no Brasil
        const map = L.map('interactive-map').setView([-15.7801, -47.9292], 4);

        // Adicionar tiles do OpenStreetMap com estilo personalizado
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(map);

        // Dados das doações por cidade
        const donationsData = [
            { 
                name: 'São Paulo', 
                coords: [-23.5505, -46.6333], 
                status: 'active',
                donations: [
                    { type: 'roupas', count: 23, status: 'active' },
                    { type: 'brinquedos', count: 15, status: 'active' },
                    { type: 'escolar', count: 18, status: 'active' }
                ]
            },
            { 
                name: 'Rio de Janeiro', 
                coords: [-22.9068, -43.1729], 
                status: 'active',
                donations: [
                    { type: 'roupas', count: 18, status: 'active' },
                    { type: 'brinquedos', count: 12, status: 'active' },
                    { type: 'escolar', count: 14, status: 'pending' }
                ]
            },
            { 
                name: 'Belo Horizonte', 
                coords: [-19.9167, -43.9345], 
                status: 'active',
                donations: [
                    { type: 'roupas', count: 15, status: 'completed' },
                    { type: 'brinquedos', count: 8, status: 'active' },
                    { type: 'escolar', count: 12, status: 'active' }
                ]
            },
            { 
                name: 'Brasília', 
                coords: [-15.7801, -47.9292], 
                status: 'active',
                donations: [
                    { type: 'roupas', count: 12, status: 'active' },
                    { type: 'brinquedos', count: 6, status: 'pending' },
                    { type: 'escolar', count: 9, status: 'active' }
                ]
            },
            { 
                name: 'Salvador', 
                coords: [-12.9714, -38.5011], 
                status: 'active',
                donations: [
                    { type: 'roupas', count: 14, status: 'active' },
                    { type: 'brinquedos', count: 9, status: 'active' },
                    { type: 'escolar', count: 11, status: 'completed' }
                ]
            },
            { 
                name: 'Fortaleza', 
                coords: [-3.7319, -38.5267], 
                status: 'expanding',
                donations: [
                    { type: 'roupas', count: 8, status: 'pending' },
                    { type: 'brinquedos', count: 5, status: 'active' },
                    { type: 'escolar', count: 7, status: 'active' }
                ]
            },
            { 
                name: 'Curitiba', 
                coords: [-25.4289, -49.2671], 
                status: 'active',
                donations: [
                    { type: 'roupas', count: 16, status: 'active' },
                    { type: 'brinquedos', count: 11, status: 'completed' },
                    { type: 'escolar', count: 13, status: 'active' }
                ]
            },
            { 
                name: 'Porto Alegre', 
                coords: [-30.0346, -51.2177], 
                status: 'expanding',
                donations: [
                    { type: 'roupas', count: 9, status: 'active' },
                    { type: 'brinquedos', count: 6, status: 'pending' },
                    { type: 'escolar', count: 8, status: 'active' }
                ]
            }
        ];

        // Criar marcadores para cada cidade
        const markers = [];
        donationsData.forEach(city => {
            const totalDonations = city.donations.reduce((sum, d) => sum + d.count, 0);
            const activeDonations = city.donations.filter(d => d.status === 'active').reduce((sum, d) => sum + d.count, 0);
            
            // Criar ícone personalizado baseado no status e quantidade
            const iconSize = Math.max(20, Math.min(40, 20 + (totalDonations / 2)));
            const iconColor = city.status === 'active' ? '#7C3AED' : '#F472B6';
            
            const icon = L.divIcon({
                className: 'city-marker',
                html: `
                    <div class="marker-content" style="
                        width: ${iconSize}px; 
                        height: ${iconSize}px; 
                        background: ${iconColor};
                        border-radius: 50%;
                        border: 3px solid white;
                        box-shadow: 0 4px 8px rgba(0,0,0,0.3);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        color: white;
                        font-weight: bold;
                        font-size: ${Math.max(10, iconSize * 0.4)}px;
                    ">
                        ${totalDonations}
                    </div>
                `,
                iconSize: [iconSize, iconSize],
                iconAnchor: [iconSize/2, iconSize/2]
            });

            const marker = L.marker(city.coords, { icon: icon }).addTo(map);
            
            // Criar popup detalhado
            const popupContent = `
                <div class="city-popup">
                    <h3 style="margin: 0 0 10px 0; color: #7C3AED;">${city.name}</h3>
                    <div style="margin-bottom: 10px;">
                        <strong>Total de Doações:</strong> ${totalDonations}<br>
                        <strong>Status:</strong> ${city.status === 'active' ? '🟢 Ativo' : '🟡 Em Expansão'}
                    </div>
                    <div style="font-size: 12px;">
                        ${city.donations.map(d => 
                            `${this.getDonationIcon(d.type)} ${d.type}: ${d.count} (${this.getStatusText(d.status)})`
                        ).join('<br>')}
                    </div>
                </div>
            `;
            
            marker.bindPopup(popupContent);
            markers.push({ marker, city, data: city.donations });
        });

        // Configurar filtros do mapa
        this.setupMapFilters(map, markers);
        
        // Adicionar controles de zoom personalizados
        this.addCustomMapControls(map);
        
        // Salvar referência do mapa para uso posterior
        this.donationsMap = map;
        this.mapMarkers = markers;
    }

    // Configurar filtros do mapa
    setupMapFilters(map, markers) {
        const filterButtons = document.querySelectorAll('.map-control-btn');
        
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remover classe ativa de todos os botões
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const filterType = btn.dataset.filter;
                this.filterMapMarkers(markers, filterType);
            });
        });
    }

    // Filtrar marcadores do mapa
    filterMapMarkers(markers, filterType) {
        markers.forEach(({ marker, city, data }) => {
            if (filterType === 'all') {
                marker.addTo(this.donationsMap);
                marker.setOpacity(1);
            } else {
                const hasType = data.some(d => d.type === filterType);
                if (hasType) {
                    marker.addTo(this.donationsMap);
                    marker.setOpacity(1);
                } else {
                    marker.setOpacity(0.3);
                }
            }
        });
    }

    // Adicionar controles personalizados ao mapa
    addCustomMapControls(map) {
        // Controle de localização
        const locationControl = L.control({ position: 'bottomright' });
        locationControl.onAdd = function() {
            const div = L.DomUtil.create('div', 'custom-map-control');
            div.innerHTML = `
                <button class="location-btn" title="Minha Localização">
                    <i class="fas fa-location-arrow"></i>
                </button>
            `;
            
            div.querySelector('.location-btn').addEventListener('click', () => {
                if (navigator.geolocation) {
                    navigator.geolocation.getCurrentPosition((position) => {
                        const { latitude, longitude } = position.coords;
                        map.setView([latitude, longitude], 10);
                        this.showNotification('Localização encontrada!', 'success');
                    }, () => {
                        this.showNotification('Não foi possível obter sua localização.', 'error');
                    });
                } else {
                    this.showNotification('Geolocalização não suportada pelo navegador.', 'error');
                }
            });
            
            return div;
        };
        locationControl.addTo(map);
    }

    // Obter ícone para tipo de doação
    getDonationIcon(type) {
        const icons = {
            roupas: '👕',
            brinquedos: '🧸',
            escolar: '📚'
        };
        return icons[type] || '📦';
    }

    // Obter texto do status
    getStatusText(status) {
        const statusTexts = {
            active: 'Ativo',
            pending: 'Pendente',
            completed: 'Concluído'
        };
        return statusTexts[status] || 'Desconhecido';
    }

    // Funcionalidade de busca
    setupSearchFunctionality() {
        const searchInput = document.querySelector('.search-filters input[type="text"]');
        const searchResults = document.querySelector('.search-results');
        
        if (searchInput && searchResults) {
            searchInput.addEventListener('input', (e) => {
                const query = e.target.value.toLowerCase();
                this.filterSearchResults(query);
            });
        }
    }

    filterSearchResults(query) {
        const itemCards = document.querySelectorAll('.item-card');
        let visibleCount = 0;
        
        itemCards.forEach(card => {
            const title = card.querySelector('.item-info h4')?.textContent.toLowerCase() || '';
            const description = card.querySelector('.item-info p')?.textContent.toLowerCase() || '';
            
            if (title.includes(query) || description.includes(query)) {
                card.style.display = '';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });
        
        // Atualizar contador de resultados
        const resultsCount = document.querySelector('.results-count');
        if (resultsCount) {
            resultsCount.textContent = `${visibleCount} itens encontrados`;
        }
    }

    // Efeitos de parallax
    setupParallaxEffects() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.hero-bg, .floating-card');
            
            parallaxElements.forEach((element, index) => {
                const speed = 0.5 + (index * 0.1);
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        });
    }

    // Sistema de notificações
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
            </div>
            <button class="notification-close">&times;</button>
        `;
        
        // Estilos da notificação
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--white);
            color: var(--gray-800);
            padding: 1rem 1.5rem;
            border-radius: var(--radius-lg);
            box-shadow: var(--shadow-xl);
            z-index: 1000;
            display: flex;
            align-items: center;
            gap: 0.75rem;
            max-width: 400px;
            animation: slideInRight 0.3s ease-out;
        `;
        
        // Adicionar ao DOM
        document.body.appendChild(notification);
        
        // Botão de fechar
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.remove();
        });
        
        // Auto-remover após 5 segundos
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }

    getNotificationIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    // Configurar funcionalidades da sidebar do mapa
    setupMapSidebar() {
        // Botão de atualizar estatísticas
        const refreshBtn = document.getElementById('refreshStats');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => {
                this.refreshMapStats();
            });
        }

        // Atualizar estatísticas periodicamente
        setInterval(() => {
            this.updateActivityFeed();
        }, 30000); // Atualizar a cada 30 segundos
    }

    // Atualizar estatísticas do mapa
    refreshMapStats() {
        const refreshBtn = document.getElementById('refreshStats');
        if (refreshBtn) {
            refreshBtn.style.transform = 'rotate(360deg)';
            setTimeout(() => {
                refreshBtn.style.transform = 'rotate(0deg)';
            }, 1000);
        }

        // Simular atualização de dados
        this.updateMapStats();
        this.showNotification('Estatísticas atualizadas!', 'success');
    }

    // Atualizar estatísticas
    updateMapStats() {
        const stats = {
            cities: Math.floor(Math.random() * 5) + 23,
            donations: Math.floor(Math.random() * 20) + 156,
            users: Math.floor(Math.random() * 30) + 892
        };

        // Animar números
        this.animateNumber('totalCities', stats.cities);
        this.animateNumber('totalDonations', stats.donations);
        this.animateNumber('totalUsers', stats.users);
    }

    // Animar número
    animateNumber(elementId, targetValue) {
        const element = document.getElementById(elementId);
        if (!element) return;

        const currentValue = parseInt(element.textContent);
        const increment = (targetValue - currentValue) / 20;
        let current = currentValue;

        const timer = setInterval(() => {
            current += increment;
            if ((increment > 0 && current >= targetValue) || 
                (increment < 0 && current <= targetValue)) {
                current = targetValue;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current);
        }, 50);
    }

    // Atualizar feed de atividades
    updateActivityFeed() {
        const activityFeed = document.getElementById('activityFeed');
        if (!activityFeed) return;

        const activities = [
            {
                type: 'new',
                icon: 'plus-circle',
                text: 'Nova doação: Livros infantis em Curitiba',
                time: 'Agora'
            },
            {
                type: 'completed',
                icon: 'check-circle',
                text: 'Doação concluída em Salvador',
                time: 'Há 2 min'
            },
            {
                type: 'pending',
                icon: 'clock',
                text: 'Nova solicitação em Porto Alegre',
                time: 'Há 5 min'
            }
        ];

        // Selecionar atividade aleatória
        const randomActivity = activities[Math.floor(Math.random() * activities.length)];
        
        // Criar novo item de atividade
        const activityItem = document.createElement('div');
        activityItem.className = 'activity-item';
        activityItem.innerHTML = `
            <div class="activity-icon ${randomActivity.type}">
                <i class="fas fa-${randomActivity.icon}"></i>
            </div>
            <div class="activity-text">
                <p>${randomActivity.text}</p>
                <span>${randomActivity.time}</span>
            </div>
        `;

        // Adicionar no topo do feed
        activityFeed.insertBefore(activityItem, activityFeed.firstChild);
        
        // Remover item mais antigo se houver mais de 5
        if (activityFeed.children.length > 5) {
            activityFeed.removeChild(activityFeed.lastChild);
        }

        // Adicionar animação de entrada
        activityItem.style.opacity = '0';
        activityItem.style.transform = 'translateY(-10px)';
        
        setTimeout(() => {
            activityItem.style.transition = 'all 0.3s ease';
            activityItem.style.opacity = '1';
            activityItem.style.transform = 'translateY(0)';
        }, 100);
    }

    // Animar números do dashboard
    animateDashboardNumbers() {
        const impactNumbers = document.querySelectorAll('.impact-number');
        
        impactNumbers.forEach(numberElement => {
            const target = parseInt(numberElement.dataset.target);
            this.animateNumberElement(numberElement, target);
        });
    }

    // Animar elemento de número
    animateNumberElement(element, target) {
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current).toLocaleString('pt-BR');
        }, 40);
    }

    // Animar barras de gráfico
    animateChartBars() {
        const chartBars = document.querySelectorAll('.chart-bar');
        
        chartBars.forEach(bar => {
            const percentage = bar.dataset.percentage;
            const barFill = bar.querySelector('.bar-fill');
            
            if (barFill) {
                setTimeout(() => {
                    barFill.style.width = percentage + '%';
                }, 500);
            }
        });
    }
}

// Inicializar a aplicação quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    new RevesteKidsApp();
    
    // Adicionar estilos para notificações
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 0.75rem;
        }
        
        .notification-close {
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: var(--gray-500);
            padding: 0;
            line-height: 1;
        }
        
        .notification-close:hover {
            color: var(--gray-700);
        }
        
        .notification-success {
            border-left: 4px solid var(--success-500);
        }
        
        .notification-error {
            border-left: 4px solid var(--error-500);
        }
        
        .notification-warning {
            border-left: 4px solid var(--warning-500);
        }
        
        .notification-info {
            border-left: 4px solid var(--primary-500);
        }
    `;
    document.head.appendChild(style);
});

// Adicionar funcionalidade de scroll suave para navegação
document.addEventListener('DOMContentLoaded', () => {
    // Navegação ativa baseada na seção visível
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    function updateActiveNav() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav(); // Executar uma vez no carregamento
});

// Chat de Suporte
class ChatSystem {
    constructor() {
        this.toggle = document.getElementById('chatToggle');
        this.window = document.getElementById('chatWindow');
        this.messages = document.getElementById('chatMessages');
        this.input = document.getElementById('chatInput');
        this.sendBtn = document.getElementById('chatSend');
        this.closeBtn = document.getElementById('chatClose');
        this.isOpen = false;

        this.init();
    }

    init() {
        this.toggle.addEventListener('click', () => this.toggleChat());
        this.closeBtn.addEventListener('click', () => this.closeChat());
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
    }

    toggleChat() {
        if (this.isOpen) {
            this.closeChat();
        } else {
            this.openChat();
        }
    }

    openChat() {
        this.window.classList.add('active');
        this.isOpen = true;
        this.input.focus();
    }

    closeChat() {
        this.window.classList.remove('active');
        this.isOpen = false;
    }

    sendMessage() {
        const message = this.input.value.trim();
        if (!message) return;

        // Add user message
        this.addMessage(message, 'user');
        this.input.value = '';

        // Simulate bot response
        setTimeout(() => {
            const responses = [
                'Obrigado pela sua mensagem! Nossa equipe responderá em breve.',
                'Entendo sua dúvida. Vou verificar isso para você.',
                'Que ótima pergunta! Deixe-me ajudar você com isso.',
                'Estamos aqui para ajudar! Aguarde um momento.',
                'Obrigado por entrar em contato conosco!'
            ];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];
            this.addMessage(randomResponse, 'bot');
        }, 1000);
    }

    addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'chat-message';
        
        const time = new Date().toLocaleTimeString('pt-BR', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });

        messageDiv.innerHTML = `
            <div class="message-content">
                <strong>${sender === 'user' ? 'Você' : 'RevesteKids'}:</strong> ${text}
            </div>
            <div class="message-time">${time}</div>
        `;

        this.messages.appendChild(messageDiv);
        this.messages.scrollTop = this.messages.scrollHeight;
    }
}

// Inicializar o chat quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    new ChatSystem();
});

