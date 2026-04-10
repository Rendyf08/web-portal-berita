// Function untuk toggle dark mode
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    const themeToggle = document.getElementById('themeToggle');
    themeToggle.textContent = isDarkMode ? '☀️' : '🌙';
    localStorage.setItem('darkMode', isDarkMode);
}

// Load dark mode preference
function loadDarkModePreference() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        document.getElementById('themeToggle').textContent = '☀️';
    }
}

// Function untuk toggle hamburger menu
function toggleHamburger() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

// Function untuk buka modal berita
function openArticleModal(title, content, imageSrc) {
    const modal = document.getElementById('articleModal');
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').textContent = content;
    document.getElementById('modalImage').src = imageSrc;
    modal.style.display = 'block';
}

// Function untuk tutup modal
function closeArticleModal() {
    const modal = document.getElementById('articleModal');
    modal.style.display = 'none';
}

// Function untuk menampilkan section yang dipilih dan menyembunyikan yang lain
function showSection(sectionId) {
    // Sembunyikan semua content-section
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Tampilkan section yang dipilih
    const selectedSection = document.getElementById(sectionId);
    if (selectedSection) {
        selectedSection.classList.add('active');
    }

    // Update active link di navigation
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    event.target.classList.add('active');
}

// Form submission handler
document.addEventListener('DOMContentLoaded', function() {
    // Load dark mode preference on page load
    loadDarkModePreference();

    // Theme toggle button
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleDarkMode);
    }

    // Hamburger menu toggle
    const hamburger = document.getElementById('hamburger');
    if (hamburger) {
        hamburger.addEventListener('click', toggleHamburger);
    }

    // Modal functionality untuk "Baca Selengkapnya"
    const articleLinks = document.querySelectorAll('article a');
    articleLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const article = this.closest('article');
            const title = article.querySelector('h3').textContent;
            const image = article.querySelector('img').src;
            let content = article.querySelector('p');
            
            // Jika ada beberapa paragraf, ambil semua
            let fullContent = '';
            const paragraphs = article.querySelectorAll('p');
            paragraphs.forEach(p => {
                if (fullContent) fullContent += '\n\n';
                fullContent += p.textContent;
            });
            
            // Jika tidak ada paragraf, tampilkan pesan default
            if (!fullContent) {
                fullContent = 'Konten berita lengkap akan ditampilkan di sini. Terus pantau portal kami untuk update terbaru.';
            }
            
            openArticleModal(title, fullContent, image);
        });
    });

    // Close modal functionality
    const modal = document.getElementById('articleModal');
    const closeBtn = document.querySelector('.close');
    const closeModalBtn = document.getElementById('closeModalBtn');

    if (closeBtn) {
        closeBtn.addEventListener('click', closeArticleModal);
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeArticleModal);
    }

    // Close modal when clicking outside of it
    if (modal) {
        window.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeArticleModal();
            }
        });
    }

    // Close menu when a link is clicked on mobile
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const hamburger = document.getElementById('hamburger');
            const navMenu = document.getElementById('nav-menu');
            if (window.innerWidth <= 768) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });

    const registrationForm = document.querySelector('.registration-form');
    
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Ambil nilai dari semua input
            const nama = document.getElementById('nama').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const umur = document.getElementById('umur').value;
            const tanggalLahir = document.getElementById('tanggal_lahir').value;
            
            // Validasi form
            if (nama && email && password && umur && tanggalLahir) {
                // Tampilkan pesan sukses
                alert(`Pendaftaran Berhasil!\n\nData yang Anda daftarkan:\n` +
                      `- Nama: ${nama}\n` +
                      `- Email: ${email}\n` +
                      `- Umur: ${umur} tahun\n` +
                      `- Tanggal Lahir: ${tanggalLahir}`);
                
                // Bersihkan form
                registrationForm.reset();
            } else {
                alert('Mohon isi semua field form!');
            }
        });
    }

    // Set Beranda sebagai section default yang aktif
    showSection('beranda');
});

// Event listener untuk input dengan validasi real-time
document.addEventListener('DOMContentLoaded', function() {
    const emailInput = document.getElementById('email');
    const umurInput = document.getElementById('umur');
    const passwordInput = document.getElementById('password');

    // Validasi email real-time
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (this.value && !emailRegex.test(this.value)) {
                this.style.borderColor = '#e74c3c';
                this.title = 'Format email tidak valid';
            } else {
                this.style.borderColor = '#e0e0e0';
                this.title = '';
            }
        });
    }

    // Validasi umur real-time
    if (umurInput) {
        umurInput.addEventListener('change', function() {
            if (this.value < 13) {
                this.style.borderColor = '#e74c3c';
                this.title = 'Umur minimal 13 tahun';
            } else if (this.value > 120) {
                this.style.borderColor = '#e74c3c';
                this.title = 'Umur tidak valid';
            } else {
                this.style.borderColor = '#e0e0e0';
                this.title = '';
            }
        });
    }

    // Indikator kekuatan password
    if (passwordInput) {
        passwordInput.addEventListener('input', function() {
            let strength = 'Lemah';
            let color = '#e74c3c';

            if (this.value.length >= 8) {
                if (/[A-Z]/.test(this.value) && /[0-9]/.test(this.value)) {
                    strength = 'Kuat';
                    color = '#27ae60';
                } else {
                    strength = 'Sedang';
                    color = '#f39c12';
                }
            }

            console.log(`Kekuatan password: ${strength}`);
            this.style.borderColor = color;
        });
    }
});
