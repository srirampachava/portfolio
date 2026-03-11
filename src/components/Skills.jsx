import { FaReact, FaJava, FaPython, FaGithub } from "react-icons/fa";
import { SiJavascript, SiSpringboot, SiMysql, SiC } from "react-icons/si";

function Skills() {
  return (
    <section id="skills" className="section">

      <h2>Skills</h2>

      <div className="skills">

        <div><FaPython /> Python</div>

        <div><FaJava /> Java</div>

        <div><SiC /> C</div>

        <div><FaReact /> React</div>

        <div><SiJavascript /> JavaScript</div>

        <div><SiSpringboot /> Spring Boot</div>

        <div><SiMysql /> MySQL</div>

        <div><FaGithub /> GitHub</div>

      </div>

    </section>
  );
}

export default Skills;
