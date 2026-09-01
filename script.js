const galleries = {
            nextpark: {
                title: 'NextPark — aperçu du projet',
                images: [
                    'images/img05.jpg',
                    'images/img06.jpg',
                    'images/img07.jpg',
                    'images/img08.jpg'
                    ,'images/img09.jpg'
                ,
                    'images/img10.jpg',
                    'images/img11.jpg'
                ]
            },
            planifia: {
                title: 'Planifia — aperçu du projet',
                images: [
                    'images/img12.jpg',
                    'images/img13.jpg'
                ]
            }
        };

        function openGallery(key) {
            const g = galleries[key];
            if (!g) return;
            document.getElementById('galleryTitle').textContent = g.title;
            const container = document.getElementById('galleryImages');
            container.innerHTML = '';
            g.images.forEach(src => {
                const img = document.createElement('img');
                img.src = src;
                container.appendChild(img);
            });
            document.getElementById('galleryOverlay').classList.add('open');
        }

        function closeGallery() {
            document.getElementById('galleryOverlay').classList.remove('open');
        }

        function setTheme(theme) {
            document.body.classList.toggle('light', theme === 'light');
            document.getElementById('darkBtn').classList.toggle('active', theme === 'dark');
            document.getElementById('lightBtn').classList.toggle('active', theme === 'light');
        }

        function sendContactMessage(event) {
            event.preventDefault();
            const form = document.getElementById('contactForm');
            const status = document.getElementById('contactStatus');
            const btn = document.getElementById('contactSubmitBtn');

            btn.disabled = true;
            btn.textContent = 'Sending...';

            fetch('https://formspree.io/f/mjyvykra', {
                method: 'POST',
                body: new FormData(form),
                headers: { 'Accept': 'application/json' }
            }).then(response => {
                if (response.ok) {
                    status.textContent = "Message sent! I'll get back to you soon.";
                    status.style.color = 'var(--pink)';
                    status.style.display = 'block';
                    form.reset();
                } else {
                    status.textContent = 'Something went wrong. Please try again or email me directly.';
                    status.style.color = 'var(--text-muted)';
                    status.style.display = 'block';
                }
            }).catch(() => {
                status.textContent = 'Something went wrong. Please try again or email me directly.';
                status.style.color = 'var(--text-muted)';
                status.style.display = 'block';
            }).finally(() => {
                btn.disabled = false;
                btn.textContent = 'Send Message';
            });

            return false;
        }
