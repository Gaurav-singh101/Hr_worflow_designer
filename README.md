# HR Workflow Designer

A sophisticated drag-and-drop visual workflow builder for HR automation. Design onboarding workflows, leave approval processes, and other HR automations with an intuitive canvas interface. Test workflows with a realistic simulation engine before deployment.

## How to Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Then open your browser to `http://localhost:5173` (or the URL shown in the terminal).

## Features

- **Visual Workflow Builder**: Drag-and-drop canvas to design complex workflows
- **5 Node Types**: Start, Task, Approval, Automated Step, and End nodes
- **Real-time Configuration**: Edit node properties in a side panel
- **Workflow Validation**: Built-in validation rules catch common errors
- **Simulation Engine**: Test workflows with step-by-step execution logs
- **Import/Export**: Save workflows as JSON files
- **Mock API Integration**: Uses MSW for realistic API responses

## Architecture

The application follows a 3-layer architecture:

### 1. **UI Layer** (`src/components/`)

- **Canvas Components**: `WorkflowCanvas` manages React Flow integration, `NodePalette` provides draggable node types
- **Custom Nodes**: Five specialized node components (Start, Task, Approval, AutomatedStep, End) with color-coded styling
- **Form Components**: Context-aware form panels for editing node configurations
- **UI Components**: Reusable building blocks (Button, Input, Select, Toggle, KeyValueEditor, Badge)
- **Sandbox**: Modal interface for testing workflows

### 2. **State Layer** (`src/store/` & `src/hooks/`)

- **Zustand Store**: Global state management for nodes, edges, and selected node
- **useValidation Hook**: Graph validation (start/end nodes, cycles, connectivity)
- **Immer Middleware**: Immutable state updates with clean syntax

### 3. **API Layer** (`src/api/`)

- **MSW Handlers**: Mock Service Worker intercepts HTTP requests
  - `GET /api/automations`: Returns available automation actions
  - `POST /api/simulate`: Validates workflow and generates step-by-step execution log
- **API Client**: Typed fetch wrappers with error handling
- **Simulation Engine**: Topological sort, cycle detection, and realistic message generation

## Design Decisions

### Why Zustand?

- **Simplicity**: Minimal boilerplate compared to Redux or Context API
- **Performance**: Direct store access without Provider wrapping complexity
- **Immer Integration**: Immutable updates with mutable-looking syntax
- **DevTools**: Built-in debugging support

### Why MSW?

- **Type-safe**: API types derived from TypeScript interfaces
- **Zero-config**: No backend server needed for development
- **Realistic**: Simulates network delays and error handling
- **Portable**: Can switch to real API by removing MSW without code changes

### Form State Management

- **Store-Driven**: All form data updates go through Zustand (not local state)
- **Real-time Sync**: Changes immediately propagate to canvas
- **No Submit Button**: Forms are fully controlled components
- **Trade-off**: Slightly more API calls, but guarantees consistency and enables multi-user sync in future

### Simulation Engine

The workflow simulator:

1. **Validates** the graph structure (exactly one start/end node)
2. **Detects Cycles** using DFS-based recursion stack algorithm
3. **Topological Sort** via DFS to determine execution order
4. **Generates Steps** with realistic messages based on node type and data
5. **Marks Unreachable Nodes** with warning status
6. **Simulates Delay** (600ms) to mimic real API latency

## What's Implemented

✅ **Complete**

- All 5 node types with proper handle configuration
- Drag-and-drop canvas with node creation
- Real-time node configuration via side panel
- Start/End node special handling (no targets for start, no sources for end)
- Validation rules (1 start, 1 end, connectivity, cycles, task labels)
- Workflow simulation with execution log
- Import/Export JSON workflows
- MSW mock API with realistic handlers
- Responsive dark UI with Tailwind CSS
- Automation action fetching with dynamic parameters
- KeyValueEditor component for metadata and custom fields

## What I'd Add (Given More Time)

⏳ **Future Enhancements**

