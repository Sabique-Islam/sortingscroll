+++
title = "Getting Started"
date = 2025-01-01
description = "How to install and use the monolog theme"

[taxonomies]
tags = ["guide", "setup"]
+++

## Install

Add monolog to your Zola site:

```bash
cd your-site
git submodule add https://github.com/nopejs/monolog themes/monolog
```

Enable in `config.toml`:

```toml
theme = "monolog"
compile_sass = true
```

## Configure

```toml
[extra]
site_title = "your site"
site_description = "your description"
site_tagline = "your tagline"
```

## Write

Create `content/_index.md`:

```markdown
+++
title = "Home"
template = "index.html"
+++
```

Create `content/first-post.md`:

```markdown
+++
title = "First Post"
date = 2025-01-01
+++

Content here.
```

## Build

```bash
zola serve
```

Visit http://127.0.0.1:1111
