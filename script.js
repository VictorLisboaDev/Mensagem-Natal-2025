// script.js
class ChristmasCard {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupGiftBox();
        this.setupMusic();
        this.setupThemeToggle();
    }

    setupEventListeners() {
        // Atualizar cartão
        document.getElementById('update-btn').addEventListener('click', () => {
            this.updateCard();
        });

        // Mostrar/ocultar mensagem personalizada
        document.getElementById('message-select').addEventListener('change', (e) => {
            const customGroup = document.getElementById('custom-message-group');
            customGroup.style.display = e.target.value === 'custom' ? 'block' : 'none';
            
            if (e.target.value !== 'custom') {
                this.updateMessage(e.target.value);
            }
        });

        // Auto-atualizar quando digitar nome
        document.getElementById('name-input').addEventListener('input', (e) => {
            document.getElementById('sender').textContent = e.target.value || '[Seu Nome]';
        });

        // Auto-atualizar quando digitar mensagem personalizada
        document.getElementById('custom-message').addEventListener('input', (e) => {
            if (document.getElementById('message-select').value === 'custom') {
                document.getElementById('message').textContent = e.target.value || 'Escreva sua mensagem...';
            }
        });
    }

    setupGiftBox() {
        const giftBox = document.getElementById('gift-box');
        const giftLid = document.querySelector('.gift-lid');
        let isOpen = false;

        giftBox.addEventListener('click', () => {
            isOpen = !isOpen;
            
            if (isOpen) {
                // Abrir presente
                giftLid.style.transform = 'rotateX(90deg)';
                giftBox.querySelector('.gift-text').textContent = '🎁 Surpresa! Feliz Natal!';
                
                // Criar confetes
                this.createConfetti();
                
                // Mudar cor da caixa
                document.querySelector('.gift-body').style.background = '#d4af37';
                document.querySelector('.ribbon').style.background = '#c41e3a';
                document.querySelector('.ribbon.vertical').style.background = '#c41e3a';
                
                // Mostrar mensagem especial
                setTimeout(() => {
                    alert('🎅🎄🎁 Feliz Natal! Que sua vida seja cheia de bênçãos e alegrias! 🎁🎄🎅');
                }, 500);
            } else {
                // Fechar presente
                giftLid.style.transform = 'rotateX(0deg)';
                giftBox.querySelector('.gift-text').textContent = 'Clique para abrir!';
                document.querySelector('.gift-body').style.background = '';
                document.querySelector('.ribbon').style.background = '';
                document.querySelector('.ribbon.vertical').style.background = '';
            }
        });
    }

    setupMusic() {
        const musicBtn = document.getElementById('music-btn');
        const audio = document.getElementById('christmas-audio');
        let isPlaying = false;

        musicBtn.addEventListener('click', () => {
            if (isPlaying) {
                audio.pause();
                musicBtn.innerHTML = '<i class="fas fa-music"></i> <span>🎵 Tocar Música</span>';
            } else {
                audio.play().catch(e => {
                    alert('Clique em qualquer lugar da página para habilitar o áudio, então tente novamente.');
                });
                musicBtn.innerHTML = '<i class="fas fa-pause"></i> <span>⏸️ Pausar Música</span>';
            }
            isPlaying = !isPlaying;
        });

        // Solução para autoplay bloqueado
        document.addEventListener('click', () => {
            if (audio.paused && isPlaying) {
                audio.play();
            }
        }, { once: true });
    }

    setupThemeToggle() {
        const themeToggle = document.getElementById('theme-toggle');
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('alternative-theme');
            
            if (document.body.classList.contains('alternative-theme')) {
                themeToggle.innerHTML = '<i class="fas fa-tree"></i> Tema Natalino';
                themeToggle.title = 'Voltar ao tema tradicional de Natal';
            } else {
                themeToggle.innerHTML = '<i class="fas fa-palette"></i> Alternar Tema';
                themeToggle.title = 'Experimentar tema azul/inverno';
            }
        });
    }

    updateCard() {
        const name = document.getElementById('name-input').value;
        const messageType = document.getElementById('message-select').value;
        
        // Atualizar remetente
        document.getElementById('sender').textContent = name || '[Seu Nome]';
        document.getElementById('author').textContent = name || 'Você';
        
        // Atualizar mensagem
        if (messageType === 'custom') {
            const customMessage = document.getElementById('custom-message').value;
            document.getElementById('message').textContent = customMessage || 'Escreva sua mensagem...';
        } else {
            this.updateMessage(messageType);
        }
        
        // Feedback visual
        const btn = document.getElementById('update-btn');
        const originalHTML = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> Cartão Atualizado!';
        btn.style.background = 'linear-gradient(135deg, #27ae60 0%, #219653 100%)';
        
        setTimeout(() => {
            btn.innerHTML = originalHTML;
            btn.style.background = '';
        }, 2000);
    }

    updateMessage(type) {
        const messages = {
            '1': 'Que esta época mágica traga muita alegria, paz e amor para você e sua família! 🎁',
            '2': 'Que sua casa seja cheia de alegria, seu coração de amor e sua vida de bênçãos! 🎄',
            '3': 'Desejo paz, saúde e felicidade neste Natal e sempre! 🕊️',
            '4': 'Que o espírito natalino de amor e generosidade permaneça em seu coração o ano todo! ❤️'
        };
        
        document.getElementById('message').textContent = messages[type] || messages['1'];
    }

    createConfetti() {
        const colors = ['#c41e3a', '#0a5c36', '#d4af37', '#2196f3', '#9c27b0'];
        
        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.cssText = `
                position: fixed;
                width: ${Math.random() * 10 + 5}px;
                height: ${Math.random() * 10 + 5}px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                top: -20px;
                left: ${Math.random() * 100}vw;
                border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
                opacity: ${Math.random() * 0.7 + 0.3};
                z-index: 1000;
            `;
            
            document.body.appendChild(confetti);
            
            // Animação
            const animation = confetti.animate([
                { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
                { transform: `translateY(${window.innerHeight + 20}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }
            ], {
                duration: Math.random() * 3000 + 2000,
                easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
            });
            
            animation.onfinish = () => confetti.remove();
        }
    }
}

// Inicializar quando o DOM carregar
document.addEventListener('DOMContentLoaded', () => {
    const christmasCard = new ChristmasCard();
    
    // Configurar data para hoje
    document.getElementById('data').valueAsDate = new Date();
    
    // Adicionar algum texto inicial
    document.getElementById('name-input').placeholder = 'Ex: Maria, João, Família Silva';
});

// Expor para o console (para testes)
window.ChristmasCard = ChristmasCard;