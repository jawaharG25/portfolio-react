import './App.css';
import './App.css';


function App() {
  return (
    <>
      <nav>
        <a href="#about">About Me</a>
        <a href="#resume">Resume</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
      </nav>

      <section id="about" className="about">
        <img src="/ph1.jpg" alt="My Photo" />

        <h2>About Me</h2>
        <p>
          Hi, I'm Jawahar G, a passionate and motivated Computer Science Engineering graduate with a strong interest in building modern, user-friendly web applications. I enjoy working with technologies like Python, Machine Learning, and Frontend Development (HTML, CSS, JavaScript). I'm always eager to learn new tools and frameworks, and I love solving real-world problems through code. My goal is to grow as a full-stack developer while contributing to impactful tech projects.
        </p>
      </section>

      <section id="resume" className="resume">
        <h2>Resume</h2>
        <p>Download my resume below:</p>
       <a href="/resume.pdf" download target="_blank" rel="noopener noreferrer">
  Download Resume
</a>

      </section>

      <section id="projects">
        <h2>Projects</h2>
        <div className="project-list">
          <div className="project">
            <h3>Job Portal (Full Stack)</h3>
            <p>
              Developed a job portal application using <strong>Java Spring Boot, MongoDB, Swagger, and React</strong>, designed to connect job seekers with employers. The app enables employers to post jobs and allows job seekers to search and apply effectively.
            </p>
            <p><strong>Tech Stack:</strong> Java, Spring Boot, MongoDB, React, Swagger</p>
            <a href="https://github.com/jawaharG25/Java-Full-Stack-100days" target="_blank" rel="noreferrer">🔗 GitHub / Demo Link</a>
          </div>

          <div className="project">
            <h3>Anime E-commerce Website (Frontend)</h3>
            <p>
              Built a visually appealing and user-friendly e-commerce website focused on anime merchandise. Implemented the frontend using <strong>HTML and CSS</strong> with a responsive layout, engaging product displays, and optimized performance across devices.
            </p>
            <p><strong>Tech Stack:</strong> HTML, CSS</p>
            <a href="#" target="_blank" rel="noreferrer">🔗 GitHub / Demo Link</a>
          </div>
        </div>
      </section>

      <section id="skills">
        <h2>Skills</h2>

        <div className="skill-category">
          <h3>Programming Languages</h3>
          <div className="skills-list">
            <div className="skill">Python</div>
            <div className="skill">C</div>
            <div className="skill">Java</div>
          </div>
        </div>

        <div className="skill-category">
          <h3>Web Development</h3>
          <div className="skills-list">
            <div className="skill">HTML5</div>
            <div className="skill">CSS3</div>
            <div className="skill">JavaScript</div>
            <div className="skill">Responsive Design</div>
          </div>
        </div>

        <div className="skill-category">
          <h3>Tools & Technologies</h3>
          <div className="skills-list">
            <div className="skill">Git</div>
            <div className="skill">GitHub</div>
            <div className="skill">Firebase</div>
            <div className="skill">VS Code</div>
          </div>
        </div>
      </section>

      <footer>
        &copy; 2025 My Portfolio. All rights reserved.
      </footer>
    </>
  );
}

export default App;
