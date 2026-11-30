# Chhavi Aggarwal — portfolio site

A plain HTML/CSS/JS site. There is nothing to install or build.

## Files
- `index.html` holds the page text: hero, statement, CV, enquiry form and footer.
- `styles.css` sets the look. Colours are at the top (`--paper`, `--ink`, `--red`).
- `app.js` has the **list of works** at the top. Each work has a title, medium, series, size, year and image.
- `images/works/` holds one JPG per artwork, named after the work's `id`.

## Add a new artwork
1. Save the photo as `images/works/<id>.jpg`, for example `images/works/new-etching.jpg`.
2. Add a line to `WORKS` in `app.js`. Copy an existing line and change the values.
   `dims` takes the two measurements in inches; the true-scale wall uses them.
   `px` takes the image's width and height in pixels.

## See it on your computer
```bash
python3 -m http.server 8743 --directory chhavi-site
```
Then open http://localhost:8743.

## Put it online (free)
- **Netlify Drop**: drag the `chhavi-site` folder onto app.netlify.com/drop.
- **GitHub Pages**: push the folder to a repository and turn on Pages.

You can connect a custom domain such as `chhaviaggarwal.com` on either one.
