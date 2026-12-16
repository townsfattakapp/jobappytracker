import { defineTrack } from '../define'

export const linux = defineTrack({
  id: 'track-linux',
  title: 'Linux',
  description: 'Linux as backend, DevOps and SRE engineers use it every day: the shell and filesystem, users and permissions, processes and systemd, logs, packages, storage, networking and performance triage, ending in server projects and the interview questions product and service companies ask.',
  family: 'Cloud, DevOps & Platform',
  kind: 'domain',
  icon: '🐧',
  tags: ['linux', 'sysadmin', 'devops', 'sre', 'shell', 'systemd', 'troubleshooting', 'servers'],
  languages: ['Shell'],
  explainMode: 'devops',
  code: { label: 'shell, YAML, HCL or Dockerfile, whichever fits', id: 'bash', fixed: true },
  supports: { labs: true, project: true },
  prerequisites: [],
  style: 'practice',
  categories: [
    {
      title: 'Getting Started and the Shell',
      description: 'Where Linux runs, a machine to practise on, and moving around the shell with confidence.',
      topics: [
        {
          title: 'Linux distributions and where they run',
          description: 'The kernel is shared; distributions differ in package manager, release cadence and support window. Why servers run Ubuntu LTS, Debian or the RHEL family (Rocky, Alma, Amazon Linux), and why container images often use Alpine or slim Debian.',
          concepts: ['Kernel versus distribution', 'Debian and RHEL families compared', 'LTS releases and support windows', 'Identifying a system with /etc/os-release'],
          quiz: [
            ['Which file reports the distribution name and version?', '/etc/os-release.'],
            ['Which command prints the running kernel version?', 'uname -r.'],
            ['Which package format does the RHEL family use?', 'RPM, managed with dnf (yum on older releases).'],
          ],
        },
        {
          title: 'Setting up a practice environment',
          description: 'WSL2 on Windows, a local VM with Multipass or VirtualBox, or a free-tier cloud VM reached over SSH; why practising on a disposable server you can break and rebuild teaches more than reading about commands.',
          concepts: ['WSL2 on Windows laptops', 'Local VMs with Multipass or VirtualBox', 'A free-tier cloud VM over SSH', 'Snapshots and rebuilding from scratch'],
          quiz: [
            ['What does WSL2 run under the hood?', 'A real Linux kernel inside a lightweight utility VM.'],
            ['Why practise on a disposable VM?', 'You can break it, learn from the failure and rebuild it in minutes.'],
          ],
        },
        {
          title: 'Shell basics and getting help',
          description: 'How the shell splits a command line into a program and arguments, finds the program on PATH, and how man, --help, type and history let you work out an unfamiliar command on a server with no browser.',
          concepts: ['Commands, options and arguments', 'Reading man pages and --help', 'type, which and the PATH lookup', 'History search and tab completion'],
          quiz: [
            ['How do you search man pages by keyword?', 'man -k <keyword> (or apropos).'],
            ['How do you tell whether a command is a builtin, alias or binary?', 'type <command>.'],
            ['What does Ctrl+R do in bash?', 'Reverse-searches the command history.'],
          ],
          prereqs: ['Setting up a practice environment'],
        },
        {
          title: 'Navigating and managing files',
          description: 'pwd, cd, ls -la, cp -r, mv, rm -r, mkdir -p and touch, with absolute versus relative paths, hidden dotfiles and wildcards, plus the habits (ls before rm, never rm -rf on an unchecked variable) that prevent destroying a server.',
          concepts: ['Absolute and relative paths', 'Listing with ls -la and -lh', 'Copying, moving and removing safely', 'Wildcards and hidden dotfiles'],
          quiz: [
            ['How do you create nested directories in one command?', 'mkdir -p a/b/c.'],
            ['What does cd - do?', 'Returns to the previous directory.'],
            ['Why does ls not show .bashrc?', 'Names starting with a dot are hidden; use ls -a.'],
          ],
          prereqs: ['Shell basics and getting help'],
        },
        {
          title: 'Standard streams, pipes and redirection',
          description: 'Every process has stdin, stdout and stderr; >, >>, 2>&1, |, tee and /dev/null decide where they go, which is how you capture a command\'s errors, chain tools together and silence noise in cron jobs. Scripting depth lives in track-bash.',
          concepts: ['stdin, stdout and stderr', 'Redirecting and appending output', 'Merging stderr with 2>&1', 'Pipes and tee'],
          quiz: [
            ['What does cmd > out.log 2>&1 do?', 'Sends both stdout and stderr to out.log.'],
            ['What is the file descriptor number of stderr?', '2.'],
            ['What does tee do?', 'Copies its input both to a file and to stdout.'],
          ],
          prereqs: ['Shell basics and getting help'],
        },
      ],
    },
    {
      title: 'Filesystem and Text Tools',
      description: 'Where things live on disk, how files are stored, and the tools for finding and reading them.',
      topics: [
        {
          title: 'The Linux filesystem hierarchy',
          description: 'What lives in /etc (configuration), /var (logs, data, spools), /usr, /opt, /home, /tmp, /dev, /proc and /sys, so you know where to find a service\'s config, its logs and its runtime state on any distribution.',
          concepts: ['Config in /etc', 'Variable data in /var and /var/log', 'Programs in /usr, /opt and /usr/local', 'Virtual filesystems /proc and /sys', 'Device files in /dev'],
          quiz: [
            ['Where are system logs usually written?', '/var/log, plus the systemd journal.'],
            ['Is /proc stored on disk?', 'No, it is a virtual filesystem generated by the kernel.'],
            ['Where should locally installed software go?', '/usr/local or /opt, not /usr, which the package manager owns.'],
          ],
          prereqs: ['Navigating and managing files'],
        },
        {
          title: 'Inodes, hard links and symbolic links',
          description: 'A file\'s metadata and block pointers live in an inode, and names are directory entries pointing to it; why hard links share an inode, symlinks store a path and can dangle, and why deleting an open file does not free its space.',
          concepts: ['Inodes and file metadata', 'Hard links and link counts', 'Symbolic links and dangling links', 'Inspecting with stat and ls -i'],
          quiz: [
            ['Can a hard link cross filesystems?', 'No; hard links stay on one filesystem, symlinks can cross.'],
            ['What happens to a symlink when its target is deleted?', 'It dangles and points to nothing.'],
            ['Where is a file\'s name stored?', 'In the directory entry, not in the inode.'],
          ],
          prereqs: ['The Linux filesystem hierarchy'],
        },
        {
          title: 'Finding files with find and xargs',
          description: 'find walks a directory tree matching name, type, size, age and owner, then acts on results with -exec or xargs; the everyday tool for cleaning old logs, locating large files and bulk-fixing permissions.',
          concepts: ['Matching by name, type and size', 'Matching by age with -mtime and -mmin', 'Acting on results with -exec', 'Safe piping with -print0 and xargs -0'],
          quiz: [
            ['Find files over 100 MB under /var.', 'find /var -type f -size +100M.'],
            ['Delete .log files older than 7 days in /app/logs.', 'find /app/logs -type f -name "*.log" -mtime +7 -delete.'],
            ['Why use -print0 with xargs -0?', 'It handles file names that contain spaces or newlines.'],
          ],
          prereqs: ['Navigating and managing files'],
        },
        {
          title: 'Reading and editing files on a server',
          description: 'cat, less, head and tail -f for reading, and enough vim (modes, :wq, :q!, search, undo) or nano to edit config over SSH, because production servers have no GUI editor and vi is the editor most likely to be installed.',
          concepts: ['Paging with less', 'Following logs with tail -f and -F', 'Vim modes and essential commands', 'Backing up config before editing'],
          quiz: [
            ['How do you save and quit in vim?', ':wq (or :x) from normal mode.'],
            ['How do you quit vim without saving?', ':q!'],
            ['How do you keep following a log that gets rotated?', 'tail -F, which reopens the file by name.'],
          ],
          prereqs: ['Navigating and managing files'],
        },
        {
          title: 'Text tools for log triage',
          description: 'grep, cut, sort, uniq -c, wc, awk and sed combined in pipelines answer real questions fast: which IPs hit the API most, how many 5xx responses in the last hour, which config line changed. Deeper scripting is covered in track-bash.',
          concepts: ['grep with context and inversion', 'Counting with sort and uniq -c', 'Field extraction with awk and cut', 'In-place substitution with sed -i'],
          quiz: [
            ['Top 10 client IPs in an nginx access log?', 'awk \'{print $1}\' access.log | sort | uniq -c | sort -rn | head.'],
            ['Which grep flag shows lines around a match?', '-C <n> (or -A and -B for after and before).'],
            ['Why must input be sorted before uniq?', 'uniq only collapses adjacent duplicate lines.'],
          ],
          prereqs: ['Standard streams, pipes and redirection'],
        },
        {
          title: 'Archives and compression',
          description: 'tar bundles files and gzip, xz or zstd compress them; the flags to create, list and extract (czf, tzf, xzf, -C) and zip for colleagues on Windows matter for backups, release artefacts and moving logs off a server.',
          concepts: ['Creating and extracting tar archives', 'gzip, xz and zstd compared', 'Listing archive contents before extracting', 'Reading compressed logs with zcat and zgrep'],
          quiz: [
            ['Create a gzipped archive of /etc.', 'tar czf etc.tar.gz /etc.'],
            ['Extract an archive into /opt/app.', 'tar xzf app.tar.gz -C /opt/app.'],
            ['How do you search a rotated .gz log without extracting it?', 'zgrep <pattern> file.gz.'],
          ],
          prereqs: ['Navigating and managing files'],
        },
      ],
    },
    {
      title: 'Users, Permissions and Remote Access',
      description: 'Who can do what on a machine and how you get onto it. Hardening (SSH, sudo policy, PAM) is in track-linux-security.',
      topics: [
        {
          title: 'Users and groups',
          description: 'Accounts live in /etc/passwd, password hashes in /etc/shadow and memberships in /etc/group; useradd, usermod -aG, id and groups manage them, and system users with a nologin shell are how services run without root.',
          concepts: ['/etc/passwd and /etc/shadow fields', 'Creating users and adding to groups', 'Primary and supplementary groups', 'System accounts with nologin shells'],
          quiz: [
            ['Add an existing user to the docker group.', 'usermod -aG docker <user>, then log in again.'],
            ['What happens if you omit -a in usermod -G?', 'The user is removed from every supplementary group not listed.'],
            ['Which account has UID 0?', 'root.'],
          ],
          prereqs: ['The Linux filesystem hierarchy'],
        },
        {
          title: 'File permissions, ownership and umask',
          description: 'Read, write and execute bits for user, group and others in symbolic and octal form; chmod, chown and umask, and what execute means on a directory (permission to enter it and reach files by name).',
          concepts: ['rwx bits for user, group and others', 'Octal modes such as 644 and 755', 'chown and chgrp', 'umask and default modes', 'Execute permission on directories'],
          quiz: [
            ['What does chmod 750 grant?', 'Owner rwx, group r-x, others nothing.'],
            ['With umask 022, what mode does a new file get?', '644.'],
            ['What does x mean on a directory?', 'Permission to enter it and access entries by name.'],
          ],
          prereqs: ['Users and groups'],
        },
        {
          title: 'sudo and administrative access',
          description: 'sudo runs a single command as root and logs it, unlike sharing the root password; sudo -i versus sudo -s, editing sudoers safely with visudo and drop-ins in /etc/sudoers.d, and why one syntax error there can lock every admin out.',
          concepts: ['sudo versus su', 'Root login shells with sudo -i', 'visudo and /etc/sudoers.d', 'Group-based sudo access'],
          quiz: [
            ['Why edit sudoers with visudo?', 'It checks the syntax before saving, so a typo cannot break sudo.'],
            ['Which group grants sudo by default?', 'sudo on Ubuntu and Debian, wheel on the RHEL family.'],
          ],
          prereqs: ['Users and groups'],
        },
        {
          title: 'Debugging permission denied',
          description: 'A methodical check when a service cannot read a file: the user the process runs as, owner and mode of the file and of every parent directory, noexec or read-only mounts, and SELinux or AppArmor denials that override classic permissions.',
          concepts: ['Finding the user a process runs as', 'Checking every directory with namei -l', 'noexec and read-only mounts', 'Spotting SELinux and AppArmor denials'],
          quiz: [
            ['Which command shows permissions on every component of a path?', 'namei -l /path/to/file.'],
            ['A file is 644 but nginx gets permission denied. What else could it be?', 'A parent directory without x for nginx\'s user, or an SELinux or AppArmor denial.'],
            ['How do you check whether SELinux is enforcing?', 'getenforce.'],
          ],
          prereqs: ['File permissions, ownership and umask'],
        },
        {
          title: 'SSH keys, config and file transfer',
          description: 'Key-based login with ssh-keygen -t ed25519 and ssh-copy-id, a ~/.ssh/config with host aliases and ProxyJump through a bastion, the strict permissions sshd expects on ~/.ssh, and copying files with scp and rsync.',
          concepts: ['Generating ed25519 key pairs', 'authorized_keys and required permissions', 'Host aliases and ProxyJump in ssh config', 'scp versus rsync for transfers'],
          quiz: [
            ['What permissions should ~/.ssh and authorized_keys have?', '700 for ~/.ssh and 600 for authorized_keys.'],
            ['Which ssh option connects through a bastion host?', '-J (ProxyJump).'],
            ['Why prefer rsync over scp for large directories?', 'It copies only differences and can be re-run to finish an interrupted transfer.'],
          ],
          prereqs: ['File permissions, ownership and umask'],
        },
      ],
    },
    {
      title: 'Processes and Signals',
      description: 'What is running, what it costs, and how to stop it cleanly.',
      topics: [
        {
          title: 'Processes, PIDs and process states',
          description: 'Every process has a PID, a parent and a state (R running, S sleeping, D uninterruptible I/O wait, Z zombie, T stopped); ps aux, ps -ef, pstree and /proc/<pid> show what is running, who started it and with which arguments.',
          concepts: ['ps aux and ps -ef output', 'Parent and child processes', 'Process states R, S, D, Z and T', 'Inspecting /proc/<pid>'],
          quiz: [
            ['What does state D mean?', 'Uninterruptible sleep, usually waiting on disk or network I/O.'],
            ['Which process is PID 1 on most modern distributions?', 'systemd.'],
            ['How do you see the full command line of PID 1234?', 'ps -p 1234 -o args (or read /proc/1234/cmdline).'],
          ],
          prereqs: ['Shell basics and getting help'],
        },
        {
          title: 'Monitoring with top and htop',
          description: 'Reading top\'s header (load average, CPU split into us, sy, wa and st, memory and swap) and process list (RES versus VIRT, %CPU above 100 on multi-core machines), sorting by memory or CPU, and htop for a friendlier tree view.',
          concepts: ['The top summary header', 'CPU states us, sy, wa and st', 'RES versus VIRT memory', 'Sorting and filtering in top and htop'],
          quiz: [
            ['What does high wa in top indicate?', 'CPUs are idle while waiting for I/O to complete.'],
            ['What is st (steal) time?', 'Time a virtual CPU waited while the hypervisor served another guest.'],
            ['Why can a process show 250% CPU?', '%CPU is per core, so it is using about 2.5 cores.'],
          ],
          prereqs: ['Processes, PIDs and process states'],
        },
        {
          title: 'Signals and stopping processes',
          description: 'kill sends signals: SIGTERM (15) asks a process to clean up, SIGKILL (9) cannot be caught, SIGHUP often reloads config and SIGINT is Ctrl+C. Why reaching for kill -9 first loses in-flight work, and how pkill and killall select by name.',
          concepts: ['SIGTERM versus SIGKILL', 'SIGHUP for config reloads', 'kill, pkill and killall', 'Graceful shutdown in applications'],
          quiz: [
            ['Which signals cannot be caught or ignored?', 'SIGKILL and SIGSTOP.'],
            ['Which signal does kill send by default?', 'SIGTERM (15).'],
            ['Why avoid kill -9 as the first step?', 'The process cannot flush buffers, close connections or remove lock files.'],
          ],
          prereqs: ['Processes, PIDs and process states'],
        },
        {
          title: 'Background jobs, nohup and tmux',
          description: 'Running work that must survive a dropped SSH session: & with jobs, fg and bg, nohup and disown, and tmux sessions you can detach from and reattach to; and why long-lived services belong in systemd instead.',
          concepts: ['Job control with &, fg and bg', 'nohup and disown', 'tmux sessions and detaching', 'When to use systemd instead'],
          quiz: [
            ['Why does a running command die when the SSH session drops?', 'The shell sends SIGHUP to its jobs when the terminal closes.'],
            ['How do you detach from tmux?', 'Ctrl+b, then d.'],
            ['How do you reattach to a named tmux session?', 'tmux attach -t <name>.'],
          ],
          prereqs: ['Signals and stopping processes'],
        },
        {
          title: 'Zombie and orphan processes',
          description: 'A zombie has exited but its parent has not called wait() to collect its status; an orphan\'s parent died and it is re-parented to PID 1 or a subreaper. Why you cannot kill a zombie and must fix or restart its parent instead.',
          concepts: ['Reaping exit status with wait', 'Zombies and the process table', 'Orphans re-parented to init', 'Fixing a parent that does not reap'],
          quiz: [
            ['Can kill -9 remove a zombie?', 'No, it is already dead; the parent must reap it, or be killed so PID 1 adopts and reaps it.'],
            ['What does a zombie hold on to?', 'A process table entry and its PID, not memory or CPU.'],
            ['Who adopts an orphan process?', 'PID 1, or the nearest subreaper.'],
          ],
          prereqs: ['Processes, PIDs and process states'],
        },
      ],
    },
    {
      title: 'systemd, Boot and Logs',
      description: 'How a server starts, how services are run and supervised, and where their output goes.',
      topics: [
        {
          title: 'The Linux boot process',
          description: 'Firmware (UEFI or BIOS) loads GRUB, GRUB loads the kernel and initramfs, the kernel mounts the root filesystem and starts systemd as PID 1, which brings units up towards a target; knowing the stages tells you where a boot failure happened.',
          concepts: ['UEFI and BIOS firmware', 'GRUB and kernel parameters', 'initramfs and mounting root', 'systemd targets replacing runlevels'],
          quiz: [
            ['What is the initramfs for?', 'A temporary root with the drivers and tools needed to mount the real root filesystem.'],
            ['Which target is the usual non-graphical server state?', 'multi-user.target.'],
            ['How do you see how long each unit took at boot?', 'systemd-analyze blame.'],
          ],
          prereqs: ['Processes, PIDs and process states'],
        },
        {
          title: 'systemd units and systemctl',
          description: 'systemd manages services, sockets, timers and mounts as units; systemctl start, stop, restart, reload, enable --now and status, unit file locations (/usr/lib versus /etc/systemd/system), drop-in overrides with systemctl edit, and daemon-reload.',
          concepts: ['Unit types and unit files', 'start versus enable', 'Reading systemctl status output', 'Drop-in overrides with systemctl edit', 'daemon-reload after changes'],
          quiz: [
            ['What is the difference between start and enable?', 'start runs the unit now; enable makes it start at boot.'],
            ['What must you run after editing a unit file by hand?', 'systemctl daemon-reload.'],
            ['How do you list failed units?', 'systemctl --failed.'],
          ],
          prereqs: ['The Linux boot process'],
        },
        {
          title: 'Running an application as a systemd service',
          description: 'Writing a unit for your own API: ExecStart, User and Group, WorkingDirectory, EnvironmentFile, Restart=on-failure with RestartSec, and WantedBy=multi-user.target, so the app starts at boot, runs without root and recovers from crashes.',
          concepts: ['The [Unit], [Service] and [Install] sections', 'Restart policies and RestartSec', 'Running as a dedicated user', 'EnvironmentFile for configuration'],
          quiz: [
            ['Which setting restarts a service only when it fails?', 'Restart=on-failure.'],
            ['Which [Install] setting starts a service in a normal server boot?', 'WantedBy=multi-user.target.'],
            ['Which Type suits a process that stays in the foreground?', 'Type=simple (the default) or Type=exec.'],
          ],
          prereqs: ['systemd units and systemctl'],
        },
        {
          title: 'Reading logs with journalctl',
          description: 'The systemd journal captures stdout, stderr and syslog for every unit; journalctl -u, -f, -b, --since, -p err and -o json filter it, and a persistent journal keeps logs across reboots. Plain files under /var/log still matter for nginx and many apps.',
          concepts: ['Filtering by unit and priority', 'Time ranges with --since and --until', 'Logs from previous boots with -b -1', 'Persistent journal storage and vacuuming'],
          quiz: [
            ['Show the last hour of logs for nginx.', 'journalctl -u nginx --since "1 hour ago".'],
            ['How do you see only kernel messages?', 'journalctl -k (or dmesg).'],
            ['How do you shrink the journal to 500 MB?', 'journalctl --vacuum-size=500M.'],
          ],
          prereqs: ['systemd units and systemctl'],
        },
        {
          title: 'Scheduling jobs with cron',
          description: 'The five crontab fields (minute, hour, day of month, month, day of week), user crontabs versus /etc/cron.d, the minimal environment cron runs with, and capturing output so failed jobs get noticed. systemd timers are covered in track-bash.',
          concepts: ['The five crontab time fields', 'User crontabs and /etc/cron.d', 'Cron environment and PATH pitfalls', 'Capturing cron output and failures'],
          quiz: [
            ['What does 30 2 * * 1 mean?', 'At 02:30 every Monday.'],
            ['Why does a script work in your shell but fail from cron?', 'Cron runs with a minimal environment and PATH and a different working directory.'],
            ['Run a job every 15 minutes.', '*/15 * * * * /path/to/job'],
          ],
          prereqs: ['Standard streams, pipes and redirection'],
        },
        {
          title: 'Log rotation with logrotate',
          description: 'logrotate rotates, compresses and prunes log files on a schedule using rules in /etc/logrotate.d; copytruncate versus a postrotate reload signal, and why an app that keeps writing to a rotated-away file still fills the disk.',
          concepts: ['Rotation rules in /etc/logrotate.d', 'rotate, compress and maxsize options', 'copytruncate versus postrotate reload', 'Dry runs with logrotate -d'],
          quiz: [
            ['How do you test a logrotate config without changing anything?', 'logrotate -d /etc/logrotate.d/<file>.'],
            ['When is copytruncate needed?', 'When the app cannot be told to reopen its log file.'],
          ],
          prereqs: ['Signals and stopping processes'],
        },
      ],
    },
    {
      title: 'Packages and Software',
      description: 'Installing, updating and pinning software the way the distribution expects.',
      topics: [
        {
          title: 'Package management with apt and dnf',
          description: 'apt update refreshes package indexes and apt upgrade installs newer versions, while dnf checks metadata itself; searching, installing, removing, listing installed packages (dpkg -l, rpm -qa) and finding which package owns a file.',
          concepts: ['apt update versus apt upgrade', 'dnf install, upgrade and remove', 'Querying installed packages', 'Finding which package owns a file'],
          quiz: [
            ['What does apt update do?', 'Refreshes the package index; it does not upgrade anything.'],
            ['Which Debian package owns /usr/bin/curl?', 'Find out with dpkg -S /usr/bin/curl.'],
            ['What is the RPM equivalent of dpkg -S?', 'rpm -qf <file>.'],
          ],
          prereqs: ['sudo and administrative access'],
        },
        {
          title: 'Repositories, signing keys and version pinning',
          description: 'Vendor repositories (Docker, Kubernetes, PostgreSQL) are added with a signing key and a sources entry scoped by signed-by; holding versions with apt-mark hold or the dnf versionlock plugin keeps a fleet consistent, and unattended-upgrades applies security fixes.',
          concepts: ['Adding a vendor repository', 'Signing keys and signed-by keyrings', 'Holding package versions', 'Unattended security updates'],
          quiz: [
            ['How do you stop apt from upgrading kubelet?', 'apt-mark hold kubelet.'],
            ['Why is apt-key deprecated?', 'It trusted a key for every repository; keys are now scoped per repository with signed-by.'],
            ['Which package applies automatic security updates on Ubuntu?', 'unattended-upgrades.'],
          ],
          prereqs: ['Package management with apt and dnf'],
        },
        {
          title: 'Installing binaries and managing PATH',
          description: 'Many DevOps tools (kubectl, helm, terraform) ship as single binaries: download, verify with sha256sum, install into /usr/local/bin with the right mode, and make sure PATH finds it; where to persist environment variables for a user or the whole system.',
          concepts: ['Verifying downloads with sha256sum', 'Installing to /usr/local/bin', 'PATH and command lookup order', 'Persisting environment variables'],
          quiz: [
            ['How do you verify a download against a published checksum file?', 'sha256sum -c <file>.sha256, or compare sha256sum output by eye.'],
            ['Why install tools into /usr/local/bin?', 'It is on PATH by default and not managed by the package manager.'],
            ['How do you add a directory to PATH for your user?', 'export PATH="$PATH:/dir" in ~/.bashrc or ~/.profile.'],
          ],
          prereqs: ['File permissions, ownership and umask'],
        },
      ],
    },
    {
      title: 'Storage and Filesystems',
      description: 'Disks, filesystems and the full-disk incidents every on-call engineer meets.',
      topics: [
        {
          title: 'Block devices and partitions',
          description: 'Disks appear as /dev/sda, /dev/vda or /dev/nvme0n1; lsblk, blkid and fdisk -l show devices, partitions and filesystems, and GPT versus MBR decides partition limits. The starting point before using a newly attached cloud volume.',
          concepts: ['Device naming for SATA, NVMe and virtio', 'Inspecting with lsblk and blkid', 'GPT versus MBR', 'Partitioning with fdisk and parted'],
          quiz: [
            ['Which command shows disks and partitions as a tree?', 'lsblk.'],
            ['How does an EBS volume usually appear on current EC2 instances?', 'As an NVMe device such as /dev/nvme1n1.'],
            ['Which partition table supports disks over 2 TiB?', 'GPT.'],
          ],
          prereqs: ['The Linux filesystem hierarchy'],
        },
        {
          title: 'Creating and mounting filesystems',
          description: 'mkfs.ext4 or mkfs.xfs creates a filesystem, mount attaches it to a directory, and /etc/fstab entries by UUID with nofail survive reboots without hanging boot if the disk is missing; test with mount -a before you reboot.',
          concepts: ['ext4 versus XFS', 'mount and umount', 'fstab entries by UUID', 'nofail and testing with mount -a'],
          quiz: [
            ['Why reference disks by UUID in fstab?', 'Device names such as /dev/sdb can change between boots.'],
            ['How do you check a new fstab line before rebooting?', 'mount -a, and findmnt --verify.'],
            ['umount says target is busy. What next?', 'Find the process using it with lsof or fuser -m and stop it.'],
          ],
          prereqs: ['Block devices and partitions'],
        },
        {
          title: 'Disk full: df, du and deleted open files',
          description: 'When df shows 100% used, du -sh and ncdu find the heavy directory, df -i reveals inode exhaustion from millions of small files, and lsof +L1 finds deleted files still held open by a process, which keep using space until it restarts.',
          concepts: ['df -h versus du -sh', 'Inode exhaustion with df -i', 'Deleted but open files with lsof +L1', 'Safe cleanup of logs and caches'],
          quiz: [
            ['df shows the disk full but du finds much less. Why?', 'Deleted files are still held open by a process; restart it or truncate the file via /proc/<pid>/fd.'],
            ['Writes fail although df -h shows free space. What do you check?', 'Inodes, with df -i.'],
            ['How do you empty a log file without deleting it?', 'truncate -s 0 <file> (or : > <file>).'],
          ],
          prereqs: ['Creating and mounting filesystems'],
        },
        {
          title: 'LVM volumes and online resizing',
          description: 'LVM pools disks into volume groups and carves logical volumes that can grow while mounted; pvcreate, vgcreate, lvcreate and lvextend -r extend a filesystem without downtime, which is why RHEL-family installers use LVM by default.',
          concepts: ['Physical volumes, volume groups and logical volumes', 'Creating a logical volume', 'Growing with lvextend -r', 'LVM snapshots'],
          quiz: [
            ['What does -r do in lvextend -r?', 'Resizes the filesystem together with the logical volume.'],
            ['How do you add a new disk to a volume group?', 'pvcreate /dev/<disk>, then vgextend <vg> /dev/<disk>.'],
            ['Can XFS be shrunk?', 'No, XFS can only grow.'],
          ],
          prereqs: ['Creating and mounting filesystems'],
        },
        {
          title: 'Growing a cloud disk without downtime',
          description: 'After enlarging an EBS or persistent disk at the provider, the OS still sees the old partition size: growpart extends the partition, then resize2fs (ext4) or xfs_growfs (XFS) grows the filesystem, all while it stays mounted.',
          concepts: ['Resizing the volume at the provider', 'Extending the partition with growpart', 'resize2fs for ext4', 'xfs_growfs for XFS'],
          quiz: [
            ['Which tool grows a mounted XFS filesystem?', 'xfs_growfs <mountpoint>.'],
            ['After resizing the volume, lsblk shows a bigger disk but df is unchanged. Why?', 'The partition and filesystem still need growing with growpart and resize2fs or xfs_growfs.'],
          ],
          prereqs: ['Creating and mounting filesystems'],
        },
      ],
    },
    {
      title: 'Networking on Linux',
      description: 'Configuring and debugging the network from a server\'s point of view. Protocol theory lives in track-networking.',
      topics: [
        {
          title: 'Interfaces, IP addresses and routes',
          description: 'ip addr, ip link and ip route from iproute2 replace ifconfig and route: reading interface state, addresses in CIDR form, the default gateway and route selection, and how netplan or NetworkManager persist the configuration.',
          concepts: ['ip addr and ip link', 'Routing table and default gateway', 'Choosing a route with ip route get', 'Persistent config with netplan or NetworkManager'],
          quiz: [
            ['Which command shows the default gateway?', 'ip route, looking for the default entry.'],
            ['Which route will traffic to 8.8.8.8 take?', 'Check with ip route get 8.8.8.8.'],
            ['What replaced ifconfig?', 'The ip command from iproute2.'],
          ],
          prereqs: ['Shell basics and getting help'],
        },
        {
          title: 'DNS resolution on Linux',
          description: 'How a name becomes an address: /etc/nsswitch.conf order, /etc/hosts, /etc/resolv.conf and the systemd-resolved stub at 127.0.0.53; dig and getent hosts tell you whether a failure is the resolver, the record or the application.',
          concepts: ['nsswitch.conf and lookup order', '/etc/hosts overrides', 'resolv.conf and systemd-resolved', 'Querying with dig and getent'],
          quiz: [
            ['Why can dig resolve a name that the app cannot?', 'dig queries DNS directly and skips /etc/hosts and nsswitch; getent hosts follows the same path as applications.'],
            ['What is 127.0.0.53 in resolv.conf?', 'The local systemd-resolved stub resolver.'],
            ['How do you query a specific DNS server?', 'dig @1.1.1.1 example.com.'],
          ],
          prereqs: ['Interfaces, IP addresses and routes'],
        },
        {
          title: 'Ports, sockets and listening services',
          description: 'ss -tulpn lists listening TCP and UDP sockets with their processes; a service bound to 127.0.0.1 is unreachable from other hosts while 0.0.0.0 listens on every interface; finding what holds a port and reading TCP states such as TIME_WAIT.',
          concepts: ['Listing sockets with ss -tulpn', 'Bind address 127.0.0.1 versus 0.0.0.0', 'Finding the process on a port', 'TCP connection states'],
          quiz: [
            ['Which process is listening on port 8080?', 'ss -ltnp \'sport = :8080\' or lsof -i :8080.'],
            ['curl localhost works on the server but not from another host. Why?', 'The app is bound to 127.0.0.1, or a firewall blocks the port.'],
            ['Why can binding to port 80 fail as a normal user?', 'Ports below 1024 need root or the CAP_NET_BIND_SERVICE capability.'],
          ],
          prereqs: ['Interfaces, IP addresses and routes'],
        },
        {
          title: 'Testing connectivity end to end',
          description: 'A layered check from the client: ping and mtr for reachability, nc -zv for an open port, curl -v for TLS and HTTP, then host firewalls and cloud security groups; telling connection refused (nothing listening) apart from a timeout (packets dropped).',
          concepts: ['Reachability with ping and mtr', 'Port checks with nc -zv', 'HTTP and TLS detail with curl -v', 'Refused versus timed out', 'Ruling out firewalls and security groups'],
          quiz: [
            ['What does "connection refused" usually mean?', 'The host is reachable but nothing is listening on that port, or a firewall actively rejects it.'],
            ['What does a connection timeout usually mean?', 'Packets are dropped, typically by a firewall or security group, or there is a routing problem.'],
            ['Why can ping fail while HTTP works?', 'ICMP is blocked by a firewall or security group.'],
          ],
          prereqs: ['Ports, sockets and listening services', 'DNS resolution on Linux'],
        },
        {
          title: 'Capturing traffic with tcpdump',
          description: 'tcpdump captures packets on an interface filtered by host, port and protocol; -nn, -i any and -w for a pcap file to open in Wireshark settle arguments about whether a request ever left one server or reached another.',
          concepts: ['Capture filters by host and port', 'Reading the TCP handshake in output', 'Writing pcap files for Wireshark', 'Capturing safely on busy servers'],
          quiz: [
            ['Capture HTTPS traffic to 10.0.0.5 on any interface.', 'tcpdump -i any -nn host 10.0.0.5 and port 443.'],
            ['What does -nn do?', 'Stops tcpdump resolving host names and port names.'],
            ['How do you save a capture for Wireshark?', 'tcpdump -w capture.pcap with your filter.'],
          ],
          prereqs: ['Testing connectivity end to end'],
        },
      ],
    },
    {
      title: 'Performance and Troubleshooting',
      description: 'Turning "the server is slow" into a specific cause with the standard tools.',
      topics: [
        {
          title: 'Load average and CPU pressure',
          description: 'Load average counts runnable tasks plus tasks in uninterruptible I/O wait over 1, 5 and 15 minutes, so it only means something against the CPU count; mpstat, vmstat and pidstat separate CPU saturation from I/O wait and steal.',
          concepts: ['Reading 1, 5 and 15 minute load', 'Load relative to CPU count with nproc', 'Per-CPU view with mpstat', 'Run queue in vmstat'],
          quiz: [
            ['Load average is 8 on a 4-core machine. What does that suggest?', 'About twice as much runnable work as CPUs, unless much of it is tasks blocked on I/O.'],
            ['Why can load be high while CPUs are idle?', 'On Linux, tasks waiting in D state on I/O count towards load.'],
            ['Which vmstat column shows runnable processes?', 'r.'],
          ],
          prereqs: ['Monitoring with top and htop'],
        },
        {
          title: 'Memory, swap and the OOM killer',
          description: 'The available column in free -h, not free, says whether memory is short, because page cache is reclaimable; si and so in vmstat show swap pressure, and when memory runs out the kernel\'s OOM killer picks a victim and logs it to the kernel log.',
          concepts: ['Used, free, buff/cache and available', 'Page cache and reclaimable memory', 'Swap activity with vmstat', 'OOM killer logs and oom_score_adj'],
          quiz: [
            ['Which free column shows memory usable by new processes?', 'available.'],
            ['How do you confirm the OOM killer ended a process?', 'Look for "Out of memory: Killed process" in dmesg or journalctl -k.'],
            ['Is a large buff/cache figure a problem?', 'Usually not; the kernel frees cache when applications need memory.'],
          ],
          prereqs: ['Monitoring with top and htop'],
        },
        {
          title: 'Disk I/O bottlenecks',
          description: 'iostat -xz 1 shows per-device utilisation, await latency and queue size, iotop or pidstat -d names the process generating I/O, and cloud volumes have IOPS and throughput caps that look exactly like a slow disk.',
          concepts: ['iostat -xz columns', 'Per-process I/O with iotop and pidstat -d', 'Latency versus throughput', 'Cloud volume IOPS limits'],
          quiz: [
            ['Which iostat columns show average I/O latency?', 'r_await and w_await (await on older versions).'],
            ['A cloud volume hits its provisioned IOPS. What do you see?', 'IOPS flat at the ceiling while await and queue size climb.'],
            ['Which tool shows the process doing the most disk I/O?', 'iotop, or pidstat -d 1.'],
          ],
          prereqs: ['Load average and CPU pressure'],
        },
        {
          title: 'The first 60 seconds on a slow server',
          description: 'A fixed checklist before guessing: uptime, dmesg | tail, vmstat 1, mpstat -P ALL 1, pidstat 1, iostat -xz 1, free -m, sar -n DEV 1 and top, read through the USE method (utilisation, saturation, errors). Long-term metrics belong to track-observability.',
          concepts: ['The USE method', 'A fixed triage command checklist', 'Kernel errors in dmesg', 'Network throughput with sar -n DEV'],
          quiz: [
            ['What does USE stand for?', 'Utilisation, saturation and errors, checked for every resource.'],
            ['Which package provides sar, iostat, mpstat and pidstat?', 'sysstat.'],
            ['Why check dmesg early?', 'It shows OOM kills, disk errors and dropped packets that the application never logs.'],
          ],
          prereqs: ['Load average and CPU pressure', 'Memory, swap and the OOM killer', 'Disk I/O bottlenecks'],
        },
        {
          title: 'Tracing processes with strace and lsof',
          description: 'strace -p shows the system calls a live process is making (stuck on a read, a connect or a missing file), -f follows children and -e filters; lsof lists open files and sockets per process. Both explain hangs that logs never mention.',
          concepts: ['Attaching with strace -p', 'Filtering syscalls with -e trace', 'Timing syscalls with -T and -c', 'Open files and sockets with lsof'],
          quiz: [
            ['How do you see why a process hangs?', 'strace -p <pid> to see the system call it is blocked in.'],
            ['What does strace -c show?', 'A summary of system call counts, errors and time.'],
            ['Which files does PID 1234 have open?', 'lsof -p 1234, or ls -l /proc/1234/fd.'],
          ],
          prereqs: ['Processes, PIDs and process states'],
        },
        {
          title: 'File descriptor limits and kernel tunables',
          description: '"Too many open files" means a process hit its nofile limit: read /proc/<pid>/limits, raise it with ulimit, limits.conf or LimitNOFILE in the systemd unit; and sysctl tunables such as net.core.somaxconn and vm.swappiness, persisted in /etc/sysctl.d.',
          concepts: ['Soft and hard nofile limits', 'LimitNOFILE for systemd services', 'Reading /proc/<pid>/limits', 'Persisting sysctl settings in /etc/sysctl.d'],
          quiz: [
            ['Why does raising limits.conf not help a systemd service?', 'limits.conf is applied by PAM at login; services get their limits from the unit, so set LimitNOFILE.'],
            ['How do you apply sysctl files without rebooting?', 'sysctl --system (or sysctl -p <file>).'],
            ['What does net.core.somaxconn limit?', 'The maximum accept queue length for a listening socket.'],
          ],
          prereqs: ['Running an application as a systemd service'],
        },
      ],
    },
    {
      title: 'Projects',
      style: 'project',
      description: 'Servers you build, break and fix yourself.',
      topics: [
        {
          title: 'Project: deploy a web API on a bare VM',
          description: 'Provision an Ubuntu VM, create a non-root deploy user with SSH keys, run a small API as a systemd service with an EnvironmentFile, put nginx in front as a reverse proxy with a Let\'s Encrypt certificate, and rotate its logs.',
          concepts: ['Create the deploy user and SSH access', 'Write and enable the systemd unit', 'Configure nginx as a reverse proxy', 'Add TLS with certbot', 'Rotate logs and verify crash recovery'],
          quiz: [
            ['How do you prove the service recovers from a crash?', 'kill -9 its main PID and confirm systemd restarts it.'],
            ['Which nginx directive forwards requests to the API?', 'proxy_pass.'],
          ],
          prereqs: ['Running an application as a systemd service', 'SSH keys, config and file transfer'],
        },
        {
          title: 'Project: break-and-fix troubleshooting lab',
          description: 'Script a set of faults on a test VM (a disk filled by a deleted open file, a runaway CPU process, a service bound to 127.0.0.1, a bad fstab line, a parent directory without execute permission) and diagnose each from symptoms alone, writing a short runbook per fault.',
          concepts: ['Script reproducible failure scenarios', 'Diagnose each from symptoms only', 'Fix and verify the root cause', 'Write a runbook per fault'],
          quiz: [
            ['How do you recover a VM that drops to emergency mode after an fstab edit?', 'Log in at the emergency shell, remount root read-write if needed, fix /etc/fstab and reboot.'],
            ['Why write a runbook for each fault?', 'So the next on-call engineer can fix it quickly without rediscovering the cause.'],
          ],
          prereqs: ['The first 60 seconds on a slow server', 'Disk full: df, du and deleted open files'],
        },
        {
          title: 'Project: data volume with automated backups',
          description: 'Attach a second disk, put it under LVM with an ext4 or XFS filesystem mounted from fstab, keep an application\'s data on it, schedule nightly rsync or tar backups to another host with retention, grow the volume online and prove a restore works.',
          concepts: ['Attach and partition the new disk', 'Create the LVM volume and filesystem', 'Schedule backups with retention', 'Grow the volume while mounted', 'Test a full restore'],
          quiz: [
            ['Why is a restore test part of the project?', 'An untested backup cannot be trusted when it is needed.'],
            ['Which rsync flags preserve permissions and mirror deletions?', '-a for archive mode and --delete.'],
          ],
          prereqs: ['LVM volumes and online resizing', 'Scheduling jobs with cron'],
        },
        {
          title: 'Project: multi-VM lab network',
          description: 'Build three VMs on a private network: a bastion reachable from your laptop, an app server and a database server reachable only through it; configure ProxyJump and name resolution between hosts, then verify with ss, nc and tcpdump that only intended ports are open.',
          concepts: ['Create VMs on a private network', 'Configure the bastion and ProxyJump', 'Set up name resolution between hosts', 'Verify exposed ports with ss and nc'],
          quiz: [
            ['How do you reach the database server in one command?', 'ssh -J bastion db, or a ProxyJump entry in ~/.ssh/config.'],
            ['How do you check Postgres is reachable from the app server?', 'nc -zv db 5432.'],
          ],
          prereqs: ['Capturing traffic with tcpdump', 'SSH keys, config and file transfer'],
        },
      ],
    },
    {
      title: 'Interview Preparation',
      style: 'reading',
      description: 'The Linux questions asked in backend, DevOps and SRE interviews, grouped by theme.',
      topics: [
        {
          title: 'Linux fundamentals interview questions',
          description: 'Questions from nearly every backend and DevOps screen: hard versus soft links, what an inode holds, reading permission strings like -rwxr-x---, what lives in /etc and /proc, kernel versus shell, and what happens when you type a command.',
          concepts: ['Links and inode questions', 'Permission string questions', 'Filesystem layout questions', 'Explaining command execution'],
          quiz: [
            ['What does -rwxr-x--- mean?', 'A regular file with owner rwx, group r-x and no access for others (750).'],
            ['Hard link versus soft link in one line?', 'A hard link is another name for the same inode; a soft link is a file containing a path.'],
            ['What happens when you type ls and press Enter?', 'The shell parses the line, finds ls on PATH, forks, the child execs the binary, and the shell waits for it to exit.'],
          ],
        },
        {
          title: 'Process and service interview questions',
          description: 'Zombies versus orphans, kill -15 versus kill -9, nohup and &, fork versus exec, what PID 1 does, how systemd restarts a crashed service, how to run something at boot and how to read cron syntax, answered with the commands you would type.',
          concepts: ['Zombie and orphan questions', 'Signal handling questions', 'systemd and boot questions', 'Cron syntax questions'],
          quiz: [
            ['How do you run a program at every boot?', 'Enable a systemd unit with WantedBy=multi-user.target (or use @reboot in cron).'],
            ['fork versus exec?', 'fork creates a copy of the calling process; exec replaces the process image with a new program.'],
          ],
        },
        {
          title: 'Troubleshooting scenario questions',
          description: 'Scenario rounds at product companies: the disk is full but du disagrees, the server is slow, you cannot SSH in, a port is already in use, a service fails after reboot, dig works but the app cannot resolve. Answer as an ordered sequence of checks, not a guess.',
          concepts: ['Structuring a scenario answer', 'Disk and memory scenarios', 'Connectivity and DNS scenarios', 'Service failure after reboot'],
          quiz: [
            ['"Address already in use" on startup. What do you do?', 'Find the holder with ss -ltnp or lsof -i :<port>, then stop it or change the port.'],
            ['A service fails after reboot but starts fine by hand. Likely causes?', 'It is not enabled, or it starts before a dependency such as the network or a mount is ready.'],
            ['You cannot SSH to a VM. What do you check, in order?', 'Reachability, port 22 in firewalls and security groups, sshd running, the right user and key, then the provider\'s console or serial log.'],
          ],
        },
        {
          title: 'Live command-line tasks',
          description: 'Tasks interviewers ask you to type live: count unique IPs in a log, find files over 100 MB changed this week, replace a string across files, list the top memory consumers, show the last 50 error lines of a service and kill every process matching a name.',
          concepts: ['Log counting one-liners', 'find with size and time filters', 'Bulk search and replace', 'Sorting processes by resource use'],
          quiz: [
            ['Top 5 processes by memory?', 'ps aux --sort=-%mem | head -6.'],
            ['Replace foo with bar in every .conf file in /etc/app.', 'sed -i \'s/foo/bar/g\' /etc/app/*.conf.'],
            ['Last 50 error-level lines for a service?', 'journalctl -u <service> -p err -n 50.'],
          ],
        },
      ],
    },
  ],
})
