import React from 'react'
import '../Education/Education.css'
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import { FaSchool } from 'react-icons/fa';
import { FaGraduationCap } from 'react-icons/fa';
import { GiNotebook } from 'react-icons/gi';

const education = {
  items: [
    {
      title: 'High School',
      subtitle: 'SCC, Adarsh Nagar, Visakhapatnam',
      year: '2011 - 2020',
      description:
        'I studied all the basic subjects and took part in school activities. This is where I first got interested in computers and technology.',
      icon: <FaSchool />,
      image: '/assets/skgs.png',
    },
    {
      title: 'Intermediate',
      subtitle: 'Narayana Jr College, CBM Compound, Asilmetta, Visakhapatnam',
      year: '2020 - 2022',
      description:
        'I chose the MPC (Maths, Physics, Chemistry) group and learned important concepts that helped me prepare for engineering. I also started learning basic coding.',
      icon: <GiNotebook />,
      image: '/assets/Narayana-Junior-College.jpg',
    },
    {
      title: 'Graduation',
      subtitle: 'MVGR College of Engineering, Vizianagaram',
      year: '2022 - 2026',
      description:
        'I am now studying Computer Science Engineering. I’ve learned to build websites and software. I also worked on projects to solve real problems',
      icon: <FaGraduationCap />,
      image: '/assets/mvgr.jpg',
    },
  ]
}

const Education = () => {
  return (
    <div className='container' id='education'>
      <div className="wrapper">
        <h2 className='title'>Education</h2>
        <p className='desc'>
          This is my education journey. I started with strong basics in school, studied science in college, and now I am learning computer science in engineering. Each step has helped me grow and learn new skills.
        </p>
        <VerticalTimeline>
          {education.items.map((e, index) => (
            <VerticalTimelineElement
              key={index}
              date={e.year}
              iconStyle={{ background: 'rgb(33, 150, 243)', color: '#fff' }}
              icon={e.icon}
              contentStyle={{
                background: "rgba(17, 25, 40, 0.83)",
                color: "#b1b2b3",
                border: "1px solid rgba(255, 255, 255, 0.125)",
                borderRadius: "16px",
                boxShadow: "rgba(23, 92, 230, 0.15) 0 4px 24px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center" }}>
                <div>
                  <img src={e.image} alt={e.title} style={{ marginRight: "5px", borderRadius: "5px" }} className="education-image" height={50} />
                </div>
                <div>
                  <h3 style={{ fontSize: "14px" }}>{e.title}</h3>
                  <h4 style={{ fontSize: "13px" }}>{e.subtitle}</h4>
                </div>
              </div>
              <p style={{ fontWeight: "300", fontSize: "13px" }}>{e.description}</p>
            </VerticalTimelineElement>
          ))}
        </VerticalTimeline>
      </div>
    </div>
  )
}

export default Education
