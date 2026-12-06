import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');

describe('ZConnect Ticket Lifecycle Guards', () => {
  it('enforces closed terminal guard and close action in dashboard API', () => {
    const dashSource = fs.readFileSync(path.join(root, 'src/app/api/dashboard/route.ts'), 'utf8');
    assert.match(dashSource, /action === 'close'/);
    assert.match(dashSource, /conv\.tc_status === 'closed'/);
    assert.match(dashSource, /tc_status:\s*'closed'/);
  });

  it('rejects widget send_message when conversation is resolved or closed', () => {
    const widgetSource = fs.readFileSync(path.join(root, 'src/app/api/widget/route.ts'), 'utf8');
    assert.match(widgetSource, /conv\.tc_status === 'resolved' \|\| conv\.tc_status === 'closed'/);
    assert.match(widgetSource, /status:\s*409/);
  });
});
