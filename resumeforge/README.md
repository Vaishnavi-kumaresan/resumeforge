# ResumeForge

Dynamic resume builder: React, Redux Toolkit, React Router, html2canvas + jsPDF.

## Run
    npm install
    npm run dev

## Redux data flow
    Form input -> dispatch(action) -> reducer (Immer) -> store
    store -> useSelector -> Preview + Template -> live A4 sheet
    store.subscribe -> debounced write -> localStorage
    page load -> localStorage -> preloadedState -> store

State shape:
    resume: { personal{}, skills[], experience[], education[] }   (each array item has a nanoid id)
    design: { template, font, color, spacing, fontSize }

## PDF export
html2canvas renders #resume-sheet at 2x (the preview's CSS scale is reset in onclone),
jsPDF places the image on A4 pages and slices tall resumes across pages.
