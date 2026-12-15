const budget = ["Under ₹25,000","₹25,000 – ₹75,000","₹75,000 – ₹2,00,000","Above ₹2,00,000","Not sure yet"];
export const FORMS = {
  contact: { title: 'Send us a message', fields: [
    { name: 'name', label: 'Your name', req: true },
    { name: 'email', label: 'Email', type: 'email', req: true },
    { name: 'message', label: 'How can we help?', type: 'textarea', req: true } ] },
  student: { title: 'Student enquiry', fields: [
    { name: 'name', label: 'Name', req: true },
    { name: 'email', label: 'Email', type: 'email', req: true },
    { name: 'college', label: 'College', req: true },
    { name: 'course', label: 'Course or department', req: true },
    { name: 'topic', label: 'Project topic', req: true },
    { name: 'tech', label: 'Technologies needed' },
    { name: 'support', label: 'Support needed', type: 'select', req: true, options: ['Choosing a topic', 'Architecture guidance', 'Programming help', 'Database design', 'Documentation guidance', 'Deployment guidance', 'Presentation preparation'] },
    { name: 'deadline', label: 'Deadline', type: 'date' } ] },
  business: { title: 'Business enquiry', fields: [
    { name: 'business', label: 'Business name', req: true },
    { name: 'name', label: 'Contact person', req: true },
    { name: 'email', label: 'Email', type: 'email', req: true },
    { name: 'businessType', label: 'Business type' },
    { name: 'website', label: 'Existing website (if any)' },
    { name: 'service', label: 'Service needed', type: 'select', req: true, options: ['Business website', 'Product catalogue', 'Online enquiry system', 'WhatsApp integration', 'Booking system', 'Automation', 'Website maintenance'] },
    { name: 'budget', label: 'Budget range', type: 'select', options: budget },
    { name: 'message', label: 'Project requirements', type: 'textarea', req: true } ] },
  quote: { title: 'Request a quote', fields: [
    { name: 'name', label: 'Name', req: true },
    { name: 'email', label: 'Email', type: 'email', req: true },
    { name: 'service', label: 'Service category', type: 'select', req: true, options: ['Web development', 'Software development', 'AI and automation', 'Cloud and DevOps', 'Student project guidance', 'Other'] },
    { name: 'message', label: 'Project requirements', type: 'textarea', req: true },
    { name: 'budget', label: 'Budget', type: 'select', options: budget },
    { name: 'timeline', label: 'Timeline', type: 'select', options: ['Within 2 weeks', '1 month', '2–3 months', 'Flexible'] } ] },
};
