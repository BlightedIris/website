import { readdirSync } from "fs";
import { CompanyComponent } from "../components/company"
import { HeaderComponent } from "../components/header"
import { ProfileComponent } from "../components/profile"
import { SkillsComponent } from "../components/skills"
import { ProjectsComponent } from "../components/projects";
import { join } from "path"
import { get_json } from "../utils/json";

export function Index() {
  if (Bun.env.ROOT_DIR == null) { 
    throw new Error("ROOT_DIR environment variable not set!")
  }
  const id = get_json(join("data", "id.json"));
  const skills = get_json(join("data", "skills.json"));
  const companies = readdirSync(join(Bun.env.ROOT_DIR, "data", "companies"));
  const projects = readdirSync(join(Bun.env.ROOT_DIR, "data", "projects"));
  return (
    <html>  
    <head>
    <link rel="stylesheet" href="/styles.css"></link>
    <script type="module" src="/background.js"></script>
    </head>
      <body>
        <canvas id="background"></canvas>
        <HeaderComponent id={id} />
      
        <ProfileComponent id={id} />

        <SkillsComponent skills={skills} />

        <CompanyComponent company_names={companies}></CompanyComponent>

        <ProjectsComponent projects={projects}></ProjectsComponent>
    </body>
  </html>

  )
}
