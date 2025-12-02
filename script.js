// Datos para las amenazas
const threats = [
    {
        title: 'Malware y Ransomware',
        description: 'Software malicioso que puede robar, cifrar o eliminar tus datos, exigiendo rescate para recuperarlos.',
        image: 'https://images.unsplash.com/photo-1694954960354-f671619ea37d?w=600',
        link: 'https://www.incibe.es/empresas/tematicas/malware',
        gradient: 'linear-gradient(90deg, #ef4444, #f97316)'
    },
    {
        title: 'Phishing',
        description: 'Técnicas de ingeniería social para engañarte y obtener información confidencial como contraseñas.',
        image: 'https://images.unsplash.com/photo-1635237393049-55046279ebb8?w=600',
        link: 'https://www.incibe.es/empresas/tematicas/phishing',
        gradient: 'linear-gradient(90deg, #eab308, #f59e0b)'
    },
    {
        title: 'Fraude Financiero',
        description: 'Robo de información bancaria y tarjetas de crédito para realizar transacciones no autorizadas.',
        image: 'https://images.unsplash.com/photo-1633265486064-086b219458ec?w=600',
        link: 'https://www.incibe.es/ciudadania/avisos/fraude',
        gradient: 'linear-gradient(90deg, #22c55e, #10b981)'
    },
    {
        title: 'Vulnerabilidades Zero-Day',
        description: 'Exploits de seguridad desconocidos que atacan antes de que exista una solución.',
        image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=600',
        link: 'https://www.incibe.es/ciudadania/avisos',
        gradient: 'linear-gradient(90deg, #3b82f6, #06b6d4)'
    },
    {
        title: 'Ataques DDoS',
        description: 'Sobrecarga de servidores con tráfico masivo para interrumpir servicios online.',
        image: 'https://images.unsplash.com/photo-1644088379091-d574269d422f?w=600',
        link: 'https://www.incibe.es/empresas/tematicas/ciberataques',
        gradient: 'linear-gradient(90deg, #a855f7, #8b5cf6)'
    },
    {
        title: 'Filtraciones de Datos',
        description: 'Exposición de información personal y corporativa sensible en violaciones de seguridad.',
        image: 'https://images.unsplash.com/photo-1760199789455-49098afd02f0?w=600',
        link: 'https://www.incibe.es/ciudadania/tematicas/protege-tus-datos',
        gradient: 'linear-gradient(90deg, #ec4899, #f43f5e)'
    }
];

