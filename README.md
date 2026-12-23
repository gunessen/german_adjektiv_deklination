# Deutsch Express

A single-page German B1 adjective ending game with 1,000 sentences. Open
`index.html` in a browser to play offline. No build, packages or server are needed.

Choose a case or declension to focus on it. A full unfiltered round includes
one question for each case and declension pair. Use the buttons or keys 1–5
to answer, then Enter to continue. Review missed questions at the end.
The game prioritizes unseen sentences until you reload the page.

## Publish on GitHub Pages

1. Push the files to the repository's `main` branch, keeping `index.html` and
   `.nojekyll` at the root.
2. In **Settings → Pages → Build and deployment**, choose **Deploy from a branch**.
3. Select **main** and **/(root)**, then **Save**.
4. After the Pages deployment finishes, use **Visit site** in the Pages settings.
   The expected project URL is https://gunessen.github.io/german_adjektiv_deklination/.

Subsequent pushes to main update the site. See [GitHub's Pages instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Add a sentence

Add a JSON row to `const examples` in `index.html`, separating rows with commas.

```json
["Dativ","Mixed","m","Wir sprechen mit einem freundlich[] Kellner.","Mit takes the dative."]
```

Fields are case (Nominativ, Akkusativ, Dativ, Genitiv), type (Weak, Mixed,
Strong), noun (m, f, n, pl), prompt and English hint. Place one `[]` after
the inflection stem, for example `hoh[]` for *hoch*. Include the correct
noun ending. The game supplies the adjective ending.

Run `node tests/check.mjs` with Node.js 18+ to check prompt and answer
uniqueness, the endings table and coverage. Check noun gender, number,
case and natural phrasing manually when adding examples.
