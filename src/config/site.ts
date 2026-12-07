const email = 'hello@ivanzrno.me';

export const site = {
  name: 'Ivan Zrno',
  // Visitors book on the contact page. This is the fallback if that fails.
  calendlyUrl: 'https://calendly.com/izrno/strategy-call',
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/#services' },
    { label: 'About', href: '/#about' },
    { label: 'My work', href: '/#work' },
    { label: 'Contact', href: '/contact' },
  ],
  contact: [
    { icon: 'email', label: email, href: `mailto:${email}` },
    { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/ivan-zrno-13433338b/' },
    { icon: 'github', label: 'GitHub', href: 'https://github.com/izrno00' },
  ] as const,
};
