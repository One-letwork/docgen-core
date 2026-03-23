// DocGen-Core - Markdown Generator
// Generate clean markdown documentation

export interface DocSection {
  title: string;
  content: string;
  subsections?: DocSection[];
}

export class MarkdownGenerator {
  private toc: string[] = [];
  private content: string[] = [];
  private level: number = 1;

  addHeading(text: string, level: number = 1): this {
    this.content.push(`${'#'.repeat(level)} ${text}\n`);
    if (level <= 2) {
      this.toc.push(`${'  '.repeat(level - 1)}- ${text}`);
    }
    return this;
  }

  addParagraph(text: string): this {
    this.content.push(`${text}\n`);
    return this;
  }

  addCodeBlock(code: string, language: string = 'typescript'): this {
    this.content.push(`\`\`\`${language}\n${code}\n\`\`\`\n`);
    return this;
  }

  addList(items: string[]): this {
    items.forEach(item => {
      this.content.push(`- ${item}`);
    });
    this.content.push('');
    return this;
  }

  addTable(headers: string[], rows: string[][]): this {
    this.content.push(`| ${headers.join(' | ')} |`);
    this.content.push(`| ${headers.map(() => '---').join(' | ')} |`);
    rows.forEach(row => {
      this.content.push(`| ${row.join(' | ')} |`);
    });
    this.content.push('');
    return this;
  }

  generate(): string {
    const toc = this.toc.length > 0 ? `## Table of Contents\n${this.toc.join('\n')}\n\n` : '';
    return toc + this.content.join('\n');
  }
}
