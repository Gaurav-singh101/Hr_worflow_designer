# Development Guide

Guide for developers working on the HR Workflow Designer project.

---

## Prerequisites

- Node.js 18+
- npm 9+
- Git
- Text editor (VS Code recommended)
- Basic React, TypeScript, and Tailwind CSS knowledge

## Getting Started

### 1. Clone and Setup

```bash
cd hr-workflow-designer
npm install
npm run dev
```

Navigate to http://localhost:5173

### 2. Project Structure

```
src/
├── types/              # TypeScript type definitions
├── api/                # API client and mock handlers
├── store/              # Zustand store
├── components/         # React components
│   ├── ui/            # Reusable UI components
│   ├── nodes/         # Custom node components
│   ├── forms/         # Form components
│   ├── canvas/        # Canvas/workflow components
│   └── sandbox/       # Simulation components
├── hooks/             # Custom React hooks
└── App.tsx            # Root component
```

### 3. Development Workflow

```bash
# Start dev server (HMR enabled)
npm run dev

# Type check (without building)
npx tsc --noEmit

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Architecture Overview

### 3-Layer Architecture

```
┌─────────────────────────────────────┐
│  UI Layer (React Components)        │
│  - Nodes, Forms, Canvas, Toolbar    │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│  State Layer (Zustand Store)        │
│  - Global workflow state            │
│  - Actions (add/update/remove)      │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│  API Layer (Mock Service Worker)    │
│  - GET /api/automations             │
│  - POST /api/simulate               │
└─────────────────────────────────────┘
```

### Data Flow

```
User Action (click node)
  ↓
UI Component updates
  ↓
Zustand action dispatched
  ↓
Store state updated (Immer)
  ↓
Component re-renders
  ↓
UI updated
```

### State Management

Zustand store in `src/store/workflowStore.ts`:

```typescript
export const useWorkflowStore = create<WorkflowStore>()(
  immer((set, get) => ({
    nodes: [],
    edges: [],
    selectedNodeId: null,

    addNode: (node) =>
      set((state) => {
        state.nodes.push(node);
      }),

    updateNode: (id, data) =>
      set((state) => {
        const node = state.nodes.find((n) => n.id === id);
        if (node) {
          node.data = { ...node.data, ...data };
        }
      }),

    // ... other actions
  })),
);
```

**Immer Middleware**: Enables mutable-style updates within immutable state

```typescript
// This looks mutable but is immutable behind the scenes
set((state) => {
  state.nodes.push(newNode); // Immer handles immutability
});
```

---

## Adding New Features

### Adding a New Node Type

#### Step 1: Update Types

Edit `src/types/workflow.ts`:

```typescript
// Add new node data type
export interface CustomNodeData {
  type: "custom";
  label: string;
  customField: string;
}

// Add to union type
export type WorkflowNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedStepNodeData
  | CustomNodeData // Add here
  | EndNodeData;

// Update NodeType union
export type NodeType =
  | "start"
  | "task"
  | "approval"
  | "automatedStep"
  | "custom"
  | "end";
```

#### Step 2: Create Node Component

Create `src/components/nodes/CustomNode.tsx`:

```typescript
import { NodeProps } from '@xyflow/react'
import { CustomNodeData } from '@/types/workflow'
import BaseNode from './BaseNode'

export default function CustomNode(
  props: NodeProps<CustomNodeData>
) {
  const data = props.data as any  // Type cast workaround

  return (
    <BaseNode {...props}>
      <div className="text-sm text-slate-400">
        {data.customField}
      </div>
    </BaseNode>
  )
}
```

#### Step 3: Create Form Component

Create `src/components/forms/CustomNodeForm.tsx`:

```typescript
import { useWorkflowStore } from '@/store/workflowStore'
import Input from '@/components/ui/Input'

interface CustomNodeFormProps {
  nodeId: string
  data: CustomNodeData
}

