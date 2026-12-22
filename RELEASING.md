# Releasing OxiBench

## First publication (GitHub + Zenodo)

### 1. Create the repository
1. On GitHub: **New repository** → name `OxiBench`, **Public**. Do *not* add a README, licence or .gitignore (they are already here).
2. Upload the files. Hidden files (`.zenodo.json`, `.gitignore`, `.github/`) must be included, so use git or GitHub Desktop rather than drag-and-drop in the browser:
   ```bash
   cd OxiBench
   git init -b main
   git add .
   git commit -m "OxiBench 1.0.0"
   git remote add origin https://github.com/Tecush/OxiBench.git
   git push -u origin main
   ```
   With GitHub Desktop: **File → Add local repository** → choose the folder → *create a repository* → **Publish repository**, keeping it public.

### 2. Online version (GitHub Pages)
**Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main`, folder `/docs` → Save.**
After a minute the program is online at https://tecush.github.io/OxiBench/.

### 3. Connect Zenodo *before* making the release
1. Log in at https://zenodo.org (you can log in with GitHub).
2. Open your account menu → **GitHub**. If asked, authorise Zenodo for your GitHub account.
3. Press **Sync now**, find `Tecush/OxiBench` and switch it **On**.

Zenodo only archives releases made *after* this switch is on.

### 4. Make the release
1. On GitHub: **Releases → Draft a new release**.
2. **Choose a tag** → type `v1.0.0` → *Create new tag*. Title: `OxiBench 1.0.0`. Copy the 1.0.0 section of CHANGELOG.md into the description.
3. **Publish release**.

Then:
- The **Release build** workflow (Actions tab) builds `OxiBench-1.0.0-windows.zip` and attaches it to the release in about 2–3 minutes. If it fails, attach the prebuilt zip by hand (**Edit release → Attach binaries**).
- Zenodo archives the repository and mints a DOI within a few minutes. It reads the metadata (title, author, affiliation, licence, keywords, link to ZScope) from `.zenodo.json`. Check the record at https://zenodo.org/me/uploads.

Note: Zenodo archives the *source* of the tagged release (which includes `docs/index.html`, the complete program). The Windows .exe is distributed through the GitHub release.

### 5. Add the DOI
On the Zenodo record, use the **concept DOI** (shown under *Versions → Cite all versions*). It always points to the latest version. Then edit and commit:
- `README.md`: replace every `XXXXXXX` (badge and citation) with the concept record number.
- `CITATION.cff`: add a line `doi: "10.5281/zenodo.XXXXXXX"` below `version:`.
- `docs/index.html`: in `const APP={…}` set `doi:"10.5281/zenodo.XXXXXXX"`. The About box then shows the DOI.

No new release is needed for this; the next release will carry the DOI.

## Later releases
1. Change the version number in all five places: `package.json`, `docs/index.html` (`APP.version`), `CITATION.cff` (`version`, `date-released`), `.zenodo.json` (`version`), and a new section in `CHANGELOG.md`.
2. Commit and push.
3. Publish a release with tag `vX.Y.Z`. The workflow attaches the Windows zip, and Zenodo creates a new version under the same concept DOI.

## Building locally
```bash
npm install
npm run build        # → dist/OxiBench-<version>-windows.zip
```
The build stops if the version in `docs/index.html` and `package.json` differ.

## Tips
- Zenodo records cannot be deleted once published. To try the process first, use https://sandbox.zenodo.org (a separate test site with its own login).
- Add your ORCID to `.zenodo.json` (`"orcid": "0000-…"` in the creator) and to `CITATION.cff` (`orcid: "https://orcid.org/0000-…"`), so the record is linked to your ORCID profile.
