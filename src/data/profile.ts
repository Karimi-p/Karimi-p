import type { ImageMetadata } from 'astro';

import ysHome from '../assets/screens/youngstar-home.png';
import ysChat from '../assets/screens/youngstar-chat.png';
import ysCrm from '../assets/screens/youngstar-crm-login.png';
import dukaTill from '../assets/screens/dukaflow-till.png';
import dukaToday from '../assets/screens/dukaflow-today.png';
import dukaReceipt from '../assets/screens/dukaflow-receipt-crop.png';
import nocOverview from '../assets/screens/micronoc-overview.png';
import nocIncidents from '../assets/screens/micronoc-incidents.png';
import nocIncident from '../assets/screens/micronoc-incident.png';
import nmsHome from '../assets/screens/nms-home.png';
import nmsBooking from '../assets/screens/nms-booking.png';
import nmsPrice from '../assets/screens/nms-price-crop.png';
import fundiHome from '../assets/screens/fundi-home.png';
import fundiBook from '../assets/screens/fundi-book.png';
import fundiSw from '../assets/screens/fundi-home-sw.png';
import ispPhoto from '../assets/photos/building-youngstar-close.jpg';

export const me = {
  name: 'Karimi Waithaka',
  short: 'Karimi Waithaka',
  role: 'Network and systems engineer',
  line: 'I keep networks running, and I build the software that runs on top of them.',
  location: 'Kenya',
  email: 'karimipeter350@gmail.com',
  phone: '+254 769 234 247',
  phoneE164: '+254769234247',
  whatsapp: 'https://wa.me/254769234247',
  github: 'https://github.com/Karimi-p',
  linkedin: 'https://www.linkedin.com/in/karimi-waithaka-1b9b25252',
  karlion: 'https://flowstack-omega.vercel.app',
};

export type Shot = { image: ImageMetadata; alt: string; caption: string };

export interface CaseStudy {
  slug: string;
  name: string;
  kind: string;
  period: string;
  status: string;
  summary: string;
  role: string;
  problem: string[];
  built: { title: string; body: string }[];
  evidence: string[];
  stack: string[];
  links?: { label: string; href: string }[];
  shots: Shot[];
}

