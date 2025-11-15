import React, { useEffect } from 'react';
import 'aos/dist/aos.css';
import AOS from 'aos';
import './about.css';

function About() {
    useEffect(() => {
        AOS.init();
    }, []);

    return (
        <section id="about">
            <h2 data-aos="fade-up">About Me</h2>
            <p className="aboutme" data-aos="fade-up">
                Hello, I'm <strong>Rajeswari Peram</strong>, a passionate student pursuing 
                <strong> B.Tech in Computer Science Engineering </strong> from 
                <strong> KMIT (Keshav Memorial Institute of Technology)</strong>,  
                graduating in <strong>2026</strong>.<br /><br />

                I love building full-stack applications and exploring Artificial Intelligence.  
                I have a strong foundation in web development, Machine Learning, and backend development.<br /><br />

                I enjoy solving problems, learning new technologies, and improving myself every day.  
                I’m passionate about creating meaningful projects—especially those related to  
                <strong>AI, ML, full-stack development, and automation</strong>.<br /><br />

                Apart from coding, I enjoy reading, learning new skills, and spending quality time with my family.
            </p>
        </section>
    );
}

export default About;
