        const toggle = document.querySelector('.menu-toggle'), nav = document.querySelector('.nav-links');
        if (toggle && nav) {
            toggle.addEventListener('click', () => {const open = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); toggle.textContent = open ? '×' : '☰'});
            nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.textContent = '☰'}));
        }
        const observer = new IntersectionObserver(entries => entries.forEach(entry => {if (entry.isIntersecting) {entry.target.classList.add('visible'); observer.unobserve(entry.target)} }), {threshold: .12});
        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
        const yearEl = document.getElementById('year');
        if (yearEl) yearEl.textContent = new Date().getFullYear();
        const dateInput = document.getElementById('date');
        if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];
        const bookingForm = document.getElementById('booking-form');
        if (bookingForm) bookingForm.addEventListener('submit', e => {e.preventDefault(); const form = e.currentTarget; if (!form.reportValidity()) return; document.getElementById('form-message').textContent = 'Thanks for your enquiry! This demo is not connected to a booking inbox yet. Please connect a form backend before launch.';});
        const newsletterButton = document.querySelector('.newsletter button');
        if (newsletterButton) newsletterButton.addEventListener('click', () => {const input = document.querySelector('.newsletter input'); if (input.checkValidity() && input.value) {input.value = ''; input.placeholder = 'Thanks for your interest!'} else {input.reportValidity()} });
