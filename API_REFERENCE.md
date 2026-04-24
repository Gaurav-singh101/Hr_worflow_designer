# API Reference

## Overview

The HR Workflow Designer uses a Mock Service Worker (MSW) API for development and testing. This document describes all available endpoints, request/response formats, and error handling.

## Base URL

```
http://localhost:5173/api
```

## Authentication

Currently, no authentication is required. This is suitable for development and internal testing. For production, implement appropriate authentication (JWT, OAuth2, etc.).

---

## Endpoints

### 1. GET /api/automations

Retrieves all available automation actions that can be used in AutomatedStep nodes.

#### Request

```bash
curl -X GET http://localhost:5173/api/automations \
  -H "Content-Type: application/json"
```

#### Response

**Status Code**: `200 OK`

**Body**:

```json
[
  {
    "id": "send_email",
    "label": "Send Email",
    "params": ["recipient", "subject", "body"]
  },
  {
    "id": "generate_doc",
    "label": "Generate Document",
    "params": ["docType", "templateId", "data"]
  },
  {
    "id": "notify_slack",
    "label": "Notify Slack",
    "params": ["channel", "message"]
  },
  {
    "id": "create_ticket",
    "label": "Create Support Ticket",
    "params": ["title", "priority", "assignee"]
  }
]
```

#### Response Schema

```typescript
interface AutomationAction {
  id: string; // Unique identifier for automation
  label: string; // Display name for UI
  params: string[]; // List of required parameters
}
```

#### Use Cases

- Populate automation action dropdown in AutomatedStepNode form
- Validate automation ID when creating/editing automated step nodes
- Display available automations to workflow designers

#### Example Usage (TypeScript)

```typescript
import { fetchAutomations } from "@/api/apiClient";

async function loadAutomations() {
  try {
    const automations = await fetchAutomations();
    // Use automations in form dropdown
    setAvailableAutomations(automations);
  } catch (error) {
    console.error("Failed to load automations:", error);
  }
}
```

---

### 2. POST /api/simulate

Simulates workflow execution and returns step-by-step execution results.

#### Request

```bash
curl -X POST http://localhost:5173/api/simulate \
  -H "Content-Type: application/json" \
  -d '{
    "nodes": [...],
    "edges": [...]
  }'
```

#### Request Body Schema

```typescript
interface SimulateRequest {
  nodes: Node<WorkflowNodeData>[]; // Array of workflow nodes
  edges: Edge[]; // Array of edges connecting nodes
}

// Node structure
interface Node {
  id: string;
  type: "start" | "task" | "approval" | "automatedStep" | "end";
  position: { x: number; y: number };
  data: WorkflowNodeData;
}

// Edge structure
interface Edge {
  id: string;
  source: string; // Source node ID
  target: string; // Target node ID
}

// Union type of all node data
type WorkflowNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedStepNodeData
  | EndNodeData;
```

#### Response

**Status Code**: `200 OK` or `400 Bad Request`

**Success Response (Status 200)**:

```json
{
  "success": true,
  "steps": [
    {
      "nodeId": "node-1",
      "nodeLabel": "Start",
      "nodeType": "start",
      "status": "success",
      "message": "Workflow started",
      "timestamp": "2024-01-15T10:30:00Z"
    },
    {
      "nodeId": "node-2",
      "nodeLabel": "Employee Onboarding",
      "nodeType": "task",
      "status": "success",
      "message": "Task assigned to manager@company.com",
      "timestamp": "2024-01-15T10:30:05Z"
    },
    {
      "nodeId": "node-3",
      "nodeLabel": "Manager Review",
      "nodeType": "approval",
      "status": "success",
      "message": "Auto-approved (satisfaction score: 92%)",
      "timestamp": "2024-01-15T10:30:10Z"
    },
    {
      "nodeId": "node-4",
      "nodeLabel": "Create Account",
      "nodeType": "automatedStep",
      "status": "success",
      "message": "Account created successfully (ID: EMP-2024-001)",
      "timestamp": "2024-01-15T10:30:15Z"
    },
    {
      "nodeId": "node-5",
      "nodeLabel": "End",
      "nodeType": "end",
      "status": "success",
      "message": "Workflow completed successfully",
      "timestamp": "2024-01-15T10:30:20Z"
    }
  ],
  "errors": []
}
```

**Error Response (Status 400)**:

```json
{
  "success": false,
  "steps": [],
  "errors": [
    "Workflow contains cycle: node-2 → node-3 → node-2",
    "Missing end node",
    "Start node not connected"
  ]
}
```

#### Response Schema

