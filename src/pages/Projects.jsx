import React, { useState } from 'react';
import '../styles/Projects.css';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const districts = [
    {
      id: "PLP-01",
      title: "Oil Spill Dispersion Model",
      category: "Professional",
      location: "Pertamina Patra Niaga (IT Plumpang)",
      desc: "Modeling oil spill movement for advanced mitigation strategies.",
      tags: ["Python", "Environmental Modeling", "Oil & Gas"],
      color: "var(--accent-blue)",
      size: "large"
    },
    {
      id: "LAB-02",
      title: "PAH Sediment Analysis",
      category: "Research",
      location: "Final Thesis Project",
      desc: "Analyzing Polycyclic Aromatic Hydrocarbons using GC-MS technology.",
      tags: ["GC-MS", "Lab Research"],
      color: "var(--accent-pink)",
      size: "medium"
    },
    {
      id: "EDU-03",
      title: "Marine Ecosystem Dynamics",
      category: "Teaching",
      location: "Teaching Assistant Role",
      desc: "Leading practical labs and grading for undergraduate ecosystems courses.",
      tags: ["Leadership", "Ecology"],
      color: "var(--accent-yellow)",
      size: "small"
    },
    {
      id: "WEB-04",
      title: "Urban Portfolio V3",
      category: "Dev",
      location: "Personal Project",
      desc: "A minimalist city-themed React application with Vite integration.",
      tags: ["React", "Vite", "UI/UX"],
      color: "#00ffcc",
      size: "medium"
    }
  ];

  const filteredDistricts = activeFilter === 'All' 
    ? districts 
    : districts.filter(d => d.category === activeFilter);

  return (
    <div className="projects-wrapper">
      <div className="projects-header">
        <h1 className="district-title">City <span>Index</span></h1>
        <div className="filter-bar">
          {['All', 'Professional', 'Research', 'Teaching', 'Dev'].map(f => (
            <button 
              key={f} 
              className={activeFilter === f ? 'active' : ''}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="city-map-grid">
        {filteredDistricts.map((item) => (
          <div 
            key={item.id} 
            className={`project-district ${item.size}`}
            style={{ '--district-color': item.color }}
          >
            <div className="district-tag">{item.id}</div>
            <div className="district-info">
              <span className="category">{item.category}</span>
              <h3>{item.title}</h3>
              <p className="location">@ {item.location}</p>
              <p className="description">{item.desc}</p>
              <div className="tags">
                {item.tags.map(t => <span key={t}>#{t}</span>)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;