# Code examples

Place full source files for portfolio project code examples in this folder.

Reference them from `src/data/portfolio.ts` with a `sourcePath` relative to this directory, for example:

```ts
codeExamples: [
  {
    title: 'Backup script',
    description: 'Full source file shown inline on the project detail page.',
    fileName: 'backup_runner.py',
    language: 'py',
    sourcePath: 'homelab/backup_runner.py',
  },
]
```
