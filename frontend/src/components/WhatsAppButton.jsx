import { MessageCircle } from 'lucide-react';
import { waLink } from '../config';
export default function WhatsAppButton() {
  return <a id="wa" href={waLink('Hello, I visited your website and would like to know more about your services.')} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> Chat on WhatsApp</a>;
}