export const work: CaseStudy[] = [
  {
    slug: 'youngstar',
    name: 'Youngstar Lifting Services',
    kind: 'Client system, end to end',
    period: '2026, ongoing',
    status: 'In daily use',
    summary:
      'Website, CRM, finance, outreach automation and a website assistant for a Nairobi heavy-lifting contractor.',
    role: 'Sole engineer: design, build, deployment, and running it with the owner.',
    problem: [
      'Youngstar hires out forklifts, HIAB trucks, cranes and manlifts with operators. Enquiries came by phone and WhatsApp, quotes lived in chats, and there was no record of who had been contacted or what was owed.',
      'The owner needed more customers without hiring a sales team, and a way to see money in and out per machine.',
    ],
    built: [
      { title: 'Website', body: 'A fast, mobile-first site with a page per machine and per area, built to rank locally and turn visits into calls and WhatsApp messages.' },
      { title: 'CRM', body: 'Companies, contacts, a pipeline, quotes with a response clock, a fleet page that stops double-booking a machine or an operator, job cards and a dispatch view.' },
      { title: 'Finance', body: 'Invoices, receipts, credit notes and statements as PDFs, payments matched to invoices, automatic reminders, and a cash book showing fuel, operator pay and repairs per machine.' },
      { title: 'Lead engine', body: 'n8n workflows that find businesses that hire equipment occasionally, draft outreach for approval, send it, and follow up on day four if there is no reply.' },
      { title: 'Website assistant', body: 'A chat that answers in English or Kiswahili, collects job details for a same-day quote, and posts each new lead to Slack and the CRM.' },
    ],
    evidence: [
      'Row level security on every CRM table; staff access only',
      'Outreach approved by a person before it is sent; every message logged against the company',
      'Finance emails send from the company’s accounts address with the PDF attached',
    ],
    stack: ['React', 'TypeScript', 'Supabase (Postgres, RLS, storage)', 'n8n', 'Gemini', 'Slack API', 'SMTP', 'Vercel'],
    links: [{ label: 'youngstartools.co.ke', href: 'https://youngstartools.co.ke' }],
    shots: [
      { image: ysHome, alt: 'Youngstar Lifting Services home page: “Lifting beyond heights” over a construction site at sunset, with Request a quote, Call and WhatsApp buttons.', caption: 'The public site. Every page leads to a quote, a call or WhatsApp.' },
      { image: ysChat, alt: 'The Ask Youngstar chat open on the site, answering a Kiswahili request for a 3-tonne forklift.', caption: 'The assistant answering in Kiswahili and asking for contact details.' },
      { image: ysCrm, alt: 'The Youngstar CRM sign-in screen: staff only, sign-in link by email.', caption: 'The CRM is staff only. Sign-in is by emailed link.' },
    ],
  },
  {
    slug: 'micro-noc',
    name: 'Micro-NOC',
    kind: 'Network monitoring product',
    period: '2026',
    status: 'In development, simulator mode',
    summary:
      'MikroTik monitoring for small ISPs: one screen, and one alert per problem instead of fifty.',
    role: 'Designed and built alone, from what I needed on a NOC desk.',
    problem: [
      'On a NOC desk serving more than a thousand subscribers, the first sign of an outage was often the phone ringing. Generic monitoring either missed PPPoE and hotspot clients or paged once for every subscriber behind a failed link.',
    ],
    built: [
      { title: 'Polling built for RouterOS', body: 'A read-only account over the RouterOS API reads interfaces, PPPoE and hotspot sessions, DHCP leases, queues and CPU, and pings every connected subscriber.' },
      { title: 'Incidents, not alarms', body: 'Findings are de-duplicated. Many clients dropping on one router become one critical incident; slow clients on a full uplink fold into the congestion incident.' },
      { title: 'Alerting a small team can live with', body: 'Telegram, email and a signed webhook, with quiet hours and escalation when nobody acknowledges.' },
      { title: 'Simulator', body: 'Five routers and about 200 subscribers with a daily traffic curve and random faults, so it can be shown and tested without a live network.' },
    ],
    evidence: [
      '125 automated tests, 89% line and branch coverage',
      'Router passwords encrypted at rest; user passwords hashed with Argon2id',
      'Strict Content Security Policy and CSRF tokens on every form',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Alembic', 'RouterOS API', 'Docker'],
    links: [{ label: 'Source on GitHub', href: 'https://github.com/Karimi-p/Micro-NOC' }],
    shots: [
      { image: nocOverview, alt: 'Micro-NOC overview: routers, subscribers online and open incidents.', caption: 'Overview of the simulated fleet.' },
      { image: nocIncidents, alt: 'Micro-NOC incident list with severity, router and affected subscribers.', caption: 'Incidents grouped the way outages actually happen.' },
      { image: nocIncident, alt: 'A single Micro-NOC incident with its timeline and affected clients.', caption: 'One incident with its timeline.' },
    ],
  },
  {
    slug: 'dukaflow',
    name: 'DukaFlow',
    kind: 'Point of sale and back office',
    period: '2026',
    status: 'In use at one pilot shop',
    summary:
      'Sales, stock, credit customers and receipts for Kenyan shops, with a till that keeps selling when the connection drops.',
    role: 'Designed, built and support the pilot shop.',
    problem: [
      'Small shops lose sales and stock records to bad signal, notebooks and memory. Credit customers are tracked on paper, and the owner only finds out what was sold by counting.',
    ],
    built: [
      { title: 'Offline till', body: 'Sales made without signal wait on the phone with a duplicate-protection key and are sent oldest first when the connection returns.' },
      { title: 'Money worked out in the database', body: 'Totals, VAT, stock and payments are computed in one database transaction, and money is stored in whole cents.' },
      { title: 'Cashier PINs and shifts', body: 'Shifts open with a float and close with a blind count against expected cash.' },
      { title: 'KRA eTIMS, honestly labelled', body: 'The integration is written and tested against fixtures, and stays off until KRA approves it. Receipts say they are not tax invoices until then.' },
    ],
    evidence: [
      '370 automated tests across 47 files, including SQL tests against a real Postgres engine',
      'Row level security on every shop record',
      'A double tap or a resend returns the first sale instead of making a second one',
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase (Postgres, RLS)', 'Service worker', 'Vitest', 'Playwright'],
    links: [{ label: 'Try the demo shop', href: 'https://dukaflow-kappa.vercel.app/demo' }],
    shots: [
      { image: dukaTill, alt: 'DukaFlow till with a sale of maize flour, sugar, cooking oil and tea leaves totalling KSh 1,135, M-Pesa selected.', caption: 'The till in the public demo shop.' },
      { image: dukaToday, alt: 'DukaFlow Shop today: sales, money collected, customers who owe and items running low.', caption: 'What the owner sees each morning.' },
      { image: dukaReceipt, alt: 'A DukaFlow receipt marked as not a tax invoice.', caption: 'Receipts are clear about eTIMS status.' },
    ],
  },
  {
    slug: 'isp-operations',
    name: 'ISP operations at FRIC Technologies',
    kind: 'Employment, Nanyuki',
    period: '2024 to 2026',
    status: 'Past role',
    summary:
      'Field and NOC work for an ISP with more than 1,000 subscribers: MikroTik, Splynx, FTTH rollouts and the onboarding flow.',
    role: 'Field technician, IT liaison, then network and NOC operator.',
    problem: [
      'Customer activation was mostly manual: entries and checks were scattered between Splynx and the routers, so delays were common and mistakes were hard to spot.',
      'Faults came from both ends, fibre and radio links in the field and configuration in the core, and had to be traced from one to the other.',
    ],
    built: [
      { title: 'Cleaner onboarding', body: 'Reworked provisioning around Splynx templates and the way MikroTik PPPoE provisioning works, so activations needed fewer manual entries.' },
      { title: 'Separated, predictable networks', body: 'VLAN and firewall setups so customers and services stay apart and the network behaves the same after changes.' },
      { title: 'FTTH rollouts', body: 'OLT provisioning, fibre testing and customer activation during rollouts.' },
      { title: 'Field installs', body: 'MikroTik and Ubiquiti wireless installs from site survey to stabilisation, OpenVPN remote access for business clients, and CCTV and access control on solid networks.' },
    ],
    evidence: [
      'Remote and on-site troubleshooting, from signal and fibre up to routing rules',
      'Guest Wi-Fi with per-user bandwidth control for a busy hospitality site',
      'Daily link between management and the technical team',
    ],
    stack: ['MikroTik RouterOS', 'Splynx', 'PPPoE', 'VLANs', 'FTTH / OLT', 'Ubiquiti', 'OpenVPN'],
    shots: [],
  },
  {
    slug: 'nanyuki-machinery',
    name: 'Nanyuki Machinery and Nanyuki Fundi',
    kind: 'Community marketplaces',
    period: '2026',
    status: 'Built, running on demo data',
    summary:
      'Machinery hire for farmers and contractors in Laikipia, and verified fundis for Nanyuki households, both in Kiswahili and English.',
    role: 'Designed and built both.',
    problem: [
      'Around Nanyuki, machines sit idle between seasons while farmers and contractors struggle to find one with a clear price. Households have the same problem finding a fundi they can trust.',
    ],
    built: [
      { title: 'The whole price up front', body: 'Hire, operator and transport are worked out before a request is sent, saved with the booking and locked by a database trigger.' },
      { title: 'Trust both ways', body: 'Owners are verified by an admin; an M-Pesa deposit is asked for only after the owner accepts; ratings only after a completed hire.' },
      { title: 'Works on low-cost phones', body: 'Forms work without JavaScript, and both sites switch between Kiswahili and English.' },
      { title: 'Booking that survives missing parts', body: 'Fundi requests open a ready-to-send WhatsApp message, so a booking still reaches the business if the back office is down.' },
    ],
    evidence: [
      'Machinery: 35 unit tests and 9 browser tests, from request to rating',
      'Fundi: 62 unit tests and 13 browser tests; no overflow at 320 to 1280 px',
      'M-Pesa deposits run in mock mode until a live Daraja app exists',
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'M-Pesa Daraja (mock)', 'Google Apps Script', 'Playwright'],
    shots: [
      { image: nmsHome, alt: 'Nanyuki Machinery home page with machine search by type, town and dates.', caption: 'Machinery search, demo data.' },
      { image: nmsPrice, alt: 'Price breakdown showing hire, operator and transport before booking.', caption: 'The full price before the request is sent.' },
      { image: fundiHome, alt: 'Nanyuki Fundi home page listing TV mounting, plumbing, electrical and internet setup.', caption: 'Nanyuki Fundi in English.' },
      { image: fundiSw, alt: 'Nanyuki Fundi home page in Kiswahili.', caption: 'And in Kiswahili.' },
    ],
  },
];

export const unusedShots = { dukaToday, nocIncident, nmsBooking, fundiBook, ispPhoto };

export const experience = [
  {
    org: 'Karlion',
    where: '',
    tags: ['TypeScript', 'React', 'Python', 'PostgreSQL', 'Supabase', 'n8n'],
    roles: [{ title: 'Engineer, independent practice', period: '2026 – present' }],
    points: [
      'Build and run software for clients and my own products: Youngstar’s website, CRM, finance and lead engine; DukaFlow; Micro-NOC.',
      'Own the whole path from requirements to deployment, security reviews and support.',
    ],
  },
  {
    org: 'FRIC Technologies Ltd',
    where: 'Nanyuki',
    tags: ['MikroTik', 'Splynx', 'PPPoE', 'VLANs', 'FTTH', 'Ubiquiti', 'OpenVPN'],
    roles: [
      { title: 'Network and NOC operator', period: 'May 2025 – 2026' },
      { title: 'IT liaison officer', period: 'Jan 2025 – May 2025' },
      { title: 'CEO support', period: 'May 2024 – Dec 2024' },
      { title: 'Field technician', period: 'Jan 2024 – May 2024' },
    ],
    points: [
      'Kept internet service running for more than 1,000 subscribers with MikroTik and Splynx: provisioning, support and follow-up.',
      'FTTH rollouts: OLT provisioning, fibre testing and customer activation.',
      'VLAN and firewall design so customers stay separated and the network stays predictable.',
      'Reworked onboarding so activations needed fewer manual entries.',
      'Field installs with MikroTik and Ubiquiti, OpenVPN for business clients, CCTV and access control.',
    ],
  },
  {
    org: 'Tranquil Homestays',
    where: '',
    tags: [] as string[],
    roles: [{ title: 'Social media and CEO support', period: 'Jan 2023 – Dec 2024' }],
    points: ['Planned and wrote content, handled customer enquiries and kept follow-ups moving for the owner.'],
  },
];

export const skills = [
  { layer: 'Networks', items: ['MikroTik RouterOS', 'PPPoE and hotspot', 'VLANs and firewalling', 'OpenVPN', 'Ubiquiti wireless', 'FTTH and OLT provisioning', 'Fibre testing'] },
  { layer: 'Systems and operations', items: ['Splynx', 'Linux', 'Monitoring and incident response', 'CCTV and access control', 'Runbooks and documentation'] },
  { layer: 'Software', items: ['TypeScript', 'React, Next.js, Astro', 'Python and FastAPI', 'PostgreSQL and Supabase (RLS)', 'Automated tests: Vitest, Pytest, Playwright'] },
  { layer: 'Automation and AI', items: ['n8n workflows', 'Agents with human approval', 'Gemini and LLM integration', 'Slack and email automation'] },
];
