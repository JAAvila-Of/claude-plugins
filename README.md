# claude-plugins

Personal Claude Code plugins, published as a single marketplace. Each plugin
lives in `plugins/<name>/` and installs on its own.

| Plugin | What it does |
| --- | --- |
| [tab-title](plugins/tab-title) | `/title <text>` renames the session, which sets the terminal tab title |

## Install

At the prompt of a terminal session:

```
/plugin install tab-title --marketplace JAAvila-Of/claude-plugins
```

Answer `y` to add the marketplace, then pick a scope (user scope makes it
available in every new session).

From a shell:

```sh
claude plugin install tab-title --marketplace JAAvila-Of/claude-plugins
```

In the desktop app, where `/plugin` does not run: click + next to the prompt
box, then Plugins, Add marketplace with `JAAvila-Of/claude-plugins`, then Add
plugin.

Once the marketplace is added, other plugins from it install with
`/plugin install <name>@jaavila-plugins`.

## Update

```sh
claude plugin marketplace update jaavila-plugins
claude plugin update tab-title@jaavila-plugins
```

Then run `/reload-plugins` in any open session.
