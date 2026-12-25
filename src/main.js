
import './style.css'

document.querySelector('#app').innerHTML = `
  <!-- NAVBAR -->
  <nav class="navbar">
    <a href="#home" class="logo">IRVAN<span>.</span></a>

    <button class="menu-toggle" id="menu-toggle"
      aria-label="Buka menu" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>

    <div class="nav-links" id="nav-links">
      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#education">Education</a>
      <a href="#skills">Skills</a>
      <a href="#experience">Experience</a>
      <a href="#projects">Projects</a>
      <a href="#certificates">Achievements</a>
      <a href="#contact">Contact</a>
    </div>
  </nav>

  <main>

    <!-- HERO -->
    <section id="home" class="hero section">
      <div class="hero-content">
        <p class="eyebrow">WELCOME TO MY PORTFOLIO</p>

        <h1>Hi, I'm <span>I Wayan Irvan Valentino</span></h1>

        <h2>Informatics Student | Aspiring Full-Stack Developer</h2>

        <p class="hero-description">
          I am passionate about technology, web development, and building
          digital solutions that are useful and meaningful.
        </p>

        <div class="hero-buttons">
          <a href="#projects" class="btn-primary">Explore My Work</a>
          <a href="#contact" class="btn-outline">Contact Me</a>

          <a
            href="${import.meta.env.BASE_URL}CV_I_Wayan_Irvan_Valentino.pdf"
            class="btn-outline"
            download="CV_I_Wayan_Irvan_Valentino.pdf"
          >
            Download CV
          </a>
        </div>
      </div>

      <div class="hero-image">
        <div class="image-glow"></div>
        <img
          src="${import.meta.env.BASE_URL}images/profil.webp"
          alt="Foto I Wayan Irvan Valentino"
        >
      </div>
    </section>

    <!-- ABOUT -->
    <section id="about" class="section">
      <p class="eyebrow">GET TO KNOW ME</p>
      <h2 class="section-title">About <span>Me</span></h2>

      <div class="about-card">
        <p>
          Hello! My name is I Wayan Irvan Valentino. I am an Informatics
          student at Universitas Teknokrat Indonesia. I am interested in
          programming, website development, mobile applications,
          and artificial intelligence.
        </p>

        <p>
          I enjoy learning new technologies, participating in
          organizational activities, and developing projects
          that improve my technical and creative skills.
        </p>
      </div>
    </section>

    <!-- EDUCATION -->
    <section id="education" class="section">
      <p class="eyebrow">MY ACADEMIC JOURNEY</p>
      <h2 class="section-title">My <span>Education</span></h2>

      <div class="projects-grid">
        <article class="project-card">
          <div class="project-number">01</div>
          <h3>Universitas Teknokrat Indonesia</h3>
          <p>Informatics Study Program</p>
          <span>2024 – Present</span>

          <p>
            Currently pursuing an education in Informatics,
            with an interest in programming, software development,
            and information technology.
          </p>
        </article>
      </div>
    </section>

    <!-- SKILLS -->
    <section id="skills" class="section">
      <p class="eyebrow">WHAT I CAN DO</p>
      <h2 class="section-title">My <span>Skills</span></h2>

      <div class="skills-grid">
        <div class="skill-card">
          <h3>Frontend</h3>
          <p>HTML, CSS, JavaScript, Tailwind CSS</p>
        </div>

        <div class="skill-card">
          <h3>Backend</h3>
          <p>PHP, Laravel, MySQL</p>
        </div>

        <div class="skill-card">
          <h3>Mobile</h3>
          <p>Flutter, Dart, Firebase</p>
        </div>

        <div class="skill-card">
          <h3>Tools</h3>
          <p>Git, GitHub, VS Code, Figma, Postman</p>
        </div>
      </div>
    </section>

    <!-- EXPERIENCE -->
    <section id="experience" class="section">
      <p class="eyebrow">MY ORGANIZATIONAL JOURNEY</p>
      <h2 class="section-title">My <span>Experience</span></h2>

      <div class="projects-grid">
        <article class="project-card">
          <div class="project-number">01</div>
          <h3>UKM HIDATE Teknokrat</h3>
          <p>Organization Member</p>
          <span>Universitas Teknokrat Indonesia</span>

          <p>
            Active member of UKM HIDATE Teknokrat,
            participating in organizational activities
            and student events.
          </p>
        </article>

        <article class="project-card">
          <div class="project-number">02</div>
          <h3>SIKRAB 2025</h3>
          <p>Consumption Committee</p>
          <span>2025</span>

          <p>
            Participated as a committee member in the
            consumption division during SIKRAB 2025.
          </p>
        </article>

        <article class="project-card">
          <div class="project-number">03</div>
          <h3>SIKRAB 2026</h3>
          <p>HPDD Committee</p>
          <span>2026</span>

          <p>
            Participated as a committee member in the
            HPDD division during SIKRAB 2026.
          </p>
        </article>
      </div>
    </section>

    <!-- PROJECTS -->
    <section id="projects" class="section">
      <p class="eyebrow">MY LEARNING JOURNEY</p>
      <h2 class="section-title">My <span>Projects</span></h2>

      <p class="projects-intro">
        Some academic and learning projects I have worked on
        during my studies.
      </p>

      <div class="projects-grid">

        <!-- FINDIT -->
        <article class="project-card">
          <div class="project-number">01</div>

          <div style="
            background: linear-gradient(135deg, #ff8a00, #ffb347);
            border-radius: 14px;
            padding: 35px 15px;
            margin: 15px 0;
            text-align: center;
            color: #171717;
          ">
            <div style="font-size: 55px;">🔎</div>
            <h2 style="color: #171717; margin: 10px 0;">FindIt</h2>
            <p style="color: #292929;">Lost & Found Application</p>
            <small>Illustrative Preview</small>
          </div>

          <h3>FindIt</h3>

          <p>
            A Flutter-based learning project for reporting
            lost and found items with Firebase integration.
          </p>

          <div style="display:flex; flex-wrap:wrap; gap:8px; margin:15px 0;">
            <span>Flutter</span>
            <span>Dart</span>
            <span>Firebase</span>
            <span>Firestore</span>
          </div>

          <p style="font-size:13px; color:#ff9b32;">
            Academic Project · Preview Illustration
          </p>
        </article>

        <!-- ECOCARE AI -->
        <article class="project-card">
          <div class="project-number">02</div>

          <div style="
            background: linear-gradient(135deg, #b8e986, #e0f7d5);
            border-radius: 14px;
            padding: 35px 15px;
            margin: 15px 0;
            text-align: center;
            color: #173b20;
          ">
            <div style="font-size: 55px;">🌱</div>
            <h2 style="color: #173b20; margin: 10px 0;">EcoCare AI</h2>
            <p style="color: #245a32;">AI for a Greener Future</p>
            <small>Illustrative Preview</small>
          </div>

          <h3>EcoCare AI</h3>

          <p>
            A Flutter learning project focused on integrating
            an AI API to support environmental education.
          </p>

          <div style="display:flex; flex-wrap:wrap; gap:8px; margin:15px 0;">
            <span>Flutter</span>
            <span>Dart</span>
            <span>Gemini API</span>
          </div>

          <p style="font-size:13px; color:#ff9b32;">
            Learning Project · Preview Illustration
          </p>
        </article>

        <!-- WASTE DETECTION -->
        <article class="project-card">
          <div class="project-number">03</div>

          <div style="
            background: linear-gradient(135deg, #183b70, #2864a5);
            border-radius: 14px;
            padding: 35px 15px;
            margin: 15px 0;
            text-align: center;
            color: white;
          ">
            <div style="font-size: 55px;">♻️</div>
            <h2 style="color: white; margin: 10px 0;">Waste Detection</h2>
            <p style="color: #e0eaff;">Waste Classification</p>
            <small>Illustrative Preview</small>
          </div>

          <h3>Waste Detection</h3>

          <p>
            A computer vision learning project exploring
            waste classification using the YOLOv8 model.
          </p>

          <div style="display:flex; flex-wrap:wrap; gap:8px; margin:15px 0;">
            <span>Python</span>
            <span>YOLOv8</span>
            <span>OpenCV</span>
          </div>

          <p style="font-size:13px; color:#ff9b32;">
            Academic Project · Preview Illustration
          </p>
        </article>

      </div>
    </section>

    <!-- CERTIFICATES AND ACHIEVEMENTS -->
    <section id="certificates" class="section">
      <p class="eyebrow">MY ACHIEVEMENTS</p>

      <h2 class="section-title">
        Certificates & <span>Achievements</span>
      </h2>

      <div class="projects-grid certificate-grid">
        <article class="project-card certificate-card">
          <div class="project-number">01</div>

          <img
            src="${import.meta.env.BASE_URL}images/certificates/gebyar-fsip-2026.webp"
            alt="Sertifikat Juara 2 Gebyar FSIP 2026"
            class="certificate-image"
          >

          <div class="certificate-info">
            <h3>2nd Place – Gebyar FSIP 2026</h3>
            <p>Badminton Ganda Putra</p>
            <p>Gebyar FSIP 2026</p>
            <span>18 July 2026</span>
          </div>
        </article>

        <article class="project-card certificate-card">
          <div class="project-number">02</div>

          <img
            src="${import.meta.env.BASE_URL}images/certificates/foto-prestasi.webp"
            alt="Dokumentasi prestasi badminton Gebyar FSIP 2026"
            class="certificate-image"
          >

          <div class="certificate-info">
            <h3>Achievement Documentation</h3>
            <p>Badminton Ganda Putra</p>
            <p>Gebyar FSIP 2026</p>
            <span>Personal Achievement Photo</span>
          </div>
        </article>
      </div>
    </section>

    <!-- CONTACT -->
    <section id="contact" class="section">
      <p class="eyebrow">LET'S CONNECT</p>
      <h2 class="section-title">Contact <span>Me</span></h2>

      <div class="contact-card">
        <h3>Let's Work Together!</h3>

        <p>
          Have a project idea or want to collaborate?
          Feel free to reach out. I would love to hear from you.
        </p>

        <form id="contact-form" class="contact-form">

          <div class="form-group">
            <label for="fullname">Full Name</label>
            <input
              type="text"
              id="fullname"
              name="fullname"
              placeholder="Enter your full name"
              required
            >
          </div>

          <div class="form-group">
            <label for="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
            >
          </div>

          <div class="form-group">
            <label for="subject">Subject</label>
            <input
              type="text"
              id="subject"
              name="subject"
              placeholder="Enter message subject"
            >
          </div>

          <div class="form-group">
            <label for="message">Your Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Write your message here..."
              required
            ></textarea>
          </div>

          <button type="submit" class="btn-primary form-submit">
            Send Message
          </button>

          <p
            id="form-note"
            class="form-note"
            aria-live="polite"
          ></p>
        </form>

        <div class="contact-links">
          <a
            href="mailto:i_wayan_irvan@teknokrat.ac.id"
            class="btn-primary"
          >
            Email Me
          </a>

          <a
            href="https://wa.me/628583216896"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-outline"
          >
            WhatsApp
          </a>

          <a
            href="https://github.com/iwayanirvan-droid/I-wayan-irvan-v"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-outline"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>

  </main>

  <!-- FOOTER -->
  <footer>
    <p>
      © ${new Date().getFullYear()}
      I Wayan Irvan Valentino. All rights reserved.
    </p>
  </footer>
`

