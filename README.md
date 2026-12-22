# Anil Kumar — AI/ML Engineer & AI Product Builder

[Portfolio](https://portfolio-phi-five-40.vercel.app/) · [Résumé](public/resume.pdf)

A single-page React portfolio featuring NammaVoice, a Wispr Flow × Scaler Hackathon finalist. It includes project demos, research, open-source contributions, education and certifications.

## Local development

Use Node.js 22.12+ or 24 with npm.

```sh
npm ci
npm run dev
```

Vite serves the site at [localhost:5173](http://localhost:5173) by default. No API keys are required. The theme follows the system preference until the visitor chooses light or dark.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check JavaScript and JSX with ESLint |
| `npm run build` | Create the production site in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run resume` | Regenerate the PDF from `resume/resume.html` with Chrome or Edge |

## Updating the site

- Edit [portfolio data](src/data/portfolio.js) to update project details, achievements, links and credentials. The first four projects appear before expanding the grid.
- Add project screenshots as optimized WebP files in `public/work/` using the project ID. [ProjectPreview](src/components/ProjectPreview.jsx) handles custom artwork.
- [Portrait](src/components/Portrait.jsx) frames the optimized version of `public/profile.jpg`. Its clipping path follows this specific photo.
- [Styles](src/index.css) define theme colors, typography and responsive layouts. [Page metadata](index.html) includes the canonical URL and social preview.
- Vercel can use its Vite preset with `npm run build` and output directory `dist`.

## Screenshots

![Desktop homepage](screenshots/desktop-hero.png)

[Mobile](screenshots/mobile-hero.png) · [Projects](screenshots/desktop-projects.png) · [Achievements](screenshots/desktop-achievements.png) · [Skills](screenshots/desktop-skills.png) · [Education](screenshots/desktop-education.png) · [Dark theme](screenshots/desktop-dark.png)

## Image credits

- The project screenshots come from [Anil’s repositories](https://github.com/lucky07-07). The geospatial preview uses a still frame from the demo GIF.
- The Wispr Flow and Scaler marks come from the [official hackathon page](https://hackos.scaler.com/wispr/). They belong to their respective owners.
- The knee image is an illustrative still from [Knee MRI t1 tse sag-R.ogg by Ptrump16](https://commons.wikimedia.org/wiki/File:Knee_MRI_t1_tse_sag-R.ogg), converted to WebP. The still retains the [CC BY-SA 4.0 license](https://creativecommons.org/licenses/by-sa/4.0/). No RSNA competition images are redistributed.
- The AgroVision-7 illustration uses [Rice seeds.jpg](https://commons.wikimedia.org/wiki/File:Rice_seeds.jpg) under [CC0](https://creativecommons.org/publicdomain/zero/1.0/).
- Geist is self-hosted through Fontsource under the SIL Open Font License.

## License

The original portfolio code is available under the MIT License. Third-party assets retain their respective licenses.
