# Project Structure Documentation

## Directory Tree

```
hr-workflow-designer/
│
├── 📁 public/                          # Static files served as-is
│   └── favicon.svg                     # App favicon
│
├── 📁 src/                             # Application source code
│   │
│   ├── 📁 api/                         # API integration layer
│   │   ├── mockHandlers.ts             # MSW mock request handlers
│   │   ├── apiClient.ts                # Typed fetch wrapper functions
│   │   └── types.ts                    # API type definitions
│   │
│   ├── 📁 components/                  # React components (by feature)
│   │   │
│   │   ├── 📁 canvas/                  # Workflow canvas components
│   │   │   ├── WorkflowCanvas.tsx      # Main React Flow canvas wrapper
│   │   │   └── NodePalette.tsx         # Draggable node type selector (left sidebar)
│   │   │
│   │   ├── 📁 nodes/                   # Custom React Flow node components
│   │   │   ├── BaseNode.tsx            # Shared node shell with styling
│   │   │   ├── StartNode.tsx           # Workflow start (source only)
│   │   │   ├── TaskNode.tsx            # User task assignment
│   │   │   ├── ApprovalNode.tsx        # Approval request
│   │   │   ├── AutomatedStepNode.tsx   # Automated action execution
│   │   │   └── EndNode.tsx             # Workflow end (target only)
│   │   │
│   │   ├── 📁 forms/                   # Node configuration form components
│   │   │   ├── NodeFormPanel.tsx       # Router component (right sidebar)
│   │   │   ├── StartNodeForm.tsx       # Start node configuration
│   │   │   ├── TaskNodeForm.tsx        # Task node configuration
│   │   │   ├── ApprovalNodeForm.tsx    # Approval node configuration
│   │   │   ├── AutomatedStepNodeForm.tsx # Automated step configuration
│   │   │   └── EndNodeForm.tsx         # End node configuration
│   │   │
│   │   ├── 📁 sandbox/                 # Workflow testing/simulation UI
│   │   │   ├── SandboxPanel.tsx        # Modal dialog for simulation
│   │   │   └── ExecutionLog.tsx        # Timeline log display
│   │   │
│   │   └── 📁 ui/                      # Reusable UI components
│   │       ├── Button.tsx              # Styled button component
│   │       ├── Input.tsx               # Text input component
│   │       ├── Select.tsx              # Dropdown select component
│   │       ├── Toggle.tsx              # Boolean toggle component
│   │       ├── Badge.tsx               # Status badge component
│   │       └── KeyValueEditor.tsx      # Dynamic key-value pair editor
│   │
│   ├── 📁 hooks/                       # Custom React hooks
│   │   └── useValidation.ts            # Workflow graph validation hook
│   │
│   ├── 📁 store/                       # Global state management
│   │   └── workflowStore.ts            # Zustand store with Immer middleware
│   │
│   ├── 📁 types/                       # TypeScript type definitions
│   │   └── workflow.ts                 # All workflow-related interfaces
│   │
│   ├── App.tsx                         # Main app layout component
│   ├── main.tsx                        # React entry point with MSW setup
│   └── style.css                       # Global styles & Tailwind directives
│
├── 📁 docs/                            # Additional documentation
│   ├── ARCHITECTURE.md                 # System architecture & design
│   ├── API.md                          # API endpoints & types
│   ├── DEVELOPMENT.md                  # Development guide
│   └── TROUBLESHOOTING.md              # Common issues & solutions
│
├── 📁 node_modules/                    # Dependencies (generated)
│
├── 🔧 Configuration Files
│   ├── .gitignore                      # Git ignore patterns
│   ├── package.json                    # NPM dependencies & scripts
│   ├── package-lock.json               # Locked dependency versions
│   ├── tsconfig.json                   # TypeScript compiler options
│   ├── tsconfig.node.json              # TypeScript config for build tools
│   ├── vite.config.ts                  # Vite bundler configuration
│   ├── tailwind.config.js              # Tailwind CSS configuration
│   ├── postcss.config.js               # PostCSS processing setup
│   └── index.html                      # HTML entry point
│
└── 📚 Documentation Files
    ├── README.md                       # Project overview & quick start
    ├── README_MAIN.md                  # Comprehensive main documentation
    ├── PROJECT_STRUCTURE.md            # This file - structure details
    ├── SETUP_GUIDE.md                  # Installation & setup
    ├── ARCHITECTURE.md                 # Technical architecture
    ├── API_DOCUMENTATION.md            # API reference
    ├── CONTRIBUTING.md                 # Contribution guidelines
    ├── DEVELOPMENT.md                  # Dev workflow & patterns
    ├── TROUBLESHOOTING.md              # FAQs & issue solutions
    └── LICENSE                         # MIT License
```

