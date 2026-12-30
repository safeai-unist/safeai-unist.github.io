# UNIST Safe AI Lab Website

A static website built with HTML, CSS, and JavaScript. No installation or build step is required.

## Run Locally

On [GitHub](https://github.com/safeai-unist/safeai-unist.github.io), select **Code → Download ZIP**. Extract the entire archive and open `index.html` in your browser. Keep the folder structure intact.

To preview the site with Python 3, run this command from the repository root.

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Open the [local preview](http://127.0.0.1:8765/#home). Press Ctrl+C in the terminal to stop the server.

## Project Structure

```text
safeai-unist.github.io/
├── index.html          # Header, navigation, and footer
├── content.js          # Lab content
├── app.js              # Routing and menu behavior
├── shared.js           # Shared helpers and page tabs
├── pages/
│   ├── home.js         # Homepage, contact details, and map
│   ├── people.js       # Professor, members, and alumni
│   ├── research.js     # Research topics and detail pages
│   ├── projects.js     # Research projects
│   ├── publications.js # Publication search and filters
│   ├── courses.js      # Course listings
│   └── memories.js     # Photo albums
├── styles/
│   ├── base.css        # Base styles
│   ├── layout.css      # Page layout
│   └── pages.css       # Page-specific styles
├── design.css          # Shared theme and responsive styles
├── hero.js             # Shield animation
├── motion.js           # Scroll effects
├── assets/             # Logos and photos
│   └── projects/       # Project images
└── README.md           # Project overview
```
