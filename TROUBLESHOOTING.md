# Troubleshooting Guide

Common issues and solutions for the HR Workflow Designer.

---

## Installation & Setup

### Issue: "npm command not found"

**Symptoms**:

```
'npm' is not recognized as an internal or external command
```

**Solutions**:

1. **Install Node.js**:
   - Download from https://nodejs.org/
   - Install LTS version (18+)
   - Restart terminal after installation

2. **Add to PATH** (Windows):
   - Open Environment Variables
   - Edit PATH variable
   - Add Node.js installation directory
   - Restart terminal

3. **Verify installation**:
   ```bash
   node --version
   npm --version
   ```

---

### Issue: "Module not found" errors

**Symptoms**:

```
Error: Cannot find module '@xyflow/react'
```

**Solutions**:

1. **Reinstall dependencies**:

   ```bash
   npm install
   ```

2. **Clear npm cache**:

   ```bash
   npm cache clean --force
   npm install
   ```

3. **Remove lock file and reinstall**:

   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

4. **Check package.json**:
   - Ensure all dependencies are listed
   - Run `npm list` to verify installations

---

### Issue: Node version mismatch

**Symptoms**:

```
npm ERR! The current version of node is v16.x.x
npm ERR! This project requires node >=18.0.0
```

**Solutions**:

1. **Upgrade Node.js**:
   - Download newer version from https://nodejs.org/
   - Install and restart terminal

2. **Use Node Version Manager** (nvm):

   ```bash
   # macOS/Linux
   brew install nvm
   nvm install 18
   nvm use 18

   # Windows (nvm-windows)
   # Download from https://github.com/coreybutler/nvm-windows
   ```

---

## Development Server

### Issue: Port 5173 already in use

**Symptoms**:

```
VITE error: Port 5173 is already in use, trying another port...
```

**Solutions**:

1. **Kill process using port** (Windows):

   ```bash
   netstat -ano | findstr :5173
   taskkill /PID [PID_NUMBER] /F
   ```

2. **Kill process** (macOS/Linux):

   ```bash
   lsof -i :5173
   kill -9 [PID_NUMBER]
   ```

3. **Use different port**:
   ```bash
   npm run dev -- --port 3000
   ```

---

### Issue: "Cannot connect to localhost:5173"

**Symptoms**:

- Browser shows "Connection refused"
- Dev server doesn't start

**Solutions**:

1. **Check server is running**:

   ```bash
   npm run dev
   # Should show: ➜  Local:   http://localhost:5173/
   ```

2. **Clear browser cache**:
   - Ctrl+Shift+Delete (Chrome)
   - Cmd+Shift+Delete (macOS)

3. **Check firewall**:
   - Allow Node.js through Windows Firewall
   - Check corporate firewall settings

4. **Try different browser**:
   - Chrome/Firefox/Safari
   - Incognito/Private mode

---

### Issue: Hot Module Replacement (HMR) not working

**Symptoms**:

- Changes to files don't appear after save
- Must manually refresh browser

**Solutions**:

1. **Restart dev server**:

   ```bash
   # Stop server (Ctrl+C)
   # Start again
   npm run dev
   ```

2. **Clear browser cache**:
   - Chrome DevTools → Settings → Network → Disable cache
   - Check "Disable cache"

3. **Check Vite config**:
   - Open `vite.config.ts`
   - Ensure HMR is enabled (default)

4. **Check file permissions**:
   - Ensure source files are readable
   - Check file system isn't read-only

---

## TypeScript & Build

### Issue: TypeScript compilation errors

**Symptoms**:

```
error TS2304: Cannot find name 'React'
error TS7005: Variable implicitly has type 'any'
```

**Solutions**:

1. **Fix imports**:

   ```typescript
   // ✗ Wrong
   import React from "react";

   // ✓ Correct
   import { FC } from "react";
   ```

2. **Add type annotations**:

   ```typescript
   // ✗ Missing type
   const handleClick = (e) => {};

   // ✓ Correct
   const handleClick = (e: React.MouseEvent) => {};
   ```

3. **Enable JSX**:
   - Check `tsconfig.json` has `"jsx": "react-jsx"`

4. **Restart TypeScript server** (VS Code):
   - Press Ctrl+Shift+P
   - Type "TypeScript: Restart TS Server"
   - Press Enter

---

### Issue: Build fails with type errors

**Symptoms**:

```
npm run build
# TypeScript errors prevent build
```

**Solutions**:

1. **Skip type checking for build** (temporary):

   ```bash
   npm run build
   # Vite builds despite TypeScript errors
   ```

2. **Fix type errors**:
   - Open file showing error
   - Hover over error in VS Code
   - Read error message
   - Fix type annotation

3. **Check tsconfig.json**:
   - Ensure `"skipLibCheck": true`
   - Check strict settings

---

