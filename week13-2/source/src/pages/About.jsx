import AboutSection from "../components/About";
import Skills from "../components/Skills";
import StudentProfileCard from "../components/StudentProfileCard";

function About() {
  return (
    <>
      <AboutSection />

      <Skills />

      <section id="profile" className="profile-section">
        <div className="section-container">
          <div className="section-heading">
            <span className="section-number">03</span>
            <div>
              <p>ACADEMIC PROFILE</p>
              <h2>Student Profile</h2>
            </div>
          </div>

          <StudentProfileCard
            name="KAMOLOV ABU BAKR"
            studentId="YOUR_REAL_STUDENT_ID"
            major="Computer Science"
            year={2}
            gpa={4.4}
          />
        </div>
      </section>
    </>
  );
}

export default About;
