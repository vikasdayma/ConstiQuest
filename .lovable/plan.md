

# ConstiQuest — Premium Academic Landing Page

## Overview
A modern, premium landing page for **ConstiQuest**, an academic/portfolio project showcasing an AI-based resume screening concept. The page will feel like an award-winning portfolio piece with a warm, sophisticated design palette — not a generic tech template.

## Design System
- **Palette**: Warm off-white (`#f8f6f2`), muted charcoal (`#1f1f1f`), soft olive (`#7a8f6b`), subtle peach (`#f2d6c9`)
- **Cards**: `rounded-2xl`, soft shadows, thin borders, hover lift + shadow bloom
- **Typography**: Strong hierarchy, clean spacing, modern minimal feel
- **Animations**: Framer Motion for scroll reveals, hover effects, and micro-interactions

## Page Sections

### 1. Navbar
- ConstiQuest logo with smooth animated underline on nav links
- Links: Overview, Workflow, Tech Stack, FAQ, Contact
- "View Demo" button → toast notification
- Mobile hamburger menu

### 2. Hero Section
- Bold headline: *"Screen and rank resumes intelligently using NLP."*
- Subheadline explaining the concept
- Two CTAs: "Explore the Interface" (toast) and "View Workflow" (smooth scroll)
- Right side: stylized dashboard mockup visual
- Subtle animated background elements (floating shapes/particles)

### 3. Overview — Project Context
- Three elegant cards explaining Problem → Solution → Outcome
- Staggered fade-in animations on scroll

### 4. Core Feature — Resume Screening & Ranking
- Single rich visual section showcasing the feature concept:
  - Mock resume upload cards/file blocks
  - Job description input area
  - Animated processing/analyzing indicator
  - Ranked candidates list with match score badges (e.g., 87%, 72%)
- "Try Feature" button → toast

### 5. How It Works — React Flow Workflow Diagram
- Vertical top-to-bottom flow diagram using React Flow
- Three layers: Input → Processing → Output
- Smooth step edges with arrowheads
- Nodes animate in on scroll (fade + slide)
- Stacked layout on mobile
- Note: *"This diagram represents the system workflow."*

### 6. Tech Stack
- Clean grid/list showing frontend, visualization, NLP (planned), and backend (planned) technologies
- Note: *"Implementation details may evolve."*

### 7. FAQ — Accordion
- Six questions covering functionality, formats, ranking, accuracy, data storage, and future plans
- Smooth expand/collapse animations

### 8. Contact / Feedback
- Simple form: name, email, message
- Submit → toast: "Thanks! Message received."
- GitHub and Documentation buttons → toast

### 9. Footer
- "ConstiQuest — Academic Project"
- Quick links
- Disclaimer: *"Built for learning and demonstration purposes."*

## Interaction Rules
- Every actionable button triggers a toast: *"Feature will be available soon."*
- Smooth scrolling between sections
- No "Coming Soon" text anywhere — only toast-based feedback

## Dependencies to Add
- `framer-motion` for animations
- `reactflow` for the workflow diagram

