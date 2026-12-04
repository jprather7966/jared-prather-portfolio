# jaredprather.com

My personal portfolio, built with Next.js 14, Tailwind CSS and shadcn/ui. It's a fully static site: work and education timeline, an optional projects page, and a contact form that sends email through [Resend](https://resend.com).

Based on [tedawf/tedawf.com](https://github.com/tedawf/tedawf.com) (MIT).

## Getting started

```bash
npm install
cp .env.example .env.local   # only needed for the contact form
npm run dev                  # http://localhost:3000
```

## Editing content

All content lives in `src/data/`. There's no database or CMS.

| File             | What it controls                                                                                                                                                                                     |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `home.json`      | Greeting, tagline, description. `photos`: list of image paths for the swipeable photo stack (hidden when empty). `resume`: path to a PDF such as `"/resume.pdf"` (the button is hidden when `null`). |
| `career.json`    | Work tab. One entry per company, each with one or more `positions`. Leave out `end` to show "Present".                                                                                               |
| `education.json` | Education tab. Same shape as `career.json`.                                                                                                                                                          |
| `socials.json`   | Icon links in the hero and footer. `icon` is a [lucide](https://lucide.dev/icons) icon name.                                                                                                         |
| `projects.json`  | Projects. While it's empty, the home page section is hidden and `/projects` says "coming soon".                                                                                                      |
| `routes.json`    | Nav links. Set `"showInNav": true` on `/projects` once you have projects.                                                                                                                            |
| `privacy.md`     | The `/privacy` page.                                                                                                                                                                                 |

Put images (photos, company/school logos, project screenshots) in `public/img/` and reference them as `/img/name.png`. A `logo` left as `""` shows the organization's first letter instead.

The schemas in `src/lib/schemas.ts` validate these files. A malformed entry fails the build with an error that names the field.

## Contact form

The form calls a server action (`src/lib/actions.ts`) that sends the message through Resend. Your reply-to is set to the visitor's address, so you can just hit Reply.

Environment variables (see `.env.example`):

- `RESEND_API_KEY`: from the Resend dashboard
- `CONTACT_FROM_EMAIL`: e.g. `contact@jaredprather.com`. The domain must be verified in Resend.
- `CONTACT_TO_EMAIL`: the inbox you actually read (a Gmail address is fine)

## Scripts

- `npm run dev`: local dev server
- `npm run build` / `npm run start`: production build and serve
- `npm run lint`: ESLint
- `npm run format`: Prettier (with the Tailwind class sorter)

## License

MIT. See `LICENSE.txt`.
