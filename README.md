# Sudo Penguin Documentation Site

Professional developer documentation landing page for Sudo Penguin Solana SDK.

## Quick Start

```bash
yarn install
yarn dev
```

The site will be available at `http://localhost:3000`

**Note**: If `yarn dev` doesn't work, try using `npx vite` directly or run PowerShell as Administrator.

## Troubleshooting

### Windows EPERM Error with esbuild

If you encounter `Error: spawn EPERM` when running `yarn dev`, try these solutions:

1. **Run as Administrator**: Open PowerShell/Command Prompt as Administrator and try again
2. **Windows Defender Exception**: Add the project folder to Windows Defender exclusions
3. **Reinstall esbuild**: 
   ```bash
   yarn remove esbuild
   yarn add -D esbuild
   ```
4. **Use npm instead**: 
   ```bash
   npm install
   npm run dev
   ```
5. **Clear cache and reinstall**:
   ```bash
   Remove-Item -Recurse -Force node_modules
   yarn install
   ```

## Tech Stack

- React 18
- Vite
- TailwindCSS
- Framer Motion
- Lucide React Icons

## Project Structure

```
├── src/
│   ├── App.jsx       # Main application component
│   ├── index.css    # Global styles and Tailwind config
│   └── main.jsx     # React entry point
├── index.html       # HTML template
├── vite.config.mjs  # Vite configuration
└── tailwind.config.js # Tailwind configuration
```
