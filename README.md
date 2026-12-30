# TakNof Portfolio

My portfolio: the games, animations and tools I have built, and the technologies I build them with. The design follows one idea, **precision and optimization**, so the page looks and moves like a clockwork machine.

**[Visit the site](https://taknof.github.io/TakNof-Portfolio/)** · [LinkedIn](https://www.linkedin.com/in/alejandro-fonseca-t%C3%A9llez-666483205/) · [GitHub](https://github.com/TakNof)

## Highlights

- **Cog carousel.** Projects are slides attached to a large cog that turns to bring in the next one and plays its demo video.
- **Nixie tube tech stack.** Each technology shows its score on a glowing tube, filtered by branch.
- **Project pages.** Each project has its media, skills, technologies, a step-by-step explanation and a button to its demo when there is one.
- **English and Spanish.** Every page has its own address per language (`/en/`, `/es/`), including the texts that come from the database.
- **Contact from anywhere.** The email form, LinkedIn and GitHub are always one click away.
- **Light by design.** The home page loads small WebP pictures and short clips instead of the original files, and respects the "reduce motion" setting of the system.

## Built with

| Part | Technologies |
| --- | --- |
| Frontend | Vue 3, Vite, Vue Router, Vue I18n, SCSS, Axios |
| Backend | Python, Flask, Flask-RESTX, SQLAlchemy, SQLite |
| Hosting | GitHub Pages (frontend), Render (backend), GitHub Actions |
| Messages | Web3Forms |

## Run it locally

You need [Git LFS](https://git-lfs.com) (the pictures and videos are stored with it), Node.js 22.12 or newer, and Python 3.10.

```bash
git lfs install
git clone https://github.com/TakNof/TakNof-Portfolio.git
cd TakNof-Portfolio
```

### Backend

Create `backend/.env`:

```ini
FRONTEND_URL=http://localhost:5173
FLASK_ENV=development
```

Then start it from the `backend` folder:

```bash
cd backend
python -m venv .venv
source .venv/bin/activate      # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python app.py                  # http://localhost:5000
```

### Frontend

Create `frontend/.env`:

```ini
VITE_BACKEND_URL=http://localhost:5000
```

Then, in a second terminal:

```bash
cd frontend
npm ci
npm run dev                    # http://localhost:5173/TakNof-Portfolio/
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the site into `frontend/dist` |
| `npm run preview` | Serves the built site locally |
| `npm run previews` | Makes the light pictures and clips for the home page (needs [ffmpeg](https://ffmpeg.org)) |

## Structure

```text
backend/
  app.py             starts the API
  controllers/       routes
  queries/           database reads
  dtos/              shape of the responses
  models/            tables, including the translations
  portfolio.db       the content of the site
frontend/
  public/            pictures and videos
  scripts/           preview generator
  src/
    components/      general (page sections), specific, clockwork, contact
    composables/     shared behaviour
    config/          contact links and form key
    locales/         interface texts, one file per language
    styles/          colors, mixins and base styles
    views/           home and project pages
.github/workflows/   deployment
```

## API

| Address | Returns |
| --- | --- |
| `GET /projects/` | All projects, or one category with `?category=<id>` |
| `GET /projects/by-ids?ids=3,5` | Several projects, in that order |
| `GET /projects/<id>` | One project with its detail sections |
| `GET /projects/<id>/details` | Only the detail sections |
| `GET /categories/` | Project categories |
| `GET /techs/` | All technologies, or one branch with `?branch=<id>` |
| `GET /tech-branches/` | Technology branches |

Add `lang=es` to any request to get Spanish. Texts without a translation come in English.

## Updating the content

**Add a project**

1. Put its picture in `frontend/public/img` and its video in `frontend/public/vid`.
2. Run `npm run previews` in `frontend`.
3. Add a row to `projects` in `backend/portfolio.db`, with paths such as `/img/Name.png` and `/vid/Name.mp4`. Fill `link` if there is a demo or page to visit.
4. Connect it to its skills and technologies in `project_skill` and `project_tech`, and add its sections to `project_details`.
5. Add the Spanish texts to `project_translations` and `project_detail_translations`.

**Edit the interface texts** in `frontend/src/locales`. Keep the same keys in every file.

**Add a language**

1. Add its file to `frontend/src/locales` and register it in `locales.js`.
2. List it in `LOCALES` in `frontend/src/utils/i18n.js`.
3. Add it to `pagesForGitHub` in `frontend/vite.config.js`.
4. Add its rows to the `*_translations` tables.

**Change the contact links or the form key** in `frontend/src/config/contact.js`. These values are public.

## Deployment

Every push to `main` runs [the workflow](.github/workflows/main.yml). It builds the frontend, checks the result, waits for the backend to be up to date and publishes to the `gh-pages` branch. If any step fails, the published site stays as it was.

The workflow does not deploy the backend. Render hosts it separately, and it has to be updated for a frontend that depends on new data to be published.

| Where | Setting | Value |
| --- | --- | --- |
| GitHub, Actions variables | `VITE_BACKEND_URL` | Address of the backend, starting with `https://` |
| GitHub, Pages | Source | Branch `gh-pages`, folder `/ (root)` |
| Render, environment | `FRONTEND_URL` | `https://taknof.github.io` (no path or final slash) |
| Render, environment | `FLASK_ENV` | `production` |
