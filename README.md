# Karthikeyan G — Three.js Portfolio

A responsive developer portfolio featuring an interactive Three.js 3D object, scroll reveals, project links and a dark premium visual system.

## Run locally
Open this folder in VS Code and use the Live Server extension, or run any static web server. The Three.js module is loaded from jsDelivr, so an internet connection is required.

## Deploy to Netlify
1. Push this repository to GitHub.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Select `karthikeyang2373/Portfolio`.
4. Build command: leave empty.
5. Publish directory: `.`
6. Deploy.

## Profile photo
The About section uses the supplied Google Drive image. Set that file's General access to **Anyone with the link — Viewer** for the image to load publicly.

## Customization
Edit the content and project URLs in `index.html`, styles in `style.css`, and the Three.js scene in `script.js`.


## Automatic Google Drive certificates
The Certificates section reads files from the shared folder ID configured in `script.js`. To enable it:
1. Make the certificate folder accessible to **Anyone with the link — Viewer** (only share certificates you are comfortable making public).
2. In Google Cloud Console, create a project, enable **Google Drive API**, and create an API key.
3. Restrict the key to **Google Drive API** and to your Netlify site's HTTP referrer(s).
4. Replace `PASTE_YOUR_RESTRICTED_GOOGLE_DRIVE_API_KEY_HERE` in `script.js` with that key.
5. Commit and push. New image/PDF files placed directly inside the folder appear in the gallery after refresh; nested subfolders are not scanned.