export default function CustomNodeForm({
  nodeId,
  data,
}: CustomNodeFormProps) {
  const updateNode = useWorkflowStore(s => s.updateNode)

  return (
    <div className="space-y-4">
      <Input
        label="Label"
        value={data.label}
        onChange={(e) =>
          updateNode(nodeId, { label: e.target.value })
        }
      />

      <Input
        label="Custom Field"
        value={data.customField}
        onChange={(e) =>
          updateNode(nodeId, { customField: e.target.value })
        }
      />
    </div>
  )
}
```

#### Step 4: Register Components

Update `src/components/forms/NodeFormPanel.tsx`:

```typescript
const renderForm = () => {
  switch (selectedNode.data.type) {
    case 'custom':
      return (
        <CustomNodeForm
          nodeId={selectedNode.id}
          data={selectedNode.data as CustomNodeData}
        />
      )
    // ... other cases
  }
}
```

Update `src/components/canvas/WorkflowCanvas.tsx`:

```typescript
const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automatedStep: AutomatedStepNode,
  custom: CustomNode as any, // Add here
  end: EndNode,
};
```

Update `src/components/canvas/NodePalette.tsx`:

```typescript
const nodeTypesConfig = [
  {
    type: "start" as const,
    icon: Play,
    label: "Start",
    description: "Begin workflow",
  },
  // ... other types
  {
    type: "custom" as const,
    icon: Zap,
    label: "Custom Step",
    description: "Custom node",
  },
  {
    type: "end" as const,
    icon: Square,
    label: "End",
    description: "End workflow",
  },
];
```

#### Step 5: Add to Simulation (Optional)

Update `src/api/mockHandlers.ts`:

```typescript
case 'custom':
  message = `Custom step executed: ${node.data.label}`
  break
```

---

### Adding a New UI Component

#### Step 1: Create Component

Create `src/components/ui/Checkbox.tsx`:

```typescript
import React from 'react'
import clsx from 'clsx'

interface CheckboxProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
}

export default function Checkbox({
  label,
  className,
  ...props
}: CheckboxProps) {
  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <input
        type="checkbox"
        className={clsx(
          'w-4 h-4 rounded border-gray-300',
          'bg-slate-700 checked:bg-indigo-600',
          'focus:ring-2 focus:ring-indigo-500',
          className
        )}
        {...props}
      />
      {label && <span className="text-sm text-slate-200">{label}</span>}
    </label>
  )
}
```

#### Step 2: Export from UI Index

Add to `src/components/ui/index.ts`:

```typescript
export { default as Checkbox } from "./Checkbox";
```

#### Step 3: Use in Components

```typescript
import { Checkbox } from '@/components/ui'

export function MyComponent() {
  return (
    <Checkbox
      label="Remember me"
      onChange={(e) => console.log(e.target.checked)}
    />
  )
}
```

---

### Adding API Endpoints

Update `src/api/mockHandlers.ts`:

```typescript
import { http, HttpResponse } from 'msw'

// Add new handler
http.get('/api/workflows', () => {
  return HttpResponse.json([
    { id: '1', name: 'Onboarding' },
    { id: '2', name: 'Leave Request' },
  ])
}),

