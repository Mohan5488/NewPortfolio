import React, { useState } from 'react';
import '../Projects/Projects.css';

const projects = [
  {
    title: "EHR Management System",
    description: "A digital platform for patients and doctors to manage health records efficiently.",
    image: "/assets/p1.png",
    tags: ["Django", "PostgreSQL","Html","Css","JS"],
    codeLink: "https://github.com/Mohan5488/Dbms_EHRMS_pbl",
    video:'/assets/video/Electronic Health Record Management System - All your health info, In single place (4).mp4'
  },
  {
    title :"Classroom Hub",
    description :"A collaborative platform for classroom discussions, events, and knowledge sharing.",
    image: "/assets/p5.png",
    tags: ["React","Django rest Framework", "Sqlite"],
    siteLink: "https://krishnamohan-classroom-hub.netlify.app/",
    codeLink: "https://github.com/Mohan5488/classroom_hub",
    video:'/assets/video/Classroom Hub.mov'
  },
  {
    title: "Multi-channel Agent",
    description: "A LangGraph-based AI agent that sends emails, posts to LinkedIn, chats, and performs web searches—all from a single prompt without manual login.",
    image: "/assets/p16.png",
    tags: ["Python", "LangGraph", "LangChain", "Human-in-the-Loop", "Email Automation", "LinkedIn API"],
    codeLink: "https://github.com/Mohan5488/Multi-channel-agent",
    video: "/assets/video/Mulit channel agent.mp4"
  },
  {
    title: "Internship - Cow unique Identification",
    description: "An AI-based system trained on cow images to identify lost cows and retrieve farmer details, helping reunite them with their owners.",
    image: "/assets/p15.png",
    tags: ["Python", "Django", "ML",'OpenCV', "internship"],
    codeLink: "https://github.com/Mohan5488/Cow_detection"
  },
  {
    title: "YouTube Clone",
    description: "This project was a fantastic opportunity to dive deeper into building real-world applications, focusing on user interaction, responsive design, and API handling.",
    image: "/assets/p3.png",
    tags: ["React","Google API"],
    siteLink: "https://krishnamohan-youtube-clone.netlify.app/",
    codeLink: "https://github.com/Mohan5488/Youtube_clone"
  },
  {
    title: "Bulk YouTube Video Downloader",
    description: "A tool that allows you to download all videos from a YouTube channel just by providing the channel link.",
    image: "/assets/p2.png",
    tags: ["Django", "PostgreSQL","Html","Css","JS"],
    codeLink: "https://github.com/Mohan5488/youtube_videos_downloaders",
    video:"/assets/video/utube Bulk video downloader.mov"
  },
  {
    title :"Face Mask Detection",
    description :"Object Detection done by tensorflow and pretrained YOLO5 for face mask detection ",
    image: "/assets/P6.png",
    tags: ["python", "tensorflow", "yolo5", "Google colab"],
    codeLink: "https://github.com/Mohan5488/Object_detection"
  },
  {
    title :"House Price Detection",
    description :"This is a simple web application that uses machine learning to predict house prices based on various factors such as location, size, and amenities. The data used for training the model is from the Kaggle House Prices dataset. ",
    image: "/assets/p9.png",
    tags: ["Django","Html","Css","JS", "ML","python"],
    codeLink: "https://github.com/Mohan5488/House_prediction_ML"
  },
  {
    "title": "Potato Disease Detection",
    "description": "A CNN model to detect diseases in potato leaves using image classification.",
    "image": "/assets/p7.png",
    "tags": ["Deep Learning", "CNN", "Image Classification", "Python", "Keras", "Flask/Django"],
    "codeLink": "https://github.com/Mohan5488/potato-disease-classification"
  },
  {
    "title": "Face Mask Detection",
    "description": "CNN + MobileNetV2 model to classify images with or without masks.",
    "image": "/assets/p8.png",
    "tags": ["Deep Learning", "CNN", "Transfer Learning", "TensorFlow", "Image Classification", "Python"],
    "codeLink": "https://github.com/Mohan5488/face_mask_detection"
  },
  {
    title:"Face Recognition",
    description: "Deep learning-based face recognition using encodings and Euclidean distance.",
    image:"assets/p10.png",
    tags : ["Python", "OpenCV", "face_recognition", "Deep Learning", "Computer Vision"],
    codeLink:"https://github.com/Mohan5488/FaceRecognition",
    video:'/assets/video/FaceRecogniton.mov'
  },
  {
  title: "Conversational Q&A Chatbot (LLaMA 3 + LangChain + Groq)",
  description: "An Interactive AI chatbot using LLaMA 3 for contextual Q&A and smart interactions.",
  image: "/assets/p11.png",
  tags: ["Python", "Streamlit", "LangChain", "Groq", "LLaMA 3", "Hugging Face"],
  siteLink: "https://huggingface.co/spaces/Krishna5488/krishna-streamlit-app",
  codeLink: "https://huggingface.co/spaces/Krishna5488/krishna-streamlit-app/tree/main"
  },
  {
  title: "AI-Powered Social Media Post Generator",
  description: "Generates custom social media posts based on input tone and platform.",
  image: "/assets/p12.png",
  tags: ["Python", "Streamlit", "LangChain", "Groq", "LLaMA 3", "AI Content", "Social Media"],
  siteLink: "https://huggingface.co/spaces/Krishna5488/BlogPostGen",
  codeLink: "https://huggingface.co/spaces/Krishna5488/BlogPostGen/tree/main"
  },
  {
  "title": "Film Bot Assistant – AI-Powered Movie News Research Tool",
  "description": "Ask natural language questions about movie articles using AI and vector search.",
  "image": "/assets/p13.png",
  "tags": ["Python", "Streamlit", "LangChain", "Groq", "LLaMA 3", "AI", "Vector Search", "MovieBot", "Film Assistant"],
  "codeLink": "https://huggingface.co/spaces/Krishna5488/FilmBotAssistant/tree/main"
  },
  {
    title: "Internship - Sales QTY Prediction",
    description: "Predicts product sales quantity using Word2Vec and RandomForest.",
    image: "/assets/p14.png",
    tags: ["Python", "Streamlit","Word2Vec", "ML", "RandomForest", "internship"],
    siteLink: "https://huggingface.co/spaces/Krishna5488/Sales_QTY_prediction",
    codeLink: "https://github.com/Mohan5488/Sales-price-prediction"
  },
];
// projects.reverse()

