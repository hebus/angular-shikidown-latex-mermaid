import { Component, signal } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import {
  MarkdownComponent,
  provideMarkdown,
  MermaidDirective,
} from 'shikidown';
import markdownItKatex from '@vscode/markdown-it-katex';

@Component({
  selector: 'app-root',
  imports: [MarkdownComponent, MermaidDirective],
  template: `
    <shikidown mermaid [content]="markdownString"/>
  `,
})
export class App {
  name = 'Angular';
  counter = signal(0);

  markdownString = `
# Shikidown Examples
How to use <mark>Shikidown</mark> with LaTeX and mermaid graphs

## Code highlight
\`\`\`typescript
import \{ MarkdownComponent, MermaidDirective \} from 'shikidown';

@Component({
  selector: 'app-docs',
  imports: [MarkdownComponent, MermaidDirective],
  template: \`<shikidown mermaid [content]="markdown" />\`,
})
export class DocsComponent {
  readonly markdown = '...';
}
\`\`\`

## LaTeX

### inline formulas
$\\sqrt{3x-1}+(1+x)^2$"

$E = mc^2$

### block formula
$$
a^2 + b^2 = c^2
$$

## Mermaid diagram
\`\`\`mermaid
graph LR
A --- B
B-->C[fa:fa-ban forbidden]
B-->D(fa:fa-spinner);
\`\`\`
  `;
}

bootstrapApplication(App, {
  providers: [provideMarkdown({ plugins: [markdownItKatex] })],
});
