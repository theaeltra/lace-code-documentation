<div align="center">

<img src="public/logo.svg" alt="Lace Code logo" width="112">

# Lace Code Documentation

**The website and documentation of Lace Code, a code editor for Android that opens your Termux projects directly.**

English · Bahasa Indonesia

[Lace Code](https://github.com/theaeltra/Lace-Code) · [Download the app](https://github.com/theaeltra/Lace-Code/releases/latest) · [Report a problem](https://github.com/theaeltra/lace-code-documentation/issues)

</div>

## About

This repository holds the landing page and the documentation of [Lace Code](https://github.com/theaeltra/Lace-Code). The source code of the app is in its own repository.

The documentation takes a reader from the first project to daily work with Git, language servers, AI agents, and servers over SSH. It also says what the app cannot do, and what it may access on a device.

## Contents

Every page is available in both languages.

| | English | Bahasa Indonesia |
| --- | --- | --- |
| **Start** | [Install Lace Code](content/docs/en/install.mdx) | [Memasang Lace Code](content/docs/id/install.mdx) |
|  | [Your first project](content/docs/en/first-project.mdx) | [Proyek pertama Anda](content/docs/id/first-project.mdx) |
| **Guides** | [Projects and files](content/docs/en/projects.mdx) | [Proyek dan file](content/docs/id/projects.mdx) |
|  | [Edit on a touch screen](content/docs/en/edit.mdx) | [Mengedit di layar sentuh](content/docs/id/edit.mdx) |
|  | [Terminal and tasks](content/docs/en/terminal.mdx) | [Terminal dan task](content/docs/id/terminal.mdx) |
|  | [Preview your website](content/docs/en/website.mdx) | [Melihat website Anda](content/docs/id/website.mdx) |
|  | [Git](content/docs/en/git.mdx) | [Git](content/docs/id/git.mdx) |
|  | [Completion and problems](content/docs/en/language-servers.mdx) | [Completion dan masalah kode](content/docs/id/language-servers.mdx) |
|  | [AI agents](content/docs/en/agents.mdx) | [Agent AI](content/docs/id/agents.mdx) |
|  | [Projects on a server](content/docs/en/ssh.mdx) | [Proyek di server](content/docs/id/ssh.mdx) |
|  | [Themes and extensions](content/docs/en/extensions.mdx) | [Tema dan extension](content/docs/id/extensions.mdx) |
|  | [Write an extension](content/docs/en/write-extension.mdx) | [Membuat extension](content/docs/id/write-extension.mdx) |
|  | [When something does not work](content/docs/en/troubleshooting.mdx) | [Saat ada yang tidak berfungsi](content/docs/id/troubleshooting.mdx) |
| **Reference** | [Requirements and limits](content/docs/en/requirements.mdx) | [Syarat dan batasan](content/docs/id/requirements.mdx) |
|  | [Shortcuts and gestures](content/docs/en/shortcuts.mdx) | [Pintasan dan gestur](content/docs/id/shortcuts.mdx) |
|  | [Extension API](content/docs/en/extension-api.mdx) | [API extension](content/docs/id/extension-api.mdx) |
| **Background** | [How Lace Code works](content/docs/en/how-it-works.mdx) | [Cara kerja Lace Code](content/docs/id/how-it-works.mdx) |
|  | [Security and privacy](content/docs/en/security.mdx) | [Keamanan dan privasi](content/docs/id/security.mdx) |

## How it stays accurate

- **Checked against the code.** Each page lists the source files it describes and the commit at which it was checked. When one of those files changes, a script marks the page for review.
- **Facts come from the source.** The version, shortcuts, language servers, and extension API are read from the Lace Code repository, not typed by hand.
- **Two languages, one structure.** A check compares the headings, steps, tables, and code blocks of both versions, and finds broken internal links.

## The website

The site is built with Next.js, MDX, and Tailwind CSS. Its pages are static, the search needs no outside service, and the colors are those of the built-in themes of Lace Code, light and dark.

| Path | Content |
| --- | --- |
| [`content/docs`](content/docs) | The pages of the documentation |
| [`content/registry.ts`](content/registry.ts) | Order, titles, and sources of the pages |
| [`content/landing.ts`](content/landing.ts) | The text of the landing page |
| [`docs/decisions.tsv`](docs/decisions.tsv) | Design decisions and their reasons |
| [`docs/usability-test.md`](docs/usability-test.md) | A test for people who are new to Lace Code |

## Contributing

Corrections and better translations are welcome. [Open an issue](https://github.com/theaeltra/lace-code-documentation/issues) for a mistake in the documentation, and name the page. Problems with the app itself belong in the [Lace Code issues](https://github.com/theaeltra/Lace-Code/issues).

A change to a page should be made in both languages.
