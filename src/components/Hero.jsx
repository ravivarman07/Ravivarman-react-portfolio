import profilePhoto from "../assets/profile.jpg";
export default function Hero() {
  return (
<section className="hero section" id="home">
      <div className="hero-copy reveal">
        <div className="status"><span></span> OPEN TO OPPORTUNITIES</div>
        <p className="eyebrow">DATA ANALYST · AI/ML · DEVELOPER · CYBERSECURITY</p>
        <h1>I turn <em>data</em><br />into <strong>decisions.</strong></h1>
        <p className="lead">Hi, I'm <b>Ravivarman</b> — a Computer Science graduate focused on data analytics, machine learning and practical technology solutions.</p>
        <div className="actions">
          <a className="btn primary" href="#projects">Explore my work <span>↗</span></a>
          <a className="btn ghost" href="/resume.pdf" download>Download Resume <span>↓</span></a>
        </div>
        <div className="hero-meta">
          <div><strong>01</strong><span>Data Analytics</span></div>
          <div><strong>02</strong><span>AI / Machine Learning</span></div>
          <div><strong>03</strong><span>Web Development</span></div>
          <div><strong>04</strong><span>Cybersecurity</span></div>
        </div>
        <div className="trust-row"><span>✦ BE CSE Graduate</span><span>✦ Open to AI/ML & Data Roles</span><span>✦ India</span></div>
      </div>

      <div className="hero-visual reveal">
        <div className="halo"></div>
        <div className="profile-ring"><div className="profile"><img src={profilePhoto} alt="" /></div></div>
        <div className="orbit orbit-a"></div><div className="orbit orbit-b"></div>
        <div className="floating-card card-a"><span className="float-icon">⌁</span><div><b>Data Analytics</b><small>SQL · Python · Power BI</small></div></div>
        <div className="floating-card card-b"><span className="float-icon">✦</span><div><b>AI / ML</b><small>NLP · CNN · Computer Vision</small></div></div>
        <div className="floating-card card-c"><span className="float-icon">✦</span><div><b>Cybersecurity</b><small>Network Security · Cryptography · Ethical Hacking</small></div></div>
      </div>
    </section>
  );
}
