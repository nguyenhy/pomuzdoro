- [Pomuzdoro](#pomuzdoro)
	- [What is it?](#what-is-it)
	- [What problem does it solve?](#what-problem-does-it-solve)
	- [User flow](#user-flow)
		- [Step 1 - select playlist](#step-1---select-playlist)
		- [Step 2 - Config ambient sound](#step-2---config-ambient-sound)
		- [Step 3 - Start](#step-3---start)
	- [How does it work?](#how-does-it-work)
	- [Who is it for?](#who-is-it-for)
	- [Business model](#business-model)
	- [Why is this legally clean?](#why-is-this-legally-clean)
	- [Where are we now?](#where-are-we-now)
	- [What we're asking](#what-were-asking)

# Pomuzdoro

Pomuzdoro - A session launcher for focused learners

_Pomuzdoro — working name. Early stage. Built on a real problem._

---

## What is it?

Pomuzdoro helps people start a learning session — and stay in it.

It combines structured session phases (prepare → deep work → relax) with a composable audio experience: curated YouTube sessions layered with ambient soundscapes the user controls. One tap to start. No decisions, no distractions.

---

## What problem does it solve?

> "I want to study but I spend 20 minutes picking a playlist."

Starting a focused session is harder than staying in one. Current tools — YouTube, Spotify, Noisli — each solve one piece but force the user to manage the rest. Pomuzdoro removes that friction entirely.

---

## User flow

### Step 1 - select playlist

```
┌──────────────────────────────────────────────────────┐
│ pomuzdoro      ●○○      [sign up] [login]            │
├──────────────────────────────────────────────────────┤
│                                                      │
│  recent sessions                                     │
│  ──────────────────────────────────────────────────  │
│  lofi hip hop · 25 min              used 12x  [▶]    │
│  classical focus · 50 min            used 8x  [▶]    │
│  ambient jazz · 25 min               used 3x  [▶]    │
│                                                      │
│  ──────────────────────────────────────────────────  │
│  choose duration                                     │
│                                                      │
│  [ 25 min ]  [ 50 min ]  [ 90 min ]                  │
│                                                      │
│  session music                                       │
│                                                      │
│  > lofi hip hop          25 min  [▶]                 │
│    ambient jazz          50 min  [▶]                 │
│    classical focus       90 min  [▶]                 │
│                                                      │
│  * preview plays inside — no youtube redirect        │
│                                                      │
│                            [ next → ]                │
│                                                      │
│                                                      │
├──────────────────────────────────────────────────────┤
│  sign up to save your session history — it's free    │
└──────────────────────────────────────────────────────┘
```

### Step 2 - Config ambient sound

```
┌──────────────────────────────────────────────────────┐
│ pomuzdoro      ○●○      [sign up] [login]            │
├──────────────────────────────────────────────────────┤
│                                                      │
│  music layer    ( ON / off )                         │
│  ambient layer  ( on / OFF )                         │
│                                                      │
│  sounds                                              │
│  [x] rain      [ ] café                              │
│  [ ] forest    [x] wind                              │
│                                                      │
│  volume mix                                          │
│  music   ──────●────────────  60%                    │
│  ambient ────●───────────────  35%                   │
│                                                      │
│  * both layers play at the same time                 │
│                                                      │
│  [ ← back ]              [ start session → ]         │
│                                                      │
├──────────────────────────────────────────────────────┤
│  sign up to keep your ambient mix — it's free        │
└──────────────────────────────────────────────────────┘
```

### Step 3 - Start

```
┌──────────────────────────────────────────────────────┐
│ pomuzdoro      ○○●      [sign up] [login]            │
├──────────────────────────────────────────────────────┤
│                                                      │
│  preparing...                                        │
│  ● ○ ○                                               │
│                                                      │
│  morning focus session #12                           │
│  lofi hip hop · rain + wind                          │
│                                                      │
│  00:04:32                                            │
│                                                      │
│  [ ■ end session ]                                   │
│                                                      │
│  music   ──────●──────  60%                          │
│  ambient ───●─────────  35%                          │
│                                                      │
├──────────────────────────────────────────────────────┤
│  sign up to track your focus history — it's free     │
└──────────────────────────────────────────────────────┘
```

## How does it work?

You pick a session.
It plays through three phases — prepare, deep work, relax — using curated YouTube videos, no algorithm involved.
Underneath, you can layer ambient sounds like rain or café noise.
Both run independently.
You control the volume of each.

---

## Who is it for?

Anyone who needs a transition ritual to start focused work — students, remote workers, self-learners. No specific demographic. The trigger is the need, not the profile.

---

## Business model

| Plan | What you get                                                                    | Price            |
| ---- | ------------------------------------------------------------------------------- | ---------------- |
| Free | Fixed sessions, basic ambient sounds, PWA access                                | $0               |
| Pro  | Custom session length, sound layering, saved profiles, expanded ambient library | Low flat monthly |

Free plan is sustainable by design — low hosting cost, no music licensing. Pro converts users who feel the limitation of fixed sessions.

---

## Why is this legally clean?

- YouTube sessions use native embed (YouTube ToS compliant, no hosting)
- Ambient sounds are royalty-free or public domain (self-hosted)
- We sell session control and experience design — not music access

---

## Where are we now?

- Concept validated through user problem research
- Core product direction defined: session layer + composable audio
- Looking for early support to build MVP and test with real users

---

## What we're asking

Early belief. Not a large check — we need enough runway to ship a working MVP, put it in front of users, and validate that the upgrade moment (free → pro) is real.

---
