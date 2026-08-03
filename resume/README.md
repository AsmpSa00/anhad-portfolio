# Resume source

`Resume_Technical.tex` is the LaTeX source for the resume.

Build it with [tectonic](https://tectonic-typesetting.github.io/):

```bash
tectonic Resume_Technical.tex
```

After rebuilding, refresh the two copies the site serves:

```bash
cp Resume_Technical.pdf ../public/resume/anhad-chawla-resume.pdf
pdftoppm -png -r 130 -f 1 -l 1 -singlefile ../public/resume/anhad-chawla-resume.pdf ../public/images/resume/resume
```

The first is the download target used by the Contact page. The second is the
preview image shown next to it.
