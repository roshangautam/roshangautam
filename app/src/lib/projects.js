// Read the same static profile on GitHub Pages and Azure.
import about from "../../../api/about/data.json"

const labels = {
  shazam: "Shazam",
  "radiosity-engine": "Radiosity Engine",
  "cmm-compiler": "C−− Compiler",
  "shazam-framework": "Shazam Framework",
  "sentinel-ldap": "Sentinel LDAP",
  "microsoft-dynamics-auth": "Microsoft Dynamics Auth",
}

const order = Object.keys(labels)
const rank = name => (order.includes(name) ? order.indexOf(name) : order.length)

export const projects = about.projects
  .map(project => ({
    ...project,
    title: labels[project.name] || project.name,
    lang: project.lang === "Py" ? "Python" : project.lang,
  }))
  .sort((a, b) => rank(a.name) - rank(b.name))
