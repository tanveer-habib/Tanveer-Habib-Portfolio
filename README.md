# Tanveer Habib — Full-Stack Developer Portfolio

> A personal portfolio built with Next.js and JavaScript to showcase full-stack projects, technical skills, services, and ways to get in touch.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
<br>
<br>

## Overview

This is the personal portfolio of **Tanveer Habib**, A self-taught Full-Stack Developer building web applications since January 2025.

The portfolio is designed for two audiences:

- **Recruiters and internship opportunities :** A concise view of skills, projects, and development experience.
- **Freelance clients :** A clear overview of the services Tanveer can deliver, with project examples and contact options.

Rather than keeping project information hard-coded in the UI, the portfolio includes a small backend that stores project data in MongoDB and project images in Cloudinary. A contact form uses SMTP through Nodemailer to deliver messages by email.
<br>
<br>

## ✨ Features

### 👨🏿‍🤝‍👨🏼 Public Portfolio

- Responsive portfolio layout for mobile, tablet, and desktop
- Hero section with profile information and social links
- About section with development journey and current focus
- Dynamic project showcase
- Project descriptions, highlights, technologies, live demos, and source code links
- Skills grouped by development area
- Freelance oriented services section
- “Why work with me?” section
- Contact form with email delivery
- Responsive navigation and footer
- Smooth scrolling
- Subtle entrance and hover animations
- Reduced motion support through `prefers-reduced-motion`

### 📊 Project Management

The project includes a separate management area for maintaining portfolio projects.

- Admin login form
- Add new projects without changing the public page code
- Upload project images to Cloudinary
- Store project metadata in MongoDB
- Store project technology lists and highlights
- Display projects dynamically on the public portfolio
- Project list view with creation dates

### 🔎 SEO & Accessibility

- Next.js metadata configuration
- Open Graph metadata
- Twitter card metadata
- Custom favicon
- Semantic page structure
- Descriptive image `alt` text
- Skip-to-content link
- Responsive typography and layout
- Reduced-motion support

<br>
<br>

## 🧰 Tech Stack

### 🖥️ Frontend

- **Next.js 16**
- **React 19**
- **JavaScript + ES6**
- **Tailwind CSS 4**
- **Lucide React**
- **next/font**
- **react-hot-toast**

### 🔧 Backend & Data

- **Next.js App Router**
- **Next.js Route Handlers**
- **Node.js runtime**
- **MongoDB**
- **Mongoose**
- **Nodemailer / SMTP**
- **Cloudinary**

### 🚀 Development & Deployment

- **Git**
- **GitHub**
- **VS Code**
- **Vercel**

<br>
<br>

## 🏗️ Project Structure

```text
tanveer-habib-portfolio/
├── app/
│   ├── api/
│   │   ├── isAdmin/
│   │   │   └── route.js
│   │   ├── message/
│   │   │   └── route.js
│   │   └── project/
│   │       └── route.js
│   ├── manageProjects/
│   │   ├── list/
│   │   │   └── page.js
│   │   ├── layout.js
│   │   └── page.js
│   ├── globals.css
│   ├── layout.js
│   └── page.js
│
├── components/
│   ├── About.jsx
│   ├── AddProject.jsx
│   ├── AdminLoginForm.jsx
│   ├── Contact.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── Navbar.jsx
│   ├── OwnerFooter.jsx
│   ├── OwnerNavbar.jsx
│   ├── ProjectCard.jsx
│   ├── ProjectCardSkeleton.jsx
│   ├── ProjectList.jsx
│   ├── Projects.jsx
│   ├── Services.jsx
│   ├── Skills.jsx
│   ├── WhyWorkWithMe.jsx
│   └── icons.jsx
│
├── lib/
│   ├── cloudinary.js
│   ├── data.js
│   ├── db.js
│   └── nodemailer.js
│
├── models/
│   └── Project.js
│
├── public/
│   ├── icons/
│   ├── images/
│   └── logos/
│
├── .gitignore
├── jsconfig.json
├── next.config.mjs
├── package.json
├── package-lock.json
└── postcss.config.js
```

<br>
<br>

## 🔄 How It Works

### 🌊 Project Data Flow

```text
Admin
  │
  │ Add project
  ▼
Next.js Route Handler
  │
  ├── Upload image ──► Cloudinary
  │
  └── Project data ──► MongoDB
                          │
                          ▼
                    Public Portfolio
```

### 📝 Contact Form Flow

```text
Visitor
  │
  │ Sends message
  ▼
Contact Form
  │
  ▼
Next.js Route Handler
  │
  ▼
Nodemailer + SMTP
  │
  ▼
Tanveer's Email
```

<br>
<br>

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB connection
- Cloudinary account
- SMTP-enabled email account

