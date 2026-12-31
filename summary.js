const report = JSON.parse(require('node:fs').readFileSync('results.json', 'utf8'));
const { expected, unexpected, flaky, skipped } = report.stats;

console.log(`Total: ${expected + unexpected + flaky + skipped}`);
console.log(`Passed: ${expected}, Failed: ${unexpected}, Flaky: ${flaky}, Skipped: ${skipped}`);

function show(suite) {
  for (const spec of suite.specs ?? []) if (!spec.ok) console.log(`FAILED: ${spec.file} - ${spec.title}`);
  for (const inner of suite.suites ?? []) show(inner);
}
report.suites.forEach(show);
