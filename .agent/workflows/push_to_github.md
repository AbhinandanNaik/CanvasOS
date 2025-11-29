---
description: Initialize and push the project to GitHub
---

1. Initialize the git repository
```powershell
git init
```

2. Add all files to staging
```powershell
git add .
```

3. Commit the changes
```powershell
git commit -m "Initial commit: CanvasOS with Window System and File Explorer"
```

4. Rename the branch to main
```powershell
git branch -M main
```

5. **Action Required**: Create a new repository on GitHub.
   - Go to [GitHub New Repository](https://github.com/new)
   - Name it `CanvasOS` (or your preferred name)
   - Do *not* initialize with README, .gitignore, or license (we already have them)
   - Click "Create repository"

6. Link your local repository to GitHub (Replace `<YOUR_USERNAME>` with your GitHub username)
```powershell
git remote add origin https://github.com/<YOUR_USERNAME>/CanvasOS.git
```

7. Push the code
```powershell
git push -u origin main
```