### Issue: "Cannot use import statement outside module"

**Symptoms**:

```
SyntaxError: Cannot use import statement outside a module
```

**Solutions**:

1. **Check file extension**:
   - Use `.ts` or `.tsx`, not `.js`
   - Rename file: `component.js` → `component.tsx`

2. **Check package.json**:
   - Ensure `"type": "module"` if using ES6 imports
   - Or use CommonJS: `const X = require('x')`

3. **Check Vite config**:
   - Ensure TypeScript plugin is enabled
   - Check `@vitejs/plugin-react` is installed

---

## State Management

### Issue: Store state not updating component

**Symptoms**:

- Form input not showing updated value
- List doesn't show new items
- Changes appear only after refresh

**Solutions**:

1. **Check subscription**:

   ```typescript
   // ✓ Correct - subscribes to specific slice
   const nodes = useWorkflowStore((state) => state.nodes);

   // ✗ Wrong - subscribes to entire store
   const store = useWorkflowStore();
   ```

2. **Verify action is called**:

   ```typescript
   // Add logging
   const updateNode = useWorkflowStore((s) => s.updateNode);
   const handleChange = (value) => {
     console.log("Updating node:", value);
     updateNode(nodeId, { label: value });
   };
   ```

3. **Check Immer usage**:
   - Store actions use Immer for immutability
   - Mutations inside `set()` are handled correctly
   - Don't mutate state outside of `set()`

---

### Issue: Multiple store subscriptions causing stale data

**Symptoms**:

- Component shows old data
- Updates from one subscription don't reflect in another
- Race conditions between updates

**Solutions**:

1. **Use single subscription**:

   ```typescript
   // ✓ Correct - single subscription
   const { nodes, selectedNode } = useWorkflowStore((state) => ({
     nodes: state.nodes,
     selectedNode: state.getSelectedNode(),
   }));

   // ✗ Wrong - multiple subscriptions
   const nodes = useWorkflowStore((s) => s.nodes);
   const selectedNode = useWorkflowStore((s) => s.getSelectedNode());
   ```

2. **Use derived data correctly**:
   - Call `getSelectedNode()` within component
   - Don't store in local state unless needed

---

## React Flow / Canvas

### Issue: Nodes not appearing on canvas

**Symptoms**:

- Canvas is blank
- Nodes added but not visible
- Error: "NodeTypes is missing for type X"

**Solutions**:

1. **Register node type**:

   ```typescript
   // WorkflowCanvas.tsx
   const nodeTypes = {
     start: StartNode,
     task: TaskNode,
     // Add all node types here
   };
   ```

2. **Check nodes have required properties**:

   ```typescript
   {
     id: 'unique-id',           // ✓ Required
     type: 'task',              // ✓ Required (must match nodeTypes key)
     position: { x: 0, y: 0 },  // ✓ Required
     data: { label: '...' },    // ✓ Required
   }
   ```

3. **Check ReactFlow component**:
   ```typescript
   // Must pass nodes and edges
   <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes}>
   ```

---

### Issue: Cannot create edges between nodes

**Symptoms**:

- Dragging from node handle doesn't create edge
- Connection validation always fails
- Handle not visible

**Solutions**:

1. **Verify handles exist**:

   ```typescript
   // In custom node component
   <Handle position={Position.Top} type="target" />
   <Handle position={Position.Bottom} type="source" />
   ```

2. **Check connection handler**:

   ```typescript
   const onConnect = (connection) => {
     if (isValidConnection(connection)) {
       addEdge(connection);
     }
   };
   ```

3. **Verify connection rules**:
   - StartNode: source only
   - EndNode: target only
   - Others: both source and target

---

### Issue: Performance slow with many nodes

**Symptoms**:

- Canvas lags when adding nodes
- Dragging feels sluggish
- CPU usage high

**Solutions**:

1. **Optimize node rendering**:

   ```typescript
   // Memoize expensive node components
   export default React.memo(CustomNode);
   ```

2. **Limit visible nodes**:
   - React Flow has built-in viewport optimization
   - Only visible nodes render

3. **Check for unnecessary re-renders**:
   - Use React DevTools Profiler
   - Look for components re-rendering on every parent update

---

## API & Simulation

### Issue: Simulation returns errors

**Symptoms**:

```json
{
  "success": false,
  "errors": ["Workflow contains cycle: node-2 → node-3 → node-2"]
}
```

**Solutions**:

1. **Check workflow structure**:
   - Verify exactly 1 start and 1 end node
   - Trace edges to ensure no cycles
   - Use visualization to debug

2. **Check connectivity**:
   - All nodes must be reachable from start
   - End node must be reachable from all nodes
   - No disconnected branches

3. **Test step by step**:
   - Start with simple workflow (start → end)
   - Add nodes one by one
   - Test after each addition

---

### Issue: API request timeout

**Symptoms**:

