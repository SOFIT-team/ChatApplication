import { spawn } from 'node:child_process';

const children = [];
let shuttingDown = false;

function run(name, command) {
    const child = process.platform === 'win32'
        ? spawn(process.env.ComSpec || 'cmd.exe', ['/d', '/s', '/c', command], {
            cwd: process.cwd(),
            stdio: 'inherit',
        })
        : spawn(command, {
            cwd: process.cwd(),
            stdio: 'inherit',
            shell: true,
        });

    children.push(child);

    child.on('exit', (code) => {
        if (shuttingDown) return;

        shuttingDown = true;
        if (code && code !== 0) {
            console.error(`${name} exited with code ${code}`);
        }
        shutdown(code || 0);
    });

    return child;
}

function shutdown(code = 0) {
    for (const child of children) {
        if (!child.killed) {
            child.kill('SIGTERM');
        }
    }

    setTimeout(() => process.exit(code), 100);
}

run('server', 'npm --prefix server start');
run('frontend', 'npm run frontend:dev');

process.on('SIGINT', () => {
    shuttingDown = true;
    shutdown(0);
});

process.on('SIGTERM', () => {
    shuttingDown = true;
    shutdown(0);
});
