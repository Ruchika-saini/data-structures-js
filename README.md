# Data Structures – Browser

A small, **browser-ready** project showcasing classic data structures (Stack, Queue, LinkedList, BST, MinHeap, Graph, LRU Cache) using plain ES modules. No build tools required.

## Run (no install needed)
Because modern browsers restrict module imports from `file://`, serve the folder locally and open it:

**Option 1: Python (preinstalled on macOS)**
```bash
python3 -m http.server 5173
# then visit http://localhost:5173
```

**Option 2: VS Code Live Server**
- Install the *Live Server* extension → Right-click `index.html` → **Open with Live Server**.

**Option 3: Node (optional)**
```bash
npx serve -l 5173
# or: npx http-server -p 5173
```

## Files
- `index.html` – the UI and styles
- `src/*.js` – ES module implementations of data structures
- `src/main.js` – demo runner that prints results to the page

## Push to GitHub
```bash
git init -b main
git add -A
git commit -m "Data structures (browser): initial commit"
git remote add origin https://github.com/<YOUR_USER>/<YOUR_REPO>.git
git push -u origin main
```

**License:** MIT © 2025 Ruchika Saini
