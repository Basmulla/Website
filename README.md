# Basmulla Atekulla | Portfolio Website

A responsive, single-page portfolio built with React. As you scroll, the page moves through Home, About, Experience, Skills, Projects and Contact, with the navigation and progress bar reacting to your position.

## Live Website

[View the portfolio](https://basmulla.github.io/Website/)

## About Me

I'm a third-year Computer Engineering student at Toronto Metropolitan University (Software option, co-op), currently working as an IT Specialist Co-op Student at Environment and Climate Change Canada (ECCC). My interests are full-stack development, backend systems, REST APIs, relational databases and software architecture.

## Features

- One-page layout with smooth scrolling between sections
- Scroll-aware navigation: active section highlight, side dots and a progress bar
- Experience timeline that fills in as you scroll, with company logos
- Project cards that can be filtered by skill
- Light and dark mode (follows system setting, remembers your choice)
- Firebase Firestore-connected contact form
- Responsive design, larger readable text, keyboard focus styles and reduced-motion support

## Tech Stack

- React (Create React App)
- JavaScript, HTML5, CSS3
- Firebase Firestore
- GitHub Pages (`gh-pages`)

## Featured Projects

- **Full-Stack Online Banking System**: Java, Servlets, SQL, REST APIs, Microservices
- **E-Commerce Relational Database System**: SQL, Oracle SQL, ER/EER modelling
- **ALU Design and FPGA Implementation**: FPGA, computer architecture
- **Book Directory API + Client Website**: React, Node.js, REST APIs
- **Personal Portfolio Website**: React, CSS, Firebase, GitHub Pages

## Project Structure

```text
public/              Static files: index.html, favicon, manifest, images
public/images/logos/ Company logos used in the Experience timeline
src/App.js           The whole page: content data, sections and scroll behaviour
src/App.css          All styles, including light and dark themes
src/components/firebase.js   Firebase configuration for the contact form
```

All text content (bio, experience, skills, projects, contact details) is defined in the content block at the top of `src/App.js`.

## Running Locally

```bash
npm install
npm start
```

The site opens at http://localhost:3000.

## Build

```bash
npm run build
```

## Deploy

Commit and push your source changes to `master`, then publish the built site to the `gh-pages` branch:

```bash
git add .
git commit -m "Describe your change"
git push origin master
npm run deploy
```

## Contact

- **Email:** basmulla1087@gmail.com
- **GitHub:** [github.com/Basmulla](https://github.com/Basmulla)
- **LinkedIn:** [linkedin.com/in/basmulla-atekulla](https://www.linkedin.com/in/basmulla-atekulla)

## Author

**Basmulla Atekulla**
Computer Engineering Student, Toronto Metropolitan University