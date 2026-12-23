/**
 * @jest-environment node
 *
 * A route that sets its own `openGraph` replaces the root one, so each must
 * repeat the locale or the page falls back to en_US.
 */
import fs from 'node:fs';
import path from 'node:path';

const APP_DIR = path.join(__dirname, '../../../app');

function sourceFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(full);
    return /\.tsx?$/.test(entry.name) ? [full] : [];
  });
}

describe('og:locale', () => {
  const withOpenGraph = sourceFiles(APP_DIR).filter((file) => fs.readFileSync(file, 'utf8').includes('openGraph: {'));

  it('finds the routes that set openGraph', () => {
    expect(withOpenGraph.length).toBeGreaterThan(1);
  });

  it.each(withOpenGraph.map((file) => [path.relative(APP_DIR, file), file]))('%s sets the shared locale', (_name, file) => {
    expect(fs.readFileSync(file, 'utf8')).toContain('locale: OG_LOCALE');
  });
});
