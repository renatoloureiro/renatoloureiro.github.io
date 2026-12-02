# renatoloureiro.github.io

Source of my personal website, built with [Jekyll](https://jekyllrb.com/) and hosted on GitHub Pages.

## Updating content

| What | Where |
| --- | --- |
| Biography | `_pages/about.md` |
| News | one file per item in `_news/`, with a `date` in the front matter |
| Publications (and BibTeX) | `_data/publications.yml` |
| Courses | `_data/teaching.yml` |
| Supervised students | `_data/students.yml` |
| CV | `files/cv.pdf` |
| Name, position, photo, contact links | `_config.yml` |
| Top bar | `_data/navigation.yml` |
| Colors | variables at the top of `assets/css/main.scss` |

## Running locally

```bash
bundle install
bundle exec jekyll serve
```

or, with Docker, `docker compose up`. The site is then at <http://localhost:4000>.