```
Timeout waiting for simulation response
```

**Solutions**:

1. **Check browser console**:
   - Press F12 to open DevTools
   - Check Network tab for failed requests
   - Check Console for JavaScript errors

2. **Check MSW is running**:
   - Should log "MSW initialized" on startup
   - Check main.tsx initialization

3. **Increase timeout** (if needed):
   - Edit apiClient.ts timeout settings
   - Add AbortController for requests

---

### Issue: Mock API not responding

**Symptoms**:

- Requests hang or fail
- 404 errors on /api endpoints
- Network tab shows no requests

**Solutions**:

1. **Verify MSW setup**:
   - Check main.tsx has setupWorker initialization
   - Verify handlers are registered
   - Check browser console for MSW logs

2. **Clear browser service worker**:
   - Chrome DevTools → Application → Service Workers
   - Click "Unregister" for mockServiceWorker
   - Refresh page

3. **Check handler syntax**:

   ```typescript
   // Correct
   http.get('/api/automations', () => { ... })

   // Wrong
   http.get('api/automations', () => { ... })  // Missing /
   ```

---

## Browser & Display

### Issue: UI looks broken or misaligned

**Symptoms**:

- Buttons overlapping
- Text cut off
- Colors wrong

**Solutions**:

1. **Clear browser cache**:
   - Ctrl+Shift+Delete
   - Select "Cached images and files"
   - Clear

2. **Check Tailwind CSS loaded**:
   - Open DevTools → Sources
   - Verify CSS file loaded
   - Check file size > 0

3. **Verify dark theme**:
   - Add to `<html>` tag: `class="dark"`
   - Check tailwind.config.js has darkMode configured

---

### Issue: Text is invisible or hard to read

**Symptoms**:

- White text on white background
- Gray text very dark
- Missing text contrast

**Solutions**:

1. **Check color classes**:

   ```typescript
   // ✓ Correct for dark theme
   <div className="text-slate-200">Text</div>

   // ✗ Wrong
   <div className="text-white">Text</div>  // Too bright
   ```

2. **Verify dark mode is enabled**:
   - Check browser isn't in light mode override
   - System preferences might override

---

### Issue: Responsiveness issues on mobile

**Symptoms**:

- Layout broken on small screens
- Buttons too small to tap
- Text overflows

**Solutions**:

1. **Check viewport meta tag**:
   - Ensure `<meta name="viewport" ...>` in index.html
   - Should have proper width and scale settings

2. **Test on actual device**:
   - Mobile testing might reveal issues desktop doesn't
   - Use Chrome DevTools device emulation

3. **Add responsive breakpoints**:
   ```typescript
   // Tailwind responsive classes
   <div className="md:w-1/2 lg:w-1/3">
     Responsive content
   </div>
   ```

---

## Performance

### Issue: App loads slowly

**Symptoms**:

- Blank page for several seconds
- Long time before interactive

**Solutions**:

1. **Check bundle size**:

   ```bash
   npm run build
   # Check dist/ folder size
   # Should be < 1MB total
   ```

2. **Optimize imports**:

   ```typescript
   // ✓ Correct - specific import
   import { Button } from "@/components/ui";

   // ✗ Wrong - imports entire directory
   import * as UI from "@/components/ui";
   ```

3. **Lazy load components**:
   ```typescript
   const SandboxPanel = React.lazy(
     () => import("@/components/sandbox/SandboxPanel"),
   );
   ```

---

## Git & Version Control

### Issue: Git merge conflicts

**Symptoms**:

```
CONFLICT (content): Merge conflict in src/App.tsx
```

**Solutions**:

1. **View conflicting markers**:
   - Look for `<<<<<<`, `======`, `>>>>>>`
   - Edit manually to keep desired changes

2. **Use VS Code merge tool**:
   - Right-click file → "Open in Merge Editor"
   - Choose which version to keep

3. **Abort merge if needed**:
   ```bash
   git merge --abort
   ```

---

## Getting Help

### Resources

- **Official Docs**:
  - [React](https://react.dev)
  - [React Flow](https://reactflow.dev)
  - [Zustand](https://github.com/pmndrs/zustand)
  - [Tailwind CSS](https://tailwindcss.com)

- **Community**:
  - GitHub Issues
  - Stack Overflow
  - Discord communities

### Debug Checklist

When troubleshooting, systematically check:

- [ ] Error message clearly understood?
- [ ] Searched existing issues/docs?
- [ ] Can reproduce issue consistently?
- [ ] Tried restarting dev server?
- [ ] Tried clearing cache (npm/browser)?
- [ ] Checked browser console for errors?
- [ ] Tried in different browser?
- [ ] Verified dependencies installed?
- [ ] Checked configuration files?
- [ ] Looked for typos in code?

---

See [README_MAIN.md](./README_MAIN.md) for general documentation.
