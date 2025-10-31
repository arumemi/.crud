# .crud — Local development

This project uses ES modules (type="module") and must be served over HTTP/HTTPS. Opening `index.html` via file:// will cause the browser to block modules (CORS / origin null).

Quick ways to run a local server (Windows PowerShell):

1) Python (recommended if you have Python installed)

```powershell
py -m http.server 8000
# or if 'py' is not available
python -m http.server 8000
```

Then open: http://localhost:8000/index.html

2) Node (npx http-server)

```powershell
npx http-server . -p 8000
# or
npx serve -p 8000
```

Open: http://localhost:8000/index.html

3) VS Code Live Server

- Install Live Server extension in VS Code.
- Open the workspace folder and right-click `index.html` → "Open with Live Server".

Notes
- After serving the site, open DevTools (F12) and check the Console. You should see the log `App module loaded — running in module context` if the modules loaded correctly.
- If you still get errors, copy the full console text here and I'll help debug further.

Optional: run `npm start` if you created `package.json` in this folder (see below).
