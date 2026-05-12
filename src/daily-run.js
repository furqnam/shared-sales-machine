import { spawn } from 'child_process';

const STEPS = [
  { name: 'Prioritize leads (tier sort)', cmd: 'node', args: ['src/prioritize-leads.js'] },
  { name: 'Send emails',                  cmd: 'node', args: ['src/send-email.js'] },
  { name: 'Send WhatsApp',                cmd: 'node', args: ['src/send-whatsapp.js'] },
  { name: 'Check replies',                cmd: 'node', args: ['src/check-replies.js'] },
  { name: 'Status report',                cmd: 'node', args: ['src/status.js'] },
];

function run(step) {
  return new Promise((resolve) => {
    console.log(`\n${'━'.repeat(60)}\n▶ ${step.name}\n${'━'.repeat(60)}`);
    const child = spawn(step.cmd, step.args, { stdio: 'inherit', shell: true });
    child.on('exit', (code) => {
      if (code !== 0) console.log(`⚠ ${step.name} exited with code ${code} — continuing`);
      resolve();
    });
  });
}

(async () => {
  const start = Date.now();
  console.log(`📅 Daily run started at ${new Date().toLocaleString()}`);
  for (const step of STEPS) {
    await run(step);
  }
  const mins = Math.round((Date.now() - start) / 60000);
  console.log(`\n✅ Daily run complete in ${mins} minutes.`);
})();
