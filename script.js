document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 15, 13, 0.95)';
            navbar.style.padding = '0.5rem 0';
            navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.03)';
            navbar.style.padding = '1rem 0';
            navbar.style.boxShadow = 'none';
        }
    });

    // Mobile Menu Toggle
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // Reveal Animations on Scroll
    const reveals = document.querySelectorAll('.reveal');
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });

    // Typewriter Effect
    const typewriterElement = document.getElementById('typewriter');
    const words = ["Md. Sanyul Islam", "a Frontend Web Developer", "a Web3 Enthusiast", "a Creative Thinker"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        const currentWord = words[wordIndex];
        if (isDeleting) {
            typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 150;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typeSpeed = 2000; // Pause at the end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    type();

    // Project Data
    const projects = {
        1: {
            name: "TechWave",
            image: "assets/project1.png",
            stack: "JavaScript, HTML, CSS",
            desc: "A modern, responsive landing page and web platform designed to showcase innovative technology solutions. Focused on clean UI/UX and smooth interactions.",
            live: "https://sanyul-islam.github.io/TechWave/",
            github: "https://github.com/Sanyul-islam/TechWave",
            challenges: "Achieving a premium look and feel with pure CSS and ensuring cross-browser compatibility.",
            future: "Converting into a full-scale tech news and resource hub with user accounts."
        },
        2: {
            name: "GitHub Issue Tracker",
            image: "assets/project2.png",
            stack: "JavaScript, HTML, CSS",
            desc: "A project management tool inspired by GitHub issues, enabling users to track bugs, tasks, and project progress effectively.",
            live: "https://sanyul-islam.github.io/Github-Issue-Tracker/",
            github: "https://github.com/Sanyul-islam/Github-Issue-Tracker",
            challenges: "Implementing a clean and intuitive UI for tracking multiple issues across different projects.",
            future: "Integrating with the GitHub API to sync issues directly from repositories."
        },
        3: {
            name: "Job Tracker",
            image: "assets/project3.png",
            stack: "JavaScript, HTML, CSS",
            desc: "A specialized web application for tracking job applications, managing interview statuses, and organizing the job search process effectively.",
            live: "https://sanyul-islam.github.io/job-tracker/",
            github: "https://github.com/Sanyul-islam/job-tracker",
            challenges: "Designing a user-friendly dashboard to manage complex job application states.",
            future: "Adding automated interview reminders and integration with job search boards."
        }
    };

    // Modal Logic
    const modal = document.getElementById('project-modal');
    const modalBody = document.getElementById('modal-body');
    const closeBtn = document.querySelector('.close-modal');
    const viewBtns = document.querySelectorAll('.view-details');

    viewBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-project');
            const project = projects[id];
            
            modalBody.innerHTML = `
                <div class="modal-grid">
                    <div class="modal-img">
                        <img src="${project.image}" alt="${project.name}" style="width:100%; border-radius:12px; margin-bottom:2rem;">
                    </div>
                    <div class="modal-info">
                        <h2 style="font-size:2.5rem; color:var(--accent-color); margin-bottom:1rem;">${project.name}</h2>
                        <p style="margin-bottom:1.5rem;"><strong>Tech Stack:</strong> ${project.stack}</p>
                        <p style="margin-bottom:1.5rem;">${project.desc}</p>
                        <div style="display:flex; gap:1rem; margin-bottom:2rem;">
                            <a href="${project.live}" class="btn btn-primary" target="_blank" rel="noopener noreferrer">Live Demo</a>
                            <a href="${project.github}" class="btn btn-outline" target="_blank" rel="noopener noreferrer">GitHub Repo</a>
                        </div>
                        <h3 style="margin-bottom:0.5rem; color:var(--accent-color);">Challenges Faced</h3>
                        <p style="margin-bottom:1.5rem;">${project.challenges}</p>
                        <h3 style="margin-bottom:0.5rem; color:var(--accent-color);">Future Plans</h3>
                        <p>${project.future}</p>
                    </div>
                </div>
            `;
            
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });
    });

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    window.addEventListener('click', (e) => {
        if (e.target == modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });


    // Form Submission (Simulated)
    const contactForm = document.querySelector('.contact-form');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you! Your message has been sent successfully.');
        contactForm.reset();
    });
});
