import {
  education,
  experience,
  keywords,
  links,
  site,
  availability,
} from './data';

// schema.org ProfilePage + Person: what Google uses for name searches and
// profile rich results. Keep it in sync with what the page actually shows.
export function profileJsonLd() {
  const current = experience[0];
  const person = {
    '@type': 'Person',
    '@id': `${site.url}/#person`,
    name: site.name,
    givenName: 'Kunal',
    familyName: 'Garg',
    alternateName: ['ikunal-04', 'kunalg_twt'],
    url: site.url,
    image: `${site.url}${site.image}`,
    email: `mailto:${links.email}`,
    jobTitle: 'AI Engineer',
    description: site.description,
    worksFor: {
      '@type': 'Organization',
      name: current.company,
      url: current.href,
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: education.school,
      address: {
        '@type': 'PostalAddress',
        addressLocality: education.location,
        addressCountry: 'IN',
      },
    },
    homeLocation: {
      '@type': 'Place',
      name: 'Bengaluru, Karnataka, India',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Bengaluru',
        addressRegion: 'Karnataka',
        addressCountry: 'IN',
      },
    },
    knowsAbout: keywords.filter((k) => !k.startsWith('Kunal')),
    seeks: {
      '@type': 'Demand',
      name: availability.headline,
    },
    sameAs: [links.github, links.linkedin, links.x],
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${site.url}/#profile`,
        url: site.url,
        name: site.title,
        description: site.description,
        inLanguage: 'en',
        dateModified: site.updated,
        mainEntity: { '@id': `${site.url}/#person` },
      },
      person,
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#website`,
        url: site.url,
        name: site.name,
        publisher: { '@id': `${site.url}/#person` },
      },
    ],
  };
}
