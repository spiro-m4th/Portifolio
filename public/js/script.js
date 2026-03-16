/*Frase que ira ser iniciada no efeito Typewritter*/
const targetText = "Matheus G. Spironello - Portifolio"
const counterElement = document.querySelector(".counter");

// Funcao que digita o texto
function typeWriter(index = 0) {
    // Adiciona a letra atual ao texto existente
    counterElement.textContent += targetText.charAt(index);

    // Verifica se ainda tem letras para digitar
    if (index < targetText.length - 1) {
        // Define um tempo aleatorio para parecer digitacao humana (entre 50ms e 150ms)
        let randomDelay = Math.floor(Math.random() * 100) + 50;

        // Chama a funcao novamente para a proxima letra
        setTimeout(() => typeWriter(index + 1), randomDelay);
    } else {
        // FIM DA DIGITAÇÃO:
        // Espera um pouquinho (500ms) para a pessoa ler a frase completa e chama a transicao
        setTimeout(revealSite, 500);
    }
}

// Inicia o efeito
typeWriter();

// LOGICA DO GSAP

function revealSite() {
    const tl = gsap.timeline();

    // 1. O texto some suavemente
    tl.to(".counter", {
        duration: 0.5,
        opacity: 0,
    });

    // 2. O texto "Carregando" some tambem
   /* tl.to(".loader-text", {
        duration: 0.5,
        opacity: 0
    }, "<"); // O simbolo "<" faz rodar junto com a animacao anterior
    */

    // 3. A barra preta sobe
    tl.to(".preloader", {
        duration: 1.2,
        height: "0vh",
        ease: "power4.inOut",
    });

    // 4. O site aparece (Hero, Nav e Mascote juntos)
    tl.to([".hero", "nav", ".mascot-container"], {
        duration: 1,
        opacity: 1,
        y: 0,
        stagger: 0.2,
        ease: "power2.out",
    }, "-=0.8");

    // 5. Libera o scroll SOMENTE após a transição principal
    tl.set("body", {
        overflowY: "auto",
        overflowX: "hidden"
    });

    // 6. Inicia o Lenis somente APÓS tudo terminar e garante topo
    tl.call(() => {
        window.scrollTo(0, 0);
        lenis.start();
    });
}

// --- LÓGICA DO CHAT ---
function toggleChat() {
    const chat = document.getElementById('chatBox');
    chat.classList.toggle('active');
    // Foc no input quando abrir
    if (chat.classList.contains('active')) {
        setTimeout(() => document.getElementById('chatInput').focus(), 300);
    }
}

// Elementos do Chat
const chatInput = document.querySelector('.chat-input-area input');
const chatSendBtn = document.querySelector('.chat-input-area button');
const chatContent = document.querySelector('.chat-content');

// Adicionar ID para facilitar
chatInput.id = 'chatInput';

// Event Listeners
chatSendBtn.addEventListener('click', sendMessage);
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});

function sendMessage() {
    const text = chatInput.value.trim();
    if (text === "") return;

    // 1. Adiciona mensagem do usuário
    addMessage(text, 'user');
    chatInput.value = "";

    // 2. Resposta do Bot (simulada com delay)
    setTimeout(() => {
        const botReply = getBotResponse(text);
        addMessage(botReply, 'bot');
    }, 600);
}

function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');
    messageDiv.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
    messageDiv.textContent = text;

    chatContent.appendChild(messageDiv);

    // Auto-scroll para o final
    chatContent.scrollTop = chatContent.scrollHeight;
}

function getBotResponse(input) {
    const lowerInput = input.toLowerCase();

    if (lowerInput.includes('oi') || lowerInput.includes('olá') || lowerInput.includes('ola')) {
        return "Olá! Sou o Bot. Como posso ajudar você hoje?";
    } else if (lowerInput.includes('preço') || lowerInput.includes('valor') || lowerInput.includes('orçamento')) {
        return "Nossos projetos são personalizados! Entre em contato para um orçamento detalhado.";
    } else if (lowerInput.includes('serviço') || lowerInput.includes('trabalho')) {
        return "Criamos sites imersivos, designs interativos e experiências digitais únicas.";
    } else if (lowerInput.includes('contato') || lowerInput.includes('email')) {
        return "Você pode nos contatar pelo email contato@meuportifolio.com ou pelo formulário no site.";
    } else if (lowerInput.includes('obrigado') || lowerInput.includes('valeu')) {
        return "De nada! Estou à disposição.";
    } else {
        return "Interessante! Me conte mais ou pergunte sobre nossos serviços.";
    }
}

// --- LÓGICA DOS OLHOS ---
document.addEventListener('mousemove', (e) => {
    // Seleciona todas as pupilas e seus containers (olhos)
    const eyes = document.querySelectorAll('.eye');

    eyes.forEach(eye => {
        const pupil = eye.querySelector('.pupil');

        // Pega a posição do centro do olho na tela
        const eyeRect = eye.getBoundingClientRect();
        const eyeCenterX = eyeRect.left + eyeRect.width / 2;
        const eyeCenterY = eyeRect.top + eyeRect.height / 2;

        // Calcula a distância entre o mouse e o centro do olho
        const angle = Math.atan2(e.clientY - eyeCenterY, e.clientX - eyeCenterX);

        // Define o limite de quanto a pupila pode se mover (raio)
        const distance = Math.min(
            3, // Limite de movimento (em pixels). Aumente se quiser que mova mais.
            Math.hypot(e.clientX - eyeCenterX, e.clientY - eyeCenterY)
        );

        // Calcula a nova posição X e Y
        const x = Math.cos(angle) * distance * 3; // Multiplicador para sensibilidade
        const y = Math.sin(angle) * distance * 3;

        // Aplica o movimento na pupila
        pupil.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
    });
});

// --- INICIALIZAÇÃO DO LENIS (SMOOTH SCROLL) ---
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
});

// Começa parado até o site carregar
lenis.stop();
window.scrollTo(0, 0);

// Forçar scroll para o topo sempre que atualizar
if (history.scrollRestoration) {
    history.scrollRestoration = 'manual';
}

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Integração do Lenis com os links de âncora
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        lenis.scrollTo(this.getAttribute('href'));
    });
});

// --- GSAP SCROLLTRIGGER ---
gsap.registerPlugin(ScrollTrigger);

// Animação Parallax no Hero
gsap.to(".hero-content", {
    y: 100, // Move para baixo suavemente enquanto rola
    ease: "none",
    scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
    }
});

// Animação de entrada dos títulos das seções
gsap.utils.toArray('.content-section h2').forEach(title => {
    gsap.from(title, {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
            trigger: title,
            start: "top 85%", // Começa quando o topo do titulo atinge 85% da viewport
            toggleActions: "play none none reverse"
        }
    });
});

// Animação dos Cards (Stagger)
gsap.from(".card", {
    opacity: 0,
    y: 50,
    duration: 0.8,
    stagger: 0.2, // Um depois do outro
    ease: "back.out(1.7)",
    scrollTrigger: {
        trigger: ".grid",
        start: "top 80%",
    }
});