import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./LandingPage.css";

function LandingPage() {
    const navigate = useNavigate();   
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  

  const handleSubmit = () => {
    if (!name) return alert("Please enter your name");
    if (!email) return alert("Please enter your email");
    if (!message) return alert("Please enter your message");

    alert(`Thank you, ${name}! Your message has been sent.`);
    setName(""); setEmail(""); setMessage("");
  };

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo-container">
          <img src="logo.jpeg" alt="LifeBox Logo" className="logo" />
          <span className="logo-text">LifeBox NextGen</span>
        </div>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#team">Team</a>
          <a href="#contact">Contact</a>
          <button
  className="login-btn"
  onClick={() => navigate("/login")}
>
  Login
</button>

          
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="overlay">
          <h1>Empower Your Business <br /> with Innovative Tech</h1>
          <p>LifeBox NextGen delivers modern digital solutions for business growth.</p>
          <button className="cta-btn">Get Started</button>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section light about">
  <div className="about-container">

    {/* IMAGE + CAPTION */}
<div className="about-image">
  <h2 className="about-title"><center>About Us</center></h2>

  <img src="lifebox.jpeg" alt="Founder - LifeBox NextGen" />

  <div className="image-caption">
    <h4>Bhanu Prakash Reddy</h4>
    <span>Founder & CEO – LifeBox NextGen</span><br /><br />
  </div>
</div>


    {/* CONTENT */}
    <div className="about-content">

  <p className="about-text">
    LifeBox NextGen is a future-focused technology startup initiative under
    <strong> NextGen FreeEdu</strong>, delivering scalable, secure, and
    intelligent digital solutions for the modern digital world.
  </p>

  <p className="about-text">
    Founded and headquartered in <strong>Plannedu District</strong>, LifeBox NextGen
    was started with a strong vision to bridge the gap between education and
    real-world industry requirements through practical, hands-on learning
    and innovation.
  </p>

  <p className="about-subtext">
    As a growing startup company, we focus on empowering students, startups,
    and enterprises by combining modern web technologies, cloud platforms,
    cybersecurity practices, and AI-driven innovation.
  </p>

  <p className="about-subtext">
    Our mission is to create industry-ready professionals and deliver
    reliable technology solutions while nurturing local talent and
    supporting digital growth from Plannedu District to the global stage.
  </p>

</div>

  </div>
</section>


      {/* TEAM */}
      <section id="team" className="team-section">
        <h2>Our Core Team</h2>
        <div className="team-members">
          <div className="member">
            <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Tech Lead" />
            <h4>Tech Lead</h4>
            <span>Full Stack Developer</span>
          </div>
          <div className="member">
            <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Cloud Engineer" />
            <h4>Cloud Engineer</h4>
            <span>AWS • DevOps</span>
          </div>
          <div className="member">
            <img src="https://randomuser.me/api/portraits/men/56.jpg" alt="AI Specialist" />
            <h4>AI Specialist</h4>
            <span>ML • Data Science</span>
          </div>
          <div className="member">
            <img src="https://randomuser.me/api/portraits/women/65.jpg" alt="UI/UX Designer" />
            <h4>UI/UX Designer</h4>
            <span>Product & Design</span>
          </div>
          <div className="member">
            <img src="https://randomuser.me/api/portraits/men/78.jpg" alt="Project Manager" />
            <h4>Project Manager</h4>
            <span>Operations & Planning</span>
          </div>
        </div>
      </section>

{/* SERVICES */}
<section id="services" className="services-section">
  <h2>Our Services</h2>
  <div className="service-cards">
    <div className="service-card">
      <img
        src="web.jpeg"
        alt="Web Development"
      />
      <h4>Web Development</h4>
      <p>Create responsive, modern websites using the latest technologies.</p>
      <button className="book-btn">Book Now</button>
    </div>

    <div className="service-card">
      <img
        src="ui-ux-design.png"
        alt="UI/UX Design"
      />
      <h4>UI/UX Design</h4>
      <p>Design beautiful, user-friendly interfaces to enhance the user experience.</p>
      <button className="book-btn">Book Now</button>
    </div>

    <div className="service-card">
      <img
        src="software.png"
        alt="Software Testing"
      />
      <h4>Software Testing</h4>
      <p>Ensure your applications are bug-free, secure, and perform perfectly.</p>
      <button className="book-btn">Book Now</button>
    </div>
  </div>
</section>
{/* COURSES */}
<section id="courses" className="courses-section fade-up">
  <h2 className="courses-title fade-in">Courses Available</h2>

  <p className="courses-subtitle fade-in">
    Industry-ready programs designed to build real-world skills
  </p>

  <div className="courses-container">

    <div className="course-card fade-up" style={{ animationDelay: "0.2s" }}>
      <img src="https://images.unsplash.com/photo-1518770660439-4636190af475" />
      <h3>Full Stack Development</h3>
      <p>
        Frontend + Backend + Database + Deployment with real-time projects.
      </p>
      <button className="course-btn">Enroll Now</button>
    </div>

    <div className="course-card fade-up" style={{ animationDelay: "0.4s" }}>
      <img src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4" />
      <h3>Python Programming</h3>
      <p>
        Python basics to advanced, automation, backend & data handling.
      </p>
      <button className="course-btn">Enroll Now</button>
    </div>

    <div className="course-card fade-up" style={{ animationDelay: "0.6s" }}>
      <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b" />
      <h3>Cyber Security</h3>
      <p>
        Ethical hacking, penetration testing & network security.
      </p>
      <button className="course-btn">Enroll Now</button>
    </div>

  </div>
</section>

{/* REVIEWS */}
<section id="reviews" className="reviews-glass">
  <h2 className="reviews-heading fade-in">What Learners Say</h2>
  <p className="reviews-tagline fade-in">
    Real feedback from LifeBox NextGen learners
  </p>

  <div className="glass-reviews">

    <div className="glass-card fade-up" style={{ animationDelay: "0.1s" }}>
      <div className="review-badge">FS</div>
      <h4>Full Stack Development</h4>
      <p>
        Hands-on projects, real deployment, and excellent mentoring.
        I feel industry-ready now.
      </p>
      <div className="review-footer">
        ⭐⭐⭐⭐⭐ <span>5.0</span>
      </div>
    </div>

    <div className="glass-card fade-up" style={{ animationDelay: "0.3s" }}>
      <div className="review-badge python">PY</div>
      <h4>Python Programming</h4>
      <p>
        Crystal clear explanation from basics to advanced automation
        with practical tasks.
      </p>
      <div className="review-footer">
        ⭐⭐⭐⭐⭐ <span>5.0</span>
      </div>
    </div>

    <div className="glass-card fade-up" style={{ animationDelay: "0.5s" }}>
      <div className="review-badge cyber">CS</div>
      <h4>Cyber Security</h4>
      <p>
        Real ethical hacking labs and security tools.
        Best learning experience ever.
      </p>
      <div className="review-footer">
        ⭐⭐⭐⭐⭐ <span>5.0</span>
      </div>
    </div>

  </div>
</section>


      {/* CONTACT */}
      <section id="contact" className="section contact">
        <h2>Contact Us</h2>
        <p>Have a question or want to work with us? Send a message!</p>
        <div className="contact-form">
          <input type="text" placeholder="Your Name" value={name} onChange={(e)=>setName(e.target.value)} />
          <input type="email" placeholder="Your Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
          <textarea placeholder="Your Message" rows="5" value={message} onChange={(e)=>setMessage(e.target.value)}></textarea>
          <button className="send-btn" onClick={handleSubmit}>Send Message</button>
        </div>
      </section>
      

<footer className="footer-new">

  {/* MAIN HEADING */}
  <h2 className="footer-title">
    Reach Us Out Here
    <span className="footer-line"></span>
  </h2>

  {/* CONTACT CARDS */}
  <div className="footer-contact-cards">

    <div className="contact-card">
      <div className="icon">📞</div>
      <p>+91 98765 43210</p>
    </div>

    <div className="contact-card">
      <div className="icon">✉️</div>
      <p>lifeboxnextgen@gmail.com</p>
    </div>

  </div>

  {/* LINKS */}
  <div className="footer-links">
    <a href="#about">About</a>
    <a href="#services">Services</a>
    <a href="#courses">Courses</a>
    <a href="#contact">Contact</a>
  </div>

  {/* COPYRIGHT */}
  <p className="footer-copy">
    © 2026 LifeBox NextGen. All rights reserved.
  </p>

</footer>

    </div>
  );
}

export default LandingPage;