const Projects = () => {
  const [showVideo, setShowVideo] = useState(false);
  const [currentVideo, setCurrentVideo] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [filteredProjects, setFilteredProjects] = useState(projects);

  const handleVideoClick = (videoPath) => {
    setCurrentVideo(videoPath);
    setShowVideo(true);
  };

  const closeVideo = () => {
    setShowVideo(false);
    setCurrentVideo("");
  };
  return (
    <div className='container' id='project'>
      <div className="wrapper">
        <h2 className='title' >Projects</h2>
        <p className='desc'>Here are a couple of projects I've worked on...</p>
        <div className="tabs">
        <button
          className={`tab ${activeTab === "All" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("All");
            setFilteredProjects(projects);
          }}
        >
          All
        </button>
        <button
          className={`tab ${activeTab === "Web Development" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("Web Development");
            setFilteredProjects(projects.filter(project => project.tags.includes("React") || project.tags.includes("Django")));
          }}
        >
          Web Development
        </button>
        <button
          className={`tab ${activeTab === "Machine Learning" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("Machine Learning");
            setFilteredProjects(projects.filter(project => project.tags.includes("ML") || project.tags.includes("tensorflow") || project.tags.includes("Deep Learning")));
          }}
        >
          Machine Learning
        </button>
        <button
          className={`tab ${activeTab === "Langchain" ? "active" : ""}`}   
          onClick={() => {
            setActiveTab("Langchain");
            setFilteredProjects(projects.filter(project => project.tags.includes("Langchain") || project.tags.includes("LLaMA 3") || project.tags.includes("LangChain")));
          }}
        >
          Langchain
        </button>
        <button
          className={`tab ${activeTab === "LangGraph" ? "active" : ""}`}   
          onClick={() => {
            setActiveTab("LangGraph");
            setFilteredProjects(projects.filter(project => project.tags.includes("LangGraph")));
          }}
        >
          LangGraph
        </button>
        <button
          className={`tab ${activeTab === "Internship" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("Internship");
            setFilteredProjects(projects.filter(project => project.tags.includes("internship")));
          }}
        >
          Internship
        </button>
        <button
          className={`tab ${activeTab === "Others" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("Others");
            setFilteredProjects(projects.filter(project => !project.tags.includes("React") && !project.tags.includes("Django") && !project.tags.includes("ML") && !project.tags.includes("AI")));
          }}
        >
          Others
        </button>
        
      </div>
        <div className="projects">
          {filteredProjects.map((project, index) => (
            <div className="box" key={index}>
              <div className="image">
                <img src={project.image} alt={project.title} />
              </div>
              <div className="tags">
                {project.tags.map((tag, i) => (
                  <span key={i}>{tag}</span>
                ))}
              </div>
              <div className="description">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
              <div className='view'>
                {project.siteLink && <a href={project.siteLink} className="project-link" target="_blank" rel="noopener noreferrer">Visit Site</a>}
                <a href={project.codeLink} className='project-link' target="_blank" rel="noopener noreferrer">View Code</a>
                {project.video && (
                  <button onClick={() => handleVideoClick(project.video)} className="project-link">
                    View Video
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {showVideo && (
          <div className="video-modal">
            <div className="video-content">
              <button onClick={closeVideo} className="close-btn">✖</button>
              <video width="100%" height="auto" controls autoPlay>
                <source src={currentVideo} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Projects;
