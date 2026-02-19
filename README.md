# Tercen TypeScript Client

TypeScript client library for the [Tercen](https://www.tercen.com) platform API.

## Installation

```bash
npm install github:tercen/tercen_typescript_client
```

Requires Node.js >= 18.

## Usage

```typescript
import { TercenClient } from '@tercen/tercen-client';
import * as model from '@tercen/tercen-client/model/impl';

const client = new TercenClient('http://127.0.0.1:5400');
const session = await client.userService.connect('admin', 'admin');

// Create a project
const project = new model.Project();
project.name = 'My Project';
project.acl.owner = session.user.name;
const created = await client.projectService.create(project);

// Get a project
const fetched = await client.projectService.get(created.id);

// Update
fetched.name = 'Renamed';
await client.projectService.update(fetched);

// Delete
await client.projectService.delete(fetched.id, fetched.rev);
```

## Available Services

| Service | Description |
|---------|-------------|
| `userService` | User management, authentication, tokens |
| `teamService` | Team CRUD and membership |
| `projectService` | Project CRUD and search |
| `workflowService` | Workflow management |
| `fileService` | File upload and download |
| `taskService` | Task execution and monitoring |
| `tableSchemaService` | Table schema operations |
| `operatorService` | Operator management |
| `documentService` | Document and library queries |
| `folderService` | Folder management |
| `eventService` | Event handling |
| `queryService` | Data queries |
| `activityService` | Activity tracking |

## Development

```bash
# Install dependencies
npm install

# Type check
npm run check

# Build
npm run build

# Run unit tests
npm test

# Run integration tests (requires local Tercen instance)
npm run test:integration

# Run all tests
npm run test:all
```

### Environment Variables

Integration tests can be configured via environment variables:

| Variable | Default | Description |
|----------|---------|-------------|
| `TERCEN_URI` | `http://127.0.0.1:5400` | Tercen instance URL |
| `TERCEN_USERNAME` | `admin` | Username |
| `TERCEN_PASSWORD` | `admin` | Password |

## Code Generation

The model classes (~245) and service clients (~22) are generated from the Tercen API definition using Dart generators in the [sci](https://github.com/tercen/sci) repository:

```bash
cd sci/sci_api
dart run bin/generate_typescript_client.dart
```

## License

Apache-2.0