// Add to setupWorker in src/main.tsx
const worker = setupWorker(...mockHandlers)
```

Update `src/api/apiClient.ts`:

```typescript
export async function fetchWorkflows() {
  try {
    const response = await fetch(`${API_BASE_URL}/workflows`);
    return await response.json();
  } catch (error) {
    console.error("Failed to fetch workflows:", error);
    throw error;
  }
}
```

---

## Styling Guidelines

### Tailwind CSS

- Use utility classes for styling (no custom CSS unless necessary)
- Follow dark theme color palette:
  - Primary: `indigo-600`
  - Backgrounds: `slate-900` (dark), `slate-800` (panels)
  - Borders: `slate-700`
  - Text: `slate-200` (normal), `slate-400` (secondary)

### Color Scheme

Node types use specific colors:

- Start/Task: `emerald` (green)
- Approval: `amber` (yellow)
- AutomatedStep: `violet` (purple)
- End: `rose` (pink)

### Component Structure

```tsx
export default function Component({ prop }: Props) {
  return (
    <div className="flex flex-col gap-4 p-4">
      {/* Readable class names */}
      {/* Grouping related utilities */}
      {/* Consistent spacing (gap-4, p-4, etc.) */}
    </div>
  );
}
```

---

## Testing

### Manual Testing

1. **Component Testing**: Use Storybook (not set up, but recommended)
2. **Integration Testing**: Test workflows end-to-end
3. **API Testing**: Use REST client (Insomnia, Postman)

### Example Workflow Test

1. Create start node
2. Add task node
3. Connect start → task
4. Add end node
5. Connect task → end
6. Click "Test Workflow"
7. Verify simulation steps appear

---

## Performance Optimization

### Key Performance Considerations

1. **Memoization**: Use `React.memo` for expensive components
2. **Lazy Loading**: Code split with `React.lazy`
3. **Bundle Size**: Monitor with `npm run build`
4. **Re-renders**: Use React DevTools Profiler

### Example Memoization

```typescript
const MemoizedNode = React.memo(CustomNode, (prev, next) => {
  // Custom comparison logic
  return prev.data === next.data && prev.selected === next.selected;
});
```

---

## Debugging

### VS Code Debugging

Create `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "chrome",
      "request": "launch",
      "name": "Launch Chrome",
      "url": "http://localhost:5173",
      "webRoot": "${workspaceFolder}/src",
      "sourceMaps": true
    }
  ]
}
```

### Console Logging

```typescript
// Log store state
const store = useWorkflowStore();
console.log("Store state:", store);

// Log component props
console.log("Component props:", props);

// Log errors
console.error("Error:", error);
```

### React DevTools

Install React DevTools extension for Chrome/Firefox:

- Inspect components
- View props and state
- Track re-renders with Profiler

---

## Common Issues

### Issue: Store not updating

**Problem**: Component doesn't update when store changes

**Solution**: Ensure component is subscribed correctly

```typescript
// ✓ Correct
const nodes = useWorkflowStore((state) => state.nodes);

// ✗ Wrong
const store = useWorkflowStore();
const nodes = store.nodes;
```

### Issue: TypeScript errors with React Flow nodes

**Problem**: Type mismatches between custom data and React Flow

**Solution**: Use `as any` cast as workaround

```typescript
const data = props.data as any; // Temporary workaround
```

### Issue: Hot Module Replacement not working

**Problem**: Changes don't appear after edit

**Solution**: Check Vite config and restart server

```bash
# Restart dev server
npm run dev
```

---

## Code Style

### TypeScript Best Practices

```typescript
// ✓ Use explicit types
interface NodeProps {
  id: string
  label: string
}

// ✓ Use const for immutability
const config = { ... }

// ✓ Use arrow functions for callbacks
const handleClick = () => { ... }

// ✓ Avoid any (use as last resort)
const data: CustomNodeData = { ... }
```

### Component Best Practices

```typescript
// ✓ Separate concerns
const MyComponent = ({ data, onUpdate }) => { ... }

// ✓ Use hooks for side effects
useEffect(() => { ... }, [dependency])

// ✓ Extract complex logic to hooks
const useValidation = () => { ... }

// ✓ Avoid inline styles
className="flex gap-4"  // Use Tailwind instead
```

---

## Releasing

### Version Bumping

Update `package.json`:

```json
{
  "version": "1.1.0"
}
```

### Creating Release

```bash
# Tag release
git tag v1.1.0

# Push tag
git push origin v1.1.0
```

### Build and Deploy

```bash
# Build production
npm run build

# Preview build
npm run preview

# Deploy to hosting (instructions vary by platform)
```

---

## Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [React Flow Documentation](https://reactflow.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev)

---

See [COMPONENT_GUIDE.md](./COMPONENT_GUIDE.md) for component documentation.
