import React from 'react';
import './AboutUs.css';
import teamPhoto from '../assets/memory1.png';

const About = () => {
  return (
    <div className="about-container">
      <div className="about-content">
        <div className="about-text-section">
          <h1 className="timeline-year">2026</h1>
          <p className="timeline-date">Microsoft Tech Community</p>

          <p className="about-description">
            The Microsoft Tech Community (MTC) is a student-led initiative built around the Microsoft Student Ambassadors (MSA) program, designed to bring together learners passionate about technology, innovation, and collaboration. These communities exist at the university or regional level, where ambassadors and core members organize workshops, hackathons, study groups, and hands-on projects to spread knowledge of Microsoft technologies like Azure, AI, and Power Platform. The MTC provides a supportive environment for students to learn by doing, connect with industry professionals, and collaborate on real-world challenges. By participating, members not only upskill in cutting-edge tech but also build leadership, teamwork, and communication skills, making the community a gateway to both personal growth and career opportunities in the global tech ecosystem.
          </p>

          <div className="separator-dots">
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>

        </div>

        <div className="about-image-section">
          <div className="image-glow"></div>
          <div className="team-image-wrapper">
            <div className="team-image-inner">
              <img
                src={teamPhoto}
                alt="The MLSA Team"
                className="team-image"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;