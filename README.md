# Alessandra Mangune | Portfolio

My personal portfolio, built with React and Vite and hosted on GitHub Pages.

**Live site:** https://mangunea.github.io

## About

I'm a Computer Science student at Sheridan College specializing in cloud computing, and I'm looking for a co-op placement. This site shows my projects, skills and experience.

## Features

- Separate views for Home, Projects, About and Playground, with a small hash-based router (`#/projects`) that needs no extra package and works on GitHub Pages
- Blue folder tabs for browsing project categories and About sections, with arrow-key navigation
- Project windows that show one or more screenshots, with next and previous buttons
- A Playground of polaroid photos and mini folders you can drag around
- All content kept in one file, so updating the site means editing text
- Keyboard focus styles, a skip link, reduced-motion support and a layout that adapts to phones

## Built with

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- Plain CSS, with no UI library
- GitHub Actions and GitHub Pages for deployment

## Run it locally

You need [Node.js](https://nodejs.org/) installed.

```bash
git clone https://github.com/mangunea/mangunea.github.io.git
cd mangunea.github.io
npm install
npm run dev
```

Then open the address Vite prints, usually http://localhost:5173.

Other commands:

```bash
npm run build     # make a production build in dist/
npm run preview   # preview the production build
npm run lint      # check the code with ESLint
```

## Project structure

```
.github/workflows/deploy.yml   Builds the site and deploys it to GitHub Pages
public/assets/                 Images (photos, logos, project screenshots, playground)
src/
  components/                  Nav, Footer, Folder, Window, Polaroid, MiniFolders, Icons
  views/                       Home, Projects, About, Playground
  data.js                      All the text, links and image paths for the site
  router.js                    Tiny hash router
  utils.js                     Helper for image paths
  App.jsx                      Page layout and view switching
  index.css                    All styles
```

## Updating the content

Almost everything is edited in `src/data.js`:

- **Projects:** add an entry to `projects`. Its `category` creates the folder tab, and `featured: true` shows it on the home page.
- **Screenshots:** put image files in `public/assets/projectpic/` and list them in the project's `images`, each with a `src` and `alt` text. With no images, a placeholder window shows.
- **Experience logos:** put files in `public/assets/logos/` and set `image` on the timeline entry.
- **Playground photos:** put files in `public/assets/playgroundpcs/` and set `image` and `imageAlt`.

Image paths are written without a leading slash or `public/`, for example `assets/projectpic/example.png`. File names are case-sensitive on GitHub Pages.

## Deployment

Pushing to `master` runs the GitHub Actions workflow, which installs dependencies, builds the site and publishes the `dist` folder to GitHub Pages. In the repository settings, Pages is set to deploy from **GitHub Actions**.
