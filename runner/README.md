# Code runner

Runs learners' Python, Java, C++, Go and TypeScript for the judge (`/api/judge`) and the free-form runner (`/api/run`). It answers Piston's `/api/v2/execute` API, so the app only needs `CODE_RUNNER_URL` and `CODE_RUNNER_TOKEN`. JavaScript and SQL do not use it: they run in the learner's browser.

Without it, the app falls back to the public Wandbox service. Wandbox is free, but it is shared and often overloaded: C++ and Go submissions can take 15–50 seconds or time out. Production should run this instead.

## What it runs

| Language | Version |
| --- | --- |
| Python | 3.13 |
| JavaScript / TypeScript | Node 22 (TypeScript types are stripped, not type-checked) |
| Java | 17 |
| C++ | g++ 12, `-std=gnu++20 -O2`, precompiled `<bits/stdc++.h>` |
| Go | 1.23, standard library build cache prewarmed |

Each submission gets a fresh container that is deleted afterwards:

- no network
- 512 MB of memory with no swap
- 1 CPU and at most 256 processes
- all Linux capabilities dropped, and no privilege escalation
- a non-root user, with system files read-only
- a 64 MB scratch directory
- 20 s to compile and 10 s to run
- 8 MB of output

A run that hits the memory limit is reported as "Memory Limit Exceeded", and one that hits the time limit as "Time Limit Exceeded". On a 4-core machine, a typical judge submission takes 0.3–1.7 s.

## Deploy

Use a **dedicated** small Linux VM, with nothing else on it: 2–4 vCPUs and 4 GB of RAM. The runner controls the host's Docker, so it must not share a machine with your database or secrets.

1. Install Docker and the compose plugin: https://docs.docker.com/engine/install/
2. Copy this folder to the VM, and generate a token:

   ```sh
   openssl rand -hex 32
   ```

3. Start it:

   ```sh
   RUNNER_TOKEN=<the token> docker compose up -d --build
   ```

   The first build takes a few minutes, because it downloads the toolchains.

4. Put HTTPS in front of it, so the token is never sent in clear text. The simplest option is Caddy on the same VM, with a DNS record such as `runner.example.com` pointing at it:

   ```
   runner.example.com {
       reverse_proxy localhost:2000
   }
   ```

   Then open ports 80 and 443 in the firewall, and keep port 2000 closed to the internet.

5. In Vercel → Project → Settings → Environment Variables, set the following and redeploy:
   - `CODE_RUNNER_URL=https://runner.example.com/api/v2`
   - `CODE_RUNNER_TOKEN=<the token>`
6. Check it from your machine. Every reference solution in every language must come back Accepted:

   ```sh
   CODE_RUNNER_URL=https://runner.example.com/api/v2 CODE_RUNNER_TOKEN=<the token> node scripts/judge/validate.mjs solutions
   ```

## Settings

| Variable | Default | |
| --- | --- | --- |
| `RUNNER_TOKEN` | (none) | Bearer token required on every request. Always set it in production. |
| `RUNNER_PARALLEL` | CPU count | Containers running at once. Extra requests wait in a queue. |
| `RUNNER_MAX_QUEUE` | 64 | Waiting requests beyond this get "busy", and the app asks the learner to retry. |
| `RUNNER_RUNTIME` | (none) | Set to `runsc` after installing [gVisor](https://gvisor.dev/docs/user_guide/install/) for a second layer of isolation. |
| `RUNNER_IMAGE` | `prep-runner-box:latest` | The sandbox image. |

`GET /health` reports how many runs are in progress and queued. It needs no token.

## Updating

After changing `Dockerfile.box` or `judge-run.sh`, rebuild with `docker compose up -d --build`, then run the validation in step 6 again.
