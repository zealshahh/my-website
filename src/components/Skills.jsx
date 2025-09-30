// components/Skills.jsx
export default function Skills() {
    const skills = [
      "JavaScript",
      "Python",
      "React",
      "Flask",
      "MongoDB",
      "Tailwind CSS",
      "Git",
      "SQL",
      "C++",
      "Machine Learning",
      "APIs",
      "Socket Programming",
      "Data Visualization",
      "Cloud Deployment",
      "Debugging",
    ];
  
    return (
      <div className="md:w-2/5 ml-20 h-[60vh] overflow-y-auto bg-pink-100 rounded-lg shadow p-4">
        <p className="text-pink-700 font-bold text-2xl mb-4">Skills</p>
        <ul className="space-y-2 text-pink-600">
          {skills.map((skill, index) => (
            <li key={index} className="p-2 bg-orange rounded shadow-sm">
              {skill}
            </li>
          ))}
        </ul>
      </div>
    );
  }
  