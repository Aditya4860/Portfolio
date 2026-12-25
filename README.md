# Aditya Jain, AI and ML engineer

My portfolio: AI and machine learning projects with their test results, full-stack apps, experience and certificates.

**Live site: [aditya-jain-portfolio-pi.vercel.app](https://aditya-jain-portfolio-pi.vercel.app/)** · [Resume](Aditya-Jain-Resume.pdf) · [LinkedIn](https://www.linkedin.com/in/aditya-jain0315/) · [Email](mailto:adityaj0315@gmail.com)

[![The landing page, with the heading "I build AI that cites its sources."](docs/screenshot-home.jpg)](https://aditya-jain-portfolio-pi.vercel.app/)

## Projects on the site

| Project | What it does | Built with | Links |
| --- | --- | --- | --- |
| **DocSense** | Answers questions about PDFs and cites the exact page. Retrieval accuracy went from 65% to 95% on a test set. | FastAPI, Next.js, Qdrant, Docker | [Live](https://doc-sense-beryl.vercel.app) · [Code](https://github.com/Aditya4860/DocSense) |
| **Loan Approval Predictor** | Predicts loan risk, explains each decision and checks fairness across groups. ROC-AUC 0.925, on synthetic data. | Python, scikit-learn, LightGBM, FastAPI, Streamlit | [Live](https://loan-approval-predictor-8p7kwsfdj5l8wbymj9y3nx.streamlit.app/) · [Code](https://github.com/Aditya4860/Loan-Approval-Predictor) |
| **CineMatch** | Recommends films from a library of 4,803, about three times as precisely as a simple baseline. | Python, Streamlit | [Live](https://movie-recommender-4860.streamlit.app/) · [Code](https://github.com/Aditya4860/Movie_Recommender) |
| **Expense Tracker** | Tracks expenses, income and budgets, with an AI assistant that reviews spending. | React, FastAPI, PostgreSQL, Gemini API | [Live](https://smart-expense-tracker-blush-seven.vercel.app) · [Code](https://github.com/Aditya4860/smart-expense-tracker) |
| **CarbonTrack** | Turns travel, food, energy and shopping into a carbon footprint. A team project. | Java, Spring Boot, React, PostgreSQL | [Live](https://carbon-track-beta.vercel.app/) · [Code](https://github.com/Aditya4860/CarbonTrack) |

![The projects section, showing the Loan Approval Predictor card](docs/screenshot-projects.jpg)

## How the site is built

Plain HTML, CSS and JavaScript, with no framework and no build step.

- **Loading screen** that follows the real progress of the page, fonts and images
- **Revolving sphere** drawn on a canvas, where the tools behind each project light up
- **Ask box** that searches the page with BM25 and quotes the passage it found, with no AI model or server
- **Quick search** with Ctrl K, and a small command box on the last page
- **Reduced motion** respected everywhere: visitors who turn animations off get a still version

## Folder layout

```text
index.html                 The page, plus the styles and script of the loading screen
Aditya-Jain-Resume.pdf     My resume
css/style.css              All other styles
js/
  deck-setup.js            Wraps the sections for the card effect between them
  experience.js            Experience cards that zoom open
  certificates.js          Certificates section and its viewer
  main.js                  Landing page, projects, charts, search, Ask box and command box
  deck.js                  Runs the card effect while scrolling
certificates/              Certificate files, and certificates.js, the list they are shown from
img/                       Project screenshots
docs/                      Screenshots for this README
```

To add a certificate, put its file in `certificates/` and add an entry to `certificates/certificates.js`.

## Run it on your computer

```sh
git clone https://github.com/Aditya4860/Portfolio.git
cd Portfolio
python3 -m http.server 8000
```

Then open http://localhost:8000. Vercel publishes every push to `main`.

## Credits

Certificate icons are from [Lucide](https://lucide.dev) ([license](certificates/lucide-license.txt)). Fonts are [Chakra Petch](https://fonts.google.com/specimen/Chakra+Petch) and [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).
