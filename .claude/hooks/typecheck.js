// runs after Claude edits a file
const { execSync } = require('node:child_process');
const input = JSON.parse(require('node:fs').readFileSync(0, 'utf8'));

if (input.tool_input.file_path.endsWith('.ts')) {
  try {
    execSync('npx tsc', { cwd: process.env.CLAUDE_PROJECT_DIR, stdio: 'pipe' });
  } catch (error) {
    console.error(String(error.stdout));
    process.exit(2); // 2 = tell Claude
  }
}
