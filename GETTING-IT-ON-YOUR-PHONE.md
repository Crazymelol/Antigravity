# Getting En Garde onto your phone

Three routes, fastest first. Each one builds on the one before, so doing them in
order wastes no effort. You do not need to install any developer software for
routes 1 or 2.

---

## Route 1 — Use it today, through the phone's browser

**Time: minutes. What you need: nothing.**

The app is a website, so publishing it makes it usable immediately.

1. Merge this branch into `main` on GitHub, or publish the branch from Vercel.
   If your Vercel account is already connected to this repository, publishing
   happens by itself when the branch lands on `main`, and Vercel shows you a
   link like `https://antigravity-xxx.vercel.app`.
2. Open that link in **Chrome on your Android phone** and sign in as usual.
3. Go to **Movement Analysis** in the menu and press **Start camera**. Android
   will ask permission for the camera — allow it.
4. To make it feel like a real app: in Chrome, tap the **⋮** menu and choose
   **Add to Home screen**. It gets the crossed-swords icon and opens full
   screen, without browser address bar.

Two things to expect the first time: the pose engine is about 29MB, so the first
load of that screen takes a moment on mobile data and is instant afterwards; and
the camera only works over a secure `https://` link, which the Vercel link is.

---

## Route 2 — A real installable app file, built for you

**Time: about an hour, mostly waiting. What you need: a GitHub login.**

This produces the actual Android app file (an `.apk`) that installs on the
phone and runs offline. Nothing to install on your computer.

1. On GitHub, open the repository and click the **Actions** tab.
2. In the left-hand list choose **Build Android app**, then press
   **Run workflow**.
3. Wait for the green tick — roughly 5–10 minutes.
4. Click into the finished run and download **en-garde-apk** at the bottom of
   the page. It arrives as a zip; unzip it to get `app-debug.apk`.
5. Send that file to your phone (email it to yourself, or via Google Drive) and
   open it there. Android will warn that it is from an unknown source and offer
   a setting to allow it — that warning is normal for an app not installed from
   the Play Store.

This version is signed with a temporary debug key. That is fine for you and your
testers, and it is deliberately **not** enough for Google Play, which requires a
proper signing key you create and keep safe.

---

## Route 3 — Google Play

**Time: three weeks minimum, and most of it is waiting on Google.**

Google's rules set the pace here, not the code:

- A developer account costs **$25**, one time, and must be in a real name or
  registered business — yours, not mine.
- New personal accounts must run a **closed test with at least 12 testers for
  14 continuous days** before the app may go public.

So the realistic sequence is: get the app installing via Route 2, hand it to
12 people from the club, and start the 14-day clock as early as possible.

### What only you can do

1. **Create the developer account** at play.google.com/console and pay the $25.
2. **Fill in the highlighted blanks** in `public/privacy.html` — club name,
   contact email, postal address, where your data is hosted, and the age you
   treat as a child. Then publish it; once the site is live it will sit at
   `https://your-site/privacy.html`, which is the URL Google asks for.
3. **Answer Google's Data Safety questionnaire.** Draft answers are in
   `PLAY-STORE-ANSWERS.md` — they are written to match what the app really
   does, but you are the one signing them, so read them.
4. **Take screenshots** — at least two, from the phone, showing the app in use.
   The Movement Analysis screen with a skeleton overlay is the one that sells it.
5. **Recruit 12 testers** and give them the app from Route 2.

### What I can do when you are ready

- Set up release signing and the automated upload to Play, so new versions
  publish themselves. You create the key and store it in GitHub's secrets;
  I never see it and never need your password.
- Write the store listing text and the "what's new" notes.

---

## Before any of this: try it on a real device

Nothing in the movement analysis has ever run in front of a real camera — the
machine it was written on has none. Route 1 is the quickest way to find out
whether it actually works on a person, and it is worth doing before showing it
to anyone. When you try it, tell me:

- Does the skeleton track the athlete, and is it smooth or jerky?
- Do the angle numbers look right for a real en garde or lunge?
- Is a good lunge scoring high, and a sloppy one scoring low?

The target angles, the strictness of the scoring, and the repetition detection
are all tunable — but they should be tuned against real footage, not guesses.
