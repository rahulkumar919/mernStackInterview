import type { Question } from "./javascript-questions";

export const gitQuestions: Question[] = [
    {
        id: "git-1",
        question: "What is the difference between git merge and git rebase?",
        difficulty: "Medium",
        category: "Branching",
        tags: ["merge", "rebase", "history"],
        beginnerAnswer:
            "git merge combines two branches and creates a new merge commit. git rebase moves your commits on top of another branch, creating a linear history.",
        professionalAnswer:
            "git merge creates a new merge commit that joins two branch histories — it's non-destructive and preserves all commits. git rebase rewrites commit history by replaying commits from one branch on top of another, producing a linear history. The golden rule: never rebase commits that have been pushed to a shared remote branch, as it rewrites history and can cause problems for teammates.",
        realProjectAnswer:
            "On my team we use a feature branch workflow: rebase onto main before opening a PR to keep history clean, then use squash merge to merge PRs. For long-running feature branches, I regularly rebase onto main to stay up to date and resolve conflicts incrementally rather than all at once. I use interactive rebase (git rebase -i) to clean up commits before a PR review.",
        codeExample: `# Merge - creates a merge commit
git checkout main
git merge feature-branch
# Creates: main...o--o--o--M  (M = merge commit)
#                           |
#               feature: o--o

# Rebase - linear history
git checkout feature-branch
git rebase main
# Replays feature commits on top of main
# feature: main...o--o--o--f1'--f2'  (replayed)

# Interactive rebase - squash/edit commits
git rebase -i HEAD~3
# Opens editor to pick/squash/edit last 3 commits
# Commands: pick, squash, fixup, edit, drop, reword

# Typical workflow
git checkout -b feature/my-feature
# ... work ...
git fetch origin
git rebase origin/main  # keep up to date
git push origin feature/my-feature

# Fix conflicts during rebase
git add .
git rebase --continue
# or abort
git rebase --abort`,
        followUpQuestions: [
            "What is a merge conflict and how do you resolve it?",
            "What is git cherry-pick?",
            "When should you use squash merge?",
        ],
        commonMistakes: [
            "Rebasing shared/public branches (rewrites history for everyone)",
            "Force pushing without --force-with-lease (can overwrite others' work)",
        ],
    },
    {
        id: "git-2",
        question: "What is git stash and when would you use it?",
        difficulty: "Easy",
        category: "Commands",
        tags: ["stash", "workflow"],
        beginnerAnswer:
            "git stash temporarily saves uncommitted changes so you can switch branches, then restore your work later with git stash pop.",
        professionalAnswer:
            "git stash saves your working directory changes and staged changes onto a stack, giving you a clean working directory. Useful when you need to switch contexts quickly without committing. git stash pop restores the most recent stash and removes it from the stack. git stash apply restores without removing. You can have multiple stashes and reference them by index (stash@{0}).",
        realProjectAnswer:
            "I use stash when a colleague needs me to quickly review their branch or when an urgent bug comes in while I'm mid-feature. Quick workflow: git stash, switch to the other branch, do the work, switch back, git stash pop. I prefer naming stashes with -m 'description' for clarity when juggling multiple contexts.",
        codeExample: `# Save current work
git stash
git stash -m "WIP: half-done feature"   # named stash
git stash -u                              # include untracked files

# List stashes
git stash list
# stash@{0}: WIP on main: abc1234 WIP: half-done feature
# stash@{1}: WIP on feature: def5678 bug fix attempt

# Restore
git stash pop              # apply latest + remove from stack
git stash apply            # apply latest, keep in stack
git stash apply stash@{1}  # apply specific stash

# Inspect
git stash show             # files changed
git stash show -p          # full diff

# Clean up
git stash drop stash@{1}   # remove specific
git stash clear            # remove all`,
        followUpQuestions: [
            "What is the difference between git stash pop and git stash apply?",
            "How do you stash untracked files?",
        ],
        commonMistakes: [
            "Running git stash without -u and missing untracked files",
            "Forgetting about old stashes and accumulating them",
        ],
    },
    {
        id: "git-3",
        question: "Explain the Git branching strategy for teams.",
        difficulty: "Medium",
        category: "Workflow",
        tags: ["branching", "workflow", "team"],
        beginnerAnswer:
            "Teams use branches to work on features in isolation without affecting the main codebase. Common strategies: Git Flow (develop/main/feature), GitHub Flow (main + feature branches), and trunk-based development.",
        professionalAnswer:
            "Git Flow uses main (production), develop (integration), feature/, release/, and hotfix/ branches — good for versioned releases. GitHub Flow is simpler: branch from main, PR, merge — good for continuous deployment. Trunk-Based Development has everyone committing to main frequently with feature flags — enables CI/CD at scale. Most modern teams use a simplified GitHub Flow.",
        realProjectAnswer:
            "My team uses GitHub Flow: branch from main with naming convention (feature/TICKET-123-description, fix/bug-description, chore/update-deps), small focused PRs, required code review, squash merge to keep main history clean, and deploy from main. Feature flags let us merge incomplete features safely. We protect main with branch protection rules.",
        codeExample: `# GitHub Flow
git checkout main
git pull origin main
git checkout -b feature/user-authentication

# Work, commit with conventional commits
git commit -m "feat(auth): add JWT token generation"
git commit -m "test(auth): add unit tests for auth service"
git commit -m "docs(auth): update API documentation"

# Keep up to date
git fetch origin
git rebase origin/main

# Push and open PR
git push -u origin feature/user-authentication
# Open PR → Code Review → Squash Merge → Delete branch

# Conventional commits format
feat:     new feature
fix:      bug fix
docs:     documentation
style:    formatting
refactor: code restructure
test:     tests
chore:    maintenance`,
        followUpQuestions: [
            "What is trunk-based development?",
            "What are branch protection rules?",
            "What is semantic versioning?",
        ],
        commonMistakes: [
            "Long-lived feature branches that diverge too far from main",
            "Not following naming conventions making branches hard to track",
        ],
    },
    {
        id: "git-4",
        question: "What is git cherry-pick and when do you use it?",
        difficulty: "Medium",
        category: "Commands",
        tags: ["cherry-pick", "commits"],
        beginnerAnswer:
            "git cherry-pick applies a specific commit from one branch to another without merging the entire branch.",
        professionalAnswer:
            "git cherry-pick copies a specific commit (by hash) to the current branch, creating a new commit with the same changes but a different hash. Useful for applying a hotfix to multiple branches, pulling a specific bug fix without a full merge, or recovering work from a deleted branch. Can cherry-pick multiple commits or a range.",
        realProjectAnswer:
            "I use cherry-pick mainly for hotfixes: if I fix a critical bug on main, I cherry-pick that commit onto the current release branch so both get the fix without a full merge. I also use it when I accidentally commit to the wrong branch — cherry-pick the commit to the correct branch, then git reset on the wrong one.",
        codeExample: `# Get commit hash
git log --oneline feature-branch
# abc1234 fix: resolve payment calculation bug

# Apply that commit to current branch
git cherry-pick abc1234

# Multiple commits
git cherry-pick abc1234 def5678

# Range of commits
git cherry-pick abc1234^..def5678

# Without committing (stage only)
git cherry-pick --no-commit abc1234

# Resolve conflicts then continue
git cherry-pick --continue

# Abort
git cherry-pick --abort`,
        followUpQuestions: [
            "What is the difference between cherry-pick and rebase?",
            "Can cherry-pick cause duplicate commits in history?",
        ],
        commonMistakes: [
            "Cherry-picking creates duplicate commits if the commit later gets merged normally",
            "Cherry-picking merge commits (requires -m flag to specify parent)",
        ],
    },
];