## File Descriptions

### Core Application Files

#### `src/main.tsx`

- React application entry point
- MSW (Mock Service Worker) initialization
- Mounts React to #root DOM element
- Handles development API mocking setup

#### `src/App.tsx`

- Main application layout component
- Flex layout: NodePalette | WorkflowCanvas | NodeFormPanel
- Toolbar with controls (Validate, Test, Export, Import, Clear)
- Validation results display
- Sandbox modal management

#### `src/style.css`

- Tailwind CSS directives (@tailwind base/components/utilities)
- Global CSS variables
- React Flow styling imports
- Reset styles

### API Layer (`src/api/`)

#### `mockHandlers.ts`

- MSW (Mock Service Worker) request handlers
- `GET /api/automations` - Returns automation actions
- `POST /api/simulate` - Workflow simulation with validation
- Includes cycle detection, topological sort, error handling

#### `apiClient.ts`

- Type-safe fetch wrapper functions
- `fetchAutomations()` - Get available automations
- `simulateWorkflow()` - Run workflow simulation
- Error handling and type casting

#### `types.ts`

- API type definitions
- `AutomationAction` - Automation metadata
- `SimulationStep` - Individual execution step
- `SimulateResult` - Complete simulation result

### Component Layer (`src/components/`)

#### Canvas Components

- **WorkflowCanvas.tsx**: React Flow integration, drag-drop, connection validation
- **NodePalette.tsx**: Left sidebar with draggable node types

#### Node Components

- **BaseNode.tsx**: Shared wrapper with styling, handles, badges
- **StartNode.tsx**: Thin wrapper, source handle only
- **TaskNode.tsx**: Shows assignee preview
- **ApprovalNode.tsx**: Shows approver role preview
- **AutomatedStepNode.tsx**: Shows action ID preview
- **EndNode.tsx**: Thin wrapper, target handle only

#### Form Components

- **NodeFormPanel.tsx**: Router that selects correct form
- **StartNodeForm.tsx**: Title + metadata editor
- **TaskNodeForm.tsx**: Title, description, assignee, due date, custom fields
- **ApprovalNodeForm.tsx**: Title, role, threshold
- **AutomatedStepNodeForm.tsx**: Title, action selector, dynamic params
- **EndNodeForm.tsx**: Message + summary toggle

#### UI Components

- **Button.tsx**: Variants (primary/secondary/danger/ghost)
- **Input.tsx**: Text input with focus states
- **Select.tsx**: Dropdown with options
- **Toggle.tsx**: Checkbox with label
- **Badge.tsx**: Status indicator
- **KeyValueEditor.tsx**: Add/edit/delete key-value pairs

#### Sandbox Components

- **SandboxPanel.tsx**: Modal for workflow testing
- **ExecutionLog.tsx**: Timeline display of execution steps

### State Management (`src/store/`)

#### `workflowStore.ts`

- Zustand global store with Immer middleware
- State: nodes, edges, selectedNodeId
- Actions: add/update/remove nodes, set edges, manage selection
- Derived getter: getSelectedNode()

### Types (`src/types/`)

#### `workflow.ts`

```typescript
- NodeType: 'start' | 'task' | 'approval' | 'automatedStep' | 'end'
- KeyValuePair: {id, key, value}
- StartNodeData: {type, label, metadata}
- TaskNodeData: {type, label, description, assignee, dueDate, customFields}
- ApprovalNodeData: {type, label, approverRole, autoApproveThreshold}
- AutomatedStepNodeData: {type, label, actionId, actionParams}
- EndNodeData: {type, label, endMessage, showSummary}
- WorkflowNodeData: Union of all above
- ValidationError: {nodeId?, message, severity}
```

### Hooks (`src/hooks/`)

#### `useValidation.ts`

