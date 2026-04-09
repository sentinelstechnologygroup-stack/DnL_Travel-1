import { useEffect } from 'react';

/**
 * SEOHead — sets document title and meta description per page.
 * Reusable across all pages and PPC landing pages.
 * Usage: <SEOHead title="..." description="..." />
 */
export default function SEOHead({ title, description, canonical }) {
  useEffect(() => {
    if (title) document.title = title;

    const setMeta = (name, content) => {
      let el = document.querySelector(`meta[name="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute('name', name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const setOgMeta = (property, content) => {
      let el = document.querySelector(`meta[property="${property}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute('property', property);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    if (description) {
      setMeta('description', description);
      setOgMeta('og:description', description);
    }
    if (title) {
      setOgMeta('og:title', title);
    }
    setOgMeta('og:type', 'website');
    setOgMeta('og:site_name', 'D&L Travel Adventures');

    if (canonical) {
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', canonical);
    }
  }, [title, description, canonical]);

  return null;
}