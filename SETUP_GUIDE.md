# Setup Guide

## System Requirements

### Minimum Requirements

- **Node.js**: 18.0.0 or higher
- **npm**: 9.0.0 or higher
- **RAM**: 2GB minimum (4GB recommended)
- **Disk Space**: 500MB for node_modules

### Supported Operating Systems

- Windows 10/11
- macOS 10.14+
- Linux (Ubuntu 20.04+, Debian 10+, etc.)

## Installation Steps

### Step 1: Clone/Navigate to Project

```bash
# Navigate to project directory
cd hr-workflow-designer
```

### Step 2: Install Dependencies

```bash
# Install all required packages
npm install

# Verify installation
npm list
```

**Expected output**: List of installed packages with no errors

### Step 3: Environment Setup

The project uses environment variables for configuration. A `.env` file is provided with defaults.

```bash
# Default environment variables (already set)
VITE_API_BASE_URL=http://localhost:5173
VITE_NODE_ENV=development
```

To customize, create a `.env.local` file:

```bash
# .env.local (optional)
VITE_API_BASE_URL=http://localhost:3000
VITE_LOG_LEVEL=debug
```

### Step 4: Verify Installation

```bash
# Check TypeScript installation
npx tsc --version

# Check Vite installation
npx vite --version
```

## Development Setup

### Starting the Development Server

```bash
# Start Vite dev server with HMR
npm run dev
```

**Output:**

```
  VITE v8.0.10  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### Accessing the Application

Open your browser and navigate to:

- **Local**: http://localhost:5173
- **Network**: http://192.168.x.x:5173 (see console output)

### Hot Module Replacement (HMR)

- Edit any `.ts`, `.tsx`, or `.css` file
- Changes appear instantly without full page reload
- State is preserved during HMR

## Project Structure Setup

The following directories are automatically created during `npm install`:

```
node_modules/          # ~400MB, generated
├── @xyflow/          # React Flow library
├── zustand/          # State management
├── tailwindcss/      # CSS framework
├── vite/             # Build tool
├── react/            # React library
└── ... (100+ packages)
```

## Building for Production

### Build Command

```bash
# Create optimized production bundle
npm run build
```

**Output directory**: `dist/`

**Build includes:**

- Minified JavaScript
- Optimized CSS
- Asset optimization
- Source maps (optional)

### Build Output

```
dist/
├── index.html                    # Main HTML file
├── assets/
│   ├── index-XXX.js             # Main JS bundle
│   ├── index-XXX.css            # Main CSS bundle
│   └── favicon-XXX.svg          # Favicon
└── manifest.json                # Build manifest
```

### Preview Production Build

```bash
# Serve production build locally
npm run preview
```

Opens at http://localhost:4173 by default

### Production Build Performance

| Metric      | Value            |
| ----------- | ---------------- |
| Build Time  | ~3-5 seconds     |
| Bundle Size | ~280KB (gzipped) |
| JavaScript  | ~180KB           |
| CSS         | ~80KB            |
| Assets      | ~20KB            |

## Configuration Files

### TypeScript Configuration

Edit `tsconfig.json` to customize:

```json
{
  "compilerOptions": {
    "target": "ES2020", // JavaScript target version
    "jsx": "react-jsx", // JSX transform
    "strict": true, // Enable strict mode
    "esModuleInterop": true // ES module compatibility
  }
}
```

### Tailwind CSS Configuration

Edit `tailwind.config.js` to customize:

```javascript
{
  theme: {
    extend: {
      colors: {
        primary: { ... }          // Custom colors
      }
    }
  }
}
```

### Vite Configuration

Edit `vite.config.ts` to customize:

```typescript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173, // Dev server port
    strictPort: false,
  },
});
```

## Dependency Management

### Adding Dependencies

```bash
# Add production dependency
npm install package-name

# Add dev dependency
npm install --save-dev package-name

# Add specific version
npm install package-name@1.2.3
```

### Updating Dependencies

```bash
# Check for updates
npm outdated

# Update all dependencies
npm update

