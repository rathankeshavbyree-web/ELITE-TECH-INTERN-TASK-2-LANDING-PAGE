// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// ==================
// THREE.js Scene Setup
// ==================
let scene, camera, renderer, particles;

function initThreejs() {
    const container = document.getElementById('canvas-container');
    
    // Scene setup
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0e27);
    
    // Camera setup
    camera = new THREE.PerspectiveCamera(
        75,
        container.clientWidth / container.clientHeight,
        0.1,
        1000
    );
    camera.position.z = 50;
    
    // Renderer setup
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);
    
    // Create particles
    createParticles();
    
    // Add lights
    const light = new THREE.PointLight(0x667eea, 2, 100);
    light.position.set(10, 10, 10);
    scene.add(light);
    
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);
    
    // Create gradient background
    createGradientBackground();
    
    // Animation loop
    animate();
    
    // Handle window resize
    window.addEventListener('resize', onWindowResize);
}

function createParticles() {
    const geometry = new THREE.BufferGeometry();
    const particleCount = 500;
    
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 200;
        positions[i + 1] = (Math.random() - 0.5) * 200;
        positions[i + 2] = (Math.random() - 0.5) * 200;
        
        velocities[i] = (Math.random() - 0.5) * 0.5;
        velocities[i + 1] = (Math.random() - 0.5) * 0.5;
        velocities[i + 2] = (Math.random() - 0.5) * 0.5;
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('velocity', new THREE.BufferAttribute(velocities, 3));
    
    const material = new THREE.PointsMaterial({
        color: 0x667eea,
        size: 0.7,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.6,
    });
    
    particles = new THREE.Points(geometry, material);
    scene.add(particles);
}

function createGradientBackground() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    
    const gradient = ctx.createLinearGradient(0, 0, 256, 256);
    gradient.addColorStop(0, '#0a0e27');
    gradient.addColorStop(0.5, '#667eea');
    gradient.addColorStop(1, '#764ba2');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 256, 256);
    
    const texture = new THREE.CanvasTexture(canvas);
    scene.background = texture;
}

function animate() {
    requestAnimationFrame(animate);
    
    // Animate particles
    if (particles) {
        const positions = particles.geometry.attributes.position.array;
        const velocities = particles.geometry.attributes.velocity.array;
        
        for (let i = 0; i < positions.length; i += 3) {
            positions[i] += velocities[i];
            positions[i + 1] += velocities[i + 1];
            positions[i + 2] += velocities[i + 2];
            
            // Wrap around
            if (positions[i] > 100) positions[i] = -100;
            if (positions[i] < -100) positions[i] = 100;
            if (positions[i + 1] > 100) positions[i + 1] = -100;
            if (positions[i + 1] < -100) positions[i + 1] = 100;
        }
        
        particles.geometry.attributes.position.needsUpdate = true;
        
        // Rotate particles
        particles.rotation.x += 0.0001;
        particles.rotation.y += 0.0002;
    }
    
    renderer.render(scene, camera);
}

function onWindowResize() {
    const container = document.getElementById('canvas-container');
    if (container) {
        const width = container.clientWidth;
        const height = container.clientHeight;
        
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        
        renderer.setSize(width, height);
    }
}

// ==================
// GSAP Animations
// ==================
function initGsapAnimations() {
    // Hero title animation
    gsap.from('.title-word', {
        duration: 1,
        y: 50,
        opacity: 0,
        stagger: 0.2,
        ease: 'power3.out',
        delay: 0.3,
    });
    
    // Hero subtitle animation
    gsap.from('.hero-subtitle', {
        duration: 1,
        y: 30,
        opacity: 0,
        ease: 'power3.out',
        delay: 0.6,
    });
    
    // CTA button animation
    gsap.from('.cta-button', {
        duration: 0.8,
        y: 20,
        opacity: 0,
        ease: 'elastic.out(1, 0.5)',
        delay: 0.9,
    });
    
    // Scroll indicator animation
    gsap.to('.scroll-indicator span', {
        duration: 1.5,
        y: 10,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
    });
    
    // Section animations with ScrollTrigger
    // About section
    ScrollTrigger.create({
        trigger: '.about',
        onEnter: () => animateSection('.about'),
    });
    
    // Projects section
    ScrollTrigger.create({
        trigger: '.projects',
        onEnter: () => animateProjectCards(),
    });
    
    // Skills section
    ScrollTrigger.create({
        trigger: '.skills',
        onEnter: () => animateSkills(),
    });
    
    // Contact section
    ScrollTrigger.create({
        trigger: '.contact',
        onEnter: () => animateContact(),
    });
}

function animateSection(selector) {
    const section = document.querySelector(selector);
    if (!section || section.dataset.animated) return;
    
    section.dataset.animated = 'true';
    
    gsap.from(`${selector} .section-title`, {
        duration: 1,
        y: 50,
        opacity: 0,
        ease: 'power3.out',
    });
}

function animateProjectCards() {
    const cards = document.querySelectorAll('.project-card');
    cards.forEach((card, index) => {
        if (card.dataset.animated) return;
        card.dataset.animated = 'true';
        
        gsap.from(card, {
            duration: 0.8,
            y: 50,
            opacity: 0,
            ease: 'power3.out',
            delay: index * 0.1,
        });
    });
}

function animateSkills() {
    const categories = document.querySelectorAll('.skill-category');
    categories.forEach((category, index) => {
        if (category.dataset.animated) return;
        category.dataset.animated = 'true';
        
        gsap.from(category, {
            duration: 0.8,
            x: index % 2 === 0 ? -50 : 50,
            opacity: 0,
            ease: 'power3.out',
        });
    });
    
    // Animate progress bars
    document.querySelectorAll('.progress').forEach(progress => {
        if (progress.dataset.animated) return;
        progress.dataset.animated = 'true';
        
        const width = progress.style.width;
        gsap.from(progress, {
            duration: 1.5,
            width: '0%',
            ease: 'power2.out',
            delay: 0.2,
        });
    });
}

function animateContact() {
    gsap.from('.contact-form', {
        duration: 0.8,
        x: -50,
        opacity: 0,
        ease: 'power3.out',
    });
    
    gsap.from('.contact-info', {
        duration: 0.8,
        x: 50,
        opacity: 0,
        ease: 'power3.out',
    });
}

// ==================
// Navigation
// ==================
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            gsap.to(window, {
                duration: 0.8,
                scrollTo: targetSection,
                ease: 'power2.inOut',
            });
        });
    });
    
    // Update active link on scroll
    window.addEventListener('scroll', updateActiveLink);
}

function updateActiveLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
}

// ==================
// Parallax Effects
// ==================
function initParallax() {
    gsap.registerEffect({
        name: 'parallax',
        effect: (targets, config) => {
            return gsap.to(targets, {
                y: (index, target) => {
                    const scroll = window.scrollY;
                    const elementOffset = target.offsetTop;
                    return (scroll - elementOffset) * (config.speed || 0.5);
                },
                duration: 0,
            });
        },
    });
}

// ==================
// Hover Effects
// ==================
function initHoverEffects() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            gsap.to(this, {
                duration: 0.3,
                boxShadow: '0 20px 40px rgba(102, 126, 234, 0.3)',
            });
        });
        
        card.addEventListener('mouseleave', function() {
            gsap.to(this, {
                duration: 0.3,
                boxShadow: '0 5px 15px rgba(0, 0, 0, 0.08)',
            });
        });
    });
    
    // Form input focus effects
    const inputs = document.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            gsap.to(this, {
                duration: 0.3,
                boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.1)',
            });
        });
    });
}

// ==================
// CTA Button Click
// ==================
function initCtaButton() {
    const ctaButton = document.querySelector('.cta-button');
    const contactSection = document.getElementById('contact');
    
    if (ctaButton && contactSection) {
        ctaButton.addEventListener('click', () => {
            gsap.to(window, {
                duration: 1,
                scrollTo: contactSection,
                ease: 'power2.inOut',
            });
        });
    }
}

// ==================
// Form Submission
// ==================
function initFormSubmission() {
    const form = document.querySelector('.contact-form');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Show success message
            const submitBtn = form.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            
            gsap.to(submitBtn, {
                duration: 0.3,
                scale: 1.05,
                repeat: 1,
                yoyo: true,
            });
            
            submitBtn.textContent = 'Message Sent! ✓';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                form.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 3000);
        });
    }
}

// ==================
// Initialization
// ==================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize THREE.js
    initThreejs();
    
    // Initialize all animations
    initGsapAnimations();
    initNavigation();
    initParallax();
    initHoverEffects();
    initCtaButton();
    initFormSubmission();
});

// Refresh ScrollTrigger on window resize
window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
});
