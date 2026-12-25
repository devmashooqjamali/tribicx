# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Startup founders, mostly in the US, UK and Europe, who need a product built: an MVP, a SaaS platform, a mobile app, or the internal systems around it. They arrive on a service page while comparing agencies, and want to judge quickly whether Tribicx can build their thing, how it works, and whether to book a call.

## Product Purpose
Tribicx is a full-stack product development agency based in Karachi. The site explains its services (web, mobile, SaaS, CRM, ERP, AI and automation, CMS, DevOps, design, social media marketing, ecommerce, blockchain), shows real work, and turns visitors into booked strategy calls or project enquiries. Success is a founder who books a call after reading one service page.

## Positioning
AI and automation are built into the products Tribicx ships: chatbots, AI agents and automated workflows sit inside the web apps, SaaS platforms and internal systems the same team designs and builds.

## Operating Context
Founders read service pages on laptops and phones between other agency sites, often before a first call. Conversion paths: "Start Your Project" (/contact#contact-form), "Book a Strategy Call" (/schedule-meeting), and the portfolio (/portfolio).

## Capabilities and Constraints
- Next.js 16 (App Router), Tailwind CSS 4, GSAP with ScrollTrigger, Lenis smooth scrolling, lucide-react icons.
- One template (app/components/ServicePageView.tsx) renders every service and sub-service page; content lives in app/lib (servicePages, subServicePages, details/landing, details/services, standards).
- main auto-deploys to Vercel.

## Brand Commitments
- Name: Tribicx. Logo: public/assets/img/logo.png.
- Font: Rethink Sans. Brand colors: teal #0d7a76, accent #3dfafc, dark teal backgrounds.

## Evidence on Hand
- Portfolio projects with real mockups (app/lib/projects.ts, public/assets/img/portfolio/).
- Two client review videos (public/assets/video/client-review-*.mp4).
- Claim used on the site: "Trusted by 50+ growing brands".
- More numbers, logos and reviews will be provided later by the client; until then do not invent figures, testimonials, client logos or certifications. Standards are presented as what we build to, not as certifications held.

## Product Principles
1. Show the work: real projects and real screens before claims.
2. AI where it helps the product, explained plainly, not as hype.
3. One team from design to deployment; make the process visible.
4. Every page ends in a clear next step for a founder.

## Accessibility & Inclusion
Target WCAG 2.2 AA: readable contrast, keyboard access, visible focus, and reduced-motion support for all scroll animations.
