# Draft answers for the Google Play listing

Read these before submitting — you are the one declaring them, and a wrong Data
Safety answer is grounds for removal. They are written to match what the code
actually does; anything you change about the app may change an answer.

Fields in `[BRACKETS]` need your input.

---

## Store listing

**App name (30 characters max)**
> En Garde — Fencing Club

**Short description (80 characters max)**
> Club management and on-device movement analysis for fencing coaches.

**Full description**

> En Garde is a management app for fencing clubs, with a movement analysis tool
> built in.
>
> **Movement analysis.** Point the camera at an athlete, or open a clip you have
> already filmed, and the app tracks their body and measures the angle at every
> major joint in real time. Compare what you see against a reference: either the
> built-in textbook models for en garde, the lunge, footwork and squats, or a
> recording of your own best athlete performing the movement correctly. The app
> reports a score, names the joint that differs most, and shows where in the
> movement it went wrong.
>
> Analyse a whole training clip in one pass and get every repetition scored
> separately, so you can see which rep broke down and whether form held up as the
> athlete tired.
>
> Everything runs on the device. No video is uploaded anywhere, and the analysis
> works with no internet connection at all.
>
> **Club management.** Members and their profiles, attendance with QR check-in,
> lesson booking, competition entries, national rankings, equipment inventory,
> referee records and printable badges.
>
> Built for coaches, with a separate view for parents.

**Category:** Sports
**Tags:** fencing, coaching, sports training, movement analysis
**Contact email:** `[YOUR EMAIL]`
**Privacy policy URL:** `[YOUR SITE]/privacy.html`

---

## Data Safety questionnaire

Google asks this section by section. The answers below reflect the code as it
stands.

### Does your app collect or share any of the required user data types?
**Yes** — the club management side does. (The movement analysis side does not,
but the answer covers the whole app.)

### Personal info

| Data type | Collected | Shared | Purpose | Required? |
|---|---|---|---|---|
| Name | Yes | No | App functionality — club membership records | Required |
| Email address | Yes | No | App functionality, account management | Required |
| Phone number | Yes | No | App functionality — contacting members | Optional |
| Date of birth | Yes | No | App functionality — age category for competitions | Required |
| Gender | Yes | No | App functionality — competition category | Required |

### Photos and videos

| Data type | Collected | Shared |
|---|---|---|
| Photos | No | No |
| Videos | **No** | No |

**This is the answer people get wrong.** The app uses the camera and can open a
video, but Google defines "collected" as transmitted off the device. Movement
analysis processes frames in memory on the phone and uploads nothing, so the
correct answer is No. If you ever add cloud storage of clips, this must change to
Yes.

### App activity / other

| Data type | Collected | Shared | Purpose |
|---|---|---|---|
| Other user-generated content (attendance, bookings, results) | Yes | No | App functionality |

### Security practices

- **Is data encrypted in transit?** Yes — all traffic to the database is HTTPS.
- **Can users request data deletion?** Yes — via the contact address in the
  privacy policy.
- **Has your app been independently reviewed against a security standard?** No.

---

## Content rating questionnaire

Answer **No** to every question about violence, sexuality, drugs, gambling,
profanity and user-to-user communication. The app has none of it. Expect a
rating of **PEGI 3 / Everyone**.

Note: "fencing" is a sport, not violence — do not answer yes to the weapons
questions on account of the sport's name. If asked to explain, it is an Olympic
sport governed by the FIE.

---

## Target audience and children

The app holds records about junior members, entered by coaches and parents
rather than by the children themselves.

- **Target age group:** `[YOUR CHOICE]` — selecting an under-13 audience puts
  the app in the Families programme, with extra requirements. Most club
  management apps declare **18 and over**, on the basis that the account holders
  are coaches, parents and adult members, even though the records concern
  juniors. Choose deliberately, and make sure the answer matches how your club
  actually uses it.

---

## Before you submit — checklist

- [ ] Every `[BRACKET]` filled in here and in `public/privacy.html`
- [ ] Privacy policy published and reachable at a public URL
- [ ] App icon and at least 2 phone screenshots uploaded
- [ ] A 1024×500 feature graphic
- [ ] Release signing key created and backed up somewhere safe — lose it and you
      can never update the app under the same listing
- [ ] The app installed and actually used on a physical phone
- [ ] 12 testers signed up for the closed test