// Datos para los tips
const tips = [
    {
        title: 'Contraseñas Fuertes',
        description: 'Usa contraseñas únicas y complejas para cada cuenta',
        details: [
            'Mínimo 12 caracteres',
            'Combina mayúsculas, minúsculas, números y símbolos',
            'Utiliza un gestor de contraseñas',
            'Activa autenticación de dos factores (2FA)'
        ],
        link: 'https://www.osi.es/es/contrasenas-seguras',
        icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
        </svg>`
    },
    {
        title: 'Verificación en Dos Pasos',
        description: 'Añade una capa extra de seguridad a tus cuentas',
        details: [
            'Usa aplicaciones autenticadoras',
            'Evita SMS cuando sea posible',
            'Guarda códigos de respaldo',
            'Configura en todas tus cuentas importantes'
        ],
        link: 'https://www.incibe.es/ciudadania/tematicas/proteccion-contrasenas',
        icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
        </svg>`
    },
    {
        title: 'Software Actualizado',
        description: 'Mantén tus sistemas y aplicaciones al día',
        details: [
            'Activa actualizaciones automáticas',
            'Actualiza sistema operativo regularmente',
            'Mantén antivirus actualizado',
            'No ignores parches de seguridad'
        ],
        link: 'https://www.incibe.es/ciudadania/tematicas/actualizaciones',
        icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="1 4 1 10 7 10"></polyline>
            <polyline points="23 20 23 14 17 14"></polyline>
            <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"></path>
        </svg>`
    },
    {
        title: 'Navegación Segura',
        description: 'Protege tu privacidad mientras navegas',
        details: [
            'Verifica HTTPS en sitios web',
            'Usa navegación privada cuando sea necesario',
            'Cuidado con enlaces sospechosos',
            'Revisa permisos de sitios web'
        ],
        link: 'https://www.incibe.es/ciudadania/tematicas/navegacion-segura',
        icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
            <circle cx="12" cy="12" r="3"></circle>
        </svg>`
    },
    {
        title: 'Descargas Seguras',
        description: 'Descarga solo de fuentes confiables',
        details: [
            'Usa tiendas oficiales de aplicaciones',
            'Verifica la reputación del desarrollador',
            'Lee los permisos antes de instalar',
            'Escanea archivos con antivirus'
        ],
        link: 'https://www.incibe.es/ciudadania/tematicas/descargas',
        icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="7 10 12 15 17 10"></polyline>
            <line x1="12" y1="15" x2="12" y2="3"></line>
        </svg>`
    },
    {
        title: 'Redes WiFi Seguras',
        description: 'Protege tus conexiones inalámbricas',
        details: [
            'Evita WiFi público para operaciones sensibles',
            'Usa VPN en redes no confiables',
            'Cambia contraseña de router',
            'Desactiva compartir archivos en público'
        ],
        link: 'https://www.incibe.es/ciudadania/tematicas/wifi-seguro',
        icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M1.42 9a16 16 0 0 1 21.16 0"></path>
            <path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path>
            <line x1="12" y1="20" x2="12.01" y2="20"></line>
        </svg>`
    }
];

