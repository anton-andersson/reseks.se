import { getPermalink, getBlogPermalink, getAsset } from './utils/permalinks';

export const headerData = {
  links: [
    { text: 'Hem', href: getPermalink('/') },
    { text: 'Nyheter', href: getBlogPermalink() },
    { text: 'Dokument', href: getPermalink('/dokument') },
    { text: 'Om oss', href: getPermalink('/om-oss') },
    { text: 'Kontakt', href: getPermalink('/kontakt') },
  ],
  actions: [],
};

export const footerData = {
  links: [
    {
      title: 'Föreningen',
      links: [
        { text: 'Om oss', href: getPermalink('/om-oss') },
        { text: 'Kontakt', href: getPermalink('/kontakt') },
      ],
    },
    {
      title: 'Innehåll',
      links: [
        { text: 'Nyheter', href: getBlogPermalink() },
        { text: 'Dokument', href: getPermalink('/dokument') },
      ],
    },
  ],
  secondaryLinks: [],
  socialLinks: [{ ariaLabel: 'RSS', icon: 'tabler:rss', href: getAsset('/rss.xml') }],
  footNote: `© ${new Date().getFullYear()} Reservofficerare vid Eksjö garnison.`,
};
