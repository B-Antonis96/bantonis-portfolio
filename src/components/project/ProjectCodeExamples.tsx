import path from 'node:path';
import { readFile } from 'node:fs/promises';
import { codeToHtml, type BundledLanguage } from 'shiki';

import CodeCopyButton from '@/components/project/CodeCopyButton';
import ResizableCodeViewport from '@/components/project/ResizableCodeViewport';
import type { CodeExample, Project } from '@/data/portfolio';
import { pageContent } from '@/data/site';

//////////////////////////////////
//// PROJECT CODE EXAMPLE TYPES ///
//////////////////////////////////

// Type HighlightedCodeExample: Adds rendered Shiki HTML and metadata to one configured example.
type HighlightedCodeExample = CodeExample & {
  id: string;
  html: string;
  lineCount: number;
};

////////////////////////////////////
//// PROJECT CODE EXAMPLE HELPERS ///
////////////////////////////////////

const CODE_EXAMPLES_ROOT = path.resolve(process.cwd(), 'src/content/code-examples');

// Method resolveSourcePath: Keeps inline code examples scoped to the intended content folder.
function resolveSourcePath(sourcePath: string) {
  const normalizedPath = sourcePath.replace(/^\.\//, '');
  const sourceFilePath = normalizedPath.startsWith('src/content/code-examples/')
    ? path.resolve(process.cwd(), normalizedPath)
    : path.resolve(CODE_EXAMPLES_ROOT, normalizedPath);

  if (!sourceFilePath.startsWith(`${CODE_EXAMPLES_ROOT}${path.sep}`)) {
    throw new Error(`Code example path must be inside src/content/code-examples: ${sourcePath}`);
  }

  return sourceFilePath;
}

// Method getLineCount: Counts visible source lines without adding one for a trailing newline.
function getLineCount(source: string) {
  const sourceWithoutTrailingNewline = source.replace(/\r?\n$/, '');

  if (!sourceWithoutTrailingNewline) {
    return 0;
  }

  return sourceWithoutTrailingNewline.split(/\r\n|\r|\n/).length;
}

// Method getCodeExampleId: Builds a stable DOM id for copy-target lookup.
function getCodeExampleId(projectSlug: string, example: CodeExample, index: number) {
  const stablePart = `${projectSlug}-${index}-${example.fileName}`
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '');

  return `code-example-${stablePart}`;
}

// Method highlightCodeExample: Reads and highlights one configured source file.
async function highlightCodeExample(project: Project, example: CodeExample, index: number) {
  const source = await readFile(resolveSourcePath(example.sourcePath), 'utf8');
  const html = await codeToHtml(source, {
    lang: example.language as BundledLanguage,
    themes: {
      light: 'github-light',
      dark: 'github-dark',
    },
    defaultColor: false,
  });

  return {
    ...example,
    id: getCodeExampleId(project.slug, example, index),
    html,
    lineCount: getLineCount(source),
  } satisfies HighlightedCodeExample;
}

//////////////////////////////////////
//// PROJECT CODE EXAMPLES COMPONENT ///
//////////////////////////////////////

// Component ProjectCodeExamples: Renders full source files inline with build-time syntax highlighting.
export default async function ProjectCodeExamples({ project }: { project: Project }) {
  const examples = project.codeExamples ?? [];

  if (examples.length === 0) {
    return null;
  }

  const highlightedExamples = await Promise.all(
    examples.map((example, index) => highlightCodeExample(project, example, index)),
  );

  return (
    <section className="project-code-examples-section" aria-labelledby={`project-code-examples-${project.slug}`}>
      <div className="project-code-examples-heading">
        <h2 id={`project-code-examples-${project.slug}`} className="portfolio-panel-title panel-title mb-0">
          {pageContent.projectDetail.sectionLabels.codeExamples}
        </h2>
      </div>

      <div className="project-code-example-list">
        {highlightedExamples.map((example) => (
          <article key={example.sourcePath} className="code-example-card">
            <div className="code-example-header">
              <div className="code-example-title-stack">
                <h3 className="code-example-title">{example.title}</h3>
                <p className="code-example-file mb-0">{example.fileName}</p>
              </div>
              <div className="code-example-header-actions">
                <span className="code-example-meta">
                  {example.language}
                  {example.lineCount > 0 ? ` / ${example.lineCount} lines` : ''}
                </span>
                <CodeCopyButton
                  targetId={example.id}
                  label={pageContent.projectDetail.copyCodeLabel}
                  copiedLabel={pageContent.projectDetail.copiedCodeLabel}
                />
              </div>
            </div>

            {example.description ? (
              <p className="code-example-description mb-0">{example.description}</p>
            ) : null}

            <ResizableCodeViewport codeId={example.id}>
              <div
                id={example.id}
                className="code-example-code"
                dangerouslySetInnerHTML={{ __html: example.html }}
              />
            </ResizableCodeViewport>
          </article>
        ))}
      </div>
    </section>
  );
}
