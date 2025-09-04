import { useState } from "react";

export default function Help() {
  const [activeSection, setActiveSection] = useState("general");

  const sections = {
    general: {
      title: "General Usage",
      content: (
        <div>
          <h3>Getting Started</h3>
          <p>Welcome to the Club Management System! Here's how to get started:</p>
          <ul style={{ lineHeight: 1.8 }}>
            <li><strong>Dashboard:</strong> Your main hub for accessing all features</li>
            <li><strong>Navigation:</strong> Use the top navigation bar to access different sections</li>
            <li><strong>Club Sidebar:</strong> Click the ☰ button to see all clubs and navigate between them</li>
            <li><strong>Search:</strong> Use search functions to quickly find members, events, or other data</li>
          </ul>
          
          <h3>Basic Navigation</h3>
          <ul style={{ lineHeight: 1.8 }}>
            <li>Use the top navigation bar to access main sections</li>
            <li>Click the hamburger menu (☰) to access club-specific dashboards</li>
            <li>Use breadcrumb navigation when available to go back</li>
            <li>Most pages have action buttons for common tasks</li>
          </ul>
        </div>
      )
    },
    members: {
      title: "Member Management",
      content: (
        <div>
          <h3>Adding Members</h3>
          <ul style={{ lineHeight: 1.8 }}>
            <li>Navigate to "Add Member" from the main menu</li>
            <li>Fill in required information: name, email, student ID</li>
            <li>Select the appropriate club and department</li>
            <li>Assign a position if applicable</li>
            <li>Save the member profile</li>
          </ul>
          
          <h3>Managing Members</h3>
          <ul style={{ lineHeight: 1.8 }}>
            <li>View all members in the Members section</li>
            <li>Use search and filters to find specific members</li>
            <li>Click on a member to view their attendance record</li>
            <li>Edit member information as needed</li>
          </ul>
          
          <h3>Attendance Tracking</h3>
          <ul style={{ lineHeight: 1.8 }}>
            <li>Access member attendance from the club dashboard</li>
            <li>View attendance rates and event participation</li>
            <li>Track attendance across different events</li>
            <li>Generate attendance reports</li>
          </ul>
        </div>
      )
    },
    events: {
      title: "Event Management",
      content: (
        <div>
          <h3>Creating Events</h3>
          <ul style={{ lineHeight: 1.8 }}>
            <li>Navigate to Events → "New Event"</li>
            <li>Enter event title, description, and details</li>
            <li>Set date, time, and location</li>
            <li>Assign the event to a specific club</li>
            <li>Save and publish the event</li>
          </ul>
          
          <h3>Managing Events</h3>
          <ul style={{ lineHeight: 1.8 }}>
            <li>View all events in the Events section</li>
            <li>Edit event details as needed</li>
            <li>Track event attendance</li>
            <li>Cancel or reschedule events if necessary</li>
          </ul>
          
          <h3>Event Attendance</h3>
          <ul style={{ lineHeight: 1.8 }}>
            <li>Mark attendance during or after events</li>
            <li>View attendance statistics</li>
            <li>Generate attendance reports</li>
            <li>Track member participation trends</li>
          </ul>
        </div>
      )
    },
    clubs: {
      title: "Club Management",
      content: (
        <div>
          <h3>Club Dashboard</h3>
          <ul style={{ lineHeight: 1.8 }}>
            <li>Access via the sidebar or direct navigation</li>
            <li>View club statistics and metrics</li>
            <li>Monitor member count and activity</li>
            <li>Track upcoming and past events</li>
          </ul>
          
          <h3>Managing Club Information</h3>
          <ul style={{ lineHeight: 1.8 }}>
            <li>Edit club details and description</li>
            <li>Update club contact information</li>
            <li>Manage club-specific settings</li>
            <li>View club activity history</li>
          </ul>
          
          <h3>Club Members Tab</h3>
          <ul style={{ lineHeight: 1.8 }}>
            <li>View all club members in one place</li>
            <li>Click "View Attendance" to see individual member records</li>
            <li>Add new members directly from the club dashboard</li>
            <li>Monitor member engagement and participation</li>
          </ul>
        </div>
      )
    },
    admin: {
      title: "Admin Features",
      content: (
        <div>
          <h3>Administrator Access</h3>
          <p>Admin users have additional capabilities:</p>
          <ul style={{ lineHeight: 1.8 }}>
            <li>Create and manage multiple clubs</li>
            <li>Access system-wide statistics</li>
            <li>Manage user accounts and permissions</li>
            <li>Configure system settings</li>
          </ul>
          
          <h3>System Settings</h3>
          <ul style={{ lineHeight: 1.8 }}>
            <li>Edit homepage description and weekly summary</li>
            <li>Manage site-wide configurations</li>
            <li>View system usage statistics</li>
            <li>Monitor system health and performance</li>
          </ul>
          
          <h3>Data Management</h3>
          <ul style={{ lineHeight: 1.8 }}>
            <li>Export data for reporting</li>
            <li>Backup and restore functionality</li>
            <li>Bulk operations for members and events</li>
            <li>Data integrity monitoring</li>
          </ul>
        </div>
      )
    }
  };

  return (
    <div style={{ padding: 20, maxWidth: 1200, margin: "0 auto" }}>
      <h1>Help & Documentation</h1>
      
      <div style={{ display: "grid", gridTemplateColumns: "250px 1fr", gap: 30, marginTop: 20 }}>
        {/* Sidebar Navigation */}
        <div>
          <h3 style={{ marginBottom: 15 }}>Topics</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {Object.entries(sections).map(([key, section]) => (
              <button
                key={key}
                onClick={() => setActiveSection(key)}
                style={{
                  padding: "10px 15px",
                  border: "1px solid #ddd",
                  borderRadius: 4,
                  background: activeSection === key ? "#007bff" : "white",
                  color: activeSection === key ? "white" : "#333",
                  cursor: "pointer",
                  textAlign: "left",
                  fontSize: "14px"
                }}
              >
                {section.title}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div>
          <div style={{ 
            border: "1px solid #ddd", 
            borderRadius: 8, 
            padding: 25,
            backgroundColor: "#f8f9fa"
          }}>
            <h2 style={{ marginTop: 0, color: "#007bff" }}>
              {sections[activeSection].title}
            </h2>
            {sections[activeSection].content}
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div style={{ marginTop: 40 }}>
        <h2>Frequently Asked Questions</h2>
        
        <div style={{ display: "grid", gap: 15 }}>
          <FAQItem 
            question="How do I reset my password?"
            answer="Contact your system administrator to reset your password. Password reset functionality may be available in future updates."
          />
          
          <FAQItem 
            question="Can I be a member of multiple clubs?"
            answer="Currently, each member profile is associated with one primary club. Contact your administrator if you need to participate in multiple clubs."
          />
          
          <FAQItem 
            question="How is attendance tracked?"
            answer="Attendance is manually recorded for each event. Event organizers can mark members as present or absent during or after events."
          />
          
          <FAQItem 
            question="Can I export attendance data?"
            answer="Attendance data can be viewed in the member dashboard. Export functionality may be available to administrators."
          />
          
          <FAQItem 
            question="Who can create new events?"
            answer="Event creation permissions depend on your role. Typically, club officers and administrators can create events."
          />
        </div>
      </div>

      {/* Contact Section */}
      <div style={{ 
        marginTop: 40, 
        padding: 20, 
        backgroundColor: "#e9ecef", 
        borderRadius: 8 
      }}>
        <h3>Still Need Help?</h3>
        <p>
          If you can't find the answer to your question here, please contact your system administrator 
          or club officer for assistance. They can provide additional guidance and support for using 
          the Club Management System.
        </p>
      </div>
    </div>
  );
}

function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ border: "1px solid #ddd", borderRadius: 8, overflow: "hidden" }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: "100%",
          padding: "15px 20px",
          background: "#f8f9fa",
          border: "none",
          textAlign: "left",
          cursor: "pointer",
          fontSize: "16px",
          fontWeight: "500",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        {question}
        <span style={{ fontSize: "18px" }}>{isOpen ? "−" : "+"}</span>
      </button>
      {isOpen && (
        <div style={{ padding: "15px 20px", backgroundColor: "white" }}>
          <p style={{ margin: 0, lineHeight: 1.6 }}>{answer}</p>
        </div>
      )}
    </div>
  );
}
