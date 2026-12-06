import Image from 'next/image';
import {
  about,
  education,
  experience,
  links,
  mailto,
  openSource,
  availability,
  projects,
  sideProjects,
  site,
  stack,
} from './data';
import { Shortcuts } from './shortcuts';
import { CopyEmail } from './copy-email';
import { profileJsonLd } from './json-ld';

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
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profileJsonLd()).replace(/</g, '\\u003c'),
        }}
      />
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
        <a className='quiet' href={mailto(availability.emailSubject)}>
          Email
        </a>
      </nav>

      <header className='header'>
        <h1>{site.name}</h1>
        <p className='dim'>{site.role}</p>
        <p className='status small'>
          <span className='dot' aria-hidden='true' />
          <span>
            {availability.headline}.{' '}
            <a className='underlined' href={mailto(availability.emailSubject)}>
              Get in touch
            </a>
          </span>
        </p>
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
                <Image
                  src={job.logo}
                  alt={`${job.company} logo`}
                  width={40}
                  height={40}
                />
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

      <Section title='Side projects'>
        <ul className='rows side'>
          {sideProjects.map((project) => (
            <li key={project.name} className='row-body'>
              <div>
                <h3 className='medium'>{project.name}</h3>
                <p className='small dim'>{project.description}</p>
              </div>
              <p className='meta small side-links'>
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
            </li>
          ))}
        </ul>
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
        <p className='contact-lead'>
          {availability.headline} ({availability.detail}). Recruiters and
          founders: email is the fastest way to reach me, and the{' '}
          <a className='underlined' href={links.resume} {...external}>
            resume
          </a>{' '}
          is one click away.
        </p>
        <p className='email-row'>
          <a className='underlined' href={mailto(availability.emailSubject)}>
            {links.email}
          </a>
          <CopyEmail email={links.email} />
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
