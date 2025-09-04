export default function About() {
  return (
    <div style={{ padding: 20, maxWidth: 800, margin: "0 auto" }}>
      <h1>About Club Management System</h1>
      
      <section style={{ marginBottom: 30 }}>
        <h2>Overview</h2>
        <p>
          The Club Management System is a comprehensive platform designed to help student organizations 
          manage their members, events, and activities efficiently. Built with modern web technologies, 
          it provides an intuitive interface for both club administrators and members.
        </p>
      </section>

      <section style={{ marginBottom: 30 }}>
        <h2>Features</h2>
        <ul style={{ lineHeight: 1.8 }}>
          <li><strong>Member Management:</strong> Add, edit, and track club members with detailed profiles</li>
          <li><strong>Event Organization:</strong> Create and manage club events with attendance tracking</li>
          <li><strong>Attendance Tracking:</strong> Monitor member participation in club activities</li>
          <li><strong>Club Dashboards:</strong> Comprehensive overview of club statistics and activities</li>
          <li><strong>Department Integration:</strong> Organize members by academic departments</li>
          <li><strong>Search & Filter:</strong> Easily find members and events with powerful search tools</li>
          <li><strong>Slot Management:</strong> Schedule and manage time slots for activities</li>
        </ul>
      </section>

      <section style={{ marginBottom: 30 }}>
        <h2>Technology Stack</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div>
            <h3>Frontend</h3>
            <ul>
              <li>React.js</li>
              <li>React Router</li>
              <li>Modern JavaScript (ES6+)</li>
              <li>CSS3</li>
            </ul>
          </div>
          <div>
            <h3>Backend</h3>
            <ul>
              <li>Node.js</li>
              <li>Express.js</li>
              <li>MongoDB</li>
              <li>Mongoose ODM</li>
            </ul>
          </div>
        </div>
      </section>

      <section style={{ marginBottom: 30 }}>
        <h2>Getting Started</h2>
        <p>
          To get started with the Club Management System:
        </p>
        <ol style={{ lineHeight: 1.8 }}>
          <li>Contact your club administrator to get access</li>
          <li>Log in with your credentials</li>
          <li>Explore the dashboard to familiarize yourself with the features</li>
          <li>Start managing your club's members and events</li>
        </ol>
      </section>

      <section>
        <h2>Support</h2>
        <p>
          For technical support or questions about using the system, please visit our{" "}
          <a href="/help" style={{ color: "#007bff", textDecoration: "underline" }}>Help page</a>{" "}
          or contact your system administrator.
        </p>
      </section>
    </div>
  );
}
