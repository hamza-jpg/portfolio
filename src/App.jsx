import './App.css';
import myPhoto from './assets/profile.png';

function App() {
  const projects = [
    {
      id: 1,
      name: "Smart Document Scanner",
      techStack: ["Python", "OpenCV", "NumPy"],
      description: "Developed a fault-tolerant computer vision pipeline that automatically detects, flattens, and enhances documents from raw photographs, handling complex backgrounds and low-contrast conditions.",
      githubLink: "https://github.com/hamza-jpg/smart-document-scanner" 
    },
    {
      id: 2,
      name: "Hospital Management System",
      techStack: ["Java"],
      description: "Built a comprehensive application automating patient registration, appointment tracking, and doctor assignments.",
      githubLink: "https://github.com/Halilkafadar/DS_project_2025" 
    }
  ];
  // We are pulling these straight from your CV!
  const skills = [
    "Java", "Python", "C#", "OpenCV", "NumPy", "Pandas", 
    "Matplotlib", "Git / GitHub", "Data Structures", "OOP", "AI"
  ];

  return (
    <div className="portfolio-container">
      <header className="hero">
        {/* Placeholder image - we will replace this with your actual photo next! */}
        <img src={myPhoto} alt="Mehmet Hamza" className="profile-pic" />
        
        <h1>MEHMET HAMZA ÖĞRETMİŞ</h1>
        
        
        <div className="about-me">
          <p>
            I am a Computer Engineering student at Manisa Celal Bayar University specializing in data analysis, artificial intelligence, and computer vision.
          </p>
          <p>
            My core engineering philosophy revolves around building robust, real-world solutions—whether that means designing a dynamic routing architecture to process low-contrast images or optimizing backend data pipelines. Through hands-on work, I have developed a strong appreciation for classical image processing mathematics. Moving forward, my primary goal is to integrate these foundational algorithms with advanced deep learning frameworks to create intelligent, scalable computer vision applications.
          </p>
          <p>
            When I step away from the keyboard, you can usually find me playing the guitar or bass, analyzing the complex rhythms of progressive rock and jazz-metal, or reading contemporary literature.
          </p>
        </div>

        <div className="contact-links">
          <a href="mailto:hamzaogretmis@gmail.com">Email</a>
          <a href="https://github.com/hamza-jpg" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/hamza-ogretmis-4b0585331/" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </header>

      {/* NEW: Skills Section */}
      <section className="skills-section">
        <h3>TECH ARSENAL</h3>
        <div className="skills-container">
          {skills.map((skill, index) => (
            <span key={index} className="skill-badge">{skill}</span>
          ))}
        </div>
      </section>

      <section className="projects-section">
        <h3>PROJECTS</h3>
        <div className="project-grid">
          {projects.map((project) => (
            <a 
              key={project.id} 
              href={project.githubLink} 
              target="_blank" 
              rel="noreferrer" 
              className="project-card"
            >
              <h4>{project.name}</h4>
              <p className="tech-stack"><strong>Tech:</strong> {project.techStack.join(", ")}</p>
              <p>{project.description}</p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;