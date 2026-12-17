import Form from "../../components/Form";

export const metadata = {
  title: "Courses",
  description: "Hands-on courses in Python, SQL, PySpark, Data Analysis, and Agentic AI by Agentic Data Labs.",
  alternates: { canonical: "/courses/" },
};

const COURSES = [
  ["Python for Data and AI", "Variables, functions, files, Pandas, and building AI-ready scripts."],
  ["SQL & Data Engineering", "Queries, joins, window functions, and PySpark pipelines."],
  ["Agentic AI Systems", "Tool calling, multi-agent routing, human-in-the-loop safety, and deployment."],
];

export default function Courses() {
  return (
    <section>
      <div className="wrap">
        <p className="eyebrow">Learning</p>
        <h2>AI &amp; Data Courses</h2>
        <p className="lead">Practical cohorts and AI-guided workshops. Join the waitlist to hear when the next cohort opens.</p>
        <div className="cols">
          {COURSES.map(([title, desc]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p className="lead">{desc}</p>
            </div>
          ))}
        </div>
        <h3 style={{ marginTop: 44 }}>Join the course waitlist</h3>
        <Form topic="Course Waitlist" button="Join waitlist" />
      </div>
    </section>
  );
}
