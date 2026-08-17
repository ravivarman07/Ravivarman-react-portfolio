const projects = [
  {
    number: "01",
    type: "AI / ML",
    title: "Phishing Email Detector",
    description: "Classifies emails as phishing or legitimate using NLP and machine-learning features.",
    tags: ["Python", "NLP", "Scikit-learn"],
    linkLabel: "GitHub repository",
  },
  {
    number: "02",
    type: "DEEP LEARNING",
    title: "Gesture-Driven Virtual Tutor",
    description: "An AI-powered communication learning concept combining computer vision and deep learning for interactive tutoring.",
    tags: ["OpenCV", "MediaPipe", "CNN"],
    linkLabel: "View project",
  },
  {
    number: "03",
    type: "ANALYTICS",
    title: "Data Analytics Dashboard",
    description: "Transforms raw business data into clear KPIs, trends and decision-ready visual insights.",
    tags: ["Excel", "SQL", "Power BI"],
    linkLabel: "View dashboard",
  },
  {
    number: "04",
    type: "WEB DEVELOPMENT",
    title: "Professional Portfolio",
    description: "A responsive personal brand website with interactive sections, smooth motion and a recruiter-focused layout.",
    tags: ["React", "CSS", "Vite"],
    linkLabel: "View project",
  },
  {
    number: "05",
    type: "AI",
    title: "Artificial Intelligence Model",
    description: "A machine-learning model concept for intelligent prediction, classification and automation workflows.",
    tags: ["Python", "TensorFlow", "PyTorch"],
    linkLabel: "View project",
  },
  {
    number: "06",
    type: "WEB DEVELOPMENT",
    title: "Student Attendance Management System",
    description: "A practical web application for managing student attendance and maintaining structured records.",
    tags: ["HTML", "CSS", "JavaScript", "MySQL"],
    linkLabel: "View project",
  },
];

export default function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="section-head reveal">
        <div className="section-no">03</div>
        <div>
          <p className="eyebrow">SELECTED WORK</p>
          <h2>
            Projects that <em>matter.</em>
          </h2>
        </div>
        <p className="section-note">A selection of AI, analytics and development work.</p>
      </div>

      <div className="projects">
        {projects.map((project, index) => (
          <article className="project reveal" key={project.title}>
            <div className={`project-art art-${(index % 3) + 1}`}>
              <span>{project.number}</span>
              {index === 0 && (
                <div className="mini-chart"><i /><i /><i /><i /><i /></div>
              )}
              {index === 1 && (
                <div className="scan">GESTURE<br /><b>VISION</b></div>
              )}
              {index >= 2 && (
                <div className="dashboard">
                  <b>{index === 2 ? "84.6%" : "AI"}</b>
                  <small>{index === 2 ? "INSIGHT SCORE" : "PROJECT"}</small>
                  <div className="bars"><i /><i /><i /><i /></div>
                </div>
              )}
            </div>

            <div className="project-body">
              <div className="project-type">{project.type}</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tags">
                {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <a href="#contact" className="project-link">
                {project.linkLabel} <span>↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
