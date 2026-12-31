# The Verse static website

Build with Node.js 22 or 24 and npm. The build downloads Google Fonts. No database or email credentials are needed.

```sh
npm ci
npm run build
python3 -m http.server 8000 --directory out
```

Check http://localhost:8000/ and refresh a nested page such as /games/aib/.
Stop the server with Ctrl+C. To create a fresh Amplify archive from the repository root, run

```sh
python3 -c "import shutil; shutil.make_archive('verse-website', 'zip', 'out')"
```

Upload **verse-website.zip** as a prebuilt static site in AWS Amplify Hosting. The archive contains index.html at its root. Use the provided Amplify domain. No DNS change is required.

- Place replacement media in `public/images/` or `public/videos/`. Reference paths from the site root, for example `/images/games/aib.png`. Rebuild and upload after changes.
- Adventures in Breath uses local placeholders for missing media. Karma uses its own bundled artwork.
- The contact form uses the Lambda URL in `public/contact.json`. The newsletter UI needs a subscription service configured via `NEXT_PUBLIC_NEWSLETTER_URL` before it can subscribe visitors. Feedback cards show a local acknowledgment only.
- Citizen Science embeds the external GitHub Pages demo. Verify microphone permission on the HTTPS preview. Next.js server headers do not apply to static files.
- Analytics is optional. Set NEXT_PUBLIC_GA_ID at build time only if the preview should report traffic.

---

## Historical setup before the static migration

The notes below describe the previous server application and do not apply to the static export.

# The Verse Web Platform (Refactored)

Refactored and modernized version of the company’s web platform.  
Built with **Next.js**, **NeonDB (PostgreSQL)**, **Prisma**, **Shadcn/UI**, and **Framer Motion**, featuring improved performance, maintainability, and a cleaner architecture.  
Deployed on **DreamHost VPS**.

---

##  Tech Stack

- [Next.js](https://nextjs.org/) – React framework for frontend and server-side rendering
- [NeonDB (PostgreSQL)](https://neon.tech/) – Cloud-hosted Postgres database
- [Prisma](https://www.prisma.io/) – ORM and schema management
- [Resend](https://resend.com/) – Email service (subscriptions & contact forms)
- [Shadcn/UI](https://ui.shadcn.com/) – Component library for UI (buttons, forms, etc.)
- [Framer Motion](https://www.framer.com/motion/) – Animations and transitions
- [Tailwind CSS](https://tailwindcss.com/) – Utility-first CSS
- [DreamHost VPS](https://www.dreamhost.com/) – Deployment platform



---

## Getting Started 

1. Clone the Repository
        git clone https://github.com/Versebuilding/verseWebsite-New.git
2. Navigate into the Project
         cd verseWebsite-New
3. Install Dependencies 
        npm instal
4. Configure Environment Variables < Create a .env.local which contains > 
DATABASE_URL=postgresql://<user>:<password>@<host>:5432/<database>?sslmode=require&channel_binding=require
RESEND_API_KEY=your-resend-api-key
NEXT_PUBLIC_BASE_URL=http://localhost:3000
EMAIL_FROM=noreply@company.com
EMAIL_TO=team@company.com

5. npm run dev

## Open http://localhost:3000 in your browser to see the app.