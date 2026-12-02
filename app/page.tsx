import Image from 'next/image';
import {
  about,
  education,
  experience,
  links,
  openSource,
  projects,
  site,
  stack,
} from './data';
import { Shortcuts } from './shortcuts';

const external = { target: '_blank', rel: 'noreferrer' } as const;

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className='section'>
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  );
}

function Meta({ dates, place }: { dates: string; place: string }) {
  return (
    <p className='meta small dim'>
      {dates}
      <span className='place'>
        {' '}
        <span className='sep'>/ </span>
        {place}
      </span>
    </p>
  );
}

export default function Home() {
  return (
    <main className='page'>
      <Shortcuts />

      <nav className='nav'>
        <a className='quiet' href={links.resume} {...external}>
          Resume
        </a>
        <a className='quiet' href={links.github} {...external}>
          GitHub
        </a>
        <a className='quiet' href={links.linkedin} {...external}>
          LinkedIn
        </a>
        <a className='quiet' href={links.x} {...external}>
          X
        </a>
        <a className='quiet' href={`mailto:${links.email}`}>
          Email
        </a>
      </nav>

      <header className='header'>
        <h1>{site.name}</h1>
        <p className='dim'>{site.role}</p>
      </header>

      <Section title='About'>
        <div className='prose'>
          {about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Section>

      <Section title='Experience'>
        <ul className='rows'>
          {experience.map((job) => (
            <li key={job.company} className='row'>
              <a className='logo' href={job.href} {...external}>
                <Image src={job.logo} alt='' width={40} height={40} />
              </a>
              <div className='row-body'>
                <div>
                  <h3 className='medium'>{job.company}</h3>
                  <p className='small dim'>{job.role}</p>
                </div>
                <Meta dates={job.dates} place={job.location} />
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title='Projects'>
        <div className='projects'>
          {projects.map((project) => (
            <div key={project.name}>
              <h3 className='medium'>{project.name}</h3>
              <p className='desc dim'>{project.description}</p>
              <p className='link-row small'>
                {project.links.map((l) => (
                  <a
                    key={l.href}
                    className='underlined'
                    href={l.href}
                    {...external}
                  >
                    {l.label}
                  </a>
                ))}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section title='Open source'>
        <ul className='rows'>
          {openSource.map((item) => (
            <li key={item.href} className='row-body'>
              <div>
                <h3 className='medium'>{item.repo}</h3>
                <p className='small dim'>{item.description}</p>
              </div>
              <p className='meta small'>
                <a className='underlined' href={item.href} {...external}>
                  Merged PR {item.pr}
                </a>
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title='Stack'>
        <dl className='stack'>
          {stack.map((s) => (
            <div key={s.label} style={{ display: 'contents' }}>
              <dt className='dim'>{s.label}</dt>
              <dd>{s.items}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title='Education'>
        <div className='row-body'>
          <div>
            <h3 className='medium'>{education.school}</h3>
            <p className='small dim'>{education.degree}</p>
          </div>
          <Meta dates={education.dates} place={education.location} />
        </div>
      </Section>

      <Section title='Contact'>
        <p>
          <a className='underlined' href={`mailto:${links.email}`}>
            {links.email}
          </a>
        </p>
        <p className='link-row small'>
          <a className='underlined' href={links.linkedin} {...external}>
            LinkedIn
          </a>
          <a className='underlined' href={links.github} {...external}>
            GitHub
          </a>
          <a className='underlined' href={links.x} {...external}>
            X
          </a>
        </p>
        <p className='shortcuts small dim'>
          Shortcuts: press <kbd>r</kbd> for the resume, <kbd>g</kbd> for
          GitHub, <kbd>l</kbd> for LinkedIn.
        </p>
      </Section>
    </main>
  );
}
