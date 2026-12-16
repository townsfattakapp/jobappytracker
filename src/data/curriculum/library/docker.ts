import { defineTrack } from '../define'

export const docker = defineTrack({
  id: 'track-docker',
  title: 'Docker',
  description: 'Containers with Docker Engine and Compose v2 for backend, DevOps and SRE work: how containers work, images and Dockerfiles, multi-stage BuildKit builds, networking, volumes, Compose stacks, registries, security, and debugging broken containers, ending in projects and interview questions.',
  family: 'Cloud, DevOps & Platform',
  kind: 'tooling',
  icon: '🐳',
  tags: ['docker', 'containers', 'dockerfile', 'docker-compose', 'buildkit', 'devops', 'images'],
  languages: ['Dockerfile', 'Shell', 'YAML'],
  explainMode: 'devops',
  code: { label: 'shell, YAML, HCL or Dockerfile, whichever fits', id: 'bash', fixed: true },
  supports: { labs: true, project: true },
  prerequisites: ['track-linux'],
  style: 'practice',
  categories: [
    {
      title: 'Container Fundamentals',
      description: 'What a container actually is and the pieces that run it.',
      topics: [
        {
          title: 'Containers versus virtual machines',
          description: 'A VM virtualises hardware and boots its own kernel; a container is an isolated process sharing the host kernel, so it starts in milliseconds and packs densely. Why that changed how apps are shipped, and where VMs still win on isolation.',
          concepts: ['Shared kernel versus hypervisor', 'Startup time and density', 'Shipping an app with its dependencies', 'Isolation trade-offs'],
          quiz: [
            ['Do containers have their own kernel?', 'No, they share the host kernel.'],
            ['How does Docker Desktop run Linux containers on macOS or Windows?', 'Inside a lightweight Linux VM.'],
            ['What deployment problem do containers solve?', 'The app ships with its exact dependencies, so it runs the same in development, CI and production.'],
          ],
        },
        {
          title: 'Namespaces, cgroups and union filesystems',
          description: 'A container is assembled from kernel features: namespaces (pid, net, mnt, uts, ipc, user) limit what a process sees, cgroups v2 limit what it uses, and OverlayFS stacks read-only image layers under a writable one. Isolation hardening is in track-linux-security.',
          concepts: ['Namespaces for isolation', 'cgroups for resource limits', 'OverlayFS and copy-on-write', 'Seeing a container as a host process'],
          quiz: [
            ['Which kernel feature limits a container\'s memory?', 'cgroups.'],
            ['Which namespace gives a container its own process IDs?', 'The PID namespace.'],
            ['Can you see container processes from the host?', 'Yes, they are ordinary host processes, visible with ps under different PIDs.'],
          ],
          prereqs: ['Containers versus virtual machines'],
        },
        {
          title: 'Docker architecture: CLI, dockerd, containerd and runc',
          description: 'The docker CLI calls the dockerd REST API over a Unix socket; dockerd delegates container lifecycle to containerd, which uses an OCI runtime (runc) to create the process. The layering explains error messages and why Kubernetes runs images without Docker.',
          concepts: ['Client-server model and the API socket', 'containerd and the shim', 'runc and the OCI runtime spec', 'Docker contexts for remote engines'],
          quiz: [
            ['Where does the docker CLI send requests by default on Linux?', 'To dockerd over /var/run/docker.sock.'],
            ['What does runc do?', 'Creates and starts the container process with namespaces and cgroups, following the OCI runtime spec.'],
            ['Does Kubernetes need dockerd to run Docker-built images?', 'No, it uses a CRI runtime such as containerd; the images are standard OCI images.'],
          ],
          prereqs: ['Namespaces, cgroups and union filesystems'],
        },
        {
          title: 'Installing Docker Engine and Docker Desktop',
          description: 'Docker Engine from Docker\'s apt or dnf repository on servers, Docker Desktop (with its Linux VM) on macOS and Windows, which needs a paid subscription at larger companies, post-install checks, and why membership of the docker group is equivalent to root.',
          concepts: ['Engine from the official repository', 'Docker Desktop and its VM', 'The docker group and root equivalence', 'Rootless mode', 'Verifying with docker info'],
          quiz: [
            ['Why is adding a user to the docker group risky?', 'They can start a privileged container that mounts the host filesystem and so become root.'],
            ['Which command shows the storage driver, cgroup version and runtime?', 'docker info.'],
            ['What does rootless mode change?', 'The daemon and containers run as an unprivileged user using user namespaces.'],
          ],
          prereqs: ['Docker architecture: CLI, dockerd, containerd and runc'],
        },
        {
          title: 'Images, containers and the OCI standards',
          description: 'An image is a read-only stack of layers plus config; a container is an instance of it with a writable layer and a lifecycle. The OCI image, runtime and distribution specs let one image run on Docker, Podman, containerd and Kubernetes alike.',
          concepts: ['Image versus container', 'Image manifest and config', 'OCI image and runtime specs', 'Podman and other compatible tools'],
          quiz: [
            ['Image versus container?', 'An image is an immutable template; a container is an instance of it with its own writable layer.'],
            ['Can Podman run images built with Docker?', 'Yes, both use OCI images.'],
          ],
          prereqs: ['Containers versus virtual machines'],
        },
      ],
    },
    {
      title: 'Running and Managing Containers',
      description: 'The day-to-day commands for running, inspecting and cleaning up containers.',
      topics: [
        {
          title: 'docker run essentials',
          description: 'The flags used daily: -d, -it, --name, --rm, -p, -e and --env-file, -v and image:tag, how docker run combines pull, create and start, and overriding the command or entrypoint for a one-off shell.',
          concepts: ['Detached and interactive modes', 'Naming and auto-removing containers', 'Passing environment variables', 'Overriding command and entrypoint'],
          quiz: [
            ['Run nginx in the background on host port 8080.', 'docker run -d --name web -p 8080:80 nginx.'],
            ['What does --rm do?', 'Removes the container automatically when it exits.'],
            ['Open a shell in a throwaway Ubuntu container.', 'docker run -it --rm ubuntu bash.'],
          ],
          prereqs: ['Installing Docker Engine and Docker Desktop', 'Images, containers and the OCI standards'],
        },
        {
          title: 'Container lifecycle and restart policies',
          description: 'Containers move through created, running, paused and exited; docker stop sends SIGTERM and then SIGKILL after a grace period (10 s by default), and restart policies (no, on-failure, always, unless-stopped) decide what happens after an exit or a daemon restart.',
          concepts: ['Container states and docker ps -a', 'stop versus kill', 'Restart policies compared', 'Stop timeouts and grace periods'],
          quiz: [
            ['What does docker stop do?', 'Sends SIGTERM, waits for the timeout (10 s by default), then sends SIGKILL.'],
            ['always versus unless-stopped?', 'Both restart on exit, but unless-stopped stays down after a daemon restart if you had stopped it manually.'],
            ['Why does a container exit right after starting?', 'Its main process finished or crashed; a container lives only as long as its PID 1.'],
          ],
          prereqs: ['docker run essentials'],
        },
        {
          title: 'Logs, exec and inspect',
          description: 'docker logs -f --tail reads what the main process writes to stdout and stderr, docker exec -it opens a shell in a running container, docker inspect with --format extracts IPs, mounts, env and state, and docker stats shows live usage.',
          concepts: ['Reading logs with docker logs', 'Shells with docker exec', 'Querying docker inspect with --format', 'Live usage with docker stats'],
          quiz: [
            ['Why are logs written to a file inside the container missing from docker logs?', 'docker logs only captures the main process\'s stdout and stderr.'],
            ['Get a container\'s IP address.', 'docker inspect -f \'{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}\' <name>.'],
            ['Show logs from the last 10 minutes.', 'docker logs --since 10m <name>.'],
          ],
          prereqs: ['docker run essentials'],
        },
        {
          title: 'Resource limits for containers',
          description: 'Without limits a container can use all host memory and CPU: --memory, --cpus and --pids-limit set cgroup limits, exceeding memory triggers an OOM kill (exit 137, OOMKilled true), and language runtimes such as the JVM size their heaps from the limit.',
          concepts: ['Memory limits and OOM kills', 'CPU limits with --cpus', 'PID limits against fork bombs', 'Container-aware runtimes like the JVM'],
          quiz: [
            ['Limit a container to 512 MB of RAM and 1.5 CPUs.', 'docker run --memory 512m --cpus 1.5 <image>.'],
            ['How do you confirm a container was OOM-killed?', 'docker inspect shows State.OOMKilled true, usually with exit code 137.'],
          ],
          prereqs: ['Namespaces, cgroups and union filesystems', 'docker run essentials'],
        },
        {
          title: 'Disk usage and cleanup',
          description: 'Images, stopped containers, volumes and build cache pile up until the host disk fills; docker system df shows where the space went, and docker system prune, image prune -a, builder prune and volume prune reclaim it deliberately.',
          concepts: ['Space accounting with docker system df', 'Dangling versus unused images', 'Pruning containers, images and build cache', 'Protecting volumes from accidental prune'],
          quiz: [
            ['What is a dangling image?', 'An untagged image, usually left behind when a rebuild moved its tag to a new image.'],
            ['Does docker system prune remove volumes by default?', 'No, only with --volumes.'],
            ['Which command shows space used by images, containers, volumes and build cache?', 'docker system df.'],
          ],
          prereqs: ['Container lifecycle and restart policies'],
        },
      ],
    },
    {
      title: 'Images and Dockerfiles',
      description: 'Writing Dockerfiles that build correctly and run predictably.',
      topics: [
        {
          title: 'Image layers, tags and digests',
          description: 'Each filesystem-changing Dockerfile instruction adds a layer, layers are shared and cached by content hash, tags are mutable pointers while digests (@sha256:...) are immutable, and docker history shows what each layer added.',
          concepts: ['Layers and content addressing', 'Mutable tags and the latest tag', 'Pinning by digest', 'Inspecting layers with docker history'],
          quiz: [
            ['Why is :latest risky in production?', 'It is a mutable default tag, so different hosts can pull different images.'],
            ['How do you pin an exact image?', 'Reference it by digest, e.g. nginx@sha256:<digest>.'],
            ['Does deleting a file in a later layer shrink the image?', 'No, the file still exists in the earlier layer.'],
          ],
          prereqs: ['Images, containers and the OCI standards'],
        },
        {
          title: 'Core Dockerfile instructions',
          description: 'FROM, RUN, COPY, WORKDIR, ENV, USER, EXPOSE and LABEL in practice; COPY versus ADD (ADD also fetches URLs and unpacks local tar archives, so prefer COPY), and why EXPOSE documents a port rather than publishing it.',
          concepts: ['FROM, RUN and WORKDIR', 'COPY versus ADD', 'ENV and USER instructions', 'EXPOSE as documentation', 'Labels for image metadata'],
          quiz: [
            ['Why prefer COPY over ADD?', 'COPY only copies local files; ADD can also unpack archives and fetch URLs, which is surprising.'],
            ['Does EXPOSE make a port reachable from the host?', 'No, you still publish it with -p.'],
            ['What does WORKDIR do if the directory does not exist?', 'Creates it.'],
          ],
          prereqs: ['Image layers, tags and digests'],
        },
        {
          title: 'CMD, ENTRYPOINT and signal handling',
          description: 'ENTRYPOINT sets the executable and CMD its default arguments; exec form (a JSON array) runs the process as PID 1 so it receives SIGTERM, while shell form wraps it in /bin/sh -c, which does not forward signals and causes slow, forced stops.',
          concepts: ['Exec form versus shell form', 'Combining ENTRYPOINT and CMD', 'PID 1 and signal forwarding', 'Init processes with --init and tini', 'Entrypoint scripts ending in exec'],
          quiz: [
            ['Why does a container take 10 seconds to stop?', 'PID 1 ignores SIGTERM (often a shell-form CMD), so Docker waits and then sends SIGKILL.'],
            ['What does docker run <image> arg do with ENTRYPOINT and CMD?', 'arg replaces CMD and is passed to ENTRYPOINT.'],
            ['Why end an entrypoint script with exec "$@"?', 'The main process replaces the shell and becomes PID 1, so it receives signals.'],
          ],
          prereqs: ['Core Dockerfile instructions'],
        },
        {
          title: 'Build context and .dockerignore',
          description: 'docker build sends a context (usually the current directory) to the builder; a .dockerignore that excludes .git, node_modules, local env files and build output speeds builds, keeps images small and stops secrets leaking into a layer.',
          concepts: ['What the build context is', 'Writing .dockerignore patterns', 'Keeping secrets out of the context', 'Choosing a Dockerfile with -f'],
          quiz: [
            ['Why is a build slow before the first step runs?', 'A large context such as node_modules or .git is being sent; exclude it in .dockerignore.'],
            ['Can COPY read a file outside the build context?', 'No, only files inside the context.'],
          ],
          prereqs: ['Core Dockerfile instructions'],
        },
        {
          title: 'ARG, ENV and build-time configuration',
          description: 'ARG values exist only during the build and can show up in image history, ENV persists into the running container; passing --build-arg, ARG before FROM to choose a base version, and keeping runtime config out of the image.',
          concepts: ['ARG scope and --build-arg', 'ENV persistence at runtime', 'ARG before FROM', 'One image for every environment'],
          quiz: [
            ['Is it safe to pass a password with --build-arg?', 'No, build arguments can be exposed in the image; use a BuildKit secret mount.'],
            ['Is an ARG available when the container runs?', 'No, unless it is copied into an ENV.'],
            ['Why configure one image per environment at runtime instead of building per environment?', 'The image tested in staging is exactly the one deployed to production.'],
          ],
          prereqs: ['Core Dockerfile instructions'],
        },
      ],
    },
    {
      title: 'Building Production Images',
      description: 'Small, fast, reproducible images with BuildKit.',
      topics: [
        {
          title: 'Build cache and instruction ordering',
          description: 'The builder reuses each layer until an instruction or its inputs change, then rebuilds everything after it; copying dependency manifests (package.json, requirements.txt, pom.xml) and installing before copying source keeps rebuilds to seconds.',
          concepts: ['How cache invalidation cascades', 'Copying dependency manifests first', 'Combining apt-get update and install', 'Building without cache'],
          quiz: [
            ['Why copy package.json before the rest of the source?', 'The dependency install layer stays cached until dependencies change.'],
            ['Why run apt-get update and install in the same RUN?', 'A cached update layer would install from a stale package index.'],
            ['How do you force a full rebuild?', 'docker build --no-cache.'],
          ],
          prereqs: ['Build context and .dockerignore'],
        },
        {
          title: 'Multi-stage builds',
          description: 'Compile in a stage with the full toolchain and COPY --from only the artefact into a slim runtime stage: a Go binary into distroless or scratch, a Java JAR onto a JRE image, a built frontend into nginx; images shrink from gigabytes to tens of megabytes.',
          concepts: ['Builder and runtime stages', 'COPY --from between stages', 'Building one stage with --target', 'Patterns for Go, Java, Node and Python'],
          quiz: [
            ['What does COPY --from=build do?', 'Copies files from the earlier stage named build into the current stage.'],
            ['How do you build only the test stage?', 'docker build --target test .'],
            ['Why does a multi-stage image usually have fewer vulnerabilities?', 'Compilers, package managers and build tools are left out of the final image.'],
          ],
          prereqs: ['Build cache and instruction ordering'],
        },
        {
          title: 'Choosing and pinning base images',
          description: 'Debian slim for compatibility, Alpine for size (musl libc breaks glibc-only binaries), distroless for no shell or package manager, scratch for static binaries; pin versions and rebuild regularly so security patches in the base reach you.',
          concepts: ['Debian slim images', 'Alpine and musl libc caveats', 'Distroless and scratch images', 'Rebuilding for base image patches'],
          quiz: [
            ['Why can a prebuilt binary fail on Alpine?', 'Alpine uses musl libc, so binaries linked against glibc may not run.'],
            ['What does a distroless image leave out?', 'The shell and package manager; it contains only the app\'s runtime dependencies.'],
            ['When can you use FROM scratch?', 'For statically linked binaries, such as Go built with CGO_ENABLED=0.'],
          ],
          prereqs: ['Multi-stage builds'],
        },
        {
          title: 'BuildKit cache and secret mounts',
          description: 'BuildKit, the default builder, adds RUN --mount=type=cache to keep package manager caches between builds and RUN --mount=type=secret to use a token during one step without writing it to any layer, plus SSH mounts for private Git dependencies.',
          concepts: ['Cache mounts for package managers', 'Secret mounts during RUN', 'SSH mounts for private repositories', 'The Dockerfile syntax directive'],
          quiz: [
            ['How do you use a private npm token during a build without leaking it?', 'docker build --secret with RUN --mount=type=secret; the value is never stored in a layer.'],
            ['Where does a secret mount appear by default?', '/run/secrets/<id>.'],
            ['What does a cache mount speed up?', 'Repeated dependency downloads, such as pip, npm, Maven or Go module caches.'],
          ],
          prereqs: ['Build cache and instruction ordering', 'ARG, ENV and build-time configuration'],
        },
        {
          title: 'Multi-platform builds with buildx',
          description: 'Apple silicon laptops and Graviton servers run arm64 while many CI runners are amd64; docker buildx build --platform linux/amd64,linux/arm64 --push builds one multi-arch image index, using QEMU emulation or native builders.',
          concepts: ['CPU architectures and exec format errors', 'buildx builders and drivers', 'Image indexes for multiple platforms', 'Emulation versus native builders'],
          quiz: [
            ['What does "exec format error" at container start usually mean?', 'The image was built for a different CPU architecture.'],
            ['Build and push an image for amd64 and arm64.', 'docker buildx build --platform linux/amd64,linux/arm64 -t <repo>:<tag> --push .'],
          ],
          prereqs: ['Multi-stage builds'],
        },
      ],
    },
    {
      title: 'Container Networking',
      description: 'How containers reach each other, the host and the outside world.',
      topics: [
        {
          title: 'Network drivers: bridge, host and none',
          description: 'The default bridge gives each container a private IP behind NAT, host shares the host\'s network stack with no isolation or port mapping, none disables networking, and overlay and macvlan serve multi-host and special cases.',
          concepts: ['The default bridge network', 'Host networking trade-offs', 'none, overlay and macvlan drivers', 'Listing and inspecting networks'],
          quiz: [
            ['Does -p work with --network host?', 'No, the container already uses the host\'s ports directly, so published ports are ignored.'],
            ['Which driver spans multiple Docker hosts?', 'overlay.'],
          ],
          prereqs: ['docker run essentials'],
        },
        {
          title: 'User-defined networks and container DNS',
          description: 'On a user-defined bridge, Docker\'s embedded DNS server (127.0.0.11) resolves container names and aliases, so an API reaches its database as db:5432; the default bridge has no name resolution, which is why containers there cannot find each other by name.',
          concepts: ['Creating user-defined bridges', 'Embedded DNS at 127.0.0.11', 'Network aliases', 'Attaching a container to several networks'],
          quiz: [
            ['Why can two containers on the default bridge not reach each other by name?', 'Automatic name resolution only works on user-defined networks.'],
            ['Which address does Docker\'s embedded DNS use inside containers?', '127.0.0.11.'],
            ['How does an API container reach Postgres in Compose?', 'By its service name, e.g. db:5432, on the shared network.'],
          ],
          prereqs: ['Network drivers: bridge, host and none'],
        },
        {
          title: 'Publishing ports and reaching the host',
          description: '-p 8080:80 maps a host port to a container port through iptables NAT, -p 127.0.0.1:8080:80 keeps it local, and published ports bypass ufw rules; inside a container localhost is the container itself, so the host is reached as host.docker.internal.',
          concepts: ['Port mapping syntax', 'Binding published ports to localhost', 'Published ports and host firewalls', 'Reaching the host from a container'],
          quiz: [
            ['Why is a port published with -p reachable even though ufw denies it?', 'Docker adds its own iptables NAT and forwarding rules that ufw\'s rules do not filter.'],
            ['How does a container on Linux reach a service on the host?', 'Run it with --add-host=host.docker.internal:host-gateway and connect to host.docker.internal.'],
            ['Expose Postgres only to the host machine.', 'docker run -p 127.0.0.1:5432:5432 postgres.'],
          ],
          prereqs: ['Network drivers: bridge, host and none'],
        },
        {
          title: 'Debugging container networking',
          description: 'The classic faults: the app listens on 127.0.0.1 inside the container so the published port gets no answer, the containers are on different networks, or a name resolves somewhere unexpected; diagnose with docker port, network inspect and a netshoot container.',
          concepts: ['Apps bound to localhost inside containers', 'Sharing a network namespace for debugging', 'docker port and network inspect', 'Testing with curl and ss inside'],
          quiz: [
            ['The port is published but requests from the host fail. A common cause?', 'The app listens on 127.0.0.1 inside the container instead of 0.0.0.0.'],
            ['How do you get network tools next to a minimal container?', 'docker run -it --network container:<name> nicolaka/netshoot.'],
          ],
          prereqs: ['User-defined networks and container DNS', 'Publishing ports and reaching the host'],
        },
      ],
    },
    {
      title: 'Volumes and Data',
      description: 'Keeping data alive beyond a container\'s lifetime.',
      topics: [
        {
          title: 'Volumes, bind mounts and tmpfs',
          description: 'Named volumes are managed by Docker and survive container removal, bind mounts map a host path (ideal for source code in development), tmpfs keeps scratch data in memory; the -v and --mount syntaxes and read-only mounts.',
          concepts: ['Named volumes', 'Bind mounts for development', 'tmpfs mounts', '--mount versus -v syntax', 'Read-only mounts'],
          quiz: [
            ['Which survives docker rm: the writable layer or a named volume?', 'The named volume.'],
            ['Why prefer --mount over -v for bind mounts?', 'It is explicit and fails if the host path is missing instead of silently creating an empty directory.'],
          ],
          prereqs: ['docker run essentials'],
        },
        {
          title: 'Running databases with persistent storage',
          description: 'Postgres, MySQL or Redis in a container must keep data in a volume mounted at the image\'s documented data directory; init scripts in /docker-entrypoint-initdb.d run only on an empty data directory, and docker compose down -v deletes the data.',
          concepts: ['Mounting the data directory', 'Initialisation scripts on first start', 'Data loss with down -v', 'When to use a managed database instead'],
          quiz: [
            ['Why did changing POSTGRES_PASSWORD have no effect?', 'It is only used when initialising an empty data directory.'],
            ['Why do init scripts not run again on restart?', 'They only run when the data directory is empty.'],
          ],
          prereqs: ['Volumes, bind mounts and tmpfs'],
        },
        {
          title: 'Backing up and migrating volumes',
          description: 'Volumes live under /var/lib/docker/volumes and should not be edited in place; back one up by mounting it into a throwaway container that tars it to a bind mount, and prefer the database\'s own dump tool for consistent backups.',
          concepts: ['Tar backups via a helper container', 'Restoring into a new volume', 'Consistent dumps with pg_dump', 'Moving volumes between hosts'],
          quiz: [
            ['Back up volume pgdata to the current directory.', 'docker run --rm -v pgdata:/data -v "$PWD":/backup alpine tar czf /backup/pgdata.tgz -C /data .'],
            ['Why prefer pg_dump over copying a live data directory?', 'Copying files while the database writes can produce an inconsistent backup.'],
          ],
          prereqs: ['Volumes, bind mounts and tmpfs'],
        },
        {
          title: 'Bind mount ownership and UID mismatches',
          description: 'Files a container writes appear on the host owned by the container user\'s UID, often root, and a non-root container cannot write to a host directory owned by someone else; fixes include --user, matching UIDs in the image and COPY --chown.',
          concepts: ['UIDs are shared with the host', 'Running with --user', 'Matching UIDs in the Dockerfile', 'Setting ownership with COPY --chown'],
          quiz: [
            ['Why are files written by the container owned by root on the host?', 'The process runs as UID 0 and UIDs map straight through unless user namespaces are used.'],
            ['Run a container as your own user.', 'docker run --user "$(id -u):$(id -g)" <image>.'],
          ],
          prereqs: ['Volumes, bind mounts and tmpfs'],
        },
      ],
    },
    {
      title: 'Docker Compose',
      description: 'Defining and running multi-container stacks with Compose v2.',
      topics: [
        {
          title: 'Compose files and the docker compose CLI',
          description: 'A compose.yaml declares services, networks and volumes; docker compose up -d, ps, logs -f, exec, build and down manage them as one project with its own default network. The top-level version key is obsolete and docker-compose v1 is end-of-life.',
          concepts: ['Services, networks and volumes keys', 'Project names and the default network', 'up, down, logs and exec', 'image versus build in a service'],
          quiz: [
            ['Start the stack in the background.', 'docker compose up -d.'],
            ['Is the version: key still needed?', 'No, Compose v2 treats it as obsolete.'],
            ['What does docker compose down remove?', 'The project\'s containers and networks; volumes only with -v.'],
          ],
          prereqs: ['User-defined networks and container DNS', 'Volumes, bind mounts and tmpfs'],
        },
        {
          title: 'depends_on and healthchecks',
          description: 'depends_on alone only orders container start; with condition: service_healthy and a healthcheck (test, interval, timeout, retries, start_period) the API waits until Postgres accepts connections, removing the "connection refused" race at startup.',
          concepts: ['Start order versus readiness', 'Healthcheck test and timing options', 'condition: service_healthy', 'Retrying connections in the app'],
          quiz: [
            ['Does depends_on wait until the database is ready?', 'Not by default; only with condition: service_healthy and a healthcheck on the database.'],
            ['A healthcheck test for Postgres?', 'test: ["CMD-SHELL", "pg_isready -U postgres"].'],
          ],
          prereqs: ['Compose files and the docker compose CLI'],
        },
        {
          title: 'Environment variables, .env and secrets in Compose',
          description: 'Compose interpolates ${VAR} from the shell and a .env file, env_file and environment inject variables into containers, and Compose secrets mount files under /run/secrets; knowing the precedence rules ends "why is it using the wrong value".',
          concepts: ['Interpolation from .env', 'environment versus env_file', 'Variable precedence', 'Compose secrets as files'],
          quiz: [
            ['Is the .env file passed into containers automatically?', 'No, it feeds interpolation in compose.yaml; use env_file or environment to set container variables.'],
            ['Where do Compose secrets appear in the container?', 'As files under /run/secrets/<name>.'],
            ['How do you see the fully resolved configuration?', 'docker compose config.'],
          ],
          prereqs: ['Compose files and the docker compose CLI'],
        },
        {
          title: 'Overrides, profiles and multiple environments',
          description: 'compose.override.yaml is merged automatically for local tweaks, -f stacks extra files for CI or staging, profiles switch optional services such as an admin UI on and off, and include pulls in Compose files owned by other teams.',
          concepts: ['Automatic override files', 'Combining files with -f', 'Profiles for optional services', 'include for shared stacks'],
          quiz: [
            ['Which file is merged automatically with compose.yaml?', 'compose.override.yaml.'],
            ['Start the services in the debug profile.', 'docker compose --profile debug up.'],
          ],
          prereqs: ['Compose files and the docker compose CLI'],
        },
        {
          title: 'Local development workflow with Compose',
          description: 'Bind-mounting source for hot reload, docker compose watch with develop.watch sync and rebuild rules, docker compose run --rm for one-off tasks such as migrations, and seed data so every developer gets the same stack with one command.',
          concepts: ['Hot reload with bind mounts', 'docker compose watch rules', 'One-off tasks with compose run', 'Seeding development data'],
          quiz: [
            ['Run database migrations once without a long-lived container.', 'docker compose run --rm api <migrate command>.'],
            ['What does docker compose watch do?', 'Syncs file changes into containers or rebuilds services according to the develop.watch rules.'],
          ],
          prereqs: ['Compose files and the docker compose CLI'],
        },
      ],
    },
    {
      title: 'Registries and Security',
      description: 'Shipping images safely and running them with the least privilege.',
      topics: [
        {
          title: 'Registries, tags and pushing images',
          description: 'docker tag and docker push to Docker Hub, GHCR, Amazon ECR, Google Artifact Registry or Azure ACR; docker login and credential helpers, Docker Hub pull rate limits, and tagging by git SHA and semver instead of latest. Image pipelines are in track-cicd.',
          concepts: ['Registry naming: host/namespace/repo:tag', 'docker login and credential helpers', 'Logging in to Amazon ECR', 'Tagging with git SHA and semver', 'Docker Hub pull limits'],
          quiz: [
            ['Log in to ECR with the AWS CLI.', 'aws ecr get-login-password | docker login --username AWS --password-stdin <account>.dkr.ecr.<region>.amazonaws.com.'],
            ['Where does docker login store credentials by default?', 'In ~/.docker/config.json, or in a credential helper if one is configured.'],
            ['Why tag images with the git commit SHA?', 'Every image traces back to exact source, and tags are never reused.'],
          ],
          prereqs: ['Image layers, tags and digests'],
        },
        {
          title: 'Running containers as non-root',
          description: 'Many images default to root, so an app compromise or container escape starts as UID 0; create a user in the Dockerfile and switch with USER, listen on ports above 1024, and consider rootless Docker or user namespace remapping on shared hosts.',
          concepts: ['Creating a user in the Dockerfile', 'Ports above 1024 for non-root apps', 'User namespace remapping', 'Rootless Docker on shared hosts'],
          quiz: [
            ['How do you check which user an image runs as?', 'docker inspect -f \'{{.Config.User}}\' <image>; empty means root.'],
            ['Why does a non-root nginx fail to bind port 80?', 'Ports below 1024 need root or CAP_NET_BIND_SERVICE; listen on 8080 instead.'],
          ],
          prereqs: ['Core Dockerfile instructions'],
        },
        {
          title: 'The Docker socket and privileged containers',
          description: 'Mounting /var/run/docker.sock or running --privileged hands a container control of the host; why CI runners and tools that ask for the socket deserve scrutiny, and what Docker-in-Docker and rootless builders offer instead.',
          concepts: ['Why the socket equals root', 'What --privileged disables', 'Docker-in-Docker versus socket mounting', 'Safer image builds in CI'],
          quiz: [
            ['What can a container do with the Docker socket mounted?', 'Start a privileged container with the host filesystem mounted, i.e. become root on the host.'],
            ['What does --privileged do?', 'Grants all capabilities and host devices and lifts confinement such as seccomp and AppArmor.'],
          ],
          prereqs: ['Installing Docker Engine and Docker Desktop'],
        },
        {
          title: 'Capabilities, read-only filesystems and seccomp',
          description: 'Dropping capabilities (--cap-drop ALL, adding back only what is needed), --read-only with tmpfs for scratch space, --security-opt no-new-privileges and the default seccomp profile shrink what a compromised process can do.',
          concepts: ['Dropping and adding capabilities', 'Read-only root filesystems with tmpfs', 'The no-new-privileges option', 'The default seccomp profile'],
          quiz: [
            ['Run a container with no capabilities except binding low ports.', 'docker run --cap-drop ALL --cap-add NET_BIND_SERVICE <image>.'],
            ['Where can an app write when started with --read-only?', 'Only in mounted volumes or tmpfs mounts such as --tmpfs /tmp.'],
          ],
          prereqs: ['Running containers as non-root'],
        },
        {
          title: 'Secrets and image vulnerability scanning',
          description: 'Secrets in ENV, ARG or a copied file end up in image layers or docker inspect; pass them at runtime as mounted files from the platform instead, and scan images with Trivy or Docker Scout, fixing most findings by rebuilding on a patched base.',
          concepts: ['Where secrets leak in images', 'Runtime secrets as mounted files', 'Scanning with Trivy and Docker Scout', 'Fixing CVEs by rebuilding on patched bases'],
          quiz: [
            ['Why is ENV DB_PASSWORD=... in a Dockerfile a problem?', 'It is stored in the image config, visible to anyone who can pull or inspect the image.'],
            ['Scan an image with Trivy.', 'trivy image <image>:<tag>.'],
          ],
          prereqs: ['ARG, ENV and build-time configuration', 'BuildKit cache and secret mounts'],
        },
      ],
    },
    {
      title: 'Debugging and Production Operations',
      description: 'Fixing broken containers and running them reliably.',
      topics: [
        {
          title: 'Debugging a container that exits immediately',
          description: 'docker ps -a shows the exit code, docker logs shows the last output, and docker run -it --entrypoint sh lets you explore the image; usual causes are a missing env var, a wrong path, a daemon that forks into the background or an architecture mismatch.',
          concepts: ['Reading exit codes in docker ps -a', 'Logs of a stopped container', 'Overriding the entrypoint to explore', 'Daemons that fork into the background'],
          quiz: [
            ['What do exit codes 126 and 127 mean?', '126: the command is not executable; 127: the command was not found.'],
            ['Why do Dockerfiles run nginx with -g "daemon off;"?', 'nginx must stay in the foreground or the container exits.'],
            ['How do you explore an image whose entrypoint crashes?', 'docker run -it --entrypoint sh <image>.'],
          ],
          prereqs: ['Logs, exec and inspect', 'CMD, ENTRYPOINT and signal handling'],
        },
        {
          title: 'Exit code 137 and memory problems',
          description: '137 is 128 + 9: the process got SIGKILL, from the OOM killer if State.OOMKilled is true or from docker stop or kill otherwise; size limits from measured usage in docker stats and set JVM or Node heap limits relative to the container.',
          concepts: ['Decoding 128 plus signal exit codes', 'OOMKilled versus manual kill', 'Measuring memory with docker stats', 'Heap sizing for JVM and Node'],
          quiz: [
            ['What does exit code 143 mean?', 'Terminated by SIGTERM (128 + 15).'],
            ['Which JVM flag sizes the heap relative to the container limit?', '-XX:MaxRAMPercentage.'],
            ['How do you cap the Node.js heap?', '--max-old-space-size=<MB>.'],
          ],
          prereqs: ['Resource limits for containers'],
        },
        {
          title: 'Debugging minimal and distroless containers',
          description: 'With no shell in the image, bring tools from outside: docker cp files out, run a debug container that shares the target\'s network and PID namespaces (--network container:<id> --pid container:<id>), or use nsenter from the host.',
          concepts: ['Copying files with docker cp', 'Sharing PID and network namespaces', 'nsenter from the host', 'Debug image variants'],
          quiz: [
            ['List a distroless container\'s processes.', 'docker run -it --pid container:<id> busybox ps.'],
            ['Copy a file out of a container.', 'docker cp <container>:/path/file .'],
          ],
          prereqs: ['Debugging a container that exits immediately'],
        },
        {
          title: 'Logging drivers and log rotation',
          description: 'The default json-file driver keeps an unbounded JSON log per container on the host, a common cause of full disks; set max-size and max-file (or use the local driver) in /etc/docker/daemon.json, and ship stdout logs to a central system.',
          concepts: ['json-file and local drivers', 'max-size and max-file in daemon.json', 'Logging to stdout and stderr', 'Shipping logs off the host'],
          quiz: [
            ['Cap log size for all new containers.', 'Set log-opts max-size and max-file in /etc/docker/daemon.json and restart dockerd.'],
            ['Does changing daemon.json affect existing containers?', 'No, only containers created afterwards.'],
          ],
          prereqs: ['Logs, exec and inspect'],
        },
        {
          title: 'Healthchecks and graceful shutdown',
          description: 'A HEALTHCHECK turns "running" into "healthy" for Compose and tooling; graceful shutdown means handling SIGTERM to stop taking new work and finish in-flight requests within the stop timeout, behaviour Kubernetes depends on as well.',
          concepts: ['HEALTHCHECK instruction options', 'Health status in docker ps', 'Handling SIGTERM in the app', 'Tuning the stop timeout'],
          quiz: [
            ['How do you see why a container is unhealthy?', 'docker inspect --format \'{{json .State.Health}}\' <name>.'],
            ['Does standalone Docker restart an unhealthy container?', 'No, it only reports the status; an orchestrator has to act on it.'],
          ],
          prereqs: ['CMD, ENTRYPOINT and signal handling'],
        },
        {
          title: 'Running containers on a single server',
          description: 'Many products run on one VM: Compose with restart policies, a reverse proxy such as nginx or Traefik terminating TLS, log rotation, updates by pull and up -d, and backups; plus the signals (many hosts, autoscaling, zero-downtime deploys) that it is time for ECS or Kubernetes.',
          concepts: ['Compose in production on one VM', 'Reverse proxy and TLS termination', 'Updating with pull and up -d', 'When to move to an orchestrator'],
          quiz: [
            ['Update one Compose service to a newer image.', 'docker compose pull <service> && docker compose up -d <service>.'],
            ['What does a single-VM setup lack compared with Kubernetes?', 'Scheduling across hosts, self-healing when a node dies and built-in rolling updates.'],
          ],
          prereqs: ['Healthchecks and graceful shutdown', 'Overrides, profiles and multiple environments'],
        },
      ],
    },
    {
      title: 'Projects',
      style: 'project',
      description: 'Containerising, slimming, debugging and shipping real applications.',
      topics: [
        {
          title: 'Project: containerise a three-tier app with Compose',
          description: 'Package an API (Node, Python, Java or Go) with Postgres and Redis behind nginx using Compose: multi-stage non-root images, healthchecks with service_healthy, named volumes, a .env file, and one command that brings the stack up from a clean clone.',
          concepts: ['Write Dockerfiles for each service', 'Define the Compose stack and networks', 'Add healthchecks and start conditions', 'Persist and seed the database', 'Document the one-command setup'],
          quiz: [
            ['How does nginx reach the API?', 'proxy_pass to the API\'s service name on the Compose network.'],
            ['How do you prove the stack is reproducible?', 'Clone fresh, run docker compose up and run a smoke test against it.'],
          ],
          prereqs: ['Local development workflow with Compose', 'Multi-stage builds'],
        },
        {
          title: 'Project: image slimming challenge',
          description: 'Take a naive single-stage Dockerfile for an existing app and cut its size, build time and CVE count: add .dockerignore, reorder for cache, move to a multi-stage build on a slim or distroless base, run as non-root, and report before-and-after numbers.',
          concepts: ['Measure the baseline image', 'Fix the context and layer order', 'Convert to a multi-stage build', 'Switch base and scan again', 'Report the improvements'],
          quiz: [
            ['Which numbers should the report compare?', 'Image size, cold and warm build times, and vulnerability counts.'],
            ['What usually gives the biggest size reduction?', 'A multi-stage build that leaves the toolchain out of the final image.'],
          ],
          prereqs: ['Choosing and pinning base images', 'Secrets and image vulnerability scanning'],
        },
        {
          title: 'Project: broken-container debugging lab',
          description: 'Build a set of deliberately broken images and Compose files (shell-form CMD ignoring SIGTERM, app bound to localhost, OOM at startup, missing env var, wrong platform, volume permission error) and fix each, recording symptom, diagnostic command and root cause.',
          concepts: ['Create the broken scenarios', 'Diagnose with logs, inspect and exec', 'Fix and verify each fault', 'Record symptom-to-cause notes'],
          quiz: [
            ['Which command reveals an OOM kill?', 'docker inspect, showing State.OOMKilled true.'],
            ['How do you spot the shell-form CMD fault?', 'docker stop takes the full timeout and the container exits with 137.'],
          ],
          prereqs: ['Debugging minimal and distroless containers', 'Exit code 137 and memory problems'],
        },
        {
          title: 'Project: multi-arch images in a private registry',
          description: 'Build an app for linux/amd64 and linux/arm64 with buildx, push it to GHCR or ECR tagged by git SHA and semver, pull it on an ARM and an x86 machine, and confirm with docker buildx imagetools inspect that each gets the right variant.',
          concepts: ['Set up a buildx builder', 'Authenticate to the registry', 'Build and push the multi-platform image', 'Verify variants with imagetools inspect'],
          quiz: [
            ['How do you see which platforms an image supports?', 'docker buildx imagetools inspect <image>.'],
            ['How does a host pick the right variant?', 'The client selects the manifest matching its OS and architecture from the image index.'],
          ],
          prereqs: ['Multi-platform builds with buildx', 'Registries, tags and pushing images'],
        },
      ],
    },
    {
      title: 'Interview Preparation',
      style: 'reading',
      description: 'The Docker questions asked in backend, DevOps and SRE interviews, grouped by theme.',
      topics: [
        {
          title: 'Docker fundamentals interview questions',
          description: 'The standard opening round: container versus VM, image versus container, what a layer is, CMD versus ENTRYPOINT, COPY versus ADD, ARG versus ENV, and how Docker uses namespaces and cgroups, each answered in two or three sentences.',
          concepts: ['Container and VM comparison answers', 'Dockerfile instruction comparisons', 'Kernel feature questions', 'Explaining layers and caching'],
          quiz: [
            ['CMD versus ENTRYPOINT in one line?', 'ENTRYPOINT is the fixed executable; CMD supplies default arguments that docker run can override.'],
            ['How does Docker isolate a container?', 'Namespaces limit what it can see and cgroups limit what it can use.'],
          ],
        },
        {
          title: 'Image optimisation and build questions',
          description: 'How you would shrink a 1.5 GB image, why builds are slow in CI, how multi-stage builds work, Alpine versus slim trade-offs, how layer caching decides what to rebuild, and how to keep secrets out of images.',
          concepts: ['Image size reduction answers', 'Build cache questions', 'Base image trade-off questions', 'Build secret questions'],
          quiz: [
            ['How would you shrink a large image?', 'Add .dockerignore, use a multi-stage build on a slim or distroless base, and clean package caches in the same RUN.'],
            ['Why is the build cache lost on every CI run?', 'CI runners are ephemeral; export and import cache with --cache-to and --cache-from (registry or CI cache).'],
          ],
        },
        {
          title: 'Networking, storage and Compose questions',
          description: 'How containers on one host talk, default bridge versus user-defined networks, -p versus EXPOSE, volumes versus bind mounts, what happens to data when a container is removed, and how depends_on and healthchecks interact.',
          concepts: ['Container-to-container communication answers', 'Port publishing questions', 'Data persistence questions', 'Compose ordering questions'],
          quiz: [
            ['What happens to data in the writable layer when the container is removed?', 'It is deleted; only volumes and bind mounts persist.'],
            ['How do two containers communicate?', 'Put them on the same user-defined network and use container or service names.'],
          ],
        },
        {
          title: 'Debugging and production scenario questions',
          description: 'Scenario rounds: a container keeps restarting, exits with 137, works on a laptop but not on the server, the Docker host disk is full, a published port is unreachable; plus security questions on the Docker socket, root containers and secrets.',
          concepts: ['Restart loop scenarios', 'Works on my machine scenarios', 'Docker host disk scenarios', 'Container security questions'],
          quiz: [
            ['Works on a laptop, fails on the server with exec format error. Why?', 'The image was built for arm64 (e.g. Apple silicon) and the server is amd64, or the reverse.'],
            ['A Docker host\'s disk is full. Where do you look?', 'docker system df, unbounded container JSON logs, dangling images, build cache and unused volumes.'],
          ],
        },
      ],
    },
  ],
})
