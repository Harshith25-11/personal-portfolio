export default function Projects() {
  return (
    <section id="projects">
      <h2>Featured Projects</h2>

      <div className="projects-container">
        <div className="card">
          <h3>Learning Management System (LMS)</h3>
          <p><strong>Tech Stack:</strong> React, Spring Boot, MySQL, REST APIs</p>
          <p>A comprehensive web-based learning platform featuring:</p>
          <ul>
            <li>User authentication and role-based access (Admin, Instructor, Student)</li>
            <li>Course management and enrollment system</li>
            <li>Interactive course content delivery with progress tracking</li>
            <li>Assignment submission and grading system</li>
            <li>Discussion forums for collaborative learning</li>
            <li>Responsive UI with modern React components</li>
          </ul>
        </div>

        <div className="card">
          <h3>Car Rental Management System</h3>
          <p><strong>Tech Stack:</strong> Java, Spring Boot, SQL, MySQL</p>
          <p>A full-stack application for managing car rental operations:</p>
          <ul>
            <li>Vehicle inventory management and tracking</li>
            <li>Rental booking and reservation system</li>
            <li>Customer management and rental history</li>
            <li>Pricing and payment processing</li>
            <li>RESTful API backend with database normalization</li>
            <li>Advanced filtering and search capabilities</li>
          </ul>
        </div>

        <div className="card">
          <h3>Multimodal AI Crop Disease Detection</h3>
          <p><strong>Tech Stack:</strong> Python, TensorFlow, Deep Learning, Keras</p>
          <p>An intelligent AI model for agricultural disease detection:</p>
          <ul>
            <li>Detects pests and diseases across multiple crop types (maize, cassava, cashew, tomato)</li>
            <li>Multimodal learning approach combining image and text data</li>
            <li>High accuracy plant disease classification</li>
            <li>Support for real-time image analysis</li>
            <li>Potential to assist farmers in early disease detection and prevention</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