- **Undo/Redo**: History middleware in Zustand to track state changes
- **Collaboration**: WebSocket integration for real-time multi-user editing
- **Advanced Automations**: More automation action types (Webhooks, Database queries, ML actions)
- **Workflow Versioning**: Save and compare workflow versions
- **Analytics**: Track workflow execution stats and failures
- **Conditional Logic**: If/Else branching nodes for complex flows
- **Parallel Execution**: Fork/Join nodes for concurrent task execution
- **Scheduled Triggers**: Cron-like scheduling for workflow initiation
- **User Management**: Role-based access control for workflow editing
- **Custom Node Types**: Plugin system for extending node library
- **Accessibility**: Full WCAG compliance audit and improvements
- **Mobile Support**: Responsive canvas for tablet editing
- **Performance**: Virtual node rendering for 1000+ node workflows

## Project Structure

```
src/
├── api/
│   ├── mockHandlers.ts      # MSW handlers for API mocking
│   ├── apiClient.ts         # Typed fetch wrappers
│   └── types.ts             # AutomationAction, SimulateResult types
├── components/
│   ├── canvas/
│   │   ├── WorkflowCanvas.tsx
│   │   └── NodePalette.tsx
│   ├── nodes/
│   │   ├── BaseNode.tsx
│   │   ├── StartNode.tsx
│   │   ├── TaskNode.tsx
│   │   ├── ApprovalNode.tsx
│   │   ├── AutomatedStepNode.tsx
│   │   └── EndNode.tsx
│   ├── forms/
│   │   ├── NodeFormPanel.tsx
│   │   ├── StartNodeForm.tsx
│   │   ├── TaskNodeForm.tsx
│   │   ├── ApprovalNodeForm.tsx
│   │   ├── AutomatedStepNodeForm.tsx
│   │   └── EndNodeForm.tsx
│   ├── sandbox/
│   │   ├── SandboxPanel.tsx
│   │   └── ExecutionLog.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Input.tsx
│       ├── Select.tsx
│       ├── Toggle.tsx
│       ├── KeyValueEditor.tsx
│       └── Badge.tsx
├── hooks/
│   └── useValidation.ts
├── store/
│   └── workflowStore.ts
├── types/
│   └── workflow.ts
├── App.tsx
└── main.tsx
```

## Development Notes

- **React 18**: Latest React with hooks
- **TypeScript**: Strict mode for type safety
- **React Flow**: Powerful graph visualization library (@xyflow/react)
- **Tailwind CSS**: Utility-first CSS framework with custom dark palette
- **Vite**: Lightning-fast build tool and dev server

## Testing

To test the workflow:

1. **Create a workflow**: Drag start node → task → approval → end node
2. **Configure nodes**: Click to select, edit in side panel
3. **Validate**: Click "Validate" button to check structure
4. **Simulate**: Click "Test Workflow" to run simulation
5. **Export**: Click "Export" to download as JSON

## Common Patterns

### Adding a New Node Type

1. Create interface in `src/types/workflow.ts`
2. Create component in `src/components/nodes/`
3. Create form in `src/components/forms/`
4. Register in `WorkflowCanvas.tsx` nodeTypes
5. Add mock messages in `mockHandlers.ts`

### Modifying Store State

```typescript
import { useWorkflowStore } from "@/store/workflowStore";

const updateNode = useWorkflowStore((s) => s.updateNode);
updateNode(nodeId, { label: "New Label" });
```

### Fetching Data

```typescript
import { fetchAutomations } from "@/api/apiClient";

useEffect(() => {
  fetchAutomations().then(setAutomations);
}, []);
```

## Performance Considerations

- MSW runs in service worker thread (doesn't block main thread)
- Zustand with Immer allows efficient shallow updates
- React Flow optimizes rendering with virtualization
- Memoization used in form components to prevent re-renders
- CSS-in-JS (Tailwind) generates minimal CSS bundle

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Requires ES2020 module support

---

**Built with ❤️ using React, TypeScript, and React Flow**
