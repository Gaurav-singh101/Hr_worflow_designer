# Documentation Index

Complete guide to all documentation files in the HR Workflow Designer project.

---

## Quick Links

### First Time Here?

Start with these files in order:

1. **[README.md](./README.md)** - Project overview and quick start (5 min read)
2. **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** - Installation and environment setup (10 min)
3. **[README_MAIN.md](./README_MAIN.md)** - Comprehensive project guide (30 min)

### I Want to...

**Use the Application**

- [README.md](./README.md) - Quick start guide
- [SETUP_GUIDE.md](./SETUP_GUIDE.md) - Installation steps
- [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) - Fix issues

**Integrate with API**

- [API_REFERENCE.md](./API_REFERENCE.md) - Endpoints and usage
- [README_MAIN.md](./README_MAIN.md#api-specification) - API overview

**Build a Workflow**

- [README_MAIN.md](./README_MAIN.md#workflow-builder) - How workflows work
- [COMPONENT_GUIDE.md](./COMPONENT_GUIDE.md#custom-nodes) - Node types

**Extend the Application**

- [DEVELOPMENT.md](./DEVELOPMENT.md) - Development setup
- [COMPONENT_GUIDE.md](./COMPONENT_GUIDE.md) - Component reference
- [CONTRIBUTING.md](./CONTRIBUTING.md) - Contribution guidelines

**Report Issues**

- [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) - Common issues
- [CONTRIBUTING.md](./CONTRIBUTING.md#questions) - Get help

---

## Documentation Structure

### Overview & Setup

| File                                           | Purpose                           | Read Time | For            |
| ---------------------------------------------- | --------------------------------- | --------- | -------------- |
| [README.md](./README.md)                       | Quick start and features          | 5 min     | Everyone       |
| [SETUP_GUIDE.md](./SETUP_GUIDE.md)             | Installation & environment setup  | 10 min    | New users      |
| [README_MAIN.md](./README_MAIN.md)             | Comprehensive project guide       | 30 min    | All developers |
| [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) | Folder structure & file reference | 15 min    | Developers     |

### Development

| File                                       | Purpose                      | Read Time | For              |
| ------------------------------------------ | ---------------------------- | --------- | ---------------- |
| [DEVELOPMENT.md](./DEVELOPMENT.md)         | Development setup & workflow | 20 min    | Developers       |
| [COMPONENT_GUIDE.md](./COMPONENT_GUIDE.md) | All UI & custom components   | 30 min    | Frontend devs    |
| [API_REFERENCE.md](./API_REFERENCE.md)     | Mock API endpoints           | 15 min    | Backend/API devs |

### Contribution & Support

| File                                       | Purpose               | Read Time | For          |
| ------------------------------------------ | --------------------- | --------- | ------------ |
| [CONTRIBUTING.md](./CONTRIBUTING.md)       | How to contribute     | 10 min    | Contributors |
| [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) | Common issues & fixes | As needed | Anyone stuck |

---

## File Descriptions

### README.md

**Purpose**: Quick introduction and getting started

**Sections**:

- Features overview
- Tech stack
- Quick start in 3 steps
- Project structure
- Available scripts
- Links to other docs

**Best For**: First introduction to project

---

### SETUP_GUIDE.md

**Purpose**: Complete installation and environment setup

**Sections**:

- System requirements
- Step-by-step installation
- Development server
- Production build
- Configuration files
- Dependency management
- IDE setup
- Environment variables
- Docker setup (optional)
- CI/CD setup (optional)
- Troubleshooting

**Best For**: Setting up new development environment

---

### README_MAIN.md

**Purpose**: Comprehensive project documentation

**Sections**:

- Architecture overview (3-layer design)
- Key concepts
- Design decisions
- File descriptions (by directory)
- Workflow system explanation
- Validation rules
- Simulation algorithm
- API specification
- Common patterns
- Troubleshooting tips
- Future enhancements
- License & citation

**Best For**: Understanding overall project architecture

---

### PROJECT_STRUCTURE.md

**Purpose**: Detailed file structure reference

**Sections**:

- Complete directory tree
- Folder descriptions
- File-by-file breakdown
- Component hierarchies
- Import relationships
- Dependencies

**Best For**: Navigating codebase and understanding files

---

### COMPONENT_GUIDE.md

**Purpose**: Reference for all UI components, nodes, and forms

**Sections**:

- UI Components (Button, Input, Select, Toggle, Badge, KeyValueEditor)
- Custom Nodes (Start, Task, Approval, AutomatedStep, End)
- Form Components (All node forms)
- Canvas Components
- Custom Hooks
- Component hierarchy

**Each component includes**:

- Props interface
- Features
- Usage examples
- Styling details
- Interaction patterns

**Best For**: Building UI, adding components

---

### DEVELOPMENT.md

**Purpose**: Development setup and contributing guidelines

**Sections**:

- Getting started
- Development workflow
- Architecture overview
- Data flow
- Adding new features:
  - New node types
  - UI components
  - API endpoints
- Styling guidelines
- Testing
- Performance optimization
- Debugging tips
- Common issues
- Code style guide
- Resources

**Best For**: Developers extending the project

---

### API_REFERENCE.md

**Purpose**: Complete API specification

**Sections**:

- Base URL and authentication
- Endpoints (with examples):
  - GET /api/automations
  - POST /api/simulate
- Request/response formats
- Status codes
- Error handling
- Data types
- Rate limiting
- SDKs
- Changelog

**Each endpoint includes**:

- Full request/response examples
- Schema definitions
- Use cases
- Code examples

**Best For**: API integration, backend work

---

### TROUBLESHOOTING.md

**Purpose**: Common issues and solutions

**Sections**:

- Installation & setup issues
- Development server issues
- TypeScript & build issues
- State management issues
- React Flow / Canvas issues
- API & simulation issues
- Browser & display issues
- Performance issues
- Git & version control issues

**Each issue includes**:

- Symptoms
- Root cause
- Step-by-step solutions

**Best For**: Debugging and fixing errors

---

### CONTRIBUTING.md

**Purpose**: Guidelines for contributors

**Sections**:

- Code of conduct
- Getting started
- PR guidelines
- Code style (TypeScript, React, Tailwind)
- Naming conventions
- Testing patterns
- Documentation standards
- Performance considerations
- Git workflow
- Code review process
- Versioning
- CLA
- Recognition

**Best For**: Contributing to project

---

## Topic Guide

### By Technical Topic

**State Management**

- [README_MAIN.md - State Layer](./README_MAIN.md#state-layer)
- [DEVELOPMENT.md - State Management](./DEVELOPMENT.md#state-management)
- [COMPONENT_GUIDE.md - useWorkflow hook](./COMPONENT_GUIDE.md#useworkflow)

**Components**

- [COMPONENT_GUIDE.md](./COMPONENT_GUIDE.md)
- [PROJECT_STRUCTURE.md - Components section](./PROJECT_STRUCTURE.md#srccomponents)
- [DEVELOPMENT.md - Adding UI Components](./DEVELOPMENT.md#adding-a-new-ui-component)

**Workflows & Nodes**

- [README_MAIN.md - Workflow System](./README_MAIN.md#workflow-system)
- [COMPONENT_GUIDE.md - Custom Nodes](./COMPONENT_GUIDE.md#custom-nodes)
- [DEVELOPMENT.md - Adding Node Types](./DEVELOPMENT.md#adding-a-new-node-type)

**API & Simulation**

- [API_REFERENCE.md](./API_REFERENCE.md)
- [README_MAIN.md - Simulation Algorithm](./README_MAIN.md#simulation-algorithm)
- [DEVELOPMENT.md - Adding API Endpoints](./DEVELOPMENT.md#adding-api-endpoints)

**Styling**

- [DEVELOPMENT.md - Styling Guidelines](./DEVELOPMENT.md#styling-guidelines)
- [CONTRIBUTING.md - Tailwind CSS](./CONTRIBUTING.md#tailwind-css)

**Testing**

- [DEVELOPMENT.md - Testing](./DEVELOPMENT.md#testing)
- [CONTRIBUTING.md - Testing](./CONTRIBUTING.md#testing)

**Performance**

- [DEVELOPMENT.md - Performance Optimization](./DEVELOPMENT.md#performance-optimization)
- [CONTRIBUTING.md - Performance Considerations](./CONTRIBUTING.md#performance-considerations)
- [TROUBLESHOOTING.md - Performance Issues](./TROUBLESHOOTING.md#performance)

---

## By Experience Level

### Beginner

Start here to learn the basics:

1. [README.md](./README.md) - Overview
2. [SETUP_GUIDE.md](./SETUP_GUIDE.md) - Get it running
3. [README_MAIN.md](./README_MAIN.md) - Understand the system
4. [COMPONENT_GUIDE.md](./COMPONENT_GUIDE.md) - Learn components

### Intermediate

Ready to extend the project:

1. [DEVELOPMENT.md](./DEVELOPMENT.md) - Development workflow
2. [COMPONENT_GUIDE.md](./COMPONENT_GUIDE.md) - Component reference
3. [API_REFERENCE.md](./API_REFERENCE.md) - API details
4. [CONTRIBUTING.md](./CONTRIBUTING.md) - Code standards

### Advanced

Contributing and maintaining:

1. [CONTRIBUTING.md](./CONTRIBUTING.md) - Full guidelines
2. [DEVELOPMENT.md](./DEVELOPMENT.md) - Advanced patterns
3. [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) - Detailed architecture
4. [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) - Debugging strategies

---

## Search Index

### Common Questions

**Q: How do I get started?**
A: See [README.md](./README.md) and [SETUP_GUIDE.md](./SETUP_GUIDE.md)

**Q: How do I create a new node type?**
A: See [DEVELOPMENT.md - Adding a New Node Type](./DEVELOPMENT.md#adding-a-new-node-type)

**Q: What's the API specification?**
A: See [API_REFERENCE.md](./API_REFERENCE.md)

**Q: How do I deploy to production?**
A: See [SETUP_GUIDE.md - Building for Production](./SETUP_GUIDE.md#building-for-production)

**Q: Something is broken, how do I fix it?**
A: See [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)

**Q: How do I contribute?**
A: See [CONTRIBUTING.md](./CONTRIBUTING.md)

**Q: Where's the code for X component?**
A: See [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)

**Q: How does the simulation work?**
A: See [README_MAIN.md - Simulation Algorithm](./README_MAIN.md#simulation-algorithm)

**Q: What are the validation rules?**
A: See [README_MAIN.md - Validation Rules](./README_MAIN.md#validation-rules)

**Q: What's the project architecture?**
A: See [README_MAIN.md - Architecture](./README_MAIN.md#architecture) and [DEVELOPMENT.md - Architecture Overview](./DEVELOPMENT.md#architecture-overview)

---

## Reading Paths

### Path 1: Quick Start (30 min)

Fastest way to get up and running

1. [README.md](./README.md) (5 min)
2. [SETUP_GUIDE.md - Installation Steps](./SETUP_GUIDE.md#installation-steps) (10 min)
3. [README.md - Available Scripts](./README.md#available-scripts) (5 min)
4. Run `npm run dev` and start exploring!

### Path 2: Full Understanding (2 hours)

Complete overview for new developers

1. [README.md](./README.md) (5 min)
2. [SETUP_GUIDE.md](./SETUP_GUIDE.md) (10 min)
3. [README_MAIN.md](./README_MAIN.md) (30 min)
4. [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) (15 min)
5. [COMPONENT_GUIDE.md](./COMPONENT_GUIDE.md) (30 min)
6. [DEVELOPMENT.md - Architecture Overview](./DEVELOPMENT.md#architecture-overview) (20 min)

### Path 3: Contributing (3 hours)

Ready to submit PRs

1. [DEVELOPMENT.md](./DEVELOPMENT.md) (30 min)
2. [COMPONENT_GUIDE.md](./COMPONENT_GUIDE.md) (30 min)
3. [CONTRIBUTING.md](./CONTRIBUTING.md) (30 min)
4. Pick an issue and submit a PR!

### Path 4: Troubleshooting (As needed)

Something doesn't work

1. [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) (5-30 min depending on issue)
2. If not found, check [DEVELOPMENT.md - Debugging](./DEVELOPMENT.md#debugging)

---

## Document Maintenance

### Last Updated

All documentation updated on: 2024-01-15

### How to Update

1. Make changes to markdown files
2. Commit with message: `docs: update [filename]`
3. Include in PR
4. Update "Last Updated" date

### Reporting Issues

- Found error in docs? Create GitHub issue
- Suggestion for improvement? Start discussion
- Have better example? Submit PR

---

## Navigation Tips

### Using Markdown Links

All documentation links are markdown format - click to navigate:

- **[Link](./path/to/file.md)** - Relative links work in markdown
- **#section-heading** - Jump to section with anchor links
- **[Link](./path/to/file.md#section)** - Link to specific section

### Keyboard Shortcuts

- **Ctrl+F** - Search within page (browser)
- **Ctrl+K** - Command palette (VS Code)

### IDE Integration

If reading in VS Code:

- **Ctrl+Click** - Follow markdown links
- **Cmd+K Cmd+O** - Open markdown preview
- **Breadcrumb trail** - Shows current location

---

## External Resources

### Official Documentation

- [React](https://react.dev)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [Zustand](https://github.com/pmndrs/zustand)
- [React Flow](https://reactflow.dev)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Vite](https://vitejs.dev)

### Community

- Stack Overflow - tag `react`, `typescript`
- GitHub Discussions
- Reddit: r/reactjs
- Discord communities

---

## Feedback

Have suggestions for documentation? Open an issue or discussion!

---

Start with **[README.md](./README.md)** to begin! 🚀
