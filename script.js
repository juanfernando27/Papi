// Funcionalidades para la página de cumpleaños

document.addEventListener('DOMContentLoaded', function() {
    // Variables globales
    let audioPlaying = false;
    const birthdayAudio = document.getElementById('birthdayAudio');
    const playAudioBtn = document.getElementById('playAudio');
    const toggleThemeBtn = document.getElementById('toggleTheme');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    let currentGalleryIndex = 0;
    
    // Configuración inicial
    updateCounters();
    setupGalleryNavigation();
    
    // Control de música de fondo
    playAudioBtn.addEventListener('click', function() {
        if (audioPlaying) {
            birthdayAudio.pause();
            playAudioBtn.innerHTML = '<i class="fas fa-music"></i> Reproducir Música';
            playAudioBtn.classList.remove('btn-success');
            playAudioBtn.classList.add('btn-primary');
        } else {
            birthdayAudio.play().catch(e => {
                console.log("Autoplay bloqueado. El usuario debe interactuar primero.");
                // Si el autoplay está bloqueado, mostramos un mensaje
                alert("Por favor, haz clic en 'Aceptar' para reproducir la música de cumpleaños");
                birthdayAudio.play();
            });
            playAudioBtn.innerHTML = '<i class="fas fa-pause"></i> Pausar Música';
            playAudioBtn.classList.remove('btn-primary');
            playAudioBtn.classList.add('btn-success');
        }
        audioPlaying = !audioPlaying;
    });
    
    // Cambiar tema claro/oscuro
    toggleThemeBtn.addEventListener('click', function() {
        document.body.classList.toggle('dark-theme');
        
        if (document.body.classList.contains('dark-theme')) {
            toggleThemeBtn.innerHTML = '<i class="fas fa-sun"></i> Tema Claro';
            localStorage.setItem('theme', 'dark');
        } else {
            toggleThemeBtn.innerHTML = '<i class="fas fa-moon"></i> Tema Oscuro';
            localStorage.setItem('theme', 'light');
        }
    });
    
    // Cargar tema guardado
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        toggleThemeBtn.innerHTML = '<i class="fas fa-sun"></i> Tema Claro';
    }
    
    // Navegación suave para enlaces internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Actualizar contadores de tiempo
    function updateCounters() {
        const birthDate = new Date(1976, 11, 1); // Diciembre es 11 (0-indexado)
        const now = new Date();
        
        // Calcular años
        let years = now.getFullYear() - birthDate.getFullYear();
        if (now.getMonth() < birthDate.getMonth() || 
            (now.getMonth() === birthDate.getMonth() && now.getDate() < birthDate.getDate())) {
            years--;
        }
        
        // Calcular meses
        let months = years * 12;
        months += now.getMonth() - birthDate.getMonth();
        if (now.getDate() < birthDate.getDate()) {
            months--;
        }
        
        // Calcular días
        const diffTime = Math.abs(now - birthDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        // Calcular horas
        const diffHours = Math.ceil(diffTime / (1000 * 60 * 60));
        
        // Actualizar elementos del DOM
        document.getElementById('years').textContent = years;
        document.getElementById('months').textContent = months;
        document.getElementById('days').textContent = diffDays;
        document.getElementById('hours').textContent = diffHours;
    }
    
    // Configurar navegación de galería
    function setupGalleryNavigation() {
        // Ocultar todos los elementos de galería excepto el primero
        galleryItems.forEach((item, index) => {
            if (index > 0) {
                item.style.display = 'none';
            }
        });
        
        // Configurar botón anterior
        prevBtn.addEventListener('click', function() {
            if (currentGalleryIndex > 0) {
                galleryItems[currentGalleryIndex].style.display = 'none';
                currentGalleryIndex--;
                galleryItems[currentGalleryIndex].style.display = 'block';
            }
        });
        
        // Configurar botón siguiente
        nextBtn.addEventListener('click', function() {
            if (currentGalleryIndex < galleryItems.length - 1) {
                galleryItems[currentGalleryIndex].style.display = 'none';
                currentGalleryIndex++;
                galleryItems[currentGalleryIndex].style.display = 'block';
            }
        });
        
        // Para pantallas grandes, mostrar todos los elementos
        if (window.innerWidth >= 992) {
            galleryItems.forEach(item => {
                item.style.display = 'block';
            });
            prevBtn.style.display = 'none';
            nextBtn.style.display = 'none';
        }
    }
    
    // Manejar redimensionamiento de ventana
    window.addEventListener('resize', function() {
        if (window.innerWidth >= 992) {
            galleryItems.forEach(item => {
                item.style.display = 'block';
            });
            prevBtn.style.display = 'none';
            nextBtn.style.display = 'none';
        } else {
            prevBtn.style.display = 'inline-block';
            nextBtn.style.display = 'inline-block';
            
            // Mostrar solo el elemento actual
            galleryItems.forEach((item, index) => {
                item.style.display = index === currentGalleryIndex ? 'block' : 'none';
            });
        }
    });
    
    // Efectos de confeti adicional al hacer clic
    document.addEventListener('click', function(e) {
        // Solo crear confeti si se hace clic en áreas específicas
        if (e.target.closest('.edad-box') || e.target.closest('.btn-primary')) {
            createConfetti(e.clientX, e.clientY);
        }
    });
    
    // Función para crear confeti animado
    function createConfetti(x, y) {
        const colors = ['#0d6efd', '#6f42c1', '#ff6b6b', '#ffd700', '#28a745'];
        
        for (let i = 0; i < 15; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti-click';
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = '50%';
            confetti.style.left = x + 'px';
            confetti.style.top = y + 'px';
            confetti.style.zIndex = '1000';
            confetti.style.pointerEvents = 'none';
            
            document.body.appendChild(confetti);
            
            // Animación
            const animation = confetti.animate([
                { transform: `translate(0, 0) rotate(0deg)`, opacity: 1 },
                { transform: `translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 + 100}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
            ], {
                duration: 1000 + Math.random() * 1000,
                easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
            });
            
            animation.onfinish = () => {
                document.body.removeChild(confetti);
            };
        }
    }
    
    // Efecto de escritura para el mensaje
    const messageParagraphs = document.querySelectorAll('.message-content p');
    messageParagraphs.forEach((para, index) => {
        // Guardar el texto original
        const originalText = para.textContent;
        para.textContent = '';
        
        // Animar la aparición del texto
        setTimeout(() => {
            typeWriterEffect(para, originalText, 0);
        }, 500 + index * 1000);
    });
    
    // Efecto máquina de escribir
    function typeWriterEffect(element, text, i) {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            setTimeout(() => {
                typeWriterEffect(element, text, i + 1);
            }, 30);
        }
    }
    
    // Actualizar contadores cada minuto
    setInterval(updateCounters, 60000);
});