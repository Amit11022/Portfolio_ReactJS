import React, { useState } from "react";

function Work() {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Website",
      technology: "React",
      description: "Online shopping website with cart functionality.",
    },
    {
      id: 2,
      title: "Portfolio Website",
      technology: "React",
      description: "Personal portfolio showcasing projects and skills.",
    },
    {
      id: 3,
      title: "Weather App",
      technology: "JavaScript",
      description: "Weather forecasting application using API.",
    },
    {
      id: 4,
      title: "Calculator",
      technology: "JavaScript",
      description: "Basic calculator with arithmetic operations.",
    },
    {
      id: 5,
      title: "Blog Website",
      technology: "React",
      description: "Blog application with multiple pages.",
    },
    {
      id: 6,
      title: "Landing Page",
      technology: "HTML/CSS",
      description: "Responsive landing page design.",
    },
  ];

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || project.technology === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <section className="work-section" id="work">
      <h1 className="section-title">
        My Work
      </h1>

      <div className="work-controls">
        <input
          className="search-input"
          type="text"
          placeholder="Search Project"
          value={search}
          onChange={(e) => setSearch(e.target.value)}/>

        <select
          className="filter-select"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}>

          <option value="All">All</option>
          <option value="React">React</option>
          <option value="JavaScript">JavaScript</option>
          <option value="HTML/CSS">HTML/CSS</option>
        </select>
      </div>

      <div className="project-grid">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <div
              key={project.id}
              className="project-card">
                
              <h2>{project.title}</h2>

              <span className="project-tech">
                {project.technology}
              </span>

              <p>{project.description}</p>

              <button className="project-btn">
                 View Details
              </button>
            </div>
          ))
        ) : (
          <h3>No Project Found</h3>
        )}
      </div>
    </section>
  );
}

export default Work;