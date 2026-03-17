import { useEffect } from 'react';

type SeoProps = {
  title: string;
  description: string;
  canonical: string;
};

export default function Seo({ title, description, canonical }: SeoProps) {
  useEffect(() => {
    document.title = title;

    const ensureMeta = (selector: string, attrName: string, attrValue: string, content: string) => {
      let tag = document.head.querySelector(selector) as HTMLMetaElement | null;
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attrName, attrValue);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    const ensureLink = (rel: string, href: string) => {
      let tag = document.head.querySelector(`link[rel='${rel}']`) as HTMLLinkElement | null;
      if (!tag) {
        tag = document.createElement('link');
        tag.setAttribute('rel', rel);
        document.head.appendChild(tag);
      }
      tag.setAttribute('href', href);
    };

    ensureMeta("meta[name='description']", 'name', 'description', description);
    ensureMeta("meta[property='og:title']", 'property', 'og:title', title);
    ensureMeta("meta[property='og:description']", 'property', 'og:description', description);
    ensureMeta("meta[property='og:type']", 'property', 'og:type', 'website');
    ensureMeta("meta[name='twitter:card']", 'name', 'twitter:card', 'summary_large_image');
    ensureMeta("meta[name='twitter:title']", 'name', 'twitter:title', title);
    ensureMeta("meta[name='twitter:description']", 'name', 'twitter:description', description);
    ensureLink('canonical', canonical);
  }, [title, description, canonical]);

  return null;
}