// Datos para el blog
const blogPosts = [
    {
        title: 'El Futuro de la Ciberseguridad en 2025',
        excerpt: 'Explora las tendencias emergentes y tecnologías que definirán la seguridad digital en los próximos años.',
        author: 'María González',
        date: '1 de Diciembre, 2025',
        readTime: '5 min',
        category: 'Tendencias',
        image: 'https://images.unsplash.com/photo-1760199789455-49098afd02f0?w=600',
        link: 'https://www.incibe.es/ciudadania/blog',
        gradient: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
        icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        </svg>`
    },
    {
        title: 'Cómo Proteger tu Empresa del Ransomware',
        excerpt: 'Estrategias efectivas y mejores prácticas para prevenir y responder a ataques de ransomware.',
        author: 'Carlos Martínez',
        date: '28 de Noviembre, 2025',
        readTime: '7 min',
        category: 'Empresarial',
        image: 'https://images.unsplash.com/photo-1633265486064-086b219458ec?w=600',
        link: 'https://www.incibe.es/empresas/tematicas/ransomware',
        gradient: 'linear-gradient(135deg, #a855f7, #ec4899)',
        icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
        </svg>`
    },
    {
        title: 'Inteligencia Artificial en Ciberseguridad',
        excerpt: 'Cómo la IA está revolucionando la detección y prevención de amenazas cibernéticas avanzadas.',
        author: 'Ana Rodríguez',
        date: '25 de Noviembre, 2025',
        readTime: '6 min',
        category: 'Tecnología',
        image: 'https://images.unsplash.com/photo-1644088379091-d574269d422f?w=600',
        link: 'https://www.incibe.es/ciudadania/tematicas/inteligencia-artificial',
        gradient: 'linear-gradient(135deg, #f97316, #ef4444)',
        icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
        </svg>`
    }
];

// Preguntas para el quiz
const quizQuestions = [
    {
        question: '¿Cuál es la longitud mínima recomendada para una contraseña segura?',
        options: ['6 caracteres', '8 caracteres', '12 caracteres', '16 caracteres'],
        correct: 2,
        explanation: 'Se recomienda usar al menos 12 caracteres para mayor seguridad.'
    },
    {
        question: '¿Qué significa "Phishing"?',
        options: [
            'Un tipo de virus',
            'Técnica para robar información mediante engaños',
            'Un firewall',
            'Una actualización de seguridad'
        ],
        correct: 1,
        explanation: 'Phishing es una técnica de ingeniería social para obtener datos confidenciales.'
    },
    {
        question: '¿Qué es la autenticación de dos factores (2FA)?',
        options: [
            'Usar dos contraseñas',
            'Iniciar sesión dos veces',
            'Capa adicional de seguridad con código temporal',
            'Tener dos cuentas'
        ],
        correct: 2,
        explanation: '2FA añade una capa extra de seguridad requiriendo un segundo factor de verificación.'
    },
    {
        question: '¿Es seguro usar WiFi público para operaciones bancarias?',
        options: [
            'Sí, siempre es seguro',
            'No, nunca es recomendable',
            'Solo con VPN',
            'Solo de día'
        ],
        correct: 1,
        explanation: 'Las redes WiFi públicas no son seguras para operaciones sensibles sin protección adicional.'
    }
];

// Inicialización cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    initHeader();
    renderThreats();
    renderTips();
    renderBlog();
    initQuiz();
    initAudioPlayer();
    initVideoInfo();
    initNewsletterForm();
    initScrollToTop();
    observeSections();
});

// Función para inicializar el header
function initHeader() {
    const header = document.getElementById('header');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    // Efecto al hacer scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Toggle del menú móvil
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenuBtn.classList.toggle('active');
        mobileMenu.classList.toggle('active');
    });

    // Cerrar menú móvil al clickear un link
    const mobileLinks = mobileMenu.querySelectorAll('.nav-link');
    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenuBtn.classList.remove('active');
            mobileMenu.classList.remove('active');
        });
    });
}

// Función para renderizar las amenazas
function renderThreats() {
    const threatsGrid = document.getElementById('threatsGrid');

    threats.forEach(threat => {
        const card = document.createElement('div');
        card.className = 'threat-card slide-in-up';
        card.innerHTML = `
            <div class="threat-image">
                <img src="${threat.image}" alt="${threat.title}">
                <div class="threat-overlay"></div>
                <div class="threat-icon">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                    </svg>
                </div>
            </div>
            <div class="threat-content">
                <h3>${threat.title}</h3>
                <p>${threat.description}</p>
                <a href="${threat.link}" target="_blank" class="threat-link">
                    Más información →
                </a>
            </div>
            <div class="threat-border" style="background: ${threat.gradient}"></div>
        `;
        threatsGrid.appendChild(card);
    });
}

// Función para renderizar los tips
function renderTips() {
    const tipsGrid = document.getElementById('tipsGrid');

    tips.forEach((tip, index) => {
        const card = document.createElement('div');
        card.className = 'tip-card';
        card.innerHTML = `
            <div class="tip-accent"></div>
            <button class="tip-header" data-index="${index}">
                <div class="tip-icon">
                    ${tip.icon}
                </div>
                <div class="tip-text" style="flex: 1;">
                    <h3>${tip.title}</h3>
                    <p>${tip.description}</p>
                </div>
                <div class="tip-toggle">▼</div>
            </button>
            <div class="tip-details">
                <div class="tip-details-content">
                    <div class="tip-divider"></div>
                    <ul>
                        ${tip.details.map(detail => `
                            <li>
                                <span class="tip-check">✓</span>
                                <span>${detail}</span>
                            </li>
                        `).join('')}
                    </ul>
                    <a href="${tip.link}" target="_blank" class="threat-link">
                        Más información →
                    </a>
                </div>
            </div>
        `;
        tipsGrid.appendChild(card);
    });

    // Añadir eventos de click a los headers de tips
    document.querySelectorAll('.tip-header').forEach(header => {
        header.addEventListener('click', function() {
            const card = this.parentElement;
            const isActive = card.classList.contains('active');

            // Cerrar todos los cards
            document.querySelectorAll('.tip-card').forEach(c => c.classList.remove('active'));

            // Abrir el card clickeado si no estaba activo
            if (!isActive) {
                card.classList.add('active');
            }
        });
    });
}

// Función para renderizar el blog
function renderBlog() {
    const blogGrid = document.getElementById('blogGrid');

    blogPosts.forEach(post => {
        const card = document.createElement('a');
        card.href = post.link;
        card.target = '_blank';
        card.className = 'blog-card slide-in-up';
        card.innerHTML = `
            <div class="blog-image">
                <img src="${post.image}" alt="${post.title}">
                <div class="blog-overlay"></div>
                <div class="blog-category">${post.category}</div>
                <div class="blog-icon" style="background: ${post.gradient}">
                    ${post.icon}
                </div>
            </div>
            <div class="blog-content">
                <h3>${post.title}</h3>
                <p class="blog-excerpt">${post.excerpt}</p>
                <div class="blog-meta">
                    <div class="blog-meta-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                            <circle cx="12" cy="7" r="4"></circle>
                        </svg>
                        ${post.author}
                    </div>
                    <div class="blog-meta-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        ${post.readTime}
                    </div>
                </div>
                <div class="blog-footer">
                    <div class="blog-date">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        ${post.date}
                    </div>
                    <div class="blog-link">
                        Leer más
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </div>
                </div>
            </div>
            <div class="blog-border" style="background: ${post.gradient}"></div>
        `;
        blogGrid.appendChild(card);
    });
}

// Variables para el quiz
let currentQuestion = 0;
let score = 0;
let answered = false;

// Inicializar el quiz
function initQuiz() {
    renderQuestion();
}

// Renderizar la pregunta actual
function renderQuestion() {
    const quizContainer = document.getElementById('quizContainer');

    if (currentQuestion >= quizQuestions.length) {
        renderQuizResult();
        return;
    }

    const question = quizQuestions[currentQuestion];

    quizContainer.innerHTML = `
        <div class="quiz-box fade-in">
            <div class="quiz-progress">
                <div class="progress-info">
                    <span>Pregunta ${currentQuestion + 1} de ${quizQuestions.length}</span>
                    <span>Puntuación: ${score}/${quizQuestions.length}</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${((currentQuestion + 1) / quizQuestions.length) * 100}%"></div>
                </div>
            </div>
            <h3 class="quiz-question">${question.question}</h3>
            <div class="quiz-options">
                ${question.options.map((option, index) => `
                    <button class="quiz-option" data-index="${index}">
                        <span>${option}</span>
                    </button>
                `).join('')}
            </div>
            <div id="quizExplanation"></div>
        </div>
    `;

    // Añadir eventos a las opciones
    document.querySelectorAll('.quiz-option').forEach(option => {
        option.addEventListener('click', function() {
            if (!answered) {
                handleAnswer(parseInt(this.dataset.index));
            }
        });
    });
}

// Manejar la respuesta seleccionada
function handleAnswer(selectedIndex) {
    answered = true;
    const question = quizQuestions[currentQuestion];
    const options = document.querySelectorAll('.quiz-option');
    const explanationDiv = document.getElementById('quizExplanation');

    options.forEach((option, index) => {
        option.classList.add('disabled');
        if (index === question.correct) {
            option.classList.add('correct');
            option.innerHTML += `
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
            `;
        }
        if (index === selectedIndex && index !== question.correct) {
            option.classList.add('wrong');
            option.innerHTML += `
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="15" y1="9" x2="9" y2="15"></line>
                    <line x1="9" y1="9" x2="15" y2="15"></line>
                </svg>
            `;
        }
    });

    if (selectedIndex === question.correct) {
        score++;
    }

    explanationDiv.innerHTML = `
        <div class="quiz-explanation fade-in">
            ${question.explanation}
        </div>
    `;

    setTimeout(() => {
        currentQuestion++;
        answered = false;
        renderQuestion();
    }, 2000);
}

// Renderizar el resultado del quiz
function renderQuizResult() {
    const quizContainer = document.getElementById('quizContainer');
    const percentage = (score / quizQuestions.length) * 100;

    let message = '';
    if (percentage === 100) {
        message = '¡Perfecto! Eres un experto en ciberseguridad';
    } else if (percentage >= 50) {
        message = '¡Bien hecho! Tienes buenos conocimientos';
    } else {
        message = 'Sigue aprendiendo sobre ciberseguridad';
    }

    quizContainer.innerHTML = `
        <div class="quiz-box quiz-result fade-in">
            <div class="quiz-trophy">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>
                    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>
                    <path d="M4 22h16"></path>
                    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path>
                    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path>
                    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path>
                </svg>
            </div>
            <h3>¡Quiz Completado!</h3>
            <div class="quiz-score">${score}/${quizQuestions.length}</div>
            <p class="quiz-message">${message}</p>
            <div class="quiz-actions">
                <button class="btn btn-primary" onclick="resetQuiz()">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="1 4 1 10 7 10"></polyline>
                        <polyline points="23 20 23 14 17 14"></polyline>
                        <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"></path>
                    </svg>
                    Reintentar
                </button>
                <a href="https://www.incibe.es/ciudadania/formacion" target="_blank" class="btn btn-secondary">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                    </svg>
                    Aprender Más
                </a>
            </div>
        </div>
    `;
}

// Reiniciar el quiz
function resetQuiz() {
    currentQuestion = 0;
    score = 0;
    answered = false;
    renderQuestion();
}

// Inicializar el reproductor de audio
function initAudioPlayer() {
    const audio = document.getElementById('audioElement');
    const playBtn = document.getElementById('playBtn');
    const muteBtn = document.getElementById('muteBtn');
    const seekBar = document.getElementById('audioSeek');
    const currentTimeEl = document.getElementById('currentTime');
    const durationEl = document.getElementById('duration');
    const waveform = document.getElementById('waveform');

    let isPlaying = false;

    // Play/Pause
    playBtn.addEventListener('click', function() {
        if (isPlaying) {
            audio.pause();
            playBtn.classList.remove('playing');
            waveform.classList.remove('active');
        } else {
            audio.play();
            playBtn.classList.add('playing');
            waveform.classList.add('active');
        }
        isPlaying = !isPlaying;
    });

    // Mute/Unmute
    muteBtn.addEventListener('click', function() {
        audio.muted = !audio.muted;
        muteBtn.classList.toggle('muted');
    });

    // Actualizar tiempo
    audio.addEventListener('timeupdate', function() {
        const percent = (audio.currentTime / audio.duration) * 100;
        seekBar.value = percent || 0;
        currentTimeEl.textContent = formatTime(audio.currentTime);
    });

    // Cargar duración
    audio.addEventListener('loadedmetadata', function() {
        durationEl.textContent = formatTime(audio.duration);
    });

    // Buscar en el audio
    seekBar.addEventListener('input', function() {
        const time = (this.value / 100) * audio.duration;
        audio.currentTime = time;
    });

    // Cuando termina el audio
    audio.addEventListener('ended', function() {
        isPlaying = false;
        playBtn.classList.remove('playing');
        waveform.classList.remove('active');
    });
}

// Formatear tiempo para el audio
function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Inicializar info del video
function initVideoInfo() {
    const videoInfoBtn = document.getElementById('videoInfoBtn');
    const videoInfo = document.getElementById('videoInfo');

    videoInfoBtn.addEventListener('click', function() {
        videoInfo.classList.toggle('active');
    });
}

// Inicializar formulario de newsletter
function initNewsletterForm() {
    const form = document.getElementById('newsletterForm');

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        alert('¡Gracias por suscribirte! Recibirás actualizaciones sobre ciberseguridad en ' + email);
        this.reset();
    });
}

// Inicializar botón de scroll to top
function initScrollToTop() {
    const scrollTopBtn = document.getElementById('scrollTopBtn');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Observar secciones para animaciones
function observeSections() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '-50px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    // Observar todas las secciones
    document.querySelectorAll('.section').forEach(section => {
        observer.observe(section);
    });
}
