# CertiVerify

Online Certificate Verification System built with **React.js**, **Vite**, **Tailwind CSS**, and **Supabase** (PostgreSQL, Authentication, and APIs).

There is no PHP, MySQL, XAMPP, or Node/Express backend. All data and auth go through Supabase.

## Features

- Public certificate verification (`VERIFIED`, `CERTIFICATE NOT FOUND`, `CERTIFICATE REVOKED`)
- Unique IDs in the form `CERT-2026-001`
- QR codes that open `/verify/CERT-2026-001`
- Admin login (no public registration)
- Protected admin dashboard
- Add, edit, delete, search, activate, and revoke certificates
- Verification history
- Contact form stored in Supabase
- Row Level Security (RLS) on every table

## Stack

| Layer | Technology |
| --- | --- |
| Frontend | React.js (JavaScript) |
| Build | Vite |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| Routing | React Router DOM |
| QR | qrcode.react |
| Database / Auth / API | Supabase |

## Folder structure

```
.
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── layouts/
│   ├── lib/supabaseClient.js
│   ├── pages/
│   ├── routes/
│   ├── services/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── supabase_schema.sql
├── .env.example
├── package.json
└── README.md
```

## 1. Local development

```bash
npm install
copy .env.example .env
```

On macOS/Linux use `cp .env.example .env`.

Fill in:

```
VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

Never put the **service role** key in this project. It bypasses RLS and must stay on the server/dashboard only.

```bash
npm run dev
```

App: [http://localhost:5173](http://localhost:5173)

```bash
npm run build
npm run preview
```

## 2. Supabase setup

1. Create a project at [https://supabase.com](https://supabase.com).
2. Open **SQL Editor**, paste `supabase_schema.sql`, and run it.
3. Confirm **Authentication → Providers → Email** is enabled.
4. Disable public sign-ups:
   - Authentication → Providers → Email → turn **off** “Confirm email” only if you need a simpler first admin (optional).
   - Authentication → Settings → **disable** “Allow new users to sign up” so visitors cannot register as admins.
5. Create the first administrator:
   - Authentication → Users → **Add user** (email + password).
   - Copy the user UUID.
   - Run:

```sql
insert into public.admin_profiles (id, full_name, email)
values (
  'PASTE-AUTH-USER-UUID-HERE',
  'CertiVerify Admin',
  'admin@your-org.com'
);
```

6. Copy Project URL and anon public key from **Settings → API** into `.env`.

## Security model

- `certificates` is **not** readable by anonymous users.
- Public verification calls `verify_certificate(p_id)`, a `SECURITY DEFINER` function that:
  - logs every attempt in `verification_logs`
  - returns only approved public fields
- Writes to certificates require `is_admin()`.
- `admin_profiles` has no public insert policy — admins are provisioned in the dashboard.
- Contact messages: anonymous insert only; admins can read/delete.
- Protected React routes hide the UI; **RLS is the real access control**.

## Testing checklist

1. Admin login with a provisioned user
2. Direct visit to `/admin` while logged out redirects to login
3. Add certificate (Generate ID → save)
4. Edit certificate
5. Delete certificate
6. Search by Certificate ID and student name
7. Verify a valid active certificate → **VERIFIED**
8. Verify a random ID → **CERTIFICATE NOT FOUND**
9. Revoke a certificate, then verify → **CERTIFICATE REVOKED**
10. Confirmation that verification history records the attempts
11. Submit the contact form; message appears in admin inbox
12. Resize to a mobile viewport (sidebar overlay, stacked forms)
13. In the SQL editor, try `select * from certificates;` as anon — should fail; RPC still works
14. Logout and confirm the session cannot open admin pages

## Deployment

### Frontend (Vercel / Netlify / Cloudflare Pages)

1. Build command: `npm run build`
2. Output directory: `dist`
3. Set environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Add your production URL in Supabase **Authentication → URL configuration**:
   - Site URL
   - Redirect URLs

### Database

Schema lives in Supabase. Re-run `supabase_schema.sql` only on a new project (policies are dropped/recreated safely; tables use `if not exists`).

## License

Built as a complete CertiVerify reference application for organizational certificate verification.