```typescript
interface SimulateResult {
  success: boolean; // true if simulation succeeded
  steps: SimulationStep[]; // Execution steps in order
  errors: string[]; // Validation/execution errors
}

interface SimulationStep {
  nodeId: string; // ID of executed node
  nodeLabel: string; // Display name of node
  nodeType: "start" | "task" | "approval" | "automatedStep" | "end";
  status: "success" | "skipped" | "error";
  message: string; // Status message
  timestamp: string; // ISO 8601 timestamp
}
```

#### Validation Rules

The API validates the workflow before simulation:

| Rule         | Description                            | Error                                          |
| ------------ | -------------------------------------- | ---------------------------------------------- |
| Single Start | Exactly 1 start node required          | "Missing start node" or "Multiple start nodes" |
| Single End   | Exactly 1 end node required            | "Missing end node" or "Multiple end nodes"     |
| No Cycles    | No circular dependencies               | "Workflow contains cycle: A → B → A"           |
| Connected    | All nodes must be reachable from start | "Node X unreachable from start"                |
| Valid Edges  | Edges must reference existing nodes    | "Invalid edge: source/target not found"        |

#### Simulation Algorithm

1. **Validation**: Check single start/end, valid edges
2. **Cycle Detection**: DFS from start node, track recursion stack
3. **Topological Sort**: Determine execution order (BFS from start)
4. **Execution**: Process nodes in order
   - Generate status message based on node type
   - Mark unreachable nodes as 'skipped'
   - Collect error messages
5. **Response**: Return SimulateResult with steps and errors

#### Latency

- Typical response time: 600-800ms
- Artificial 600ms delay added for realism
- Processing time: ~50-100ms

#### Use Cases

- Validate workflow structure before saving
- Show step-by-step execution preview
- Debug workflow logic
- Test automation actions
- Export execution report

#### Example Usage (TypeScript)

```typescript
import { simulateWorkflow } from "@/api/apiClient";

async function testWorkflow() {
  try {
    const result = await simulateWorkflow({
      nodes: workflowNodes,
      edges: workflowEdges,
    });

    if (result.success) {
      console.log("Workflow simulation successful");
      result.steps.forEach((step) => {
        console.log(`${step.nodeLabel}: ${step.message}`);
      });
    } else {
      console.error("Simulation errors:", result.errors);
    }
  } catch (error) {
    console.error("Failed to simulate workflow:", error);
  }
}
```

---

## Status Codes

| Code                        | Description        | When Used                         |
| --------------------------- | ------------------ | --------------------------------- |
| `200 OK`                    | Request succeeded  | Successful API call               |
| `400 Bad Request`           | Invalid request    | Malformed JSON, validation errors |
| `404 Not Found`             | Resource not found | Endpoint doesn't exist            |
| `500 Internal Server Error` | Server error       | Unexpected error (rare in mock)   |

---

## Error Handling

### Error Response Format

```json
{
  "success": false,
  "message": "Description of error",
  "details": {
    "field": "error details"
  }
}
```

### Common Errors

#### Invalid JSON

```
Status: 400
Message: "Invalid JSON in request body"
```

#### Missing Nodes

```json
{
  "success": false,
  "errors": ["Missing start node", "Missing end node"]
}
```

#### Workflow Cycle Detected

```json
{
  "success": false,
  "errors": ["Workflow contains cycle: node-2 → node-3 → node-2"]
}
```

#### Unreachable Nodes

```json
{
  "success": false,
  "errors": ["Node 'node-4' unreachable from start node"]
}
```

---

## Request/Response Examples

### Example 1: Simple Linear Workflow

**Request**:

```json
{
  "nodes": [
    {
      "id": "node-1",
      "type": "start",
      "position": { "x": 0, "y": 0 },
      "data": {
        "type": "start",
        "label": "Start",
        "metadata": []
      }
    },
    {
      "id": "node-2",
      "type": "end",
      "position": { "x": 200, "y": 0 },
      "data": {
        "type": "end",
        "label": "End",
        "endMessage": "Done",
        "showSummary": true
      }
    }
  ],
  "edges": [{ "id": "edge-1", "source": "node-1", "target": "node-2" }]
}
```

**Response**:

```json
{
  "success": true,
  "steps": [
    {
      "nodeId": "node-1",
      "nodeLabel": "Start",
      "nodeType": "start",
      "status": "success",
      "message": "Workflow started",
      "timestamp": "2024-01-15T10:30:00.000Z"
    },
    {
      "nodeId": "node-2",
      "nodeLabel": "End",
      "nodeType": "end",
      "status": "success",
      "message": "Workflow completed successfully",
      "timestamp": "2024-01-15T10:30:00.500Z"
    }
  ],
  "errors": []
}
```

