# Intern Git & GitHub Workflow Guidelines

Welcome to the team! To ensure a seamless flow of work and avoid breaking the codebase, please follow these strict guidelines when working on your assigned tasks.

## 1. Starting a New Task (Creating a Branch)
Never work directly on the `main` branch. Always create a new branch for your specific task.
Your branch name must include your name and a short description of the task.

```bash
# First, make sure you are on main and it is up to date
git checkout main
git pull origin main

# Then, create your new branch
git checkout -b <your-name>/<short-task-name>
# Example: git checkout -b rahul/footer-ui-update
```

## 2. Committing Your Work
Write clear and descriptive commit messages.

```bash
git add .
git commit -m "feat: updated the footer navigation links and UI"
```

> **🚨 CRITICAL RULE:** Do NOT accidentally clone other repositories inside this project folder, and do NOT drag-and-drop downloaded zip folders into it. This will create "nested git repositories" (submodules) and break the project.

## 3. Pushing and Creating a Pull Request (PR)
Once you are done with the task, push your branch to GitHub and create a Pull Request.

```bash
git push origin <your-branch-name>
```
Go to the GitHub repository in your browser and click **Compare & pull request**. Give the PR a clear title and description of what you changed.

## 4. Notify on WhatsApp
As soon as you create the Pull Request on GitHub, **send a WhatsApp message** to Namoj with the link to your PR so it can be reviewed.
*Example: "Hi Namoj, I've completed the Footer UI update. Here is the PR link: <link>"*

## 5. Review & Merge Process
Namoj will review your PR.
- If changes are needed, you will be notified to make updates.
- If everything is perfect, Namoj will **merge your PR into the main branch**.

Once merged, **Namoj will send you a WhatsApp message** letting you know the code has been merged.

## 6. Syncing Updates (Crucial Step!)
When you receive the message that your code (or someone else's code) has been merged, you **must** update your local repository before starting your next task.

```bash
# Switch back to the main branch
git checkout main

# Pull the latest changes from GitHub
git pull origin main
```
Everything must flow seamlessly. Always pull the latest changes before starting a new branch to avoid merge conflicts!
