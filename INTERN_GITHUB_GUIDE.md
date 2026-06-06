# NamoLabs Intern GitHub Workflow Guide

> Follow this guide exactly. Deviating from it can break the main website.

---

## Overview

```
main branch  ──── never push directly to this
     │
     ├── [yourname]/web-t1-what-we-deliver
     ├── [yourname]/web-t2-team-section
     ├── [yourname]/web-t3-footer-contact
     └── ... (one branch per task)
```

You always work on **your own branch**. When your task is done, you open a **Pull Request (PR)** and notify Yash on WhatsApp. Yash reviews and merges it. You never touch `main` directly.

---

## Step 1 — One-Time Setup (do this once)

### 1a. Clone the repository

```bash
git clone https://github.com/Namoj-design/<repo-name>.git
cd <repo-name>
```

### 1b. Install dependencies

```bash
npm install
```

### 1c. Confirm you can run the dev server

```bash
npm run dev
```

Open `http://localhost:5173` in your browser. If you see the NamoLabs website, you are good.

---

## Step 2 — Start Your Task (do this for every new task)

### 2a. Always start from the latest `main`

```bash
git checkout main
git pull origin main
```

### 2b. Create your branch

Branch name format: `[your-first-name]/[ticket-id]-[short-description]`

Examples:
```bash
git checkout -b priya/web-t1-what-we-deliver
git checkout -b arjun/web-t2-team-section
git checkout -b divya/web-t3-footer-contact
git checkout -b rahul/web-t4-dafs-website
```

No spaces. Use hyphens. Lowercase only.

---

## Step 3 — Do Your Work

- Make changes only inside the files relevant to your task.
- Run `npm run dev` constantly to see your changes live.
- Do **not** edit files that belong to another intern's task.
- Do **not** install new npm packages without asking Yash first.

---

## Step 4 — Commit Your Changes

### 4a. Check what you changed

```bash
git status
git diff
```

### 4b. Stage and commit

```bash
git add .
git commit -m "feat(web-t1): redesign What We Deliver section UI"
```

Commit message format: `feat(<ticket-id>): short description`

Other prefixes:
- `fix(web-t3): correct footer navigation links`
- `refactor(web-t5): clean up about section components`

### 4c. Push your branch

```bash
git push origin [your-branch-name]
```

Example:
```bash
git push origin priya/web-t1-what-we-deliver
```

---

## Step 5 — Open a Pull Request

1. Go to the repository on GitHub.
2. You will see a yellow banner: **"Compare & pull request"** — click it.
3. Fill in the PR:
   - **Title:** `[WEB-T1] Redesign What We Deliver section`
   - **Description:** Write what you changed and why. Add a screenshot.
   - **Base branch:** `main`
   - **Compare branch:** your branch

4. Click **"Create pull request"**.

---

## Step 6 — Notify Yash on WhatsApp

Send this message after you open the PR:

```
Hey Yash, I've opened a PR for [WEB-T1 – What We Deliver section UI].
PR link: <paste GitHub PR URL here>
Ready for review.
```

---

## Step 7 — After Yash Merges Your PR

Yash will send a WhatsApp message when he merges your PR. When you receive that message:

### Pull the latest changes into your local main

```bash
git checkout main
git pull origin main
```

### If you are starting a new task, create a fresh branch from updated main

```bash
git checkout -b [yourname]/web-t6-mobile-responsiveness
```

### If you need the merged changes in your current branch (mid-task)

```bash
git checkout [your-current-branch]
git merge main
```

Resolve any conflicts carefully — do not delete other people's code. If unsure, call Yash.

---

## Rules — Read Carefully

| Rule | Why |
|------|-----|
| Never `git push origin main` | Breaks the live site |
| Never force-push (`git push --force`) | Destroys others' work |
| Never merge your own PR | Yash does all merges |
| One task = one branch | Keeps PRs reviewable |
| Ask before installing packages | Avoids dependency conflicts |
| Pull from `main` before every new branch | Avoids merge conflicts |

---

## Handling Merge Conflicts

A merge conflict means two people edited the same file. To fix:

```bash
git checkout main
git pull origin main
git checkout [your-branch]
git merge main
```

Git will mark the conflict inside the file:

```
<<<<<<< HEAD
your version of the code
=======
main branch version
=======
>>>>>>> main
```

Keep the correct version, delete the markers, save the file, then:

```bash
git add .
git commit -m "fix: resolve merge conflict in [filename]"
git push origin [your-branch]
```

---

## Quick Reference Card

```bash
# Start a task
git checkout main && git pull origin main
git checkout -b [name]/[ticket]-[desc]

# Save progress
git add . && git commit -m "feat([ticket]): description"
git push origin [your-branch]

# After Yash merges
git checkout main && git pull origin main
```

---

## Emergency Contact

If something breaks or you are confused:
- **WhatsApp Yash immediately** — do not try to fix things by force-pushing or deleting branches.
- Screenshot the error and send it.

---

*Last updated: June 2026 | NamoLabs Internal*
