# Contributing Guide

Guidelines for contributing to the HR Workflow Designer project.

---

## Code of Conduct

Be respectful, inclusive, and professional. We aim to create a welcoming community for all contributors.

---

## Getting Started

### Fork and Clone

```bash
# Fork on GitHub
# Clone your fork
git clone https://github.com/YOUR_USERNAME/hr-workflow-designer.git
cd hr-workflow-designer

# Add upstream remote
git remote add upstream https://github.com/ORIGINAL_OWNER/hr-workflow-designer.git
```

### Create Feature Branch

```bash
# Update from upstream
git fetch upstream
git rebase upstream/main

# Create feature branch
git checkout -b feature/your-feature-name
```

### Make Changes and Test

```bash
# Start dev server
npm run dev

# Make changes and test manually
# Verify no TypeScript errors
npm run type-check

# Build to verify
npm run build
```

### Commit and Push

```bash
# Commit with clear message
git commit -m "feat: add awesome feature"

# Push to your fork
git push origin feature/your-feature-name
```

### Create Pull Request

1. Go to GitHub
2. Click "Compare & pull request"
3. Fill in PR template
4. Request reviewers
5. Wait for approval

---

## Pull Request Guidelines

### PR Title Format

Use conventional commits:

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation
- `style:` - Code style (formatting)
- `refactor:` - Code refactoring
- `perf:` - Performance improvement
- `test:` - Test changes
- `chore:` - Build/dependency changes

**Examples**:

```
feat: add new approval node type
fix: resolve store subscription memory leak
docs: update API reference with new endpoint
refactor: extract workflow validation to hook
```

### PR Description

Include:

```markdown
## Description

Brief explanation of changes

## Motivation

Why these changes were needed

## Changes

- Change 1
- Change 2
- Change 3

## Testing

How the changes were tested

## Screenshots (if UI changes)

Before/after screenshots

## Checklist

- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] No breaking changes
- [ ] Code follows style guide
```

---

## Code Style

### TypeScript

**Type Definitions**:

```typescript
// ✓ Good - explicit types
interface UserNode {
  id: string;
  name: string;
  role: "user" | "admin";
}

// ✗ Bad - implicit types
const user = { id: 1, name: "John" };
```

**Variable Declarations**:

```typescript
// ✓ Good - const for immutability
const MAX_RETRIES = 3;
const config = { timeout: 5000 };

// ✗ Bad - var is deprecated
var count = 0;
let mutable = "value";
```

**Function Signatures**:

```typescript
// ✓ Good - explicit parameters and return type
function calculateTotal(items: Item[]): number {
  return items.reduce((sum, item) => sum + item.price, 0);
}

// ✗ Bad - implicit types
function calculateTotal(items) {
  return items.reduce((sum, item) => sum + item.price, 0);
}
```

**Error Handling**:

```typescript
// ✓ Good - proper error handling
async function fetchData() {
  try {
    const response = await fetch("/api/data");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Fetch failed:", error);
    throw error;
  }
}

// ✗ Bad - no error handling
async function fetchData() {
  return fetch("/api/data").then((r) => r.json());
}
```

---

### React Components

**Functional Components**:

```typescript
// ✓ Good - clear prop interface
interface ButtonProps {
  label: string
  onClick: () => void
  variant?: 'primary' | 'secondary'
}

export default function Button({ label, onClick, variant = 'primary' }: ButtonProps) {
  return (
    <button onClick={onClick} className={`btn-${variant}`}>
      {label}
    </button>
  )
}

// ✗ Bad - no prop interface
export default function Button(props) {
  return <button onClick={props.onClick}>{props.label}</button>
}
```

**Hooks**:

```typescript
// ✓ Good - custom hook with clear dependencies
function useNodeValidation(nodeId: string) {
  const node = useWorkflowStore((s) => s.nodes.find((n) => n.id === nodeId));
  const [errors, setErrors] = useState<ValidationError[]>([]);

  useEffect(() => {
    if (node) {
      const newErrors = validateNode(node);
      setErrors(newErrors);
    }
  }, [node.id, node.data]); // Specific dependencies

  return errors;
}

// ✗ Bad - missing dependencies
useEffect(() => {
  const errors = validateNode(node);
  setErrors(errors);
}, []); // Missing node dependency
```

**Event Handlers**:

```typescript
// ✓ Good - descriptive handler names
const handleNodeClick = (nodeId: string) => {
  selectNode(nodeId);
};

const handleEdgeDelete = (edgeId: string) => {
  removeEdge(edgeId);
};

// ✗ Bad - vague handler names
const onClick = (id) => {
  selectNode(id);
};
const onDelete = (id) => {
  removeEdge(id);
};
```

---

### Naming Conventions

**Files**:

```
Components:    MyComponent.tsx      (PascalCase)
Hooks:         useMyHook.ts         (camelCase with 'use' prefix)
Utils:         myUtil.ts            (camelCase)
Types:         workflow.ts          (lowercase, descriptive)
```

**Variables and Functions**:

```typescript
// ✓ Good - clear, descriptive names
const MAX_WORKFLOW_NODES = 100;
const isWorkflowValid = checkValidation(workflow);
function calculateExecutionTime() {}

// ✗ Bad - vague or unclear
const MAX = 100;
const valid = check(w);
function calc() {}
```

**Constants**:

```typescript
// ✓ Good - SCREAMING_SNAKE_CASE
const DEFAULT_TIMEOUT = 5000;
const API_BASE_URL = "http://localhost:5173";

// ✗ Bad - lowercase
const default_timeout = 5000;
const apiBaseUrl = "http://localhost:5173";
```

