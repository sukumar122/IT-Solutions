import { useEffect } from 'react';
import { CONFIG } from '../config';
export default function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} – ${CONFIG.brand}` : `${CONFIG.brand} – Websites, software and AI`;
    if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, description]);
}
