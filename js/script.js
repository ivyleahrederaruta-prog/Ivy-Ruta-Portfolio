document.addEventListener('mousemove', function (e) {
    let body = document.querySelector('body');
    let particle = document.createElement('span');
    particle.classList.add('particle');

    // Position the particle at the cursor
    let x = e.offsetX;
    let y = e.offsetY;

    // Account for scrolling if using absolute/fixed positioning relative to window
    // But e.offsetX/Y are relative to target. 
    // Better to use pageX/Y for absolute positioning on body
    x = e.pageX;
    y = e.pageY;

    particle.style.left = x + 'px';
    particle.style.top = y + 'px';

    // Randomize size
    let size = Math.random() * 8 + 4; // 4px to 12px
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';

    // Randomize animation duration slightly
    particle.style.animationDuration = (Math.random() * 1 + 0.5) + 's';

    body.appendChild(particle);

    // Remove particle after animation
    setTimeout(function () {
        particle.remove();
    }, 1500);

    // Move Cursor Glow
    const glow = document.querySelector('.cursor-glow');
    if (glow) {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
    }
});

/* Lightbox Logic */
let activeGallery = [];
let activeGalleryIndex = 0;

function setLightboxImage(src, caption) {
    document.getElementById("lightbox-img").src = src;
    document.getElementById("lightbox-caption").innerText = caption || "";
}

function openLightbox(src) {
    var lightbox = document.getElementById("lightbox");
    lightbox.style.display = "flex";
    lightbox.style.alignItems = "center";
    lightbox.style.justifyContent = "center";
    activeGallery = [];
    document.getElementById("lightbox-prev").style.display = "none";
    document.getElementById("lightbox-next").style.display = "none";
    setLightboxImage(src, "");
    document.body.style.overflow = "hidden";
}

function showGalleryImage(index) {
    if (!activeGallery.length) return;
    activeGalleryIndex = (index + activeGallery.length) % activeGallery.length;
    var img = activeGallery[activeGalleryIndex];
    setLightboxImage(img.src, (activeGalleryIndex + 1) + " / " + activeGallery.length + " — " + (img.alt || "Gallery image"));
}

function openGallery(images, index) {
    activeGallery = images;
    document.getElementById("lightbox").style.display = "flex";
    document.getElementById("lightbox").style.alignItems = "center";
    document.getElementById("lightbox").style.justifyContent = "center";
    document.getElementById("lightbox-prev").style.display = "block";
    document.getElementById("lightbox-next").style.display = "block";
    showGalleryImage(index || 0);
    document.body.style.overflow = "hidden";
}

function closeLightbox() {
    var lightbox = document.getElementById("lightbox");
    lightbox.style.display = "none";
    activeGallery = [];
    document.body.style.overflow = "auto";
}

document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.gallery-stack').forEach(function (stack) {
        var galleryImages = Array.from(stack.querySelectorAll('img'));
        var cover = stack.querySelector('.poster-item img');
        if (cover) cover.addEventListener('click', function () { openGallery(galleryImages, 0); });
    });

    document.querySelectorAll('.poster-item img, .insta-item img').forEach(function (img) {
        if (img.closest('.gallery-stack')) return;
        img.addEventListener('click', function () { openLightbox(this.src); });
    });

    var lightbox = document.getElementById("lightbox");
    lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) closeLightbox();
    });
    document.getElementById("lightbox-prev").addEventListener('click', function (e) { e.stopPropagation(); showGalleryImage(activeGalleryIndex - 1); });
    document.getElementById("lightbox-next").addEventListener('click', function (e) { e.stopPropagation(); showGalleryImage(activeGalleryIndex + 1); });
    document.addEventListener('keydown', function (e) {
        if (!activeGallery.length) return;
        if (e.key === 'ArrowLeft') showGalleryImage(activeGalleryIndex - 1);
        if (e.key === 'ArrowRight') showGalleryImage(activeGalleryIndex + 1);
        if (e.key === 'Escape') closeLightbox();
    });

    var serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(function (card) {
        card.style.cursor = 'pointer';
        card.addEventListener('click', function () {
            var img = this.querySelector('img').src;
            var title = this.querySelector('h3').innerText;
            var desc = this.querySelector('p').innerText;
            openServiceModal(img, title, desc);
        });
    });
    var serviceModal = document.getElementById("service-modal");
    serviceModal.addEventListener('click', function (e) {
        if (e.target === serviceModal) closeServiceModal();
    });
});

