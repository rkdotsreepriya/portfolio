# Adding website content

This site is a static website: content is written directly in HTML, and the work carousel is configured in JavaScript. No database or build step is needed.

## Clean URL and file layout

Pages use extensionless, trailing-slash URLs. Put each page in an `index.html` inside a folder that matches its URL:

| Page | File | URL |
|---|---|---|
| Home | `index/index.html` | `/index/` |
| Blog listing | `blog/index.html` | `/blog/` |
| Blog article | `blog/posts/my-article/index.html` | `/blog/posts/my-article/` |
| Project case study | `projects/my-project/index.html` | `/projects/my-project/` |
| Media listing | `media/index.html` | `/media/` |

The homepage is available at `/index/`; `/` remains as a fallback. Use lowercase folder names with hyphens. Use paths relative to the current page when linking to local pages and assets; avoid paths beginning with `/`, which escape the repository path when deployed as a GitHub Pages project site. Static hosting must serve a folder's `index.html` for its trailing-slash URL (directory index support).

## Add a blog article

1. Copy an existing article folder, such as `blog/posts/asha-worker-workshop/`, to `blog/posts/my-article/`.
2. Edit the new `index.html`: update the title, description, date, tags, byline, and article body. Keep the shared header and footer; write the article inside `<article class="article-body">`.
3. If you have images, put them under `images/blog/` and use a path relative to the article page, for example `<img src="../../../images/blog/my-photo.jpg" alt="A useful description">`.
4. Add a card to `blog/index.html` inside `<section class="blog-list">`. Copy an existing `<article class="blog-card">` and update its title, summary, category/date/read-time line, illustration text, and links. From this listing, point its artwork, title, and “Read the article” links to the new route, e.g. `posts/my-article/`.
5. Check the listing and the new article in a browser. The first card is styled as the featured, full-width card.

## Add a work slide and project page

The Chapter 03 carousel reads its slides from the `projects` array in `script.js`.

1. Add a project page at `projects/my-project/index.html`. Copy an existing case study folder such as `projects/educating-the-educators/` and replace its title, description, focus/role/period, banner, and case-study sections.
2. Add a new object to the `projects` array in `script.js`:

   ```js
   {
     type: "PROJECT AREA · FOCUS",
     title: "A clear project title.",
     description: "What the work involved.",
     outcome: "The main result or takeaway.",
     url: new URL("projects/my-project/", siteRoot).pathname,
   },
   ```

3. Keep the object inside the array, separated from adjacent objects by commas. The carousel total updates from the array length; update the initial `01 / 04` fallback in the work controls in `index.html` to match the new total.
4. Use the carousel arrows and “Read the case study” link to test the new slide and route.

## Add a media item

Edit `media/index.html`. Choose the appropriate existing category: **Key honors**, **Newspaper & press**, or **YouTube & interviews**. Within its `.media-items` container, copy an existing card:

```html
<article class="media-item">
  <span>INTERVIEW · MONTH YEAR</span>
  <h3>Title of the feature</h3>
  <p>A short, factual description of the feature.</p>
  <a class="media-link" href="https://example.com/feature"
     target="_blank" rel="noopener noreferrer">
    Read or watch <span>↗</span>
  </a>
</article>
```

For an honor in the Key honors section, copy an existing `.honor-card` instead. Keep media descriptions concise, check that external URLs work, and use `target="_blank"` with `rel="noopener noreferrer"` for links opening a new tab.

## Before publishing

- Check spelling, dates, titles, and summaries.
- Verify every local link uses the correct clean URL and trailing slash.
- Open each new page and click its navigation links.
- Confirm images load and have meaningful `alt` text.
- Only publish text, images, and personal details you have permission to share.
