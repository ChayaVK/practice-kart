// runs before Claude edits a file
const input = JSON.parse(require('node:fs').readFileSync(0, 'utf8'));
const file = input.tool_input.file_path.replaceAll('\\', '/');

if (file.endsWith('/.env') || file.endsWith('/server.js') || file.includes('/public/')) {
  console.error('Blocked: this task is only about tests. Do not change the app.');
  process.exit(2); // 2 = block the edit
}
