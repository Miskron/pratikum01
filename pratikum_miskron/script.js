// Interaktif: Tampilkan keahlian di beranda
const showMoreBtn = document.getElementById('showMoreBtn');
const skillsDiv = document.getElementById('skills');
if (showMoreBtn && skillsDiv) {
    showMoreBtn.addEventListener('click', () => {
        skillsDiv.classList.toggle('hidden');
        showMoreBtn.textContent = skillsDiv.classList.contains('hidden') ? 'Lihat Keahlian Saya' : 'Sembunyikan Keahlian';
    });
}

// Interaktif: Form kontak
const contactForm = document.getElementById('contactForm');
const formResult = document.getElementById('formResult');
if (contactForm && formResult) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        if (name && email && message) {
            formResult.textContent = `Terima kasih, ${name}! Pesan Anda sudah terkirim.`;
            formResult.classList.remove('hidden');
            contactForm.reset();
        } else {
            formResult.textContent = 'Mohon lengkapi semua data.';
            formResult.classList.remove('hidden');
        }
    });
}