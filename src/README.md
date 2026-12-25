# Source
- `app.html`: the app itself. `solo.js`: sign-in, sync and offline copy (Supabase). `build.py`: joins them into the files in the repository root.
- `build.py` expects `solo.js`, `app-icon.png`, the app and `node_modules/@supabase/supabase-js` at the paths written in it; adjust the paths, run it, then copy `site/` to the root.
- No personal data belongs in this repository. Data lives in the Supabase project `hakesef`, table `docs`.
