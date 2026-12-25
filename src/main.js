
import './style.css'

document.querySelector('#app').innerHTML = `
  <nav class="navbar">
    <a href="#home" class="logo">IRVAN<span>.</span></a>

    <button class="menu-toggle" id="menu-toggle" aria-label="Buka menu" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>

    <div class="nav-links" id="nav-links">
      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#skills">Skills</a>
      <a href="#projects">Projects</a>
      <a href="#certificates">Certificates</a>
      <a href="#contact">Contact</a>
    </div>
  </nav>

  <main>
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
        </div>
      </div>

      <div class="hero-image">
        <div class="image-glow"></div>
        <img src="/images/profil.webp" alt="Foto I Wayan Irvan Valentino">
      </div>
    </section>

    <section id="about" class="section">
      <p class="eyebrow">GET TO KNOW ME</p>
      <h2 class="section-title">About <span>Me</span></h2>

      <div class="about-card">
        <p>
          Hello! My name is I Wayan Irvan Valentino. I am an Informatics
          student who is interested in programming, website development,
          mobile applications, and artificial intelligence.
        </p>
        <p>
          I enjoy learning new technologies and developing projects
          that improve my technical and creative skills.
        </p>
      </div>
    </section>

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

    <section id="projects" class="section">
      <p class="eyebrow">SOME THINGS I HAVE BUILT</p>
      <h2 class="section-title">My <span>Projects</span></h2>

      <div class="projects-grid">
        <article class="project-card">
          <div class="project-number">01</div>
          <h3>FindIt</h3>
          <p>Flutter and Firebase application for reporting lost and found items.</p>
          <span>Flutter · Firebase</span>
        </article>

        <article class="project-card">
          <div class="project-number">02</div>
          <h3>EcoCare AI</h3>
          <p>A learning project focused on integrating an AI API into a Flutter application.</p>
          <span>Flutter · AI API</span>
        </article>

        <article class="project-card">
          <div class="project-number">03</div>
          <h3>Waste Detection</h3>
          <p>Waste classification project using the YOLOv8 object detection model.</p>
          <span>Python · YOLOv8</span>
        </article>
      </div>
    </section>

    <section id="certificates" class="section">
      <p class="eyebrow">MY ACHIEVEMENTS</p>
      <h2 class="section-title">My <span>Certificates</span></h2>

      <div class="projects-grid certificate-grid">
        <article class="project-card certificate-card">
          <div class="project-number">01</div>
          <div class="certificate-info">
            <h3>Certificate 01</h3>
            <p>Tambahkan nama sertifikat asli kamu di sini.</p>
          </div>
        </article>

        <article class="project-card certificate-card">
          <div class="project-number">02</div>
          <div class="certificate-info">
            <h3>Certificate 02</h3>
            <p>Tambahkan nama sertifikat asli kamu di sini.</p>
          </div>
        </article>

        <article class="project-card certificate-card">
          <div class="project-number">03</div>
          <div class="certificate-info">
            <h3>Certificate 03</h3>
            <p>Tambahkan nama sertifikat asli kamu di sini.</p>
          </div>
        </article>
      </div>
    </section>

    <section id="contact" class="section">
      <p class="eyebrow">LET'S CONNECT</p>
      <h2 class="section-title">Contact <span>Me</span></h2>

      <div class="contact-card">
        <h3>Let's Work Together!</h3>
        <p>
          Have a project idea or want to collaborate?
          Feel free to reach out. I would love to hear from you.
        </p>

        <div class="contact-links">
          <a href="mailto:i_wayan_irvan@teknokrat.ac.id" class="btn-primary">
            Email Me
          </a>

          <a href="https://wa.me/628583216896"
             target="_blank"
             rel="noopener noreferrer"
             class="btn-outline">
            WhatsApp
          </a>

          <a href="https://github.com/iwayanirvan-droid/I-wayan-irvan-v"
             target="_blank"
             rel="noopener noreferrer"
             class="btn-outline">
            GitHub
          </a>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <p>© ${new Date().getFullYear()} I Wayan Irvan Valentino. All rights reserved.</p>
  </footer>
`

// Navbar ketika halaman di-scroll
const navbar = document.querySelector('.navbar')

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50)
})

// Animasi elemen ketika masuk layar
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

// Menu navigasi HP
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

// Tombol kembali ke atas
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
