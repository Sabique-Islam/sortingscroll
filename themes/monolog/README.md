# monolog

A dark, terminal-aesthetic theme for Zola. Minimal design with monospace typography.

## Features

- Dark theme with JetBrains Mono
- Blog ready with posts, pages, taxonomies
- Responsive
- No JavaScript required
- Configurable via config.toml
- Syntax highlighting

## Install

Add as git submodule:

```bash
cd your-zola-site
git submodule add https://gitlab.com/nopejs/monolog themes/monolog
```

Or download and extract to `themes/monolog/`.

Enable in `config.toml`:

```toml
theme = "monolog"
compile_sass = true
```

## Configuration

```toml
[extra]
site_title = "monolog"
site_description = "A terminal-aesthetic blog"
site_tagline = "thoughts in monospace"

# optional
site_logo = "/images/logo.png"
analytics_id = ""
```

## Content

Homepage:

```markdown
+++
title = "Home"
template = "index.html"
+++
```

Blog post:

```markdown
+++
title = "My Post"
date = 2025-01-01
description = "Short description"

[taxonomies]
tags = ["zola"]
+++

Content here.
```

Page:

```markdown
+++
title = "About"
template = "page.html"
path = "about"
+++

About content.
```

## Templates

- `base.html` — base layout
- `index.html` — homepage
- `page.html` — single page
- `section.html` — section listing

## Override

Add templates to your site's `templates/` folder to override theme templates.

Add `sass/custom.scss` to override styles.

## License

MIT
