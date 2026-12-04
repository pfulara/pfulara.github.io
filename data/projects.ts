import type { Project } from '@/types/project';

const projects: Project[] = [
    {
    slug: 'medusa-astro-starter',
    title: 'Medusa.js Astro 3D Starter',
    demoLink: 'https://astro-medusa-storefront-v2-demo.vercel.app/',
    githubLink: 'https://github.com/pfulara/astro-medusa-storefront-v2',
    tagline:
      'A modern 3D e-commerce storefront starter built with Astro, Medusa.js, and Three.js.',
    description:
      'An open-source e-commerce storefront starter combining Astro and Medusa.js with interactive 3D product experiences powered by Three.js. It features a modular data layer with interchangeable Medusa and mock data sources, allowing developers to build and preview a fully functional storefront without requiring a running backend. Designed as a flexible foundation for modern, immersive shopping experiences.',
    role: 'Full-stack development',
    highlights: [
    'Built a modern e-commerce storefront using Astro, TypeScript, and Tailwind CSS',
    'Integrated Medusa.js v2 Store API with a modular data layer and mock data fallback',
    'Implemented interactive 3D product visualization and sneaker customization using Three.js',
    'Designed reusable storefront components for product listings, product details, cart, and checkout',
    'Structured product data and 3D asset integration for scalable product customization',
  ],
  stack: [
    'Astro',
    'TypeScript',
    'Tailwind CSS',
    'Three.js',
    'Medusa.js',
    'PostgreSQL',
    'GLTF / GLB',
    'Vercel',
  ],
    images: [
      'https://raw.githubusercontent.com/pfulara/astro-medusa-storefront-v2/refs/heads/main/docs/screenshots/customizer.png?token=GHSAT0AAAAAAER4ENYDKZZBO4WQNSXUOP7U2YSYTQA',
      'https://raw.githubusercontent.com/pfulara/astro-medusa-storefront-v2/refs/heads/main/docs/screenshots/catalog.png?token=GHSAT0AAAAAAER4ENYDMG47CTNO7G5O4CFO2YSYUFA',
      'https://raw.githubusercontent.com/pfulara/astro-medusa-storefront-v2/refs/heads/main/docs/screenshots/cart.png?token=GHSAT0AAAAAAER4ENYCHMO64JZFBIXWQBAS2YSYUMQ',
      'https://raw.githubusercontent.com/pfulara/astro-medusa-storefront-v2/refs/heads/main/docs/screenshots/checkout.png?token=GHSAT0AAAAAAER4ENYCCLOJQT5C5MTYOUDW2YSYUTA',
    ],
    featured: true,
  },
  {
    slug: 'mercurjs',
    title: 'Mercurjs',
    demoLink: 'https://www.mercurjs.com/',
    githubLink: 'https://github.com/mercurjs',
    tagline:
      'Open-source marketplace platform for multi-vendor commerce.',
    description:
      'Mercur is a marketplace product built on modern web tooling. I contributed to the frontend: product and vendor flows, reusable UI, and forms wired to a typed API layer so teams can ship marketplace features without rebuilding core screens from scratch.',
    role: 'Frontend development',
    highlights: [
      'Built marketplace UI flows in Next.js and TypeScript',
      'Integrated forms and validation against Express APIs backed by PostgreSQL',
      'Shipped accessible, reusable components with Shadcn UI and Tailwind CSS',
    ],
    stack: [
      'React',
      'Next.js',
      'Node.js',
      'Tailwind CSS',
      'Shadcn UI',
      'Express',
      'PostgreSQL',
      'React Hook Form',
      'TypeScript',
      'Zod',
      'Stripe Payments',
    ],
    images: [
      '/images/mercurjs/image01.avif',
      '/images/mercurjs/image02.avif',
      '/images/mercurjs/image03.avif',
      '/images/mercurjs/image04.avif',
    ],
    featured: true,
  },
  {
    slug: 'seodity',
    title: 'Seodity',
    demoLink: 'https://seodity.com',
    tagline:
      'SEO toolkit for auditing, tracking, and improving search visibility.',
    description:
      'Seodity is a SaaS product that helps teams work on SEO in one place—from analysis to ongoing optimization. On the frontend I focused on clear dashboards, data-heavy views, and a consistent component system so complex SEO workflows stay easy to scan and use.',
    role: 'Frontend development',
    highlights: [
      'Developed dashboard and workflow screens in React and TypeScript',
      'Structured UI with Shadcn UI for consistent patterns across the app',
      'Handled client-side validation and forms with React Hook Form and Zod',
    ],
    stack: [
      'React',
      'Next.js',
      'Node.js',
      'Tailwind CSS',
      'Shadcn UI',
      'Express',
      'PostgreSQL',
      'React Hook Form',
      'TypeScript',
      'Zod',
      'Stripe Payments',
    ],
    images: [
      '/images/seodity/seodity-1.webp',
      '/images/seodity/seodity-2.webp',
      '/images/seodity/seodity-3.webp',
      '/images/seodity/seodity-4.webp',
    ],
    featured: false,
  },
  {
    slug: 'cenntrum-meblowe',
    title: 'Centrum Meblowe',
    demoLink: 'https://centrummeblowe.pl',
    tagline:
      'Full-stack e-commerce for a furniture retailer.',
    description:
      'Centrum Meblowe is an e-commerce storefront for a furniture retailer. Built on PrestaShop with a Laravel backend, the project focused on delivering a clean, browsable shopping experience—category pages, product listings, and a smooth checkout path—all styled with SCSS for a consistent, brand-aligned look.',
    role: 'Frontend development',
    highlights: [
      'Built and customised PrestaShop theme with SCSS for a polished, on-brand storefront',
      'Extended and maintained backend logic with Laravel for custom e-commerce workflows',
      'Optimised product listing and category pages for clarity and ease of browsing',
    ],
    stack: ['Laravel', 'Prestashop', 'SCSS', 'PostgreSQL'],
    images: [
      '/images/centrum-meblowe/image01.png',
      '/images/centrum-meblowe/image02.png',
      '/images/centrum-meblowe/image03.png',
      '/images/centrum-meblowe/image04.png',
    ],
    featured: false,
  },
  {
    slug: 'imaginator',
    title: 'Imaginator',
    tagline:
      'AI image generator and editor for photo restoration and touch-ups.',
    description:
      'Imaginator lets users enhance photos with AI—restore pixelated images, remove unwanted objects, and adjust colors on selected areas. I built the full stack: authenticated accounts, paid plans via Stripe, and a guided editing flow backed by MongoDB for user and usage data.',
    role: 'Full-stack development',
    highlights: [
      'End-to-end Next.js app with TypeScript, React Hook Form, and Zod validation',
      'Subscription and payment flows integrated with Stripe',
      'Auth and user management with Clerk; UI built with Shadcn UI and Tailwind CSS',
    ],
    stack: [
      'React',
      'Next.js',
      'MongoDB',
      'Clerk',
      'Shadcn UI',
      'Tailwind CSS',
      'TypeScript',
      'React Hook Form',
      'Zod',
      'Stripe Payments',
    ],
    images: [
      '/images/imaginator/imaginator-1.jpg',
      '/images/imaginator/imaginator-2.jpg',
      '/images/imaginator/imaginator-3.jpg',
    ],
    featured: false,
  },
  {
    slug: 'landsbergon',
    title: 'Landsbergon',
    demoLink: 'https://landsbergon.pl',
    tagline:
      'Publisher site for fantasy comics rooted in Gorzów and historic Landsberg.',
    description:
      'Landsbergon is the online home for a local comic imprint—showcasing series, authors, and news for readers. The site pairs a fast Next.js frontend with WordPress as the CMS so editors can update content without touching application code.',
    role: 'Full-stack development',
    highlights: [
      'Marketing and catalog pages in Next.js with TypeScript',
      'Content managed in WordPress and rendered through the frontend',
      'Responsive layout and styling with SCSS',
    ],
    stack: ['React', 'Next.js', 'Wordpress'],
    images: ['/images/landsbergon/image-01.png'],
    featured: false,
  },
  {
    slug: 'carro',
    title: 'Carro',
    demoLink: 'https://carro.pl',
    tagline:
      'Website for a professional car chip-tuning and performance workshop.',
    description:
      'Carro promotes an automotive tuning business—services, results, and contact paths for customers booking chip tuning and related work. WordPress handles editable content; Next.js delivers a quick, mobile-friendly front end tailored to a local workshop brand.',
    role: 'Full-stack development',
    highlights: [
      'Service-focused pages and galleries built in Next.js with TypeScript',
      'WordPress CMS for easy updates to offers, copy, and media',
      'Tailwind CSS for a consistent, responsive layout across devices',
    ],
    stack: [
      'React',
      'Next.js',
      'Wordpress',
      'Tailwind CSS',
    ],
    images: [
      '/images/carro/image-01.png',
      '/images/carro/image-02.png',
      '/images/carro/image-03.png',
    ],
    featured: false,
  },
];

export default projects;

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getProjectBySlug(
  slug: string,
): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllStackTags(): string[] {
  const tags = new Set<string>();
  projects.forEach((p) =>
    p.stack.forEach((s) => tags.add(s)),
  );
  return Array.from(tags).sort();
}
