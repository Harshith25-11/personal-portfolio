export default function Skills() {
  const skillCategories = [
    {
      title: "Core Programming Languages",
      skills: [
        { name: "Java", percentage: 90 },
        { name: "Python", percentage: 85 }
      ]
    },
    {
      title: "Frontend Development",
      skills: [
        { name: "React.js", percentage: 80 },
        { name: "HTML & CSS", percentage: 85 },
        { name: "JavaScript", percentage: 75 }
      ]
    },
    {
      title: "Backend Development",
      skills: [
        { name: "Spring Boot", percentage: 80 },
        { name: "REST APIs", percentage: 85 }
      ]
    },
    {
      title: "Databases",
      skills: [
        { name: "SQL (MySQL, PostgreSQL)", percentage: 85 },
        { name: "MongoDB", percentage: 70 }
      ]
    },
    {
      title: "AI/ML & Data Science",
      skills: [
        { name: "Machine Learning", percentage: 75 },
        { name: "Deep Learning (TensorFlow, Keras)", percentage: 70 }
      ]
    },
    {
      title: "Tools & Technologies",
      skills: [
        { name: "Git & GitHub", percentage: 80 },
        { name: "VS Code, IntelliJ IDEA", percentage: 85 },
        { name: "Linux & Command Line", percentage: 75 }
      ]
    }
  ];

  return (
    <section id="skills">
      <h2 className="gradient-text">Technical Skills</h2>
      
      <div className="skills-container">
        {skillCategories.map((category, idx) => (
          <div key={idx} className="skill-category">
            <h3>{category.title}</h3>
            {category.skills.map((skill, index) => (
              <div key={index} className="skill">
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <p>{skill.name}</p>
                  <span className="skill-value">{skill.percentage}%</span>
                </div>
                <div className="bar">
                  <div className="progress" style={{ width: `${skill.percentage}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
