# Shwetik & Tanuj — wedding invitation

A mobile-first, static invitation inspired by the supplied reel, using the cream, antique gold, pink lotus and sage artwork from the family's original cards. The default invitation is **Dham, 24 January 2027, 1:00 p.m., Bhalei Mandir Temple, Distt. Chamba (H.P.)**.

## Preview on this PC

- Double-click **index.html**. Everything works without an installation or internet connection; the Maps link needs internet.
- Or double-click **start.cmd** to start a local preview using Node.js.
- Or run `node server.js` in this folder, then open **http://localhost:4173**. Stop the server with Ctrl+C in its terminal.

The server listens only on this PC. Port 4173 must be available. There are no npm dependencies and no build step.

## Publish on GitHub Pages

1. Create a GitHub repository and upload `index.html`, `styles.css`, `app.js`, `invite-data.js`, `.nojekyll`, and the entire `assets` folder to its root. You can also include the README and local preview scripts.
2. In the repository's **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/ (root)**, then save.
3. When deployment finishes, open the Pages URL shown in Settings. A project URL is usually `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`.

All website paths are relative, so publishing under a repository subdirectory works. The website has no backend, account login or paid service requirement. Do not upload the `ref` folder: it is excluded by `.gitignore` and is not required by the website.

The invitation includes the contact numbers and original card supplied by the family. These will be visible to anyone who can open the published website.

## Two guest versions

- Dham (default): `index.html` or `index.html?invite=dham`
- Wedding version, prepared from the second card: `index.html?invite=wedding`

Append `?invite=wedding` to the published Pages URL to preview the other version. It contains Mehndi on 1 February 2027 and Viah on 2 February 2027 at Sanjog Palace. **Those timings were not on the card**, so they remain “Time to be confirmed”; its calendar download is all-day.

Edit `invite-data.js` to change the dates, event details, contact numbers, Maps search, and invitation artwork. Shared family wording is in `index.html`. The Dham calendar reminder uses a one-hour slot, explicitly noted in its description; the actual end time has not been supplied. The countdown uses the supplied Dham time in India (UTC+05:30).

## Prototype interactions

- Tap the invitation book to open its cover and enter the page.
- Pull or tap the tassel to unroll the date and reveal a countdown and calendar download.
- Open Maps, copy the venue address, tap a phone number to call, or open the original printed invitation.
- Replay the opening from the header.
- Reduced-motion preferences are respected. Keyboard controls and a no-JavaScript invitation fallback are included.

The location illustration is decorative, not a geographic map. The directions link currently searches Google Maps for the venue; replace `mapsQuery` with the exact venue search text or update the link logic when a verified Maps pin is supplied. Couple photos and music were not supplied, so neither is fabricated. A photo carousel and music can be added later. With a single Dham event, the programme uses one readable card; no carousel is needed yet.

## Files

`assets/ganesh.png`, `lotus-left.png`, and `lotus-right.png` are crops of the supplied invitation artwork. Both original cards are retained in `assets` for their corresponding versions. All runtime assets are local, with system fonts and no third-party scripts.