- Validates workflow graph structure
- Checks: 1 start, 1 end, no cycles, reachability, required fields
- Returns array of ValidationError objects

### Configuration Files

#### `package.json`

- Dependencies: React, TypeScript, React Flow, Zustand, Tailwind, MSW, etc.
- Scripts: dev, build, preview
- Engine requirements: Node 18+, npm 9+

#### `tsconfig.json`

- TypeScript compilation options
- Target: ES2020
- JSX: react-jsx
- Module resolution: bundler
- Strict mode enabled

#### `vite.config.ts`

- Vite build configuration
- React plugin for JSX support
- Fast HMR for development

#### `tailwind.config.js`

- Custom color palette (indigo primary)
- Canvas background: slate-900
- Panel background: slate-800
- Form styling with @tailwindcss/forms

#### `tsconfig.node.json`

- Separate TypeScript config for build tools
- Used by vite.config.ts

#### `postcss.config.js`

- PostCSS plugins: tailwindcss, autoprefixer
- CSS processing pipeline

#### `index.html`

- HTML entry point
- Root div for React mount
- Links to favicon
- Script tag for main.tsx

### Documentation Files

#### `README_MAIN.md`

- Comprehensive project overview
- Quick start guide
- Feature descriptions
- Technology stack
- Usage examples
- Development workflow
- Roadmap

#### `PROJECT_STRUCTURE.md` (This file)

- Detailed directory tree
- File descriptions
- Component organization
- File purposes

#### `SETUP_GUIDE.md`

- Installation steps
- Environment setup
- Dependency management
- Development server
- Production build

#### `ARCHITECTURE.md`

- Three-layer architecture (UI/State/API)
- Data flow diagrams
- Design patterns
- Performance considerations

#### `API_DOCUMENTATION.md`

- Endpoint specifications
- Request/response formats
- Type definitions
- Example payloads

#### `DEVELOPMENT.md`

- Development workflow
- Code style guidelines
- Component patterns
- Naming conventions
- Git workflow

#### `CONTRIBUTING.md`

- Contribution guidelines
- Code review process
- Issue templates
- PR requirements

#### `TROUBLESHOOTING.md`

- Common errors & solutions
- FAQ
- Build issues
- Runtime problems

#### `LICENSE`

- MIT License text
- Copyright information

## Component Organization

### By Feature (Screaming Architecture)

```
components/
├── canvas/         # Workflow visualization
├── nodes/          # Node definitions
├── forms/          # Node configuration
├── sandbox/        # Testing interface
└── ui/             # Reusable components
```

### Dependency Flow

```
App
├── Toolbar (controls)
├── NodePalette (left)
├── WorkflowCanvas (center)
│   ├── Custom Nodes
│   └── React Flow
├── NodeFormPanel (right)
│   └── Type-specific Forms
└── SandboxPanel (modal)
    └── ExecutionLog
```

## Data Models

### Workflow Node

```typescript
{
  id: string;           // Unique identifier
  type: NodeType;       // start|task|approval|automatedStep|end
  position: {x, y};     // Canvas position
  data: NodeData;       // Type-specific data
  selected?: boolean;   // Selection state
}
```

### Workflow Edge

```typescript
{
  id: string;           // Unique identifier
  source: string;       // Source node ID
  target: string;       // Target node ID
  animated?: boolean;   // Animation flag
}
```

### Validation Error

```typescript
{
  nodeId?: string;      // Optional node reference
  message: string;      // Error description
  severity: 'error' | 'warning'
}
```

## Size Metrics

| Metric                | Value  |
| --------------------- | ------ |
| Total Files           | ~50    |
| Component Files       | ~20    |
| Type Definition Files | ~2     |
| API Files             | ~3     |
| Configuration Files   | ~8     |
| Documentation Files   | ~10    |
| Total Lines of Code   | ~3500+ |
| TypeScript Coverage   | 95%+   |

## Performance Considerations

- **Code Splitting**: Vite handles automatic code splitting
- **Tree Shaking**: Unused code removed in production
- **CSS Optimization**: Tailwind purges unused styles
- **Bundle Size**: ~280KB gzipped
- **Canvas Rendering**: React Flow virtualizes large node lists

---

For more details, see individual documentation files in the [docs/](./docs/) folder.
