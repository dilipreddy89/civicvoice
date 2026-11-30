# CivicVoice Bengaluru (no npm, no build, no .env)

Plain HTML + CSS + JavaScript website, Supabase database, optional Python (FastAPI) backend.
All free: VS Code, GitHub, Supabase, Render.

## STEP 1. Put the project in a simple folder (Windows)
1. Right-click the zip -> **Extract All** -> choose **C:\\**  (do NOT use OneDrive / Documents).
2. You must now have: `C:\civicvoice\frontend`, `C:\civicvoice\backend`, `C:\civicvoice\supabase`.
3. VS Code -> **File -> Open Folder** -> `C:\civicvoice`.

## STEP 2. Supabase (database)
1. Open your project -> **SQL Editor -> New query**.
2. Open `supabase/schema.sql` in VS Code, **Ctrl+A, Ctrl+C**, paste in Supabase, click **Run**. Expect "Success".
3. **Authentication -> Sign In / Providers -> Email**: switch **Confirm email OFF** -> Save.
4. **Project Settings -> API Keys**: copy the **Publishable** key (`sb_publishable_...`) or the legacy **anon** key (`eyJ...`).
   Never use the secret / service_role key.

## STEP 3. Paste the key (ONLY file to edit)
Open `frontend/js/config.js`, replace `PASTE_YOUR_PUBLISHABLE_OR_ANON_KEY_HERE` with your key. Keep the quotes. Ctrl+S.

## STEP 4. Run it on your laptop
1. VS Code -> Extensions (Ctrl+Shift+X) -> search **Live Server** (Ritwick Dey) -> Install.
2. Open `frontend/index.html` -> right-click in the editor -> **Open with Live Server**.
3. The site opens at http://127.0.0.1:5500/frontend/ . Sign up, report an issue.
(No Live Server? In the terminal: `cd C:\civicvoice\frontend` then `python -m http.server 5500`, open http://localhost:5500)

## STEP 5. Make yourself admin
After signing up once, run in Supabase SQL Editor (put your email):
```
update public.profiles set role='admin' where id=(select id from auth.users where email='YOUR_EMAIL_HERE');
```
Log out and log in. You now see Officer Desk, Analytics and Admin Panel. In Admin Panel you can make other users officers.

## STEP 6. Push to GitHub
1. Install Git (git-scm.com) once. Create an EMPTY repo `civicvoice` on github.com (no README).
2. VS Code terminal:
```
cd C:\civicvoice
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git init
git add .
git commit -m "CivicVoice"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/civicvoice.git
git push -u origin main
```
A browser window asks you to sign in to GitHub the first time.

## STEP 7. Deploy the website on Render (free Static Site)
1. render.com -> **New + -> Static Site** -> connect your GitHub repo `civicvoice`.
2. Name: `civicvoice`. Branch: `main`.
3. **Build Command:** leave empty (or type `echo ok`).
4. **Publish Directory:** `frontend`
5. Click **Create Static Site**. In ~1 minute you get `https://civicvoice.onrender.com`.
6. Supabase -> **Authentication -> URL Configuration**: Site URL = your Render link; add `https://civicvoice.onrender.com/**` to Redirect URLs.
There is no 404: the site uses `#/` links, so refresh always works.

## STEP 8 (optional). Python backend on Render (AI + pandas analytics)
1. Render -> **New + -> Web Service** -> same repo.
2. **Root Directory:** `backend`  | **Build:** `pip install -r requirements.txt`  | **Start:** `uvicorn main:app --host 0.0.0.0 --port $PORT`  | Instance: **Free**.
3. Environment: `SUPABASE_URL` (your project URL) and `SUPABASE_KEY` (the SAME publishable/anon key).
4. When it is live, open `/health` (should show ok). Put the URL in `frontend/js/config.js` as `API_URL`, then `git add . ; git commit -m api ; git push`.
The website works without this step; the first call after sleeping takes ~50 s on the free plan.

## Updating later
Edit files in VS Code, then: `git add .` , `git commit -m "update"` , `git push`. Render redeploys by itself.

## If something goes wrong
| What you see | Fix |
|---|---|
| Page says "add your Supabase key" | Step 3: config.js still has the PASTE text |
| "Invalid API key" | Re-copy the key (Publishable or legacy anon) into config.js, save, Ctrl+F5 |
| Red box "relation ... does not exist" | Step 2: run schema.sql again |
| Email link says site can't be reached | Do Step 2.3 (Confirm email OFF). Links to localhost only work on the laptop that runs it; after Step 7 use the Render link |
| Report button: "new row violates row-level security" | Log out/in; run schema.sql again |
| Photos fail to upload | schema.sql creates the bucket `complaint-media`; run it again |
| Blank page | Press F12 -> Console, send me the red line |

---

## Ward upgrade (v2.1)

1. Supabase -> SQL Editor -> run `supabase/wards_upgrade.sql` once.
2. Replace the `frontend` folder with the new one, then `git add .`, `git commit -m "wards"`, `git push`.
3. Log in as admin -> **Wards** (sidebar) -> paste your ward list in **Import ward list**:
   `ward_no, ward_name, constituency, mla_name, mla_party, photo_url` (one ward per line; the last 3 are optional).
4. Click a ward -> **Edit MLA** to add the MLA name, party and photo (paste a link or upload).
