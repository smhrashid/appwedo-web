import { execFileSync, spawnSync } from 'node:child_process';

// Starts the production image next to a mail catcher, tests it, and removes both.
// Uses its own project name and ports, so it does not disturb "docker compose up".
const env = { ...process.env, SITE_PORT: '18080', MAIL_PORT: '18025' };
const compose = (...args) =>
  execFileSync('docker', ['compose', '--project-name', 'appwedo-web-test', ...args], { stdio: 'inherit', env });

// Files that may be left in the website folder and must never be shown to visitors.
const LEFTOVERS = [
  'mkdir -p .deploy old-app .git',
  'for file in .deploy/state.json old-app/config.php old-app/dump.sql backup.zip .env .git/config; do echo PRIVATE > "$file"; done',
  // A subdomain in a folder of its own, as hosting panels set it up.
  'mkdir -p shop && echo SUBDOMAIN > shop/index.php && echo NOTES > shop/notes.txt',
  String.raw`printf '<VirtualHost *:80>\nServerName shop.example.test\nDocumentRoot /var/www/html/shop\n</VirtualHost>\n' > /etc/apache2/sites-enabled/zz-shop.conf`,
  'apachectl graceful',
].join(' && ');

let status = 1;
try {
  compose('up', '--build', '--wait', '--wait-timeout', '120', '--detach', 'site');
  compose('exec', '-T', 'site', 'sh', '-c', LEFTOVERS);
  const vitest = spawnSync(process.execPath, ['node_modules/vitest/vitest.mjs', 'run', '--project', 'server'], {
    stdio: 'inherit',
    env: { ...env, SITE_URL: 'http://localhost:18080', MAIL_URL: 'http://localhost:18025' },
  });
  status = vitest.status ?? 1;
  if (status === 0) {
    // With the mail server gone, visitors must be told that nothing was sent.
    // The tests above used up the message limit, so clear it first.
    compose('exec', '-T', 'site', 'sh', '-c', 'rm -rf /tmp/appwedo-form-*');
    compose('stop', 'mail');
    const outage = spawnSync(process.execPath, ['node_modules/vitest/vitest.mjs', 'run', '--project', 'server'], {
      stdio: 'inherit',
      env: { ...env, SITE_URL: 'http://localhost:18080', MAIL_URL: '', MAIL_IS_DOWN: '1' },
    });
    status = outage.status ?? 1;
  }
} finally {
  if (status !== 0) {
    compose('logs', '--tail', '100');
  }
  compose('down', '--volumes', '--remove-orphans');
}
process.exitCode = status;
