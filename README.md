# Nerdlet website

The page people download Nerdlet from: https://nerdlet.vercel.app

It is plain HTML and CSS, with no build step. Vercel serves this folder. The app itself is attached to the [latest release](https://github.com/bitflicker64/nerdlet-site/releases/latest) as `nerdlet.apk`, and the download button always points at that file.

`updates/` is what the app downloads to update itself. The app's release script writes it, so do not edit it by hand. Phones refuse files that are not signed.

The fonts are Poppins, under the [Open Font License](fonts/OFL.txt).