# Update specific package
npm update package-name
```

### Removing Dependencies

```bash
# Remove dependency
npm uninstall package-name

# Clean install (clear node_modules)
rm -rf node_modules
npm install
```

## Package.json Scripts

```json
{
  "scripts": {
    "dev": "vite", // Start dev server
    "build": "vite build", // Build for production
    "preview": "vite preview", // Preview production build
    "type-check": "tsc --noEmit", // Check types
    "lint": "eslint src/", // Run linter
    "format": "prettier --write src/" // Format code
  }
}
```

## Troubleshooting Installation

### Issue: "npm command not found"

**Solution:**

```bash
# Install Node.js from https://nodejs.org/
# Verify installation
node --version
npm --version
```

### Issue: "Module not found" errors

**Solution:**

```bash
# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Issue: Port 5173 already in use

**Solution:**

```bash
# Kill process using port 5173 (Windows)
netstat -ano | findstr :5173
taskkill /PID [PID] /F

# Or use different port
npm run dev -- --port 3000
```

### Issue: TypeScript errors in IDE

**Solution:**

```bash
# Restart TypeScript server (in VS Code)
Ctrl+Shift+P → "TypeScript: Restart TS Server"

# Or reinstall
npm install
```

## IDE Setup

### Visual Studio Code

**Recommended Extensions:**

```json
{
  "recommendations": [
    "dbaeumer.vscode-eslint", // ESLint integration
    "esbenp.prettier-vscode", // Code formatter
    "bradlc.vscode-tailwindcss", // Tailwind intellisense
    "ms-vscode.vscode-typescript-next", // Latest TypeScript
    "GitHub.copilot" // AI assistance
  ]
}
```

**Recommended Settings** (`.vscode/settings.json`):

```json
{
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  }
}
```

### WebStorm / IntelliJ IDEA

1. Open project
2. Mark `src/` as Source Root
3. Enable TypeScript: Preferences → Languages → TypeScript
4. Configure Prettier: Preferences → Languages → TypeScript → Prettier

## Environment Variables

### Supported Variables

| Variable               | Default                 | Purpose       |
| ---------------------- | ----------------------- | ------------- |
| `VITE_API_BASE_URL`    | `http://localhost:5173` | API base URL  |
| `VITE_NODE_ENV`        | `development`           | Environment   |
| `VITE_LOG_LEVEL`       | `warn`                  | Logging level |
| `VITE_ENABLE_MOCK_API` | `true`                  | Enable MSW    |

### Creating .env Files

```bash
# .env                 - Used in all environments
# .env.local           - Local overrides (git-ignored)
# .env.[mode]          - Mode-specific (.env.production)
# .env.[mode].local    - Local mode-specific overrides
```

**Example .env.local:**

```
VITE_API_BASE_URL=http://api.example.com
VITE_LOG_LEVEL=debug
```

## Git Setup

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Initial commit
git commit -m "Initial commit: HR Workflow Designer"

# Add remote (optional)
git remote add origin https://github.com/username/repo.git

# Push to GitHub
git push -u origin main
```

## Docker Setup (Optional)

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

EXPOSE 4173
CMD ["npm", "run", "preview"]
```

Build and run:

```bash
# Build image
docker build -t hr-workflow-designer .

# Run container
docker run -p 4173:4173 hr-workflow-designer
```

## Continuous Integration Setup

### GitHub Actions Workflow

Create `.github/workflows/ci.yml`:

```yaml
name: CI

on: [push, pull_request]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm install
      - run: npm run build
      - run: npm run type-check
```

## Next Steps

1. **Start Development**: `npm run dev`
2. **Create First Workflow**: Drag nodes and build workflow
3. **Test Workflow**: Click "Test Workflow" button
4. **Read Documentation**: See [README_MAIN.md](./README_MAIN.md)
5. **Explore Code**: Browse [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)

## Getting Help

- **Documentation**: See [docs/](./docs/) folder
- **GitHub Issues**: Report bugs or request features
- **Discussions**: Ask questions and get community support
- **Email**: support@example.com

---

For development workflow, see [DEVELOPMENT.md](./DEVELOPMENT.md)
