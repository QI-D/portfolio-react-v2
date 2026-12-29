# Qi Dang Portfolio

A responsive personal portfolio for Qi Dang, a Vancouver-based software engineer. Built with React and Vite, it presents selected projects, technical skills, and professional background.

## Features

- Responsive layouts for desktop, tablet, and mobile
- Animated job titles with a pause control and reduced-motion support
- Light and dark themes with saved preferences
- Project filters, technology tags, and accessible details dialogs
- Résumé, GitHub, and LinkedIn links

## Tech stack

- React 18
- Vite 6
- JavaScript
- CSS

## Getting started

Use Node.js 20.19+ or 22.12+ and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite.

Install dependencies in the environment where you run the app. Windows and WSL require separate installations of `node_modules`.

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Generate the production site in `dist/` |
| `npm run preview` | Preview the production build |
| `npm test` | Run the content and asset checks |

## Project structure

```text
src/
  main.jsx       React components and interactions
  data.js        Project and skill content
  styles.css     Responsive styles and themes
public/
  images/        Profile photo and project screenshots
  files/         Résumé PDF
tests/
  content.test.js
```

## Customization

- Update projects and skills in `src/data.js`.
- Edit the introduction, roles, About section, and profile links in `src/main.jsx`.
- Adjust colors, spacing, and responsive styles in `src/styles.css`.
- Replace images in `public/images/` and the résumé in `public/files/`.

## Deployment

Run `npm run build` and publish the contents of `dist/` to a static hosting service. For subdirectory hosting, set the base path when building.

```sh
npm run build -- --base=/your-directory/
```
