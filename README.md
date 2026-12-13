# STRIPES website

A static dark-purple neon download hub built with HTML, CSS and vanilla JavaScript. It is ready for GitHub Pages.

## Preview locally
Open `index.html` in a browser. For the best local preview, use VS Code with the Live Server extension.

## Publish with GitHub Pages
1. Create a new GitHub repository named `stripes-website`.
2. Upload **all files and folders inside this project** (not just the ZIP).
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for the Pages deployment. Your site URL will appear in the Pages settings.

## Customize it
- **Profile picture:** replace `assets/avatar.svg` with your own image and update the `<img>` source in `index.html` if you use a different filename.
- **Music:** add an audio file named `music.mp3` to `assets/`. Use music you own or have permission to use. Browsers require a click before audio can play.
- **Downloads:** edit the sample `.download-card` articles in `index.html`. Replace each `href="#"` with your real download URL, update titles/descriptions, and set `data-category` to `mods`, `tools`, or `projects`.
- **Social links:** replace the Discord placeholder URL in `index.html`.
- **Colors and styling:** edit the CSS variables at the top of `style.css`.

## Important
The four download cards are demo placeholders; they do not point to real files. Only link to files you have permission to distribute. Do not upload private files, passwords, API keys, or copyrighted game files you are not authorized to share.