// NAVBAR SCROLL EFFECT
const navbar = document.querySelector('.navbar')

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50)
})

// SCROLL REVEAL ANIMATION
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show')
      observer.unobserve(entry.target)
    }
  })
}, {
  threshold: 0.15
})

document.querySelectorAll(
  '.section-title, .about-card, .skill-card, .project-card, .contact-card'
).forEach((element) => {
  element.classList.add('reveal')
  observer.observe(element)
})

// MOBILE NAVIGATION
const menuToggle = document.querySelector('#menu-toggle')
const navLinks = document.querySelector('#nav-links')

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('active')

  menuToggle.classList.toggle('active', isOpen)
  menuToggle.setAttribute('aria-expanded', String(isOpen))
})

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active')
    menuToggle.classList.remove('active')
    menuToggle.setAttribute('aria-expanded', 'false')
  })
})

// BACK TO TOP BUTTON
const backToTop = document.createElement('button')

backToTop.id = 'back-to-top'
backToTop.innerHTML = '↑'
backToTop.setAttribute('aria-label', 'Kembali ke atas')

document.body.appendChild(backToTop)

window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 400)
})

backToTop.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
})

// CONTACT FORM VALIDATION DEMO
const contactForm = document.querySelector('#contact-form')
const formNote = document.querySelector('#form-note')

contactForm.addEventListener('submit', (event) => {
  event.preventDefault()

  if (!contactForm.checkValidity()) {
    contactForm.reportValidity()
    return
  }

  alert(
    'Form berhasil divalidasi! Fitur pengiriman pesan belum diaktifkan.'
  )

  formNote.textContent =
    'Form berhasil divalidasi! Fitur pengiriman pesan belum diaktifkan.'

  contactForm.reset()
})
