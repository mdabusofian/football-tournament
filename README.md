# Daulatpur Champions League (DCL) — Website

This package contains the existing bilingual DCL public website and Supabase-backed administrator dashboard, with enhancements for the 32-team knockout tournament.

## Included files
- `index.html` — public bilingual tournament home, fixtures, results, bracket, teams and tournament information.
- `admin.html` — protected Supabase admin dashboard.
- `players.html` — public approved player directory.
- `player-registration.html` — existing team/squad submission workflow (5 + 2 roster format).
- `team-profile.html` — shareable team profile with approved squad, print-to-PDF and PNG squad poster.
- `starting-xi.html` — Starting XI poster tool.
- `schema.sql` — additive database migration and RLS policies.
- `supabase-config.js` — browser-safe Supabase project URL and publishable/anon key.

## 32-team knockout and draw
- The admin's **Generate 31-match bracket** action now requires exactly 32 published teams.
- It creates a random Round of 32 pairing, offers a manual adjustment step, shows a preview, then asks for confirmation before publishing.
- It creates all 31 match slots: 16 Round of 32, 8 Round of 16, 4 Quarter Finals, 2 Semi Finals and 1 Final.
- The confirmed pairings are recorded in `dcl_tournament_draw`.
- Match winners progress automatically according to the existing 31-match bracket sequence.
- Re-running the draw is an explicit replacement action and warns if completed matches exist. Back up the database before replacing a published draw.

## Match and squad enhancements
- Match management includes venue.
- Live match control stores normal score separately from penalty shootout score. For a tied completed match, a non-tied penalty score is required and determines the advancing team.
- Public fixtures and bracket show penalty scores separately.
- Team management supports captain photo URL; player management supports player photo URL.
- Team cards open a shareable `team-profile.html?id=...` page.
- Team profile supports browser Print / Save as PDF and a generated squad PNG.

## Supabase setup
1. Back up the current Supabase database.
2. Review `schema.sql` against your live schema, then run it in Supabase SQL Editor. The script is additive; it does not drop existing DCL tables.
3. `supabase-config.js` must contain the correct Supabase URL and browser-safe publishable/anon key. Never put a `service_role` or secret key in browser code.
4. Create the admin user in Supabase Authentication.
5. Add that user's UUID to `public.dcl_admins`, for example:
   ```sql
   insert into public.dcl_admins (user_id, email)
   select id, email from auth.users
   where email = 'YOUR_ADMIN_EMAIL'
   on conflict (user_id) do update set email = excluded.email;
   ```
6. Deploy the files to the static hosting root and hard-refresh the site.

## Existing database tables
The site uses the existing `dcl_` tables, including `dcl_admins`, `dcl_teams`, `dcl_players`, `dcl_matches`, `dcl_match_events`, `dcl_team_applications`, `dcl_player_submissions`, `dcl_awards`, `dcl_news` and `dcl_gallery`. The migration adds captain/player photo URLs, match venue, penalty score columns and the draw state table.

## Important scope notes
- `player-registration.html` remains the existing team/squad submission form. It is not yet the separate individual player registration form described in the final specification.
- The squad PDF action uses the browser's Print dialog (choose **Save as PDF**); it is not a server-generated PDF file.
- Captain and player photos are supplied as image URLs. Supabase Storage upload workflows are not included.
- This is a static code package. Live Supabase authentication, RLS behavior, storage permissions and existing production data must be tested in your own Supabase project after applying the migration.
