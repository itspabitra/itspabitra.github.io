# Your portfolio website: setup and editing guide

## A. Put it online (about 15 minutes, free)
1. Create an account at github.com. Choose a professional username, such as `pabitrasaha` (if it is free).
2. Click **+ > New repository**. Name it exactly `yourusername.github.io` (your own username). Keep it **Public**. Click **Create repository**.
3. Click **uploading an existing file**. Unzip the website folder on your computer, open it, select **everything inside it**, and drag it in. Folders must stay as folders. Click **Commit changes**.
4. Open **Settings > Pages**. Under Source choose **Deploy from a branch**, branch **main**, folder **/ (root)**. Save.
5. Wait a few minutes, then open `https://yourusername.github.io`.

Use a computer for step 3. Phones cannot upload folders properly.

## B. Connect your own domain
1. Buy the domain from any registrar. You do not need hosting, email or a website builder.
2. In GitHub, open **Settings > Pages > Custom domain**, type `www.yourdomain.com` and click **Save**. Do this before step 3.
3. At your registrar, open **DNS settings**, delete the default "parking" records, and add:

| Type | Name | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | yourusername.github.io |

4. DNS can take up to 24 hours. Then tick **Enforce HTTPS** in Settings > Pages.
5. In `_config.yml`, remove the `#` before `url:` and put your domain there.

## C. Get found on Google
1. Go to search.google.com/search-console, click **Add property** and choose **URL prefix**. Enter your site address.
2. Choose **HTML tag**. Copy only the code inside `content="..."` and paste it in `_config.yml` at `google_verification`. Commit, wait a few minutes, then click **Verify**.
3. Open **Sitemaps** and submit `sitemap.xml`.
4. Open **URL inspection**, paste your home page address and click **Request indexing**.
5. Add your website link to LinkedIn, Naukri, GitHub and your CV.

## D. Change things later
Open the file on GitHub, click the pencil, edit, then click **Commit changes**. The site updates in a few minutes.

- **Words, numbers, projects, jobs:** `_data/content.yml`
- **Portrait:** upload a photo named exactly `profile.jpg` to the `photos` folder.
- **Other photos:** upload the picture to the `photos` folder, then add its name and caption in `_data/content.yml` under `field`, `events` or `award_photos`. Copy the pattern already there. Portrait-shaped photos (4:5) look best. Keep each under 1 MB.
- **Certificates:** hide signatures and certificate numbers before uploading.
- **CV:** replace `files/Pabitra-Saha-CV.pdf` with a file of the same name.
- **New article:** in `_posts`, add a file named like `2027-01-20-your-title.md`. Copy the first four lines from the existing article, then write below them.

If an edit breaks the site, open **Commits** on GitHub to see and undo the last change.

## E. Before you upload anything
The repository is public, including every file in it. Never upload company data, client names, freight rates, live dashboard links or photos of people who have not agreed.
