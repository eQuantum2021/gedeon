# Gedeon Insurance Agency Website

A beautiful, modern website for Gedeon Insurance Agency offering insurance quotes, translation services (French and Creole), notary public services, and tax services.

## Features

- **Landing Page**: Stunning hero section with service overview
- **Insurance Quotes**: Comprehensive quote request form
- **Translation Services**: French and Creole translation services
- **Notary Public**: Certified notary services with appointment scheduling
- **Tax Services**: Expert tax preparation and consultation

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- React

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment on Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Vercel will automatically detect Next.js and configure the build settings
4. Deploy!

The site is optimized for Vercel deployment and will work seamlessly.

## Project Structure

```
├── app/
│   ├── page.tsx          # Landing page
│   ├── insurance/        # Insurance quotes page
│   ├── translation/      # Translation services page
│   ├── notary/          # Notary public page
│   ├── tax/             # Tax services page
│   ├── layout.tsx       # Root layout
│   └── globals.css      # Global styles
├── components/
│   ├── Navbar.tsx       # Navigation component
│   └── Footer.tsx       # Footer component
└── public/              # Static assets
```

## Customization

Update contact information, colors, and content in the respective page components and the Footer component.

