# Engineering learning log

## Phase 1 · Project foundation · `phase-01/project-foundation`

### Package setup · `package.json`

| Decision and why | Principle | Practical example |
| --- | --- | --- |
| Use ES modules because the CLI has no legacy CommonJS requirements. | Match the compiler’s output to the runtime’s module format. | With `"type": "module"`, Node can run `import` statements in `cli.js`. |
| Keep TypeScript in `devDependencies` because users run compiled JavaScript. | Classify dependencies by when they’re needed. | The compiler is a build tool. A YAML parser used by the running CLI belongs in `dependencies`. |
| Use `bin` so users can launch the CLI by name. | Choose the entry point based on how people use the package. | `bin` maps `agentic-assessment` to `./dist/cli.js`. A library can use `main` for imports. |

### TypeScript compiler · `tsconfig.json`

| Decision and why | Principle | Practical example |
| --- | --- | --- |
| Target ES2024 and load Node types for the CLI. | Choose JavaScript syntax and available APIs separately. | `target` controls emitted syntax. `types: ["node"]` gives TypeScript the definition of `process`. |
| Use `NodeNext` so import checks match Node’s ESM rules. | Write imports that the runtime can resolve. | TypeScript checks `./defaults.js` against `defaults.ts`. Node loads the compiled `defaults.js`. |
| Set `rootDir` and `outDir` to match the CLI entry point. | Separate file selection from output layout. | `include` selects `src/cli.ts`. The directory mapping produces `dist/cli.js`. |
| Pair `strict` with `noUncheckedIndexedAccess` to catch missing inputs. | An array index can be absent even when its element type is known. | `process.argv[2] ?? "help"` handles an omitted command. |
| Enable `noEmitOnError` to block output on errors. | Run only after a successful build, since old files may remain. | `npm run build && node dist/cli.js` skips execution if compilation fails. |

### CLI execution · `src/cli.ts`

| Decision and why | Principle | Practical example |
| --- | --- | --- |
| Read the command from `process.argv[2]` to skip the launcher and script. | Separate runtime arguments from user input. | In `node dist/cli.js --version`, the first user argument is `--version`. |
| Start the entry point with `#!/usr/bin/env node` for direct execution. | The shebang selects the interpreter. File permissions control whether the OS can launch the script. | Compare `node dist/cli.js` with `./dist/cli.js` before linking. |
| Read the version from the package itself to avoid duplicate values. | Resolve package metadata relative to the module, independent of the caller’s directory. | Import `../package.json` from the CLI so `--version` works from another project. |
| Use `npm link` to test the command locally before publishing. | A link exposes the compiled file, so source changes still need a build. | Run `npm run build` after edits, then test the linked command from another folder. |
| Send errors to stderr and set a failing exit code. | Give people a clear diagnosis and automation a reliable status. | An unknown command leaves stdout empty and sets `process.exitCode = 1`. |

### Git hygiene · `.gitignore`

| Decision and why | Principle | Practical example |
| --- | --- | --- |
| Track the lockfile so contributors install the same dependency versions. | Commit the inputs needed to reproduce a build. | `npm ci` restores dependencies from `package-lock.json`. |
| Ignore installed and generated files to keep reviews focused. | Check that disposable files can be regenerated. | `git check-ignore -v dist/cli.js` identifies the rule that excludes the build output. |

### Phase review · Commit and merge

| Decision and why | Principle | Practical example |
| --- | --- | --- |
| Test a clean copy of the staged files to catch hidden local dependencies. | Verify what the next contributor will receive. | Export the Git index, then run `npm ci` and `npm run build` in the clean copy. |
| Use a fast-forward merge when the phase branch contains all of `main`. | Integrate the exact commit that passed review. | `git merge --ff-only phase-01/project-foundation` stops if the branches diverge. |
