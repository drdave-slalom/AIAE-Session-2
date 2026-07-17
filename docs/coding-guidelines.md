# Coding Guidelines

## Formatting

- **Indentation**: Use spaces, never tabs. 2 spaces per indent level for JavaScript/JSX.
- **Line length**: Keep lines under 100 characters where practical.
- **Semicolons**: Always end statements with a semicolon.
- **Quotes**: Use single quotes for strings in JavaScript; double quotes in JSX attributes.
- **Trailing commas**: Use trailing commas in multi-line arrays, objects, and parameter lists.
- **Blank lines**: Use a single blank line to separate logical blocks within a function; two blank lines between top-level declarations.

## Alignment

- Align consecutive variable assignments and object properties when they appear in the same logical block, to improve scannability:
  ```js
  const firstName = 'Ada';
  const lastName  = 'Lovelace';
  const age       = 36;
  ```

## Comments

- Keep comments concise and purposeful — explain *why*, not *what*.
- Do not restate what the code already makes obvious.
- **Never leave commented-out code in the codebase.** Delete unused code; version control preserves history.
- Use `// TODO:` or `// FIXME:` tags for known issues, and resolve them promptly.

## Readability

- Write code for humans first. Prefer clarity over cleverness.
- Use descriptive, intention-revealing names for variables, functions, and components. Avoid abbreviations unless they are universally understood (e.g., `id`, `url`).
- Prefer explicit over implicit — avoid magic numbers and strings; extract them as named constants.
- Keep functions small and focused on a single responsibility.

## DRY Principle

- Do not repeat yourself. If the same logic appears in more than one place, extract it into a shared function, hook, or utility.
- Apply the same principle to JSX — extract repeated markup into reusable components.

## Imports

Organize imports in the following order, separated by a blank line between each group:

1. Node built-ins (e.g., `path`, `fs`)
2. Third-party packages (e.g., `react`, `express`, `@mui/material`)
3. Internal project modules (absolute or relative paths)

Within each group, sort imports alphabetically. Example:

```js
import path from 'path';

import express from 'express';
import { Button, Stack } from '@mui/material';

import { formatDate } from '../utils/date';
import TodoList from './TodoList';
```

## Linting

- ESLint is required. All code must pass linting with zero errors before being committed.
- Do not disable ESLint rules inline (`// eslint-disable`) unless there is a well-documented reason.
- Configure rules in the project-level ESLint config; do not override them per-file.

## General Best Practices

- **Single Responsibility**: Each function, module, and component should do one thing well.
- **Immutability**: Prefer immutable data patterns; avoid mutating function arguments or shared state directly.
- **Error handling**: Handle errors at the boundary closest to where they can be meaningfully addressed. Do not swallow errors silently.
- **Consistent naming conventions**:
  - Variables and functions: `camelCase`
  - React components: `PascalCase`
  - Constants: `UPPER_SNAKE_CASE`
  - File names: `camelCase` for utilities, `PascalCase` for React component files
- **Avoid deep nesting**: Prefer early returns and guard clauses over deeply nested conditionals.