---

### Tailwind CSS

**Class Organization**:

```typescript
// ✓ Good - organized by utility type
<div className="flex items-center gap-4 p-4 rounded-lg bg-slate-800 border border-slate-700 text-slate-200">
  Content
</div>

// ✗ Bad - random order
<div className="p-4 bg-slate-800 flex gap-4 rounded-lg border text-slate-200 items-center border-slate-700">
  Content
</div>
```

**Responsive Design**:

```typescript
// ✓ Good - mobile-first
<div className="w-full md:w-1/2 lg:w-1/3 p-4 md:p-6">
  Content
</div>

// ✗ Bad - no responsive design
<div className="w-1/3 p-4">
  Content
</div>
```

**Dark Theme**:

```typescript
// ✓ Good - dark theme colors
<div className="bg-slate-900 text-slate-200 border-slate-700">
  Content
</div>

// ✗ Bad - light theme in dark context
<div className="bg-white text-black">
  Content
</div>
```

---

## Testing

### What to Test

1. **Components**: Props, rendering, user interactions
2. **Store**: Actions, state updates, side effects
3. **Hooks**: Return values, state management
4. **Utils**: Pure functions, edge cases

### Testing Patterns

```typescript
// ✓ Good - clear test cases
describe('Button component', () => {
  it('should render button with label', () => {
    render(<Button label="Click me" onClick={() => {}} />)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })

  it('should call onClick when clicked', () => {
    const onClick = jest.fn()
    render(<Button label="Click" onClick={onClick} />)
    fireEvent.click(screen.getByText('Click'))
    expect(onClick).toHaveBeenCalled()
  })
})

// ✗ Bad - vague test names
it('works', () => { ... })
it('test', () => { ... })
```

---

## Documentation

### Comments

Use comments for "why", not "what":

```typescript
// ✓ Good - explains why
// Use DFS for cycle detection instead of BFS for early termination
function detectCycle(graph: Graph): boolean {
  // Implementation
}

// ✗ Bad - states obvious
// Check if graph has cycle
function detectCycle(graph: Graph): boolean {
  // Implementation
}
```

### JSDoc Comments

Document public APIs:

```typescript
/**
 * Simulates workflow execution step-by-step
 * @param nodes - Array of workflow nodes
 * @param edges - Array of connections between nodes
 * @returns Promise resolving to simulation results
 * @throws Error if workflow validation fails
 */
export async function simulateWorkflow(
  nodes: Node[],
  edges: Edge[],
): Promise<SimulateResult> {
  // Implementation
}
```

### README Updates

Update `README.md` or relevant doc when adding features:

````markdown
## New Feature Name

Brief description of feature

### Usage

```typescript
// Example code
```
````

### API

- `function()` - Description

````

---

## Performance Considerations

### Bundle Size

Keep dependencies minimal:

```typescript
// ✓ Good - specific import
import { Button } from '@/components/ui'

// ✗ Bad - imports entire directory
import * as UI from '@/components/ui'
````

### Component Optimization

```typescript
// ✓ Good - memoized expensive component
const ExpensiveNode = React.memo(function Node(props: NodeProps) {
  return <div>Content</div>
})

// ✗ Bad - re-renders on parent update
export default function Node(props: NodeProps) {
  return <div>Content</div>
}
```

### State Management

```typescript
// ✓ Good - precise subscription
const nodes = useWorkflowStore((s) => s.nodes);

// ✗ Bad - subscribes to entire store
const store = useWorkflowStore();
```

---

## Git Workflow

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Example**:

```
feat(nodes): add custom node type

Allow users to create custom workflow nodes with configurable properties.
Add CustomNode component and corresponding form.

Closes #123
```

**Types**:

- `feat`: Feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code style
- `refactor`: Refactoring
- `perf`: Performance
- `test`: Tests
- `chore`: Maintenance

### Keeping Fork Updated

```bash
# Fetch upstream changes
git fetch upstream

# Rebase on latest main
git rebase upstream/main

# Force push to your fork
git push -f origin your-branch
```

---

## Code Review

### What Reviewers Look For

- ✓ Code follows style guide
- ✓ Tests cover new code
- ✓ Documentation updated
- ✓ No breaking changes
- ✓ Performance acceptable
- ✓ Security implications considered
- ✓ Clear variable/function names
- ✓ Proper error handling

### Responding to Feedback

1. Thank reviewer for feedback
2. Discuss disagreements respectfully
3. Make changes promptly
4. Request re-review
5. Continue dialog until approved

---

## Versioning

Follow [Semantic Versioning](https://semver.org/):

- **MAJOR**: Breaking changes (X.0.0)
- **MINOR**: New features, backward compatible (1.Y.0)
- **PATCH**: Bug fixes, backward compatible (1.0.Z)

**Examples**:

```
v1.0.0 → v2.0.0 (breaking change)
v1.0.0 → v1.1.0 (new feature)
v1.0.0 → v1.0.1 (bug fix)
```

---

## Contributor License Agreement

By contributing, you agree that:

- Your contributions are your own work
- You grant the project a perpetual license
- Your contributions comply with applicable laws
- You waive any moral rights claims

---

## Recognition

Contributors are recognized in:

- `CONTRIBUTORS.md` file
- Release notes
- Project maintainers' gratitude

---

## Questions?

- Check existing issues
- Review documentation
- Ask in discussions
- Contact maintainers

---

Thank you for contributing! 🎉

See [DEVELOPMENT.md](./DEVELOPMENT.md) for development setup.