function openServiceModal(img, title, desc) {
    var modal = document.getElementById("service-modal");
    document.getElementById("service-modal-img").src = img;
    document.getElementById("service-modal-title").innerText = title;
    document.getElementById("service-modal-desc").innerText = desc;

    modal.style.display = "block"; // Use block or flex defined in CSS? It shares .lightbox which is flex in openLightbox... 
    // Wait, .lightbox class has display: none. 
    // openLightbox sets it to flex.
    // Let's set it to flex here too for consistency with centering if needed, but the content has margin: 5% auto.
    // If I use flex on parent, the margin auto on child works differently.
    // Let's stick to block so margin: 5% auto works.
    modal.style.display = "block";

    document.body.style.overflow = "hidden";

    // Add click event to the image inside the modal to open full-screen lightbox
    var modalImg = document.getElementById("service-modal-img");
    modalImg.style.cursor = "zoom-in";
    modalImg.onclick = function (e) {
        createHeartBurst(e.clientX, e.clientY);
        setTimeout(() => openLightbox(this.src), 200); // Slight delay to see hearts
    };
}

function closeServiceModal() {
    var modal = document.getElementById("service-modal");
    modal.style.display = "none";
    document.body.style.overflow = "auto";
}

/* Heart Burst Effect */
function createHeartBurst(x, y) {
    const container = document.body;
    const heartCount = 15;

    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('i');
        heart.classList.add('fas', 'fa-heart', 'burst-heart');

        // Randomize direction
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 100 + 50;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;

        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        heart.style.setProperty('--tx', `${tx}px`);
        heart.style.setProperty('--ty', `${ty}px`);

        // Randomize properties
        const size = Math.random() * 20 + 10;
        heart.style.fontSize = `${size}px`;
        heart.style.color = Math.random() > 0.5 ? 'var(--accent-pink)' : 'var(--accent-dark)';

        container.appendChild(heart);

        // Remove after animation
        setTimeout(() => {
            heart.remove();
        }, 800);
    }
}

// Attach heart burst to all clickable images
document.addEventListener('DOMContentLoaded', function () {
    var clickables = document.querySelectorAll('.poster-item img, .insta-item img, .service-card, .btn');
    clickables.forEach(function (el) {
        el.addEventListener('click', function (e) {
            createHeartBurst(e.clientX, e.clientY);
        });
    });
});

// Theme Toggle Logic
function toggleTheme() {
    const body = document.body;
    const toggleBtn = document.getElementById('theme-toggle');
    const icon = toggleBtn.querySelector('i');

    body.classList.toggle('dark-mode');

    // Update Icon and Save Preference
    if (body.classList.contains('dark-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
        localStorage.setItem('theme', 'dark');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
        localStorage.setItem('theme', 'light');
    }
}

// Check Local Storage on Load
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    const toggleBtn = document.getElementById('theme-toggle');
    const icon = toggleBtn.querySelector('i');

    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }

    // Start Headshot Dust
    setInterval(createHeadshotDust, 200);
});

// Headshot Dust Logic
function createHeadshotDust() {
    const wrapper = document.querySelector('.hero-img-wrapper');
    if (!wrapper) return;

    const particle = document.createElement('span');
    particle.classList.add('headshot-particle');

    // Random Position around the circle
    // Container is roughly 250px + borders.
    const size = Math.random() * 8 + 4; // 4-12px
    const x = Math.random() * 300 - 25; // -25 to 275 (wider than 250)
    const y = Math.random() * 300 - 25;

    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    particle.style.animationDuration = (Math.random() * 2 + 2) + 's'; // 2-4s

    wrapper.appendChild(particle);

    // Cleanup
    setTimeout(() => {
        particle.remove();
    }, 4000);
}

