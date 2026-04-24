# Component Guide

Complete reference for all reusable UI components, custom nodes, and form components in the HR Workflow Designer.

---

## Table of Contents

1. [UI Components](#ui-components)
2. [Custom Nodes](#custom-nodes)
3. [Form Components](#form-components)
4. [Canvas Components](#canvas-components)
5. [Hooks](#hooks)

---

## UI Components

### Button

Simple, reusable button component with multiple variants.

**Location**: `src/components/ui/Button.tsx`

**Props**:

```typescript
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  icon?: React.ReactNode;
}
```

**Variants**:

- `primary` (default): Indigo background, white text
- `secondary`: Slate background, white text
- `danger`: Rose background, white text

**Sizes**:

- `sm`: 8px vertical, 12px horizontal padding
- `md` (default): 10px vertical, 16px horizontal padding
- `lg`: 12px vertical, 20px horizontal padding

**Usage**:

```tsx
import Button from "@/components/ui/Button";

export function MyComponent() {
  return (
    <>
      <Button onClick={() => console.log("clicked")}>Click me</Button>

      <Button variant="secondary" size="lg">
        Large Button
      </Button>

      <Button variant="danger" isLoading>
        Deleting...
      </Button>
    </>
  );
}
```

**Styling**: Tailwind CSS with hover, focus, and disabled states

---

### Input

Text input component with consistent styling.

**Location**: `src/components/ui/Input.tsx`

**Props**:

```typescript
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}
```

**Attributes**:

- `label`: Optional label above input
- `error`: Error message displays in red below input
- `helperText`: Helper text displays in gray below input
- All standard HTML input attributes supported

**Usage**:

```tsx
import Input from "@/components/ui/Input";

export function MyForm() {
  const [value, setValue] = useState("");

  return (
    <Input
      label="Email Address"
      type="email"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      error={value && !value.includes("@") ? "Invalid email" : ""}
      helperText="We'll never share your email"
    />
  );
}
```

**Styling**: Indigo focus ring, slate background, dark theme

---

### Select

Dropdown select component with options.

**Location**: `src/components/ui/Select.tsx`

**Props**:

```typescript
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: Array<{
    value: string;
    label: string;
  }>;
  placeholder?: string;
  error?: string;
}
```

**Options Format**:

```typescript
const options = [
  { value: "opt1", label: "Option 1" },
  { value: "opt2", label: "Option 2" },
];
```

**Usage**:

```tsx
import Select from "@/components/ui/Select";

export function RoleSelector() {
  const roles = [
    { value: "manager", label: "Manager" },
    { value: "director", label: "Director" },
    { value: "vp", label: "VP" },
  ];

  return (
    <Select
      label="Approver Role"
      options={roles}
      placeholder="Select role..."
    />
  );
}
```

---

### Toggle

Boolean toggle/checkbox component.

**Location**: `src/components/ui/Toggle.tsx`

**Props**:

```typescript
interface ToggleProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  description?: string;
}
```

**Usage**:

```tsx
import Toggle from "@/components/ui/Toggle";

export function Settings() {
  const [showSummary, setShowSummary] = useState(false);

  return (
    <Toggle
      label="Show Summary"
      description="Display workflow summary at end"
      checked={showSummary}
      onChange={(e) => setShowSummary(e.target.checked)}
    />
  );
}
```

---

### Badge

Small label component for status or categorization.

**Location**: `src/components/ui/Badge.tsx`

**Props**:

```typescript
interface BadgeProps {
  variant?: "default" | "success" | "warning" | "error" | "info";
  children: React.ReactNode;
  icon?: React.ReactNode;
}
```

**Variants**:

- `default`: Slate background
- `success`: Emerald background
- `warning`: Amber background
- `error`: Rose background
- `info`: Blue background

**Usage**:

```tsx
import Badge from "@/components/ui/Badge";

export function StatusIndicator() {
  return (
    <>
      <Badge>default</Badge>
      <Badge variant="success">✓ Active</Badge>
      <Badge variant="warning">⚠ Pending</Badge>
      <Badge variant="error">✕ Failed</Badge>
    </>
  );
}
```

---

### KeyValueEditor

Editor for key-value pair arrays.

**Location**: `src/components/ui/KeyValueEditor.tsx`

**Props**:

```typescript
interface KeyValueEditorProps {
  pairs: KeyValuePair[];
  onChange: (pairs: KeyValuePair[]) => void;
  label?: string;
  addButtonLabel?: string;
}

interface KeyValuePair {
  id: string;
  key: string;
  value: string;
}
```

**Features**:

- Add/remove rows dynamically
- Row counter in first column
- Trash icon to delete rows
- Generates UUIDs for new pairs

**Usage**:

```tsx
import KeyValueEditor from "@/components/ui/KeyValueEditor";

export function MetadataForm() {
  const [metadata, setMetadata] = useState<KeyValuePair[]>([
    { id: "uuid-1", key: "department", value: "HR" },
  ]);

  return (
    <KeyValueEditor
      label="Custom Fields"
      pairs={metadata}
      onChange={setMetadata}
      addButtonLabel="Add Field"
    />
  );
}
```

---

## Custom Nodes

All custom nodes use React Flow's `NodeProps` interface and render within the canvas.

### BaseNode

Shared node shell for all custom nodes.

**Location**: `src/components/nodes/BaseNode.tsx`

**Props**:

```typescript
interface BaseNodeProps extends NodeProps<WorkflowNodeData> {
  children?: React.ReactNode;
  showSourceHandle?: boolean;
  showTargetHandle?: boolean;
}
```

**Features**:

- Type-specific color left border
- Type badge with icon
- Node label
- Source/target handles for connections
- Selected ring styling

**Styling**:

- Emerald: Start, Task nodes
- Blue: Approval nodes
- Amber: AutomatedStep nodes
- Violet: Special node types
- Rose: End nodes

**Internal Usage** (via StartNode, TaskNode, etc.):

```tsx
return (
  <BaseNode {...props} showTargetHandle={false}>
    <div className="text-sm text-slate-400">Preview text</div>
  </BaseNode>
);
```

---

### StartNode

Entry point node for workflows.

**Location**: `src/components/nodes/StartNode.tsx`

**Node Data**:

```typescript
interface StartNodeData {
  type: "start";
  label: string;
  metadata: KeyValuePair[];
}
```

**Features**:

- Source handle only (no target)
- Emerald color scheme
- Play icon
- No incoming connections allowed

**Visual**:

```
┌─────────────────┐
│ ▶ START         │
│                 │
│ Start Workflow  │
└────────────┬────┘
             │ (outgoing only)
```

---

### TaskNode

Work item or task in workflow.

**Location**: `src/components/nodes/TaskNode.tsx`

**Node Data**:

```typescript
interface TaskNodeData {
  type: "task";
  label: string;
  description: string;
  assignee: string;
  dueDate: string;
  customFields: KeyValuePair[];
}
```

**Features**:

- Source and target handles
- Blue color scheme
- CheckSquare icon
- Preview shows assignee name
- Supports custom fields

**Visual**:

```
    ▲ (incoming)
    │
┌─────────────────┐
│ ✓ TASK          │
│                 │
│ user@company.co │
└────────────┬────┘
             │ (outgoing)
             ▼
```

---

### ApprovalNode

Decision/approval node in workflow.

**Location**: `src/components/nodes/ApprovalNode.tsx`

**Node Data**:

```typescript
interface ApprovalNodeData {
  type: "approval";
  label: string;
  approverRole: string;
  autoApproveThreshold: number;
}
```

**Features**:

- Source and target handles
- Amber color scheme
- CheckCircle icon
- Preview shows approver role
- Auto-approval threshold (0-100%)

**Simulation Behavior**:

- Randomly approves if threshold met
- Message shows satisfaction score

**Visual**:

```
    ▲ (incoming)
    │
┌──────────────────┐
│ ⊙ APPROVAL       │
│                  │
│ Manager Review   │
└─────────┬────────┘
          │ (outgoing)
          ▼
```

---

### AutomatedStepNode

Automated action in workflow.

**Location**: `src/components/nodes/AutomatedStepNode.tsx`

**Node Data**:

```typescript
interface AutomatedStepNodeData {
  type: "automatedStep";
  label: string;
  actionId: string;
  actionParams: Record<string, string>;
}
```

**Features**:

- Source and target handles
- Violet color scheme
- Zap icon
- Preview shows action ID with ⚙️
- Dynamic parameters based on selected action

**Available Actions** (from API):

- `send_email`: recipient, subject, body
- `generate_doc`: docType, templateId, data
- `notify_slack`: channel, message
- `create_ticket`: title, priority, assignee

**Visual**:

```
    ▲ (incoming)
    │
┌─────────────────┐
│ ⚡ AUTOMATED     │
│                 │
│ ⚙ send_email    │
└────────────┬────┘
             │ (outgoing)
             ▼
```

---

### EndNode

Workflow termination point.

**Location**: `src/components/nodes/EndNode.tsx`

**Node Data**:

```typescript
interface EndNodeData {
  type: "end";
  label: string;
  endMessage: string;
  showSummary: boolean;
}
```

**Features**:

- Target handle only (no source)
- Rose color scheme
- Square icon
- Preview shows end message
- Optional summary display

**Visual**:

```
    ▲ (incoming only)
    │
┌─────────────────┐
│ ■ END           │
│                 │
│ Complete        │
└─────────────────┘
```

---

## Form Components

All form components update the Zustand store in real-time when fields change.

### NodeFormPanel

Router component that displays the correct form based on selected node.

**Location**: `src/components/forms/NodeFormPanel.tsx`

**Features**:

- Right sidebar panel (320px width)
- Slides in/out based on selectedNodeId
- Header with node type and close button
- Routes to appropriate form based on data.type

**Usage** (automatic, integrated in App.tsx):

```tsx
<NodeFormPanel /> // Displays appropriate form when node selected
```

---

### StartNodeForm

Form for editing start node properties.

**Location**: `src/components/forms/StartNodeForm.tsx`

**Fields**:

- `label` (text): Workflow title
- `metadata` (KeyValueEditor): Custom metadata pairs

**Real-time Updates**:

```typescript
onChange={() => updateNode(nodeId, { metadata: newMetadata })}
```

**Example**:

```
┌──────────────────┐
│ Start Node       │
├──────────────────┤
│ Label            │
│ [New Workflow  ] │
│                  │
│ Metadata         │
│ ┌──────────────┐ │
│ │ Key | Value  │ │
│ ├──────────────┤ │
│ │ env │ prod   │ │
│ └──────────────┘ │
│ [+ Add Field]    │
└──────────────────┘
```

---

### TaskNodeForm

Form for editing task node properties.

**Location**: `src/components/forms/TaskNodeForm.tsx`

**Fields**:

- `label` (text, required): Task title (red border if empty)
- `description` (textarea): Task description
- `assignee` (text): Person assigned
- `dueDate` (date): Due date
- `customFields` (KeyValueEditor): Additional fields

**Validation**:

- Label is required (shown with red border if empty)

---

### ApprovalNodeForm

Form for editing approval node properties.

**Location**: `src/components/forms/ApprovalNodeForm.tsx`

**Fields**:

- `label` (text): Node title
- `approverRole` (select): Dropdown with roles
  - Manager
  - HRBP
  - Director
  - VP
  - CEO
- `autoApproveThreshold` (number): 0-100%

**Example**:

```
┌─────────────────┐
│ Approval Node   │
├─────────────────┤
│ Label           │
│ [Manager Rev  ] │
│                 │
│ Approver Role   │
│ [Manager ▼    ] │
│                 │
│ Auto-approve    │
│ [80____________]│ %
└─────────────────┘
```

---

### AutomatedStepNodeForm

Form for editing automated step node properties.

**Location**: `src/components/forms/AutomatedStepNodeForm.tsx`

**Fields**:

- `label` (text): Step title
- `actionId` (select): Action dropdown (populated from API)
- Dynamic parameter inputs: One text input per action param

**Behavior**:

- Fetches automation actions on mount
- Shows loading spinner while fetching
- Action select updates available parameters
- Parameter fields render dynamically

**Example**:

```
┌───────────────────┐
│ Automated Step    │
├───────────────────┤
│ Label             │
│ [Create Account ] │
│                   │
│ Action            │
│ [send_email ▼   ] │
│                   │
│ recipient         │
│ [user@company.com]│
│ subject           │
│ [Welcome!       ] │
│ body              │
│ [Welcome text...] │
└───────────────────┘
```

---

### EndNodeForm

Form for editing end node properties.

**Location**: `src/components/forms/EndNodeForm.tsx`

**Fields**:

- `label` (text): Node title
- `endMessage` (text): Completion message
- `showSummary` (toggle): Display workflow summary

**Example**:

```
┌──────────────────┐
│ End Node         │
├──────────────────┤
│ Label            │
│ [End Workflow  ] │
│                  │
│ End Message      │
│ [Complete!     ] │
│                  │
│ Show Summary     │
│ [●        ] Yes  │
└──────────────────┘
```

---

## Canvas Components

### WorkflowCanvas

Main visual canvas for designing workflows.

**Location**: `src/components/canvas/WorkflowCanvas.tsx`

**Features**:

- React Flow integration
- Dark theme (slate-900 background)
- MiniMap (bottom-right)
- Controls (zoom, fit view)
- Drag-and-drop node creation
- Connection validation
- Keyboard shortcuts (Delete to remove node)

**Interactions**:

- Click node: Select it (highlight in store)
- Drag from node handle: Create edge
- Drop node type from palette: Create new node
- Click canvas: Deselect node
- Delete key: Remove selected node

**Connection Rules**:

- StartNode: Source only (no incoming connections)
- EndNode: Target only (no outgoing connections)
- Others: Both source and target

---

### NodePalette

Left sidebar with draggable node types.

**Location**: `src/components/canvas/NodePalette.tsx`

**Features**:

- 5 draggable node cards
- Icon and description per node type
- Drag-and-drop to canvas creates node

**Node Types**:

1. Start (emerald, play icon)
2. Task (blue, checkmark icon)
3. Approval (amber, circle icon)
4. Automated Step (violet, zap icon)
5. End (rose, square icon)

**Usage**:

1. Drag node type from left panel
2. Drop on canvas
3. New node created with default data
4. Click node to edit properties

---

## Hooks

### useValidation

Validates workflow structure against defined rules.

**Location**: `src/hooks/useValidation.ts`

**Usage**:

```typescript
import { useValidation } from '@/hooks/useValidation'

export function MyComponent() {
  const errors = useValidation()

  return (
    <div>
      {errors.map(error => (
        <div key={error.message} className="text-red-600">
          {error.message}
        </div>
      ))}
    </div>
  )
}
```

**Returns**:

```typescript
interface ValidationError {
  nodeId?: string;
  message: string;
  severity: "error" | "warning";
}
```

**Rules Checked**:

1. Exactly 1 start node
2. Exactly 1 end node
3. Start node has outgoing connections
4. End node has incoming connections
5. No cycles (DFS-based)
6. All nodes reachable from start
7. All task nodes have non-empty labels

---

### useWorkflow

Access workflow store (nodes, edges, actions).

**Location**: `src/store/workflowStore.ts`

**Usage**:

```typescript
import { useWorkflowStore } from '@/store/workflowStore'

export function MyComponent() {
  const { nodes, edges, addNode, updateNode } = useWorkflowStore()

  return (
    <div>
      Nodes: {nodes.length}
      Edges: {edges.length}
    </div>
  )
}
```

**Available Methods**:

```typescript
addNode(node: Node<WorkflowNodeData>)
updateNode(id: string, data: Partial<WorkflowNodeData>)
removeNode(id: string)
setNodes(nodes: Node<WorkflowNodeData>[])
setEdges(edges: Edge[])
setSelectedNodeId(id: string | null)
getSelectedNode(): Node<WorkflowNodeData> | undefined
clearWorkflow()
```

---

## Component Hierarchy

```
App
├── Toolbar
│   ├── Button (Validate)
│   ├── Button (Test)
│   ├── Button (Export)
│   ├── Button (Import)
│   └── Button (Clear)
├── NodePalette
│   └── [Draggable node cards]
├── WorkflowCanvas
│   ├── ReactFlow
│   │   ├── StartNode
│   │   ├── TaskNode
│   │   ├── ApprovalNode
│   │   ├── AutomatedStepNode
│   │   ├── EndNode
│   │   └── [Edges]
│   ├── MiniMap
│   └── Controls
├── NodeFormPanel
│   ├── StartNodeForm
│   ├── TaskNodeForm
│   ├── ApprovalNodeForm
│   ├── AutomatedStepNodeForm
│   └── EndNodeForm
└── SandboxPanel
    └── ExecutionLog
        └── [SimulationSteps]
```

---

See [README_MAIN.md](./README_MAIN.md) for general documentation.
