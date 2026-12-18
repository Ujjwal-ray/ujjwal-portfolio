# Ujjwal Ray · Developer Portfolio

A one-page portfolio built with **React**, **Tailwind CSS**, **Framer Motion** and **Lucide** icons, on **Vite**.
The look follows a "portfolio poster" layout: graph-paper background, a giant `PORTF◉LIO` title, a torn black band with your name, and polaroid project cards. It's redrawn in a dark navy theme with electric-blue and purple accents.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install      # first time only: downloads the libraries
npm run dev      # starts the site at http://localhost:5173
```

Leave `npm run dev` running while you edit. The browser updates by itself every time you save a file.

To check the finished, optimised version:

```bash
npm run build    # creates the dist/ folder (this is what gets published)
npm run preview  # shows dist/ at http://localhost:4173
```

## Change your content

**Almost everything lives in one file: [`src/data/portfolio.js`](src/data/portfolio.js).**
Text, links, skills, projects and the timeline all come from there; most of it is filled in from your resume. Lines marked `← ADD` still need your details (photo, Instagram, project links). Leave a link empty (`""`) to hide it.

| What | Where in `portfolio.js` |
| --- | --- |
| Email, LinkedIn, Instagram | `socials` |
| Headline, intro, typing roles | `profile` |
| About paragraphs, "Right now" list | `about` |
| Skills (add or remove a line) | `skills` |
| Projects | `projects` |
| Education, certificates, experience | `timeline` |

### Add your photo

1. Put the picture in the `public/` folder, e.g. `public/profile.jpg`. A portrait (taller than wide) looks best.
2. In `portfolio.js`, set `photo: "/profile.jpg"`.

It then appears in the About section.

The ink sketch that stands in for the **O** of PORTFOLIO is `public/portrait-sketch.webp`, set by `portrait` in `portfolio.js`. Its background is transparent around the head, so the grid paper shows through.

### Your resume

Your CV is at `public/resume.pdf`, and the **Download Resume** button serves it as `Ujjwal-Ray-Resume.pdf`.
To update it, replace that file with a new PDF of the same name. Set `resume: ""` to hide the download; the button then says **Request Resume** and jumps to Contact.

### Add project screenshots

Put images in `public/projects/` and set, for example, `image: "/projects/jalsetu.png"`.
Without an image, the card shows a drawn preview instead. Add `live:` and `github:` links when you have them; empty links show as "Demo soon" / "Code soon".

### Make the contact form email you

Out of the box, **Send Message** opens the visitor's own email app with the message filled in.
To get messages straight to your inbox instead (free):

1. Sign up at [formspree.io](https://formspree.io) and create a form.
2. Copy its URL (looks like `https://formspree.io/f/abcdwxyz`).
3. Paste it into `contact.formEndpoint` in `portfolio.js`.

### GitHub section

This section fills itself from your public GitHub profile (`githubUsername`): avatar, bio, follower counts, your latest public repos, and your contribution graph from the last year. Nothing to update by hand.
Private repos (like JalSetu) aren't listed. To include private work in the contribution count, turn on **Private contributions** in your GitHub profile settings.

### Colours and fonts

Colours are defined once at the top of [`src/index.css`](src/index.css) (`--color-volt` is the electric blue, `--color-violet` the purple). Change a value there and it changes across the whole site.

## Put it online

### Option A: Vercel (recommended, free)

1. Put this folder in its own GitHub repository.
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, click **Add New → Project** and pick the repository.
3. Vercel detects Vite automatically (build command `npm run build`, output folder `dist`). Click **Deploy**.

You get a link like `ujjwal-portfolio.vercel.app`. Every time you push to GitHub, the site updates by itself. You can add your own domain under **Settings → Domains**.

### Option B: Netlify (no GitHub needed)

1. Run `npm run build`.
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop) and drag the `dist` folder onto the page.

### Option C: GitHub Pages

1. In [`vite.config.js`](vite.config.js), change `base: "/"` to `base: "/<repository-name>/"`.
2. Run `npm run build` and publish the `dist` folder with GitHub Pages (for example with the official *Deploy static content to Pages* GitHub Action).

## How the code is organised

```
src/
  data/portfolio.js      ← all your content (edit this)
  index.css              ← colours, fonts, shared styles
  App.jsx                ← puts the sections in order
  components/
    layout/              Navbar, Footer
    sections/            Hero, About, NameBand, Skills, Projects, Journey, GitHub, Contact
    projects/            Polaroid project card + drawn previews
    github/              Contribution graph
    ui/                  Small reusable pieces: Button, Reveal, TornEdge, InspectFrame, icons
  hooks/                 Typing animation, active-menu tracking, GitHub data loader
public/                  Files served as-is: favicon, your photo, resume, screenshots
```

## Good to know

- **Animations respect accessibility settings.** If someone has "reduce motion" turned on in their device, the site skips the movement and simply shows the content.
- **Why the `overrides` entry in `package.json`?** Windows Smart App Control on this PC blocks Rollup's native build file, because it isn't digitally signed. The override swaps in Rollup's official WebAssembly version, which works everywhere, including Vercel and Netlify. Leave it in.