### 🔁 1. Clone the repository

```bash
git clone https://github.com/tanveer-habib/Tanveer-Habib-Portfolio.git
cd tanveer-habib-portfolio
```

<br>

### 2. Install dependencies

```bash
npm install
```

<br>

### 🔐 3. Create environment variables

Create a `.env.local` file in the project root:

```env
SMTP_USER=your_email@example.com
SMTP_PASS=your_smtp_password

MONGODB_SRV_URI=your_mongodb_srv_uri
MONGODB_STANDARD_URI=your_mongodb_standard_uri

CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

ADMIN_USERNAME=your_admin_username
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
```

**Never commit `.env`, `.env.local`, or any file containing real credentials to GitHub.**

<br>

### 4. Start the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

<br>

### 5. Create a production build

```bash
npm run build
```

Then run the production server:

```bash
npm start
```

<br>
<br>

## 🔐 Environment Variables

| Variable                | Purpose                                         |
| ----------------------- | ----------------------------------------------- |
| `SMTP_USER`             | Email account used by Nodemailer                |
| `SMTP_PASS`             | SMTP authentication credential                  |
| `MONGODB_SRV_URI`       | MongoDB connection string for deployment        |
| `MONGODB_STANDARD_URI`  | MongoDB connection string for local development |
| `CLOUDINARY_NAME`       | Cloudinary cloud name                           |
| `CLOUDINARY_API_KEY`    | Cloudinary API key                              |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret                           |
| `ADMIN_USERNAME`        | Admin login username                            |
| `ADMIN_EMAIL`           | Admin login email                               |
| `ADMIN_PASSWORD`        | Admin login password                            |

<br>
<br>

## 📱 Responsive Design

The interface is designed to adapt across:

- Mobile phones
- Tablets
- Laptops
- Desktop displays

The layout uses responsive Tailwind CSS utilities, flexible grids, responsive typography, and mobile-specific alignment adjustments.

<br>
<br>

## 🎨 Design System

The portfolio uses a dark developer-focused visual system built around a restrained blue accent.

<br>

### 🌈 Core colors

| Role              | Color     |
| ----------------- | --------- |
| Background        | `#0A0C10` |
| Surface           | `#12151B` |
| Secondary surface | `#161A22` |
| Border            | `#20242E` |
| Accent            | `#2B7FFF` |
| Primary text      | `#E9EDF3` |
| Muted text        | `#8B93A3` |

<br>

### ✒️ Typography

- **Space Grotesk** — headings and display text
- **Inter** — body text
- **JetBrains Mono** — technical labels and code-style details

<br>
<br>

## 📸 Screenshots

Here are some Screenshots of my portfolio website.

Hero Section <br>
![Hero](./public/screenshots/Hero.png)
<br>

Projects Section <br>
![Projects](./public/screenshots/Projects.png)
<br>

Skills Section <br>
![Skills](./public/screenshots/Skills.png)
<br>

Services Section <br>
![Services](./public/screenshots/Services.png)
<br>

Contact Section <br>
![Contact](./public/screenshots/Contact.png)
<br>

Add Project Section <br>
![Add Project](./public/screenshots/AddProject.png)
<br>
<br>

## 🌐 Live Demo

**Portfolio Live URL :** https://tanveer-habib-portfolio.vercel.app

<br>
<br>

## 🔗 Links

- **GitHub:** https://github.com/tanveer-habib
- **Email:** 92tanveer94478@gmail.com
- **LinkedIn:** Coming soon
- **Upwork:** Coming soon
- **Fiverr:** Coming soon

<br>
<br>

## 🧠 What This Project Demonstrates

This portfolio is more than a static personal page. It demonstrates practical experience with:

- Next.js App Router
- React component architecture
- Server-side data fetching
- Route handlers and API development
- MongoDB integration with Mongoose
- Cloudinary image uploads
- SMTP email delivery
- Responsive UI development
- SEO metadata
- Accessibility considerations
- Environment-based configuration
- Dynamic content management
- Deployment-oriented project structure

<br>
<br>

## 👨‍💻 About the Developer

**Tanveer Habib** is a self-taught Full-Stack Developer from Khyber Pakhtunkhwa, Pakistan, building web applications since January 2025.

I focus on creating responsive, practical, and user-focused applications with technologies such as Next.js, React, Node.js, Express.js, MongoDB, and related tools.

Currently open to **remote internships and freelance opportunities**.

<br>
<br>

## 📄 License

This project is a personal portfolio and is not intended to be redistributed as a template or commercial product without permission.

<br>
<br>

## ⭐ Acknowledgment

Built with curiosity, consistent practice, official documentation, and hands-on project work.

If you find the project useful or interesting, feel free to explore the code and connect with me.
