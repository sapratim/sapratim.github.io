# Apratim Shukla · Academic website

[Website](https://sapratim.github.io/) · [Repository](https://github.com/sapratim/sapratim.github.io) · [Pages settings](https://github.com/sapratim/sapratim.github.io/settings/pages) · [Build history](https://github.com/sapratim/sapratim.github.io/actions)

**For routine edits, open `docs/_data/website.yml`.** All six pages use this one text file. Save it in Visual Studio Code, check the change, then commit and push in GitHub Desktop. No HTML knowledge or local software build is required.

## 1. Preview the website

Download and open **Apratim_Preview_and_Edit.html** in your browser. Keep it outside the repository. It works offline and opens with the initial version of the website. The bottom toolbar belongs to the preview only.

- Click the links across the top to visit each page. The underline identifies the current page. On phones, the links wrap into two rows.
- To preview later edits, select **Edit website → Open website.yml**. Choose the current file from your repository’s `docs/_data` folder, then select **Preview**.
- The tool contains a copy of the original layout and portrait. It can preview your text and links. Verify replacement images, local PDFs and any changes to the layout or CSS on the built website.

GitHub Pages uses Jekyll to turn the HTML templates and your text into finished pages. Opening `docs/index.html` directly in a browser will show template instructions. Use the separate preview file for local viewing.

## 2. Use your existing sapratim.github.io repository

You only need one GitHub repository named `sapratim/sapratim.github.io`. The name of its local folder can be different. GitHub uses the online repository name and Pages settings to determine the public address.

### Find the right folder

| What you have | What to do in GitHub Desktop |
|---|---|
| The repository already appears in the app | Select it under **Current Repository**. Open **Repository → Show in Finder** on Mac or **Show in Explorer** on Windows. |
| A local Git repository that is missing from the app | Choose **File → Add Local Repository** and select the existing folder. Check **Repository → Repository Settings → Remote** to confirm it points to `sapratim/sapratim.github.io`. |
| An ordinary folder or an extracted ZIP | Keep that folder as a backup. If GitHub Desktop says it is not a Git repository, choose **File → Clone Repository → URL**. Paste `https://github.com/sapratim/sapratim.github.io` and choose a different, empty destination. Work in the new clone. |

If you only have a local folder and the online repository genuinely does not exist, first create the repository under the **sapratim** account with the exact name **sapratim.github.io** and initialise it with a README. Then clone it. If the repository is private, sign in with the account that owns it before deciding it is missing.

### Install on a separate branch

A branch is a saved version of the repository. This approach keeps your previous branch available for rollback. **No merge into the old branch is needed.**

1. Extract the website ZIP outside the repository. Locate the folder containing `docs` and `README.md`.
2. In GitHub Desktop, save any pending work, then choose **Fetch origin** and **Pull origin** if offered. Make a separate backup of any local files Git is not tracking. Note your current branch and the current [Pages settings](https://github.com/sapratim/sapratim.github.io/settings/pages).
3. Select **Current Branch → New Branch**. Name it `academic-site` and create it from your existing branch. If that name already exists, choose an unused name and use that same name throughout. Confirm the new branch is selected.
4. Open the repository folder from GitHub Desktop. If there is already a `docs` folder, move it to a backup location **outside the repository** after checking for work you want to preserve. Copy the new `docs` folder directly into the repository. Bring over any personal PDFs or images you still link to. Keep your existing `.git` folder intact.
5. Copy this README beside `docs` if you want the guide on the new branch. Save any existing README you need before replacing it. **Keep the ZIP, the enclosing download folder and the preview tool outside the repository.**
6. Check that the file path ends in `sapratim.github.io/docs/index.html` if you kept the original folder name. There should be only one `docs` level. The publishing folder must contain `_data` and `_layouts`. Leave out any old `docs/.nojekyll` file because it disables the build this site uses.
7. Review **Changes** in GitHub Desktop. Enter a summary such as **Use lightweight academic website**, select **Commit to academic-site**, then **Publish branch**. If the branch has already been published, use **Push origin**.

**Keeping the directory clean.** A new branch initially inherits the old files. Publishing from `/docs` keeps unrelated files outside the published site. If you also want a clean repository view, move confirmed obsolete template files on the new branch to a backup outside the repository and review the changes before committing. Preserve unrelated work, any required licences and the hidden `.git` directory. Check any existing deployment workflows before changing them. Anything committed to a public repository is visible on GitHub, even outside `docs`.

### Set the publishing source once

1. Open [Settings → Pages](https://github.com/sapratim/sapratim.github.io/settings/pages) in the repository on GitHub.
2. Under **Build and deployment**, choose **Deploy from a branch**, select **academic-site** and **/docs**, then click **Save**. This is the step that selects the new public site. If you already use a custom GitHub Actions deployment, review that workflow before switching.
3. Check the latest Pages build in [Actions](https://github.com/sapratim/sapratim.github.io/actions). After it succeeds, open [sapratim.github.io](https://sapratim.github.io/) in a private browser window. The address stays the same. The `docs` folder name will not appear in the URL.
4. Test [Publications](https://sapratim.github.io/publications.html), the other navigation links, the CV and the paper links. Check that a visitor can open the CV without signing in.

To return to the old site, restore the previous Pages source, branch and folder. If the old source used GitHub Actions, restore that setting and run the former deployment workflow.

## 3. Change the content

### Option A · Use the form

1. Open **Apratim_Preview_and_Edit.html**, click **Edit website**, then click **Open website.yml**. Always load the latest copy from your cloned repository before editing.
2. Open the entry you want to update. For example, expand your name and clear **Status** to hide the availability message.
3. Choose **Preview** and visit the affected page. Click **Edit website** to return.
4. Choose **Download website.yml**. Replace `docs/_data/website.yml` in the clone with the download. Keep exactly that filename, removing any number your browser added. The form cannot save directly into your repository.
5. Open the saved file again to confirm the change, then follow the publishing steps below.

### Option B · Use Visual Studio Code

Select **File → Open Folder** and choose the repository folder. Open `docs/_data/website.yml`. Turn on **View → Word Wrap** for long paragraphs. Edit text between the double quotes. Keep the indentation and field names exactly as they are. Use spaces for indentation. Keep optional fields as `""` when empty. Save with **⌘S** on Mac or **Ctrl+S** on Windows.

| Change | Where to edit in website.yml |
|---|---|
| Biography, role, research overview or availability | `Profile` → `Introduction`, `Role`, `Research`, `Status` |
| Thesis, current work and interests | `Profile` → `Thesis`, `Thesis link`, `Thesis overview`, `Current work`, `Interests` |
| CV, email and public profiles | `Profile` → `CV`, `Email`, `GitHub`, `Google Scholar`, `ORCID`, `LinkedIn` |
| Papers, preprints, code, videos and slides | `Papers` |
| Talks, posters and awards | `Highlights` |
| Courses and teaching dates | `Courses` and `Profile` → `Teaching role` |
| Supervisor, department and collaborator links | `Links` |

### Add a paper

The quickest route is **Edit website → Open website.yml → Add paper**. In VS Code, copy a complete paper entry under the existing `Papers:` heading and replace its details. You can also insert this example immediately below that heading. Include the two leading spaces before the dash.

```yaml
  - Title: "Your new paper title"
    Authors: "Apratim Shukla, Coauthor Name"
    Year: "2027"
    Venue: "Preprint"
    Summary: "A short description of the problem and contribution."
    Journal: ""
    DOI: ""
    arXiv: ""
    R code: ""
    Video: ""
    Poster: ""
    Slides: ""
```

Use a four-digit year, authors separated by commas, the bare arXiv identifier and the bare DOI. Use complete URLs for the journal and code. Papers appear newest year first. Their order within a year follows the file. Search and year filters appear automatically at six papers. Bibliographic entries are generated from the supplied fields, so review generated BibTeX against the publisher’s citation.

### Replace the CV or photo

- **CV** — Update the link in `Profile` → `CV`. Alternatively, put your own PDF at `docs/assets/cv.pdf` and set `CV: "assets/cv.pdf"`. Commit the PDF as well.
- **Photo** — Replace `docs/assets/apratim.webp` with a small square WebP image using the same name. If you use a JPEG, put it in `docs/assets` and change `Photo` to its path, for example `"assets/portrait.jpg"`. A zoom of 1 and focus values of 50 centre a square portrait.

## 4. Publish each update

Check that GitHub Desktop has the **academic-site** branch selected. Review Changes, enter a short summary such as **Add journal link**, click **Commit to academic-site**, then **Push origin**. No new branch, merge or Pages setting change is needed for routine updates.

## 5. Troubleshooting

| Symptom | What to check |
|---|---|
| I see template brackets or instructions | On your computer, use the separate preview. Online, confirm the Pages source is the new branch and `/docs`, Jekyll is enabled, and the layout and data folders were committed. |
| My website has not changed | Confirm you edited the clone, saved, committed and pushed the publishing branch. Check the latest build in Actions, then refresh the page. |
| GitHub shows a 404 | Confirm the repository owner and name, the publishing branch and the path `docs/index.html`. Look for an extra enclosing folder. |
| My editor shows old details | The tool starts from its embedded copy. Open the current `website.yml` each time, including after a VS Code edit. |
| A build fails after an edit | Check the line shown in the build log for an unmatched quote, tab or incorrectly indented list item. Restore the previous text in VS Code, save and push a corrected commit. |

## Website files

The six page templates live directly in `docs`. The shared header, navigation, profile and footer live in `docs/_layouts/default.html`. The `assets` folder contains the stylesheet, portrait, browser icon and a small script used only by Publications. All normal content changes belong in `docs/_data/website.yml`.

Adapted from [Academic Pages](https://github.com/academicpages/academicpages.github.io/tree/c433dbd4f9f8295b9c010e33d764699220abf83b). The original MIT licence is retained in the shared layout.

[GitHub Desktop guide to branches](https://docs.github.com/en/desktop/making-changes-in-a-branch/managing-branches-in-github-desktop) · [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
