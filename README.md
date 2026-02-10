# Orizon Robotics — Landing Page

A modern, responsive landing page for Orizon Robotics, built with Next.js 15, Tailwind CSS 4, Framer Motion, and shadcn/ui components.

## Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 15** (App Router, Turbopack) | React framework with server-side rendering |
| **React 19** | UI library |
| **Tailwind CSS 4** | Utility-first CSS framework |
| **Framer Motion** | Scroll-triggered and entrance animations |
| **shadcn/ui** (Radix UI primitives) | Accessible UI components (accordion, dialog, dropdown, button, card) |
| **Lucide React** | Icon library |
| **next-themes** | Dark/light mode toggle |
| **TypeScript** | Type safety |

## Getting Started

### Prerequisites

- **Node.js** 18.17 or later
- **npm**, **pnpm**, or **yarn** package manager

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd saas-landing-template-master

# Install dependencies (pick one)
npm install
# or
pnpm install
# or
yarn install
```

### Development

```bash
# Start the dev server with Turbopack (fast refresh)
npm run dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
# Build for production
npm run build

# Start the production server
npm start
```

### Linting

```bash
npm run lint
```

## Project Structure

```
├── app/
│   ├── globals.css          # Tailwind config, CSS variables, color themes
│   ├── layout.tsx           # Root layout with font, metadata, theme provider
│   ├── page.tsx             # Home page — assembles all sections
│   └── providers.tsx        # Theme provider wrapper
├── components/
│   ├── hero.tsx             # Hero section with headline, CTAs, value props
│   ├── partners.tsx         # Industry challenges / market problem framing
│   ├── products.tsx         # Product showcase (VX-1000 AMR, AX-200 Arm)
│   ├── use-cases.tsx        # 8 use case cards across industries
│   ├── technology.tsx       # Core tech capabilities + integration bar
│   ├── stats.tsx            # VX-1000 platform specifications grid
│   ├── about.tsx            # Company story, values, team messaging
│   ├── testimonials.tsx     # "Why Orizon" competitive advantages
│   ├── pricing.tsx          # Early adopter program (Demo → Pilot → Fleet)
│   ├── how-it-works.tsx     # 4-step process timeline
│   ├── faq.tsx              # FAQ accordion with honest, detailed answers
│   ├── cta-section.tsx      # Final CTA with contact details
│   ├── footer.tsx           # Multi-column footer with links and social
│   ├── navbar.tsx           # Sticky nav with products dropdown, mobile menu
│   ├── theme-switcher.tsx   # Dark/light mode toggle button
│   └── ui/                  # shadcn/ui base components
│       ├── accordion.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       ├── dropdown-menu.tsx
│       ├── navigation-menu.tsx
│       ├── separator.tsx
│       └── tooltip.tsx
├── lib/
│   └── utils.ts             # cn() utility for conditional class names
└── public/
    └── preview.png          # Social preview image