export const gitFlashCards = [
    { front: "What does git reset --hard do?", back: "Moves HEAD and branch pointer to a commit AND discards all changes in working directory and staging area. DESTRUCTIVE — use with caution.", category: "Commands" },
    { front: "What is HEAD in git?", back: "HEAD is a pointer to the current commit you're viewing (usually the tip of the current branch). Detached HEAD = HEAD points directly to a commit, not a branch.", category: "Concepts" },
    { front: "What is the difference between git fetch and git pull?", back: "git fetch downloads remote changes but doesn't apply them. git pull = git fetch + git merge (or rebase). Prefer fetch + rebase for cleaner history.", category: "Commands" },
    { front: "What does git reset --soft do?", back: "Moves HEAD to a commit but keeps all changes staged. Useful for uncommitting while keeping your work ready to re-commit.", category: "Commands" },
    { front: "What is a git tag?", back: "A named reference to a specific commit, typically used for releases (v1.0.0). Tags don't move like branches do. Annotated tags include metadata.", category: "Concepts" },
];

export const gitMCQs = [
    {
        id: "git-mcq-1",
        question: "Which command creates a new branch AND switches to it?",
        options: ["git branch new-branch", "git checkout -b new-branch", "git switch new-branch", "git create new-branch"],
        correct: 1,
        explanation: "git checkout -b new-branch creates and switches in one step. The modern equivalent is git switch -c new-branch.",
    },
    {
        id: "git-mcq-2",
        question: "What does 'origin' refer to in git?",
        options: ["The first commit", "The default remote repository name", "The main branch", "The git configuration file"],
        correct: 1,
        explanation: "origin is the conventional name for the default remote repository. It's automatically set when you clone a repo. You can rename it or have multiple remotes.",
    },
    {
        id: "git-mcq-3",
        question: "Which command undoes the last commit but keeps changes staged?",
        options: ["git revert HEAD", "git reset --hard HEAD~1", "git reset --soft HEAD~1", "git checkout HEAD~1"],
        correct: 2,
        explanation: "git reset --soft HEAD~1 moves HEAD back one commit but keeps all changes staged (index). --hard would discard changes, revert would create a new undo commit.",
    },
];
