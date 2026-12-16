import * as React from "react"

import "@fontsource/instrument-serif/latin-400.css"
import "@fontsource/instrument-serif/latin-400-italic.css"

import Layout, { ExternalLink } from "../components/layout"
import Seo from "../components/seo"
import Postcards from "../components/postcards"
import Icon from "../components/icon"
import { projects } from "../lib/projects"
import about from "../../../api/about/data.json"
import "../styles/about.css"

function Experience() {
  return (
    <section className="history">
      <h2>Experience</h2>
      <ol>
        {about.experience.map(({ period, org, role, note }) => (
          <li key={period + org}>
            <span className="period">{period}</span>
            <div>
              <h3>{org}</h3>
              <strong>{role}</strong>
              {note && <p>{note}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Profile() {
  return (
    <div className="credentials">
      <section>
        <h2>Skills</h2>
        <dl>
          {Object.entries(about.skills).map(([topic, stack]) => (
            <div key={topic}>
              <dt>{topic}</dt>
              <dd>{stack}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section>
        <h2>Education</h2>
        <ul>
          {about.education.map(({ degree, org, year }) => (
            <li key={degree}>
              <h3>{degree}</h3>
              <p>
                {org} · {year}
              </p>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Certifications</h2>
        <ul className="certifications">
          {about.certifications.map(name => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </section>
    </div>
  )
}

function Contact() {
  const { email, ...profiles } = about.contact
  const labels = { github: "GitHub", linkedin: "LinkedIn", twitter: "X" }
  return (
    <section className="contact">
      <h2>Get in touch</h2>
      <a className="mail-link" href={"mailto:" + email}>
        <Icon name="mail" /> {email}
      </a>
      <div className="social">
        {Object.entries(profiles).map(([key, value]) => (
          <ExternalLink
            key={key}
            href={/^https?:/.test(value) ? value : "https://" + value}
          >
            {labels[key] || key}
          </ExternalLink>
        ))}
      </div>
    </section>
  )
}

function Portfolio() {
  return (
    <section className="portfolio">
      <h2>
        Things I’ve <em>built</em>
      </h2>
      <ul>
        {projects.map(item => (
          <li key={item.url}>
            <ExternalLink href={item.url}>
              <div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
              <span className="project-language">{item.lang}</span>
            </ExternalLink>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function AboutPage() {
  return (
    <Layout page="postcards">
      <Postcards />
      <div className="pc-wrap profile">
        <div className="profile-pair">
          <section className="bio">
            <h2>About me</h2>
            <p>{about.bio}</p>
          </section>
          <Contact />
        </div>
        <div className="profile-pair">
          <Experience />
          <Profile />
        </div>
        <Portfolio />
      </div>
    </Layout>
  )
}

export const Head = () => (
  <Seo
    title="About"
    path="/about/"
    description="I lead engineering teams at LinkedIn. Follow my journey from Kathmandu to Arkansas and the Bay Area, and explore my work, projects and experience."
  />
)