```

## Page Flow & Design Decisions

The landing page is structured as a conversion funnel — each section builds on the previous one to move the visitor from awareness to action:

### 1. Hero
**Goal:** Capture attention, communicate the core value proposition in 3 seconds.
- "One Robot Base. Infinite Possibilities." — immediately conveys modularity.
- "Now Accepting Early Adopter Partners" badge creates urgency without false claims.
- Two CTAs: "Book a Live Demo" (high intent) and "Explore the Platform" (low intent).

### 2. Industry Challenges
**Goal:** Establish that there's a real problem worth solving.
- Uses real market statistics to frame the automation gap.
- Positions the visitor's pain points before presenting the solution.

### 3. Products
**Goal:** Show what the robot actually is and what makes it unique.
- VX-1000 AMR Platform: emphasizes modularity — "what goes on top is up to you."
- AX-200 Robotic Arm: shows the AI/vision capability as a standalone + combo product.
- Specs are real and testable, not aspirational.

### 4. Use Cases (8 sectors)
**Goal:** Help the visitor see themselves in the product.
- Logistics, Manufacturing, Healthcare, Aviation, Facility Mgmt, Industrial, Retail, Campus.
- Each card is specific enough to feel real, broad enough to spark imagination.

### 5. Technology
**Goal:** Build credibility through technical depth.
- Sensor fusion, AI navigation, fleet orchestration, safety, edge computing, cloud analytics.
- Integration bar shows compatibility with existing systems (SAP, ROS 2, APIs).

### 6. Platform Specs
**Goal:** Give engineers and decision-makers the hard numbers.
- 8 specs in a clean grid with icons: payload, battery, speed, LiDAR, dimensions, swap time, temp range, IP rating.

### 7. About Us
**Goal:** Build trust through transparency and human connection.
- Acknowledges the small team size as a feature, not a limitation.
- Values: Engineering-First, Customer-Close, Built to Scale.

### 8. Why Orizon (Advantages)
**Goal:** Replace testimonials (which we don't have) with structural advantages.
- Modularity = lower CapEx, lower TCO, future-proof investment.
- SLAM navigation = zero infrastructure changes.
- Small team = direct access to engineers.

### 9. Early Adopter Program
**Goal:** Provide a clear, low-risk path to purchase.
- Three tiers: Free Demo → Pilot Program → Fleet Purchase.
- "Early Adopter Advantage" banner rewards first-movers.
- Pilot costs credit toward purchase.

### 10. How It Works
**Goal:** Reduce uncertainty about what happens after they reach out.
- 4-step visual timeline: Discovery Call → Live Demo → On-Site Pilot → Scale.
- Each step has a timeframe to set expectations.

### 11. FAQ
**Goal:** Address objections head-on.
- "You're a new company — how do I know your robots are reliable?" is FAQ #1.
- Covers deployment time, safety, pilot costs, facility requirements, module swapping.

### 12. CTA + Contact
**Goal:** Make it dead simple to take the next step.
- "Book a Discovery Call" as primary action.
- Contact info with email, phone, location.
- "No sales pressure — just a conversation between engineers."

## Theming

The site uses CSS custom properties for theming, with a blue/cyan accent palette:

- **Dark mode** (default): Deep navy background with bright blue/cyan accents
- **Light mode**: Clean white/gray background with deeper blue accents
- Toggle via the sun/moon button in the navbar

Color variables are defined in `app/globals.css` under `:root` and `.dark` selectors.

## Customization

### Changing the brand name
Search and replace `Orizon` across all component files. The logo icon uses `lucide-react`'s `Bot` icon — swap it for your own SVG or image.

### Changing colors
Edit the CSS variables in `app/globals.css`:
- `--accent-blue` — primary brand color
- `--accent-cyan` — secondary/highlight color

### Adding real images
Replace the abstract CSS/SVG visuals in `products.tsx` with actual product images using Next.js `<Image>` component.

### Adding a contact form
Replace the `mailto:` links in `cta-section.tsx` with a form component connected to your backend, Formspree, or similar service.

## Deploying to Vercel

### Quick Deploy

1. Push your code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click **"Add New Project"**
4. Import your repository
5. Vercel auto-detects Next.js — no configuration needed
6. Click **"Deploy"**

### Build Settings (auto-detected, but for reference)

| Setting | Value |
|---|---|
| **Framework Preset** | Next.js |
| **Build Command** | `next build` |
| **Output Directory** | `.next` |
| **Install Command** | `npm install` (or `pnpm install`) |
| **Node.js Version** | 18.x or 20.x |

### Root Directory

If your repo has the project nested inside a subfolder (e.g. `saas-landing-template-master/`), set the **Root Directory** in Vercel project settings to that subfolder path.

### Environment Variables

No environment variables are required for the base landing page. If you add integrations (analytics, form backends, CMS), add those keys in Vercel's **Settings → Environment Variables**.

### Custom Domain

1. In your Vercel project, go to **Settings → Domains**
2. Add your domain (e.g. `orizonrobotics.com`)
3. Update your domain's DNS records as instructed by Vercel
4. SSL is automatically provisioned

### Automatic Deployments

Every push to your `main` branch triggers an automatic production deployment. Pull requests get preview deployments with unique URLs for testing.

## License

See [license.txt](./license.txt) for details.