### Example 2: Approval Workflow

**Request**:

```json
{
  "nodes": [
    {
      "id": "n1",
      "type": "start",
      "data": { "type": "start", "label": "Start" }
    },
    {
      "id": "n2",
      "type": "task",
      "data": {
        "type": "task",
        "label": "Submit Request",
        "assignee": "user@company.com"
      }
    },
    {
      "id": "n3",
      "type": "approval",
      "data": {
        "type": "approval",
        "label": "Manager Approval",
        "approverRole": "Manager",
        "autoApproveThreshold": 75
      }
    },
    { "id": "n4", "type": "end", "data": { "type": "end", "label": "End" } }
  ],
  "edges": [
    { "id": "e1", "source": "n1", "target": "n2" },
    { "id": "e2", "source": "n2", "target": "n3" },
    { "id": "e3", "source": "n3", "target": "n4" }
  ]
}
```

**Response**:

```json
{
  "success": true,
  "steps": [
    {
      "nodeId": "n1",
      "nodeLabel": "Start",
      "nodeType": "start",
      "status": "success",
      "message": "Workflow started"
    },
    {
      "nodeId": "n2",
      "nodeLabel": "Submit Request",
      "nodeType": "task",
      "status": "success",
      "message": "Task assigned to user@company.com"
    },
    {
      "nodeId": "n3",
      "nodeLabel": "Manager Approval",
      "nodeType": "approval",
      "status": "success",
      "message": "Auto-approved (satisfaction score: 82%)"
    },
    {
      "nodeId": "n4",
      "nodeLabel": "End",
      "nodeType": "end",
      "status": "success",
      "message": "Workflow completed successfully"
    }
  ],
  "errors": []
}
```

---

## Data Types

### AutomationAction

```typescript
interface AutomationAction {
  id: string; // Unique identifier
  label: string; // Display name
  params: string[]; // Required parameters
}
```

### SimulationStep

```typescript
interface SimulationStep {
  nodeId: string; // Node identifier
  nodeLabel: string; // Node display name
  nodeType: NodeType; // Type of node
  status: "success" | "skipped" | "error";
  message: string; // Status message
  timestamp: string; // ISO 8601 timestamp
}
```

### WorkflowNodeData (Union Type)

```typescript
type WorkflowNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedStepNodeData
  | EndNodeData;

interface StartNodeData {
  type: "start";
  label: string;
  metadata: KeyValuePair[];
}

interface TaskNodeData {
  type: "task";
  label: string;
  description: string;
  assignee: string;
  dueDate: string;
  customFields: KeyValuePair[];
}

interface ApprovalNodeData {
  type: "approval";
  label: string;
  approverRole: string;
  autoApproveThreshold: number;
}

interface AutomatedStepNodeData {
  type: "automatedStep";
  label: string;
  actionId: string;
  actionParams: Record<string, string>;
}

interface EndNodeData {
  type: "end";
  label: string;
  endMessage: string;
  showSummary: boolean;
}

interface KeyValuePair {
  id: string;
  key: string;
  value: string;
}
```

---

## Rate Limiting

Currently, no rate limiting is implemented. Production deployment should include:

- **Requests per minute**: 1000 per IP
- **Burst limit**: 100 concurrent requests
- **Retry-After**: 60 seconds on limit exceeded

---

## Webhooks (Future)

Planned webhook support for external integrations:

```
POST /api/webhooks/register
POST /api/webhooks/unregister
GET /api/webhooks
```

Topics:

- `workflow.created`
- `workflow.executed`
- `workflow.failed`
- `node.executed`

---

## SDK / Client Libraries

### TypeScript/JavaScript

See [src/api/apiClient.ts](./src/api/apiClient.ts):

```typescript
import { fetchAutomations, simulateWorkflow } from "@/api/apiClient";

// Get automations
const automations = await fetchAutomations();

// Simulate workflow
const result = await simulateWorkflow({ nodes, edges });
```

### Other Languages

Planned SDKs:

- Python
- Java
- C#/.NET
- Go

---

## Changelog

### v1.0.0 (2024-01-15)

- Initial API release
- GET /api/automations endpoint
- POST /api/simulate endpoint with cycle detection and topological sort
- Mock Service Worker implementation

### v1.1.0 (Planned)

- Authentication & authorization
- Rate limiting
- Webhook support
- Advanced filtering on automations
- Execution history API

---

See [README_MAIN.md](./README_MAIN.md) for general documentation.
