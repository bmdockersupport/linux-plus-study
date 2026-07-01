/* Mnemonic hints — one FUN, memorable quip per question, INDEX-ALIGNED to
   window.LINUXPLUS.questions (same order). Shown as a 🧠 line in the "Why" box,
   and as an up-front "Cheat" banner when drilling missed questions.
   Keep this array in lockstep with data.js: append a hint whenever a Q is added.
   (Empty string / missing = no hint yet.) */
window.LINUXPLUS_HINTS = [
  // 0
  "Forget the 'a' and you're the office villain — one flag wiped Bob out of every group. -aG = Append (or Apologize).",
  // 1
  "Username, x, and then... your government ID. Field 3 = UID. The system doesn't know your name, just your number.",
  // 2
  "'-r' drags the filesystem along for the ride. No -r and you bought a bigger house but left the furniture on the curb.",
  // 3
  "mask = toss the service in the dungeon and swallow the key. 'disable' just sends it home; 'mask' won't even let it knock.",
  // 4
  "Want the pretty desktop forever? set-default graphical. (Five fingers = a high-five = GUI.)",
  // 5
  "You scribbled new notes in /etc/default/grub — now reprint the menu with mkconfig. (grub-install builds the printer, not the menu.)",
  // 6
  "Whodunit? Ask rpm to 'Query the File': -qf. The f fingers the File's owner.",
  // 7
  "A .timer is just an alarm clock screaming 'WAKE UP!' at its matching .service.",
  // 8
  "lsblk -f = the disk's full dating profile (UUID, filesystem, the works). blkid = just its ID badge.",
  // 9
  "That 't' on /tmp means 'touch your own stuff only.' Sticky bit = no swiping your neighbor's files.",
  // 10
  "umask 027 is a bouncer: owner strolls in (6), group gets a peek (4), everyone else — door slammed (0). = 640.",
  // 11
  "Label gone wrong? restorecon = 'put it back the way Mom had it.' chcon = you rearranging furniture (won't last a relabel).",
  // 12
  "SSH is a germaphobe: if ~/.ssh isn't locked down (700 / 600), it refuses to touch your key. Too open = ghosted.",
  // 13
  "--permanent writes the rule in pen; --reload makes it real. Skip reload and the firewall just shrugs till reboot.",
  // 14
  "+i and the file goes full honey-badger — even root can't touch it till you chattr -i.",
  // 15
  "That 's' lets the file borrow root's badge for a sec. It's how a peasant changes their own password.",
  // 16
  "Debian spills the tea in AUTH.log. RHEL keeps its secrets in /var/log/secure.",
  // 17
  "$? = 'soooo... how'd that go?' 0 means great; anything else means it's sulking.",
  // 18
  "Numbers are nerds — they use LETTERS (-eq -lt -gt). Strings are basic — they use SYMBOLS (= !=). Yes, it's backwards.",
  // 19
  "-p HOST:CONTAINER. Guests knock on the host's door (8080) and get walked to room 80 inside.",
  // 20
  "CMD is a suggestion you can ignore at run time; ENTRYPOINT is the boss who won't budge.",
  // 21
  "Ansible is the houseguest who needs zero setup — just SSHes in with a YAML to-do list. (Puppet & Chef make you install them first.)",
  // 22
  "&& = 'cool, that worked — keep going.'  || = 'welp, it face-planted — try plan B.'",
  // 23
  "&> = scoop up BOTH the good news and the bad news into one file. The '&' is 'errors too, buddy.'",
  // 24
  "Disk swears there's room but writes bounce? You're out of INODES, not space → df -i. Death by a million tiny files.",
  // 25
  "kill -9 = SIGKILL = the unblockable headshot. No cleanup, no mercy. Only after polite 'kill' gets ignored.",
  // 26
  "Ping by IP works but names don't? It's DNS. Check /etc/resolv.conf. (Say it with me: it's ALWAYS DNS.)",
  // 27
  "ss -tulpn = the nosy neighbor: Tcp, Udp, Listening, Pid, Numeric. Say 'tulpn' like a tulip.",
  // 28
  "Who's the memory hog? ps aux --sort=-%mem | head. The minus means 'biggest pig first.'",
  // 29
  "Who's squatting on port 80? lsof -i :80. 'list open files' — and sockets count as files.",
  // 30
  "New kernel won't boot? Don't panic — at the GRUB menu pick the OLD kernel and ride back in.",
  // 31
  "Disk dying? The kernel whispers its pain in dmesg (or journalctl -k). '-k' = kernel's diary.",
  // 32
  "Cron order: Minute, Hour, Day, Month, Weekday — 'My Husband Don't Make Waffles.' Minute FIRST (10 5 = 5:10am, not 10:05).",
  // 33
  "ln -s = make a Shortcut (symbolic link). Drop the -s and you get a hardlink twin instead.",
  // 34
  "sysctl -w sets it NOW; jot it in /etc/sysctl.conf so it survives reboot — otherwise it forgets by morning.",
  // 35
  "modprobe loads it; modinfo is the nosy gossip that reads you its params first.",
  // 36
  "Busted initramfs on RHEL? dracut -f bakes a fresh one. (-f = force, overwrite the stale loaf.)",
  // 37
  "NEVER edit sudoers raw — one typo locks sudo out forever. visudo proofreads before it lets you save.",
  // 38
  "hostnamectl set-hostname = rename the box for keeps. (Plain 'hostname' forgets after reboot.)",
  // 39
  "One-and-done job? 'at' is the one-night stand; cron is the marriage (it repeats).",
  // 40
  "OnCalendar= is an alarm setting — it lives in a .timer, never a .service.",
  // 41
  "Swap recipe: mkswap (format it) THEN swapon (flip it on). Format before you throw the switch.",
  // 42
  "Add ONE person without touching owner/group? setfacl = a guest list (ACL) stuck on top of normal perms.",
  // 43
  "setenforce 0 = SELinux on mute (permissive: it tattles but won't block). setenforce 1 = back to bouncer mode.",
  // 44
  "Kill password logins in sshd_config: PasswordAuthentication no. Keys only — no password, no entry.",
  // 45
  "ssh-copy-id = mail your public key to the server's doormat (authorized_keys) so you stop typing passwords.",
  // 46
  "Need a file's SELinux label? Add -Z. Z is the secret SELinux column (works on ls, ps, id).",
  // 47
  "passwd -l = Lock bob's password (jams a ! in front of the hash). -u unlocks.",
  // 48
  "awk -F: '{print $1}' = chop on colons, grab field 1. awk is the column surgeon.",
  // 49
  "sed -i = edit in place (no -i and it just talks, never touches the file). 'g' = get EVERY match, not just the first.",
  // 50
  "-it = Interactive Terminal. Drop the -it and your shell opens then instantly ghosts you.",
  // 51
  "Podman = Docker without the daemon babysitter. Daemonless, rootless, same commands.",
  // 52
  "chmod +x = flip the 'you may run me' switch. Without it, ./script.sh just snaps 'Permission denied.'",
  // 53
  "-v glues a host folder to a container folder so data survives the container's death. v = 'volume = it lives on.'",
  // 54
  "xargs = the conveyor belt: takes a pile of words and feeds them one-by-one to a command. find ... | xargs rm.",
  // 55
  "rsync -avz = Archive, Verbose, Zip. The Swiss-army copy that resumes and keeps your permissions.",
  // 56
  "find -mtime -1 = 'touched in the last day.' The minus means 'less than N days ago.'",
  // 57
  "Already RUNNING and being greedy? reNICE it — renice changes a LIVE process. (nice only LAUNCHES nice. Don't mix 'em up.)",
  // 58
  "bash script.sh works but ./script.sh fails = the execute bit's missing. chmod +x and try again.",
  // 59
  "iostat & vmstat = heart-rate monitors over time. iostat watches the disks; vmstat watches the vitals.",
  // 60
  "Journal eating your disk? journalctl --vacuum-time=2d sucks out everything older than 2 days.",
  // 61
  "is-enabled = 'will you start at boot?' (yes/no). is-active = 'are you running right now?' Different questions.",
  // 62
  "insmod = jam ONE module in by hand, NO dependency help. Pick it ONLY when the question swears there are no deps.",
  // 63
  "Deps to load too? modprobe = the PRO that drags the dependencies along. insmod can't do that.",
  // 64
  "depmod redraws the module family tree (modules.dep) so modprobe knows who needs whom.",
  // 65
  "known_hosts = your little black book of servers you've met (CLIENT side). Imposter warnings live here.",
  // 66
  "authorized_keys = the SERVER's VIP list of client keys allowed in. (known_hosts is YOUR list; this one is THEIRS.)",
  // 67
  "/etc/ssh/ssh_host_*_key = the server's own ID card that clients jot into known_hosts on first hello.",
  // 68
  "2> /dev/null = chuck the ERROR messages down the black hole. '2' is stderr's channel number.",
  // 69
  "> /dev/null 2>&1 = silence EVERYTHING. Send output to the void, then 'errors too (2>&1).'",
  // 70
  "Add 'single' to the GRUB linux line for single-user (rescue) mode. One word, one user.",
  // 71
  "Want A to wait for B? In A's unit file: After=B. 'A comes After B.' (Before= is the flip side.)",
  // 72
  "Filesystem scrambled? fsck = 'File System ChecK' (say it fast, then blush). Run it on an UNMOUNTED disk.",
  // 73
  "Modern Ubuntu wrangles networking with Netplan (YAML in /etc/netplan). New Ubuntu = Net-plan.",
  // 74
  "-L = Local forward: 'my Local port → out to a remote spot.' L for Local — the one they love to ask.",
  // 75
  "Tunnel with no shell, shoved to the background: -N (no command) + -f (fork off). The 'No-Face' tunnel.",
  // 76
  "timedatectl = the one-stop clock shop: system time, hardware clock, AND timezone in one shot.",
  // 77
  ".gz = gzip's signature. (.bz2 = bzip2, .xz = xz.) The extension snitches on the tool.",
  // 78
  "dpkg installs a single .deb by hand (no internet, no deps). apt is just dpkg with a shopping cart.",
  // 79
  "Need ONE file that opens on any distro? tar it. tar = the universal moving box.",
  // 80
  "Want an UNLOADED module's deps WITHOUT loading it? modinfo — the gossip that reads the label first.",
  // 81
  "Change a file's GROUP = chgrp (or chown :group). chgrp literally says 'change group.'",
  // 82
  "Digital signature = a hash locked with YOUR PRIVATE key. Anyone with your public key checks it's really you.",
  // 83
  "rsyslogd reads /etc/rsyslog.conf by default. Tool name + .conf — done.",
  // 84
  "Tested a firewalld rule live and love it? --runtime-to-permanent freezes it in. (Otherwise it vanishes on reload.)",
  // 85
  "systemd swallowed your logs into a binary belly — journalctl coughs them back up.",
  // 86
  "Put /home on its own partition so a full disk (or a reinstall) doesn't eat the users' stuff.",
  // 87
  "High I/O WAIT dragging the CPU? iostat is the stopwatch on your disks — the CPU's just twiddling thumbs waiting.",
  // 88
  "grep -v = inVert: 'show everything EXCEPT this.' Hide the error lines, keep the rest.",
  // 89
  "grep -ri = Recursive + case-Insensitive. Dig every subfolder, ignore CAPS. The '.' = 'start right here.'",
  // 90
  "grep -E = Extended regex, so (foo|bar)+ works WITHOUT ugly backslashes. E = 'Easy on the backslashes.'",
  // 91
  "grep -A2 = the match plus 2 lines AFTER. A=After, B=Before, C=Context (both sides).",
  // 92
  "grep -c = just Count the matches, don't print them. c = Count, not 'show me.'",
  // 93
  "Trailing 'g' = Global = swap EVERY hit on the line. No g and sed only changes the FIRST one.",
  // 94
  "Plain sed just TALKS to the screen — it doesn't touch the file. Want it saved? You forgot -i.",
  // 95
  "sed -i.bak = edit in place but stash a .bak safety copy first. Paranoia, automated.",
  // 96
  "sed -n '5p' = mute everything (-n), then Print only line 5. Without -n it'd print line 5 twice.",
  // 97
  "sed '/^$/d' = nuke blank lines. '^$' = a line with nothing between start and end; d = delete.",
  // 98
  "usermod -L = Lock bob out (login disabled), account intact. -U Unlocks. (Big L for Lock.)",
  // 99
  "usermod -s = swap the Shell. -s /bin/zsh and bob's a zsh person now.",
  // 100
  "usermod -e = Expiration date. -e 2026-12-31 = 'this account self-destructs New Year's Eve.'",
  // 101
  "Disk full, du says it's empty, deleting frees nothing? A zombie process still clutches a deleted file — restart it (or lsof +L1).",
  // 102
  "Tons of free space but 'No space left'? You ran out of INODES, not blocks → df -i. (The tiny-files trap, again.)",
  // 103
  "Service won't start? Ask WHY first: systemctl status, then journalctl -xeu svc. Read the diary, don't guess.",
  // 104
  "Reaches by IP but not by name = DNS, every time. (It's always DNS.)",
  // 105
  "On RHEL the cool kid is Podman: daemonless, rootless, and talks just like docker.",
  // 106
  "Podman's buddy buildah BUILDS the images. Podman runs 'em, buildah bakes 'em.",
  // 107
  "Want a Podman container to start at boot? podman generate systemd writes the unit file for you.",
  // 108
  "Linux's built-in hypervisor = KVM (in the kernel) + QEMU/libvirt doing the legwork. KVM = Kernel Virtual Machine.",
  // 109
  "virsh = the virtualization shell — start/stop/list your libvirt VMs. Literally 'virt + sh.'",
  // 110
  "Save work in git: add -A (grab it all), then commit -m 'msg' (stamp it). The two-step shuffle.",
  // 111
  "First time grabbing a repo? git clone <url>. Clone = make your own copy of the whole thing.",
  // 112
  "Ansible's YAML to-do list is a playbook — like a sports playbook: exactly what each host should run.",
  // 113
  "Terraform builds cloud infrastructure from code and remembers it in a state file. 'Terra' = it shapes the land.",
  // 114
  "cloud-init = the VM's first-day onboarding: users, SSH keys, packages on first boot, straight from metadata.",
  // 115
  "Best Python shebang: #!/usr/bin/env python3 — 'env' hunts down python3 wherever it hides. Portable.",
  // 116
  "grep found nothing but you KNOW it's there? It's probably hal/HAL — add -i to ignore case.",
  // 117
  "wc spits Lines, Words, Bytes, left to right — 'L-W-B.' (2020 lines, 6786 words, 11328 bytes.)",
  // 118
  ".automount's [Automount] section wants Where, DirectoryMode, TimeOutIdleSec. (Where = the mount point.)",
  // 119
  "cat -n = cat with Numbers down the side. n for Numbered lines.",
  // 120
  "Wanna SEE the actual packets leave? tcpdump = a wiretap on your NIC. Proves the right port's really used.",
  // 121
  "X11 = the old X.Org display server; Wayland is the young upstart replacing it. Old king, new king.",
  // 122
  "Dollars-and-cents formatting = LC_MONETARY. The money one literally says 'monetary.'",
  // 123
  "useradd -D reads its defaults from /etc/default/useradd. (default → /etc/default. Naturally.)",
  // 124
  "Checksums differ after an sftp copy? The file got mangled in transit — re-send it, then re-checksum.",
  // 125
  "repquota -a = REPort QUOTAs on All filesystems. The quota report card.",
  // 126
  "Rocky is RHEL's clone, so it eats .rpm packages. Red-hat family = rpm.",
  // 127
  "Admin group: Red Hat spins the 'wheel'; Debian just calls it 'sudo.' (Greasing the wheel = power.)",
  // 128
  "rsyslog kern.warn = kernel messages, warning-level AND worse. 'facility.severity' — severity means 'this bad or worse.'",
  // 129
  "Silently swallow incoming pings: iptables -A INPUT -p icmp -j DROP. DROP = ignore (no reply); REJECT = sass back.",
  // 130
  "Shared folder where nobody can delete others' files? The Sticky bit again — the /tmp bouncer.",
  // 131
  "Users keep using insecure FTP? Stop nagging — uninstall the FTP software. No client, no crime.",
  // 132
  "Swap on an LVM volume needs more room? Use LVM tools to extend the volume — grow the container it lives in.",
  // 133
  "Got the PID from ps? kill <PID> ends it. (kill = by NUMBER; pkill = by NAME.)",
  // 134
  "Trick: the immutable bit can't block CREATING a NEW file — that bit only guards files that already exist.",
  // 135
  "IRQs + I/O ports + DMA channels = classic PCI card territory. PCI plugs into the motherboard's nervous system.",
  // 136
  "USB printer + CUPS woes? Config sits in /etc/cups/printers.conf; lsusb proves the printer's even on the bus.",
  // 137
  "Can't even 'ls' a directory? You're missing READ on it. (r = see the names; x = enter/use them.)",
  // 138
  "Want your script to fail with status 2? Just say exit 2. The number you exit with IS the exit code.",
  // 139
  "Python has no curly braces — INDENTATION marks the block. Spaces are law.",
  // 140
  "Committed locally and set the remote? Last step: git push — fling your commits up to the server.",
  // 141
  "Which package gives you git? ...git. Sometimes the answer's just staring back at you.",
  // 142
  "Docker = an engine running as a daemon on the host, with a CLI to boss containers around. (Podman = the daemonless rebel.)",
  // 143
  "Firewall VM on an internal net AND the real LAN? Two NICs: host-only + bridged = dual-homed.",
  // 144
  "Agentless = nothing installed on each container; it's watched from afar. Less to install, less drag.",
  // 145
  "Debian's package model = dpkg (the .deb machinery). Debian = Dpkg.",
  // 146
  "Secure tunnel into your home network from afar = OpenSSH. (OpenSSL is the crypto LIBRARY — the 'L' is the trap.)",
  // 147
  "A pager (less/more) feeds you one screenful at a time so a giant file doesn't fire-hose your terminal.",
  // 148
  "A file descriptor = a little number tagging each open file a process holds. (0 in, 1 out, 2 err.)",
  // 149
  "grub-mkconfig GENERATES grub.cfg from /etc/default/grub + /etc/grub.d. (grub-install writes the BOOTLOADER — different job!)",
  // 150
  "PID 1, systemd itself, lives in /usr/lib/systemd/ (with a /lib/systemd shortcut). The boss gets a corner office.",
  // 151
  "Share folders/printers with Windows & Mac? Samba — it speaks Windows' SMB. 'Samba dances with Windows.'",
  // 152
  "ping = knock on a host with ICMP and listen for the echo. 'You there?' 'Pong.'",
  // 153
  "X GUI acting up? xdpyinfo dumps the X display server's stats (screens, extensions). 'X display info.'",
  // 154
  "Time relative to UTC for a place = its time zone. (UTC ± your zone's offset.)",
  // 155
  "New account but no home folder? CREATE_HOME wasn't set (or you skipped -m). No -m, no house.",
  // 156
  "mount = manually hook a filesystem into the tree. (umount unhooks it.)",
  // 157
  "sftp UPLOAD died halfway? reput RESUMES it. (reget resumes a download.) 're' = redo from where it choked.",
  // 158
  "/dev/sdb1 = second disk (b), first partition (1). Letter = which disk; number = which slice.",
  // 159
  "Yank ONE module with no deps? rmmod (remove module). Use modprobe -r if deps need cleanup too.",
  // 160
  "Linux permissions are just three: Read, Write, eXecute. No 'delete' or 'modify' bit exists — distractors love faking those.",
  // 161
  "An app must be compiled against libpam to speak PAM. The 'lib' is the handshake.",
  // 162
  "Want logs to survive reboot? journald Storage=persistent (writes to /var/log/journal). Default 'volatile' = amnesia.",
  // 163
  "The kernel's packet-filter is netfilter; iptables/nftables/firewalld are just remote controls programming it.",
  // 164
  "Change a file's OWNER = chown. (chown = change owner; chgrp = change group. The names don't lie.)",
  // 165
  "One attacker IP hammering you? Quick block: drop it in /etc/hosts.deny — the bouncer's no-entry list.",
  // 166
  "A socket = one endpoint of a connection = IP + port. Two sockets shaking hands = a connection.",
  // 167
  "In top, RES = RESident memory = the REAL physical RAM a process holds. (VIRT is the fantasy number.)",
  // 168
  "Could log in yesterday, not today, and nobody else is hit? Check if the account EXPIRED: chage -l. Time bombs are sneaky.",
  // 169
  "Hardware / driver / bus model (incl. PCI) lives in /sys (sysfs). sys = the system-hardware map.",
  // 170
  "In-RAM 'files' that DISPLAY kernel info = /proc and /sys. They vanish on reboot — pure illusion. (Talking to hardware? That's /dev.)",
  // 171
  "$() = command substitution: run it, paste its OUTPUT here. (Backticks do it too, but $() is the grown-up way. NOT to be confused with $[ ] math!)",
  // 172
  "Compiled = pre-translated to CPU binary (runs solo). Interpreted = needs a chaperone (the interpreter) every single run.",
  // 173
  "Repeating job every midnight? That's cron's whole reason to exist. (at = one-shot only.)",
  // 174
  "Hop onto an existing branch: git checkout testing. (Newer git: git switch.)",
  // 175
  "git commit with no -m? It hurls you into an editor (usually vi) to type the message. Surprise vim!",
  // 176
  "libvirt = the universal remote for hypervisors (libvirtd + virsh + virt-install). It MANAGES them — it isn't one itself.",
  // 177
  "Orchestration monitoring watches health/perf/resources — NOT your Git commit screwups. Version-control errors aren't its job.",
  // 178
  "The open, anyone-can-use CPU architecture = RISC-V. 'V' for the free-for-all (vs locked-down ARM/x86).",
  // 179
  "'Yellow Pages' (YP) grew up and changed its name to NIS. Old phone book, new initials.",
  // 180
  "In less you quit with 'q', not 'X.' (X does nothing — that's the false statement.)",
  // 181
  "By default STDOUT just goes to your terminal — /dev/tty. The screen right in front of you.",
  // 182
  "free -h = RAM report card in Human sizes (GB, not bytes). -h = 'human, please.'",
  // 183
  "grub-install WRITES the bootloader to the MBR. (grub-mkconfig only builds the menu text — do NOT swap these two.)",
  // 184
  "systemd services can boot-start, run in parallel, wait on others, fire on timers, or be masked off. The Swiss-army init.",
  // 185
  "One tool for IP + netmask + gateway = ip. (ifconfig can't set the route — that's the whole trap.)",
  // 186
  "VNC, RDP, SPICE = remote desktops. Caja? That's a FILE MANAGER (MATE's). The odd one out.",
  // 187
  "hwclock reads the HARDWARE clock (the battery RTC on the board) — not the OS clock. Literally 'hardware clock.'",
  // 188
  "Delete the user AND torch their home dir: userdel -r. (-r = remove their stuff too. No -r = orphaned files.)",
  // 189
  "Make a fresh filesystem on a partition: mkfs. 'MaKe FileSystem' — exactly that.",
  // 190
  "scp = fast, scriptable SSH copy — but if it dies mid-transfer it CAN'T resume. (Need resume? sftp's reput.)",
  // 191
  "Carve a logical volume out of a volume group: lvcreate. (The LVM ladder: pvcreate → vgcreate → lvcreate.)",
  // 192
  "Install from a Red Hat repo WITH dependency-solving: yum or dnf. (rpm alone won't fetch deps.)",
  // 193
  "A 'module' loads SEPARATELY — if it were compiled INTO the kernel it wouldn't be a module. That's the false statement.",
  // 194
  "Three permission audiences: Owner, Group, Others (u/g/o). Everybody falls into one bucket.",
  // 195
  "Real PAM control flags: required, requisite, sufficient, optional. 'allowed' is made-up — don't fall for it.",
  // 196
  "journalctl -r = Reverse = newest first. r for 'recent on top.'",
  // 197
  "Packet filtering = peek at a packet's CONTROL INFO (IPs/ports) and check it against ACL rules. Header, not payload.",
  // 198
  "PAM config files live in /etc/pam.d/. (The 'd' = a directory of per-service rule files.)",
  // 199
  "Stop a user from scheduling cron jobs? Add them to /etc/cron.deny. (cron.allow is the VIP-only flip.)",
  // 200
  "Latency hunt kit: ping (is it slow?), traceroute (WHERE's it slow?), iperf (how much bandwidth?).",
  // 201
  "Want to LAUNCH something at low priority? nice it from the start. (renice is for one already running — don't confuse them.)",
  // 202
  "Can log in on tty3 but not tty4? Suspect the tty4 DEVICE FILE is corrupted — check it with ls -l.",
  // 203
  "Files for talking DIRECTLY to devices = /dev. (Send/receive data with hardware → /dev. Just viewing info → /proc or /sys.)",
  // 204
  "Put swap on an SSD and hammer it? The SSD wears out faster — flash cells hate constant writes.",
  // 205
  "X Window System config lives in /etc/X11. (X marks the spot.)",
  // 206
  "Bash integer math = $[ ] (or the nicer $(( )) ). NOT $() — that one captures command OUTPUT. Totally different beast.",
  // 207
  "Python runs two ways: the interactive REPL (type live) or feeding it a whole .py script. Playground vs printed recipe.",
  // 208
  "10 5 * * * = minute 10, hour 5 = 5:10 AM. Minute comes FIRST, so it's NOT 10:05.",
  // 209
  "Storage called 'blobs'? That's Microsoft Azure's word. (AWS says 'buckets'; Azure says 'blobs.')",
  // 210
  "Want it to run identically on ANY distro? Ship it as a CONTAINER — it brings its own little world along.",
  // 211
  "Script VMs from Bash with virsh + virt-install. (virsh drives them; virt-install builds them.)",
  // 212
  "Auto-redeploy crashed containers = self-healing. The orchestra fixes its own broken instruments.",
  // 213
  "License forcing derivatives to stay open under the SAME license = GPL (copyleft). Share-alike, forever.",
  // 214
  "Block staff from certain sites during work hours = a web PROXY. The hall monitor for HTTP.",
  // 215
  "Spot which entries are directories fast? ls -F slaps a / after dir names. F = 'Flag the types.'",
  // 216
  "Two decimals with printf? \"%.2f\" — the .2 means 'two after the dot.' 42.777 → 42.78.",
  // 217
  "BIOS's modern replacement = UEFI. (Bigger disks, GUI setup, secure boot. BIOS is the flip-phone.)",
  // 218
  "Real targets: rescue, multi-user, graphical... 'runlevel7.target' doesn't exist (no runlevel 7). Fake.",
  // 219
  "Stream editors (chew text non-interactively): sed, awk, gawk. They never open a screen — just pipe and process.",
  // 220
  "Set the Wi-Fi network NAME with iwconfig essid. ESSID = the network's name tag.",
  // 221
  "Remote desktops for VMs (KVM): SPICE and VNC. (RDP is more a Windows thing.)",
  // 222
  "Red Hat sets the timezone via /etc/localtime (a link into zoneinfo). Debian uses the /etc/timezone text file.",
  // 223
  "Need to just VIEW shadow/passwd entries, never edit? getent reads them out. It looks, it doesn't touch.",
  // 224
  "ext4 = newest of the original ext family (ext → ext2 → ext3 → ext4). Same bloodline, latest model.",
  // 225
  "gzip ONLY squeezes — it's not a backup tool on its own (no archiving). Pair it with tar to bundle.",
  // 226
  "rsync -z compresses with the zlib library. (Same engine behind gzip.) z = zlib.",
  // 227
  "Red Hat's app-container format here = flatpak (universal desktop-app bundles). Ubuntu's flavor is snaps.",
  // 228
  "Kernel modules live in /lib/modules/<kernel version>/ (mirrored under /usr/lib). One folder per kernel.",
  // 229
  "Let a normal user run a tool with the OWNER's (root's) power = the SUID bit. The 's' that borrows root's badge.",
  // 230
  "See failed login attempts (for lockouts): faillock (older boxes: pam_tally2). 'fail-lock' tracks the flops.",
  // 231
  "Filter journalctl to one app's process ID with OBJECT_PID=. Pin it to a single PID's noise.",
  // 232
  "Stateful firewall = remembers established connections (faster) and spots fragmented-packet shenanigans. Stateless has no memory.",
  // 233
  "Anything in ~/.ssh/config gets overridden by ssh's command-line flags. Precedence: the command line wins.",
  // 234
  "Whole-disk encryption that auto-locks on write and unlocks on read = LUKS (Linux Unified Key Setup).",
  // 235
  "Find the saturated router dropping packets: the traceroute family — mtr, tracepath, traceroute. They map every hop.",
  // 236
  "User can't SSH in? Have them add -vvv (very-very-verbose) — it narrates every step so you see where it dies.",
  // 237
  "A new LVM volume's device file shows up under /dev/mapper/. (device-mapper conjures the node.)",
  // 238
  "First-ever SCSI disk unseen on an IDE-only box? The SCSI driver MODULE isn't loaded — check lsmod, then modprobe it.",
  // 239
  "'Mount point does not exist'? The folder's just missing — mkdir it (sudo if needed) and mount again.",
  // 240
  "The shebang is #! — 'hash-bang' (or 'she-bang'). First line, points at the interpreter.",
  // 241
  "Run a script through Python: python3 myscript.py. Hand the .py to the interpreter.",
  // 242
  "List YOUR cron jobs: crontab -l. (crontab = your personal scheduler. -e edits, -l lists.)",
  // 243
  "Finished the script, repo's ready? Next: git add it to the staging area. Stage BEFORE you commit.",
  // 244
  "'Controller program + two APIs steering the network via software' = SDN (Software-Defined Networking). Brains in software.",
  // 245
  "ONE file bundling a whole VM's config for sharing = an OVA. (OVF is the unpacked folder; OVA is the zipped gift.)",
  // 246
  "Red Hat's hands-free install method = kickstart (a file answers every prompt). Kick it off and walk away.",
  // 247
  "Config management gives consistency/repeatability — 'continuous delivery' is a CI/CD thing, not a direct benefit here. Odd one out.",
  // 248
  "The 'A' in LAMP = Apache (the web server). Linux, Apache, MySQL, PHP.",
  // 249
  "Want a DIRECTORY's own info, not its contents? ls -d. d = 'the dir itself, please.'",
  // 250
  "See it on screen AND save it at once? Pipe to tee — like a T-pipe, the output splits two ways.",
  // 251
  "Boot messages live in the kernel RING BUFFER (read it with dmesg). A circular scratchpad the kernel scribbles in.",
  // 252
  "Your CUSTOM/overridden unit files go in /etc/systemd/system/. (Vendor's are in /usr/lib/systemd/system; /etc wins.)",
  // 253
  "GRUB2 pointing at first disk, first partition: set root=hd(0,1). (hd0 = first drive; ,1 = first partition.)",
  // 254
  "Set IP + mask + gateway from CLI: nmtui (menu) or ip (typed). Both do the full set; ifconfig can't.",
  // 255
  "Xrdp speaks RDP — Microsoft's Remote Desktop Protocol. The name literally carries 'rdp.'",
  // 256
  "Every timezone template lives in /usr/share/zoneinfo. /etc/localtime is just a link INTO this library.",
  // 257
  "Temporarily switch your active group to another you belong to: newgrp. 'new group' for this session only.",
  // 258
  "Linux attaches new storage to the tree at MOUNT POINTS (empty dirs you mount onto). The hooks of the filesystem.",
  // 259
  "Fastest restore? Full weekly + DIFFERENTIAL daily — you only need 2 sets (last full + last diff). Incrementals restore slower.",
  // 260
  "Verify a transferred file's integrity: md5sum or sha512sum — matching hash on both ends = no corruption.",
  // 261
  "Unpack a .tar.gz: tar -zxvf. 'eXtract Ze Vile File' (z=gunzip, x=extract, v=verbose, f=file).",
  // 262
  "Module config lives in /etc/modprobe.d/ and /etc/modules-load.d/ — '/etc/modules.d' isn't a real path. Fake.",
  // 263
  "644 = rw-r--r-- : owner read/write (6), group and others read-only (4,4). 6=rw, 4=r.",
  // 264
  "Locked with the PUBLIC key, opened with the PRIVATE key = asymmetric crypto. Two different keys = asymmetric.",
  // 265
  "SNMP device PUSHING alerts to a collector = traps. (Polling = the server asks; a trap = the device shouts first.)",
  // 266
  "firewalld bundles rules into a ZONE (a trust level like 'public' or 'home'). Pick your zone, get its rule set.",
  // 267
  "Watch a log scroll live as it's written: tail -f. f = 'follow' the file forever.",
  // 268
  "Cage an app in one directory tree so it can't roam the system = chroot. The app thinks that folder IS the whole OS.",
  // 269
  "Test whether your DNS servers resolve correctly? nslookup (or dig) — ask the name server directly.",
  // 270
  "Know the NAME but not the PID? pkill <name> kills by name. (kill needs the number; pkill knows names.)",
  // 271
  "RHEL/Rocky login problem, SELinux off? Auth events hide in /var/log/secure. (Debian's would be auth.log.)",
  // 272
  "One command for IRQs + I/O ports + DMA of ALL devices = lsdev. Device resources at a glance.",
  // 273
  "IOError Errno 13 'Permission denied'? Start with WHO ran it, WHICH file, and WHAT operation failed. A permissions puzzle.",
  // 274
  "Suspect firewall ACLs are too tight? Inspect with firewall-cmd, ufw, or iptables — whichever guards that box.",
  // 275
  "> = write output to a NEW file, clobbering what's there. (>> appends.) One arrow replaces, two arrows add on.",
  // 276
  "Leave Python's REPL back to the shell: exit() (or Ctrl-D). The function with the painfully obvious name.",
  // 277
  "Yank a background job to the FOREGROUND: fg. (bg sends it back; fg brings it front.)",
  // 278
  "Want git add . to skip 3 files? List them in .gitignore. Git then pretends they don't exist.",
  // 279
  "Container ORCHESTRATORS: Kubernetes & Docker Swarm — they herd containers across machines. (Ansible/Puppet just configure.)",
  // 280
  "RHEL already installed, now add VMs on top? Type II hypervisor (rides on a host OS). Type I = bare metal, no host OS.",
  // 281
  "cloud-init is made by Canonical (the Ubuntu folks), NOT Microsoft. That's the false statement.",
  // 282
  "Deploy/replicate containers from predefined IaC = build automation. Code in → environment built automatically.",
  // 283
  "Background process listening for ONE app's client requests = a daemon. (A super-server listens for MANY apps.)",
  // 284
  "Made an empty folder? mkdir (here -v 'verbose' confirms it). touch makes FILES; rmdir DELETES dirs.",
  // 285
  "top's S key = Sum it all up: it hoards every dead child's CPU time into the total (CUMULATIVE). Relative mode forgets the kids; S never forgets.",
  // 286
  "Kernel muttering in its ring buffer? dmesg is the only one that READS the diary. The ls* crew just count your gadgets (blk/pci/usb/dev).",
  // 287
  "Tarissa's stuck as 'OTHER' with read-only crumbs. TWO moves to feed her: join the wheel GANG (add to group) AND stamp the group with x (chmod g+x). One move alone = still starving.",
  // 288
  "Could BIRTH the file but can't FEED it? The directory let you in (create worked) — it's the newborn's INHERITED perms (default ACLs) blocking the write. Blame the crib, not the door.",
  // 289
  "Marching through a pile of data one-by-one till it's gone = a FOR parade. if/case just check a box once; exit slams the door; $() is a command whispering its answer into a variable.",
  // 290
  "Wanna SHOUT to the screen (STDOUT)? print() is the megaphone. input() is the ear (STDIN), return hands a note back, import fetches tools, exit() storms out.",
  // 291
  "Send a job to the shadows of THIS session? Slap an & on the end. nohup is the bodyguard that keeps it alive after you log OUT; >, >>, | just shove output around.",
  // 292
  "Version control does NOT make you cram v1/v2/final_FINAL into filenames — that's the amateur move it exists to KILL (it tracks history internally). Distributed or central, code or not, no-overwrite: all true.",
  // 293
  "Type I sits on the BARE METAL — skin-to-hardware, no OS in between. Type II lounges on top of a host OS. Private/public/hybrid crashed in from the cloud chapter.",
  // 294
  "Not enough disk for everyone's max? Go THIN — hand out space only as it's actually used (overprovision now, buy more later). THICK slams the whole 1.2TB reservation down and won't fit in 1TB.",
  // 295
  "Your whole environment — OS, libraries, security rules — written as text the tool obeys? That's Infrastructure as Code (IaC). Marathon/build-automation/containers all USE it; they aren't it.",
  // 296
  "Need a SPEEDY open-source DB for a busy website? MySQL — the M in LAMP, built for velocity. PostgreSQL chose fancy features over speed; MongoDB is the NoSQL document guy; 'NoSQL' is a genre, not a product.",
  // 297
  "Counting lines that mention 'error'? grep goes PATTERN-then-FILE (grep error file — backward = hunting a file literally named 'error'!), then pipe to wc -l (L=Lines; w=words, c=bytes). One-shot: grep -c.",
  // 298
  "Feeding a systemd service its env vars? Two spoons: Environment= (type them inline) and EnvironmentFile= (load a whole file). Type= is the startup style; PATH is a variable not a directive; EnvironmentParam is fairy dust.",
  // 299
  "Who's the granddaddy of every process? init/systemd — always PID 1, first one out the gate and reaper of all. (PID 0 is the kernel's swapper; PID 2 is kthreadd.)",
  // 300
  "Checking an Ethernet card's speed/duplex? ethtool — the WIRED-NIC whisperer. iwconfig/iwlist are the WIRELESS crowd; netstat counts connections; route draws the map.",
  // 301
  "Desktop ENVIRONMENT = the whole furnished apartment (GNOME/KDE): window manager + panels + file manager + apps, all matching. Login screen = display manager (doorman); window manager just arranges the furniture; file manager is one appliance.",
  // 302
  "Want the date YOUR way (2026-07-09 style)? date +\"%Y-%m-%d\" — the + means 'here comes my format.' timedatectl just dumps the standard blob; cal is a calendar; uptime is load averages.",
  // 303
  "Who's IN the group? getent group NAME (or grep it in /etc/group). Killer trap: it's /etc/group and 'getent group' — NO trailing s! The plural 'groups' command flips it: that lists a USER's groups.",
  // 304
  "Sweeping up files scattered EVERYWHERE via find and piping them in? cpio — the archiver that eats a file list from STDIN. tar wants arguments; dd clones disks; rsync syncs; zip zips. find | cpio -o = the vacuum-cleaner combo.",
  // 305
  "Who does the ACTUAL compiling of open-source Linux apps? gcc (GNU Compiler Collection). configure writes the recipe (Makefile), make follows the recipe (calling gcc), dpkg/rpm just install the finished meal.",
  // 306
  "Reading a file's ACL? getfacl (GET = look). setfacl SETS/changes them; ls -l is plain perms (a trailing + whispers 'ACL lurking here'); ls -Z is SELinux context — wrong flavor.",
  // 307
  "OpenSSH configs all live in /etc/ssh (plus your ~/.ssh) — there's NO /etc/sshd folder, so /etc/sshd/anything is a fake. Mind the d: ssh_config = client, sshd_config = server Daemon.",
  // 308
  "The granddaddy logging STANDARD in Linux? syslog (the protocol/format everyone implements). SMTP mails, FTP transfers, NTP keeps time; journalctl is just a reader TOOL, not a protocol.",
  // 309
  "Want ufw rules with LINE NUMBERS (so you can ufw delete 3)? ufw status numbered. Plain status / status verbose skip the numbers; 'show numeric' is fake; enable just switches it on.",
  // 310
  "What's /etc/services? Just a phone book: service NAME <-> port/protocol (ssh = 22/tcp). It's why 'ufw allow ssh' works. Stores NO rules and blocks nothing — pure lookup.",
  // 311
  "Slam the door on direct root logins everywhere? Set root's shell to /usr/sbin/nologin — login succeeds then instantly bounces. Biometrics/tokens/Kerberos just CHECK identity; deleting root from /etc/passwd nukes the account.",
  // 312
  "Real-time app + database + SSD, need low LATENCY? deadline — it puts a clock on every request. cfq = fairness across many processes; noop = barebones FIFO for least CPU; 'scheduler' is just the config file's name.",
  // 313
  "cd INTO a directory? You need eXecute on it (x = enter/traverse). read just lets you ls the names; write lets you add/remove files. The dash isn't a permission — it's a hole where one isn't.",
  // 314
  "X11 is the STANDARD (spec), not a package — that's the trap. The actual implementers are X.org (classic X server) and Wayland (the modern replacer). CUPS prints; udev spots hot-plugged devices.",
  // 315
  "Upgrade broke a package on Ubuntu? apt-get check hunts broken dependencies. clean just tosses cached downloads; ldd lists libraries; rpm -Va is the Red Hat verifier (wrong family); zypper is SUSE.",
  // 316
  "Username (the TEXT) of who's running the shell? $USER. Its numeric twin is $UID (the ID number). $HOME = home path, $BASH = shell's path, $1 = first argument (positional, not env).",
  // 317
  "Valid Python name? Start with a LETTER or _underscore, then letters/digits/_ only. _mytest wins. Killer trap: 1Test is INVALID — can't START with a digit (digits fine later, like test1). No spaces, no $, no hyphens.",
  // 318
  "Keep a script alive AFTER you log out / close the console? nohup — it ignores the hangup signal. & only backgrounds it in THIS session (dies at logout). >, >>, | just move output. Combo: nohup cmd &",
  // 319
  "Git's four ZONES: working dir -> staging/index -> local repo -> remote repo. A 'blob' is NOT a zone — it's the object type Git stores file contents as (in .git/objects). Odd one out = blob.",
  // 320
  "Full ready-made app for everyone (Gmail-style)? SaaS. Ladder: IaaS = raw infra (you add the OS), PaaS = platform (you add just your code), SaaS = the whole app. Private/public/hybrid are DEPLOYMENT models, not types.",
  // 321
  "Work must survive every reboot? PERSISTENT storage. TEMPORARY (ephemeral) gets wiped on reboot. Thin/thick is a different axis (how space is allocated), and blob is Azure object storage.",
  // 322
  "Nuking a whole tree but want ONE 'you sure?' first? rm -rI (BIG I = prompt once). little -i nags for EVERY file (forever on a big dir); -f asks nothing (and hides errors). Capital=one, lowercase=each.",
  // 323
  "systemctl isolate refuses? The target file says AllowIsolate=no — the bouncer blocking the jump. =yes would allow it; static/disabled are STATES not blockers; Type=oneshot belongs to services, not targets.",
  // 324
  "Which target does this box boot to? systemctl get-default (set-default changes it). /etc/inittab & runlevel are the OLD SysV way; is-enabled is per-SERVICE; 'systemd get-target' is fake.",
  // 325
  "New account's starter dotfiles come from the SKELETON: /etc/skel/. $HOME, ~, /home/userid are where they LAND, not where they're born; /etc holds the global configs.",
  // 326
  "Squeeze it the MOST and watch it happen? tar -cJvf: c=create, BIG J=xz (highest squeeze), v=verbose (watch), f=file. z=gzip (weaker), j=bzip2 (middle). x would EXTRACT, not create.",
  // 327
  "lsmod is just a prettied-up cat of /proc/modules — both list what's LOADED now. modinfo = deep info on ONE module; insmod loads; the *.conf files are config, not the live list.",
  // 328
  "Building from source? FIRST run ./configure — it scouts your system and WRITES the Makefile. Then make builds (calling gcc), make install places it. gcc compiles but doesn't write the recipe; dpkg installs .debs.",
  // 329
  "SELinux mode that WATCHES but doesn't BLOCK? Permissive (logs would-be denials, lets them through — great for testing). Enforcing blocks; disabled is fully off. targeted/MLS aren't modes, they're policy TYPES.",
  // 330
  "Your SSH login key? ~/.ssh/id_rsa (private) + id_rsa.pub (public) — NO '_key' suffix (the made-up trap). /etc/ssh/ssh_host_* are the SERVER's host keys, not yours.",
  // 331
  "Splitting cron/job-scheduler logs to their own file? The cron FACILITY (cron.* -> file). user=general user msgs, kern=kernel, local0-7=your custom buckets. Scheduler = cron.",
  // 332
  "Block SSH silently (no reply, just a timeout)? ufw deny. ufw reject also blocks but SENDS a 'nope' back. 'drop'/'block' aren't real ufw actions; accept/allow let it through. Silent=deny, message=reject.",
  // 333
  "Distributed DATABASE of users + what they can access, across many servers? LDAP (the directory). Kerberos = ticket auth (not the DB); RADIUS = network-access auth; tokens/PKI = auth factors. Directory = LDAP.",
  // 334
  "uptime's three load numbers = 1, 5, and 15 minutes (short/medium/long trend). Same trio in top's header and /proc/loadavg. Not 10, not 20, not 30 — it's 1/5/15.",
  // 335
  "ps speaks THREE dialects: BSD (no dash: ps aux), UNIX (one dash: ps -ef), GNU (two dashes: ps --forest). No 'Linux' or 'numeric' style — those are traps.",
  // 336
  "One file won't delete but others do? First lsattr it — check for the immutable (i) bit. chattr -i is the FIX (after); chown/chmod/umask are the wrong layer. Diagnose with lsattr, cure with chattr.",
  // 337
  "Bash variable assignment = NO spaces around the =. var1=10 wins. 'var1 = 10' runs var1 as a command; $(...)/backticks EXECUTE the value; quotes make it a string. Tight: name=value.",
  // 338
  "Ordered but FROZEN? Python tuple ( ). A list [ ] is ordered but editable; a dict { } is key/value pairs; complex = imaginary numbers; string = one text value. Locked collection = tuple.",
  // 339
  "Cloud running 100% on someone ELSE's shared servers (AWS/Azure)? PUBLIC cloud. Private = your own dedicated gear; hybrid = mix; community = shared by a few related orgs. Third-party = public.",
  // 340
  "Overlay network = a VIRTUAL network laid OVER the real one, via encapsulation (wrap the packet) + tunneling (think VXLAN / container networking). NOT storage — 'page blobs' is the Azure-storage trap.",
  // 341
  "Environment that must NEVER drift from prod? Immutable (build once, replace-don't-edit). Self-replicating/self-healing are orchestration behaviors; Kubernetes is a tool; IaC defines it but doesn't freeze it.",
  // 342
  "Firmware (BIOS/UEFI) hands off to... the BOOTLOADER (GRUB), which loads the kernel. fsck/mount/mkinitrd only run once Linux is up; even Windows needs a bootloader. firmware -> bootloader -> kernel -> init.",
  // 343
  "Apply edited service config WITHOUT kicking users off? systemctl reload (re-reads config, no downtime). restart = stop/start (disrupts); daemon-reload = reload UNIT files (after editing the .service), not app config; mask blocks starting.",
  // 344
  "GNOME's window manager = Mutter. Traps: Muffin (Cinnamon WM), Nemo (Cinnamon file mgr), Dolphin (KDE file mgr), LightDM (a login/display mgr). GNOME -> Mutter.",
  // 345
  "Red Hat's network-time tool? chrony (chronyd/chronyc) — beats legacy ntpd on flaky links. timesyncd is the Debian/systemd-lite one; timedatectl sets local time (not net sync); localectl is locale. RHEL -> chrony.",
  // 346
  "tty login reads the FIRST it finds: .bash_profile -> .bash_login -> .profile (stops at first!). So .bash_profile wins. .bashrc is for non-login/subshells; .bash.bashrc doesn't exist.",
  // 347
  "Persistent link by the device's SERIAL number? /dev/disk/by-id. by-path = physical connection; by-uuid = filesystem UUID; /dev/sdX = volatile raw node; /dev/mapper = LVM/LUKS. Serial -> by-id.",
  // 348
  "dd cloning: if = IN (source), of = OUT (destination). Backup sdc -> sde = if=/dev/sdc of=/dev/sde. FLIP them and you NUKE your source! count=N truncates; if=/dev/zero wipes.",
  // 349
  "Grab a tarball from a website via CLI? wget or curl (HTTP/FTP downloads). dpkg/rpm install local packages; yum/apt pull from repos; tar/gzip just archive; scp/ssh need an account. Download = wget/curl.",
  // 350
  "Highest-priority syslog level = emerg (level 0, 'system unusable'). Scale high->low: emerg, alert, crit, err, warning, notice, info, debug. Lower NUMBER = higher priority. Top = emerg.",
  // 351
  "MAX capacity a link CAN carry = bandwidth. Throughput = what actually gets through (<= bandwidth). Latency = delay; saturation = over capacity (a state); routing = forwarding. Max = bandwidth, actual = throughput.",
  // 352
  "Tickets + single sign-on across servers? Kerberos (one ticket, every Kerberos server trusts it). LDAP = directory DB; RADIUS/TACACS+ = network/device access auth; biometrics = a factor. Tickets = Kerberos.",
  // 353
  "CPU performance OVER TIME (history)? sar (reads sadc's /var/log/sa data, ~a month back). uptime = just-now load; sysstat = the package that ships sar; /proc/cpuinfo = hardware specs; sysctl = kernel params. Trend = sar.",
  // 354
  "Want a var to survive into SUBSHELLS? export it (children inherit exported vars). Just for YOU? ~/.profile (not /etc/profile = everyone). So: export EDITOR='vim' in ~/.profile. No export = current shell only.",
  // 355
  "Background daemon watching the kernel ring buffer for new gadgets and wiring up /dev? udev. X.org/Wayland draw graphics; CUPS prints; X11 is a spec. Device watcher = udev.",
  // 356
  "cron order = min, hour, day-of-month, month, day-of-week ('Man Has Dumb Meetings Weekly'). 0 0 1 * * = 00:00 on day 1 of every month. Two zeros = midnight; the 1 = the 1st.",
  // 357
  "Exists AND is a FILE? [ -f file ] (f=file). -e = exists (any type); -d = directory; -x = executable; -w = writable. Regular file = -f.",
  // 358
  "Python BITWISE AND = & (single ampersand). 'and' is LOGICAL/boolean AND; % is modulo; | is bitwise OR; ** is power. Bits = &, booleans = and.",
  // 359
  "Pause (suspend) a foreground job? Ctrl+Z — then fg/bg to resume. Ctrl+C KILLS it (not pause); nohup detaches; & backgrounds; fg RESUMES. Pause=Ctrl+Z, kill=Ctrl+C.",
  // 360
  "Restrict which TERMINALS root can log in from? /etc/securetty. cron.deny=scheduling; hosts.deny=remote IPs; login.warn/motd=banners. Root+terminals = securetty.",
  // 361
  "Own internal cloud + need extra power without new hardware? Hybrid (private+public mix). Private=all yours; public=all theirs; Type I/II=hypervisors. Mix = hybrid.",
  // 362
  "VM needs its OWN IP as a real node on the host's LAN? Bridged (straight onto the physical net). Host-only=host chat only; NAT=hides behind host IP; multi/dual-homed=# of NICs. Full node = bridged.",
  // 363
  "MongoDB stores data as JSON documents (BSON under the hood). Not relational tables (SQL), not YAML (config), not encrypted. Mongo = JSON docs.",
  // 364
  "Hard link = another NAME for the same inode/data (survives till the LAST link goes — deletion-proof), SAME filesystem only. Symlink = pointer (own inode, crosses FS, breaks if target dies). Same inode = hard.",
  // 365
  "Firmware reads the FIRST sector of disk 1 = the MBR (where the loader lives). /boot/grub = config+kernel; a boot partition is chainloaded by GRUB, not firmware. Firmware -> MBR. (UEFI: the EFI System Partition.)",
  // 366
  "Start a service AT BOOT? systemctl enable. start = now only; restart = stop/start now; disable = opposite; isolate = targets. Boot = enable, now = start (enable --now = both).",
  // 367
  "Hung X session? Ctrl+Alt+Backspace kills+restarts X (back to login). Ctrl+C=interrupt, Ctrl+Z=suspend, Ctrl+Q=unpause terminal, Ctrl+Alt+Delete=reboot menu. Restart X = Ctrl+Alt+Backspace.",
  // 368
  "Packets to OTHER networks go via the default router/gateway. Netmask=defines local subnet; hostname/IP=this host; DNS=names->IPs. Remote exit = default gateway.",
  // 369
  "KDE Plasma file manager = Dolphin. Nautilus=GNOME, Nemo=Cinnamon, Caja=MATE; Kwin=KDE WINDOW mgr; Plasmoid=KDE widget. KDE files = Dolphin.",
  // 370
  "Change timezone for JUST your session? TZ (e.g. TZ='UTC' date). LANG/LC_ALL=whole locale; LC_MONETARY/NUMERIC=money/numbers. Per-session zone = TZ.",
  // 371
  "GUI partition editor = gparted. gdisk/fdisk/parted are CLI; fsck repairs filesystems. Graphical = gparted.",
  // 372
  "Build the executable from source? make (runs the Makefile -> gcc). dpkg/rpm/yum install packages; wget downloads. Flow: ./configure -> make -> make install.",
  // 373
  "Add ONE IP to an existing ipset? ipset add SETNAME 1.2.3.4. create/-n make a new set; save writes to file (do after); a /24 adds a whole subnet. Single IP = ipset add.",
  // 374
  "Fingerprint/face/iris auth? Biometrics ('something you ARE'). Tokens/PKI = 'something you HAVE' (digital); LDAP/Kerberos = single-factor directory/ticket. Body feature = biometrics.",
  // 375
  "List each swap area's type/name/priority? swapon -s (or /proc/swaps). vmstat = swap I/O stats; free = totals; fstab = a file; swapoff = turn it off. Swap details = swapon -s.",
  // 376
  "Bare ps (no options) = only THIS shell's processes. Want everything? ps -e/-A or ps aux / ps -ef. Default is tiny — just your current shell.",
  // 377
  "Reload udev's rules? udevadm (udevadm control --reload-rules). udev is the daemon (can't self-reload); lsusb/lspci/lsdev just list hardware. Control udev = udevadm.",
  // 378
  "Serial/comms port in Linux = /dev/ttyS# (NOT COM# — that's Windows). Find it: dmesg | grep -i ttyS first; setserial/interrupts come later. Serial = ttyS.",
  // 379
  "Install a Python module? pip (from PyPI: pip install X). python/python3 just RUN code; venv makes a virtual env; source activates it. Module install = pip.",
  // 380
  "Which job does fg/bg grab by default? The one with a + in `jobs` output. The - is next-in-line. Bare number/PID/ps don't mark it. Default = plus sign.",
  // 381
  "git config --global = your per-user ~/.gitconfig (all repos). --local (default) = this repo's .git/config; --system = /etc/gitconfig. index=staging, objects=data. Global = ~/.gitconfig.",
  // 382
  "Log who touched which files/dirs (by rules)? auditd (auditctl sets rules, ausearch/aureport read). chroot=jail, LUKS=disk crypto, klist/kinit=Kerberos. File-access audit = auditd.",
  // 383
  "Develop your app but DON'T want to run an OS? PaaS (platform ready-made). IaaS = raw infra (you add OS); SaaS = finished app (no dev); private/hybrid = deployment models. Dev, no OS = PaaS.",
  // 384
  "VM IP stays PRIVATE but reaches the net via the HOST's IP? NAT. Bridged = own LAN IP; host-only = no external; multi/dual-homed = # of NICs. Private+shared = NAT.",
  // 385
  "Keep the app UP for users? Replication — many identical copies, one dies and others serve. Immutability/version-control/automation/docs help a little, but copies = uptime. HA = replication.",
  // 386
  "Sends mail host-to-host? MTA (Transfer Agent — Postfix/Sendmail). MUA = the client you read in (Evolution); MDA = drops mail into local mailboxes. Between servers = MTA.",
  // 387
  "File looks fine but breaks? Hidden nonprinting chars — cat -v shows them (^M, M-...). -n numbers, -s squeezes blanks, -E marks $ line-ends. Reveal the invisible = cat -v.",
  // 388
  "cut's delimiter = the char(s) between FIELDS in a record (cut -d',' -f2). Not just space/colon (those are examples), not line-start/end/EOF. Delimiter = field boundary.",
  // 389
  "Change the boot default target? systemctl set-default X. get-default just SHOWS it; isolate switches NOW (not saved); is-enabled/is-active = service status. Change = set-default.",
  // 390
  "All the timezone template files live in /usr/share/zoneinfo (America/New_York, etc). /etc/timezone & /etc/localtime = your CURRENT zone only; /usr/share/timezone|localtime are fake. Templates = zoneinfo.",];

/* Emoji rebus — a playful visual hook per question, INDEX-ALIGNED to
   window.LINUXPLUS.questions (same order as the hints above). Shown as a big
   centered banner ONLY when drilling missed questions. Read it like a tiny comic:
   question … → … answer. Keep in lockstep with data.js. */
window.LINUXPLUS_EMOJI = [
  "👤➕👥 💥 👥👥👥",                 // 0 usermod -aG dropped from groups
  "📇 3️⃣ 🆔",                        // 1 3rd passwd field = UID
  "💾📈🗂️",                          // 2 lvextend -r (grow LV + FS)
  "⚙️🚫🔒",                          // 3 systemctl mask
  "🖥️ ✋5️⃣ ♾️",                     // 4 set-default graphical
  "📝 ➡️ 📜",                        // 5 grub2-mkconfig
  "📦 ❓ 📄",                         // 6 rpm -qf
  "⏰ ➡️ ⚙️",                        // 7 .timer triggers .service
  "💽 🆔 🔖",                         // 8 lsblk -f / blkid
  "📁🔒🗑️",                          // 9 sticky bit
  "🎭 6️⃣4️⃣0️⃣",                     // 10 umask 027 → 640
  "🏷️ ↩️ ✅",                        // 11 restorecon
  "🔑🚪 🔒❌",                        // 12 ssh key perms too open
  "🧱 🔓 4️⃣4️⃣3️⃣ 📌",               // 13 firewalld --permanent
  "📄🔒 🍯🦡",                        // 14 chattr +i (honey-badger)
  "🆔 🎫 👑",                         // 15 SUID
  "🟥🐧 📜🔐",                        // 16 Debian auth.log
  "❓ ✅ 0️⃣",                        // 17 $?
  "🔢🆚🔤",                          // 18 integer compare letters vs symbols
  "🚪 8️⃣0️⃣8️⃣0️⃣ ➡️ 8️⃣0️⃣",        // 19 docker -p 8080:80
  "📋 ✏️ 🔄",                        // 20 CMD (overridable)
  "🅰️ 🚫🤖 🔑 📄",                   // 21 Ansible agentless
  "✅ ➡️ ✅",                        // 22 &&
  "📤📥 ➡️ 📄",                       // 23 &> both streams
  "💽✅ 🚫✍️ 🔢",                     // 24 df -i inodes
  "🧟 💀 🔫9️⃣",                      // 25 kill -9
  "📡✅ 🔤❌",                        // 26 DNS
  "🔌👂 🌷",                          // 27 ss -tulpn (tulip)
  "🐷 🧠 📊",                         // 28 ps --sort=-%mem
  "🚪8️⃣0️⃣ 👤❓",                     // 29 lsof -i :80
  "🐧🆕💥 ➡️ 🐧⏮️",                  // 30 boot previous kernel
  "💽🤕 📜",                          // 31 dmesg / journalctl -k
  "⏰🕐 📅🗓️📆",                      // 32 cron field order
  "🔗 ➡️ 📄",                        // 33 ln -s
  "⚙️📝 ♾️",                         // 34 sysctl persistent
  "🧩⬆️ ℹ️",                         // 35 modprobe / modinfo
  "🐧🥾 🔧",                          // 36 dracut -f
  "🛡️📝✅",                          // 37 visudo
  "🏷️🖥️ ♾️",                        // 38 hostnamectl
  "⏰ 1️⃣ 🌙",                        // 39 at 2am tomorrow
  "📅⏰ ➡️ ⏱️",                       // 40 OnCalendar → .timer
  "💾🔄 ➡️ ✅",                       // 41 mkswap → swapon
  "👤➕ 📄 🔓",                        // 42 setfacl
  "🛡️ 🔇",                          // 43 setenforce 0
  "🔑 🚫 🔢",                        // 44 PasswordAuthentication no
  "🔑 📮 🚪",                         // 45 ssh-copy-id
  "📄 🏷️ 👀",                        // 46 ls -Z
  "🔑🔒 👤",                          // 47 passwd -l
  "✂️ ➗ 1️⃣",                       // 48 awk -F: '{print $1}'
  "✏️ 🔄 ♻️",                        // 49 sed -i s///g
  "🐳 ⌨️ 💻",                        // 50 docker run -it
  "🐳 🚫😈",                          // 51 podman daemonless
  "📄 ➡️ 🏃",                        // 52 chmod +x
  "💾 🔗 ♾️",                        // 53 -v volume persists
  "🪅 ➡️ 1️⃣1️⃣1️⃣",                  // 54 xargs
  "🔄 📦 🗜️",                        // 55 rsync -avz
  "🔍 📄 🕐",                         // 56 find -mtime -1
  "🏃⚙️ ⬇️ 😌",                       // 57 renice (running)
  "📄 🚫🏃",                          // 58 ./script.sh fails, no +x
  "💽📈 🫀",                          // 59 iostat / vmstat
  "📜 🧹 2️⃣",                        // 60 journalctl --vacuum-time=2d
  "⚙️ 🥾 ❓",                         // 61 systemctl is-enabled
  "🧩 1️⃣ 🔧",                        // 62 insmod (one, no deps)
  "🧩 🤝 🔧",                         // 63 modprobe (deps)
  "🗺️ 🧩",                          // 64 depmod
  "📓 🖥️ (me)",                      // 65 known_hosts (client)
  "🚪✅ 🔑 (them)",                   // 66 authorized_keys (server)
  "🏠 🆔 🔑",                         // 67 ssh_host_*_key
  "❌ ➡️ 🕳️",                        // 68 2> /dev/null
  "🤐 🕳️",                          // 69 > /dev/null 2>&1
  "🥾 1️⃣ 👤",                        // 70 GRUB single
  "🅰️ ⏭️ 🅱️",                       // 71 After=
  "💽🤕 🔧",                          // 72 fsck
  "🐧🆕 🌐 📄",                       // 73 Netplan
  "🏠 ➡️ 🌍 🔌",                     // 74 ssh -L
  "🚇 🚫💻 👻",                       // 75 ssh -N -f
  "🕐💻 🕰️ 🌍",                       // 76 timedatectl
  "🗜️ 📄.gz",                        // 77 gzip
  "📦 🐧 ⬇️",                        // 78 dpkg (.deb)
  "📦 🐧🐧🐧",                        // 79 tar (any distro)
  "🧩 ℹ️ ❓",                         // 80 modinfo (unloaded deps)
  "📄 👥 🔄",                         // 81 chgrp
  "🔏 🔑 ✍️",                        // 82 digital signature
  "📜 ⚙️ .conf",                     // 83 rsyslog.conf
  "🧱✅ 📌",                          // 84 runtime-to-permanent
  "📓 👀",                           // 85 journalctl
  "🏠 ✂️ 💽",                        // 86 /home own partition
  "💽 ⏳ 🐌",                         // 87 iostat (I/O wait)
  "🔍 🚫 'error'",                   // 88 grep -v
  "🔍 📁 🔡",                         // 89 grep -ri
  "🔍 🔣 ( | )",                     // 90 grep -E
  "🔍 ⬇️ 2️⃣",                       // 91 grep -A2
  "🔍 🔢",                           // 92 grep -c
  "✏️ ♻️ ALL",                       // 93 sed g
  "✏️ 🗣️ 🚫📄",                      // 94 sed only prints
  "✏️ 📄💾.bak",                     // 95 sed -i.bak
  "✏️ 5️⃣",                          // 96 sed -n '5p'
  "✏️ ␡ ⬜",                         // 97 sed delete blanks
  "🔒 👤",                           // 98 usermod -L
  "🐚 🔄",                           // 99 usermod -s
  "📅 💣 👤",                         // 100 usermod -e
  "🗑️📄 🤜 🏃",                      // 101 deleted file held open
  "💽✅ 🚫✍️ 🔢",                     // 102 df -i (again)
  "⚙️❓ ➡️ 📓",                       // 103 systemctl status / journalctl
  "📡✅ 🔤❌",                        // 104 DNS (IP ok, name no)
  "🐳 🚫😈 🚫👑",                     // 105 Podman rootless
  "🔨 📦",                           // 106 buildah
  "🐳 ➡️ ⚙️🥾",                      // 107 podman generate systemd
  "🐧❤️ 🖥️",                        // 108 KVM + QEMU
  "🖥️ 🐚",                          // 109 virsh
  "➕ ➡️ 📸",                        // 110 git add ; commit
  "📥 👯",                           // 111 git clone
  "🅰️ 📖",                          // 112 playbook
  "🌍 📜 ♾️",                        // 113 Terraform (IaC + state)
  "☁️ 🐣 🔑",                        // 114 cloud-init first boot
  "#️⃣❗ 🐍3️⃣",                      // 115 shebang python3
  "🔍 🤖 🔡",                         // 116 grep -i Hal
  "📏 📃📝🔢",                        // 117 wc lines/words/bytes
  "📁 ⏰ ⚙️",                         // 118 .automount [Automount]
  "🐱 🔢",                           // 119 cat -n
  "📦 👀 🕵️",                        // 120 tcpdump
  "🖼️👑 ➡️ 🌊",                      // 121 X.Org → Wayland
  "💵 🌍",                           // 122 LC_MONETARY
  "👤 ⚙️ 📁",                        // 123 /etc/default/useradd
  "📦 💔 📡",                         // 124 archive corrupted in transfer
  "📊 💽 ALL",                       // 125 repquota -a
  "🪨 📦",                           // 126 .rpm (Rocky)
  "🛞🟥 / 🌀🟦",                      // 127 wheel (RH) / sudo (Debian)
  "🐧⚠️ 📜 +",                       // 128 kern.warn (and worse)
  "🧱 🏓 🚫 🤫",                      // 129 iptables DROP icmp
  "📁 🔒 🗑️",                        // 130 sticky bit (shared dir)
  "📡 🗑️ 📦",                        // 131 remove FTP packages
  "💾 📈 (LVM)",                     // 132 LVM extend swap
  "🔢 ➡️ 💀",                        // 133 kill (by PID)
  "🔒📄 🆕 🚫",                       // 134 immutable can't block CREATE
  "🔌 🃏 ⚡",                         // 135 PCI (IRQ/IO/DMA)
  "🖨️ 📄 🔌",                        // 136 CUPS printers.conf / lsusb
  "📁 👁️ r",                        // 137 missing read on dir
  "🚪 2️⃣",                          // 138 exit 2
  "🐍 ➡️ ␣␣",                        // 139 Python indentation
  "⬆️ ☁️",                          // 140 git push
  "📦 = git",                        // 141 git package
  "🐳 😈 💻",                         // 142 Docker daemon
  "🧱 🔌🔌",                          // 143 dual-homed (2 NICs)
  "🚫🤖 📡",                          // 144 agentless
  "📦 🐧 (.deb)",                    // 145 dpkg model
  "🔐 🚇 🌍",                        // 146 OpenSSH tunnel
  "📄 📃 👀 1️⃣",                     // 147 pager
  "🔢 = 📄open",                      // 148 file descriptor
  "📝 ➡️ 📜",                        // 149 grub-mkconfig
  "1️⃣ ⚙️ 📁",                       // 150 /usr/lib/systemd (PID 1)
  "🐧 🪟 💃 📂",                      // 151 Samba
  "📡 🏓",                           // 152 ping (ICMP)
  "🖼️ ℹ️",                          // 153 xdpyinfo
  "🕐 🌍 (UTC±)",                    // 154 time zone
  "🏠 🚫 (-m?)",                     // 155 CREATE_HOME not set
  "🔗 📁",                           // 156 mount
  "📤 💔 ↩️",                        // 157 sftp reput (resume upload)
  "💽 b=2️⃣ 1️⃣",                     // 158 /dev/sdb1
  "🧩 ➖",                           // 159 rmmod
  "👁️ ✍️ 🏃",                        // 160 r w x (only three)
  "📚 🔐",                           // 161 libpam
  "📓 💾 ♾️",                        // 162 Storage=persistent
  "🐧🧱 ⚙️",                         // 163 netfilter
  "📄 👤 🔄",                        // 164 chown
  "🚫 🌐 📛",                        // 165 /etc/hosts.deny
  "🔌 = 🆔+🚪",                      // 166 socket = IP + port
  "🧠 📊 (real)",                    // 167 RES in top
  "📅 💣 ➡️ chage",                  // 168 account expired
  "🔧 📁 (/sys)",                    // 169 /sys (sysfs)
  "👻📁 🧠 (proc+sys)",              // 170 /proc + /sys
  "💲( ) ➡️ 📤",                     // 171 $() command substitution
  "⚙️🔢 🆚 🗣️",                      // 172 compiled vs interpreted
  "⏰ 🌙 📅",                         // 173 cron daily midnight
  "🌿 ➡️ (checkout)",                // 174 git checkout testing
  "📝 ✏️ 😱 (vi!)",                  // 175 git commit no -m
  "🎛️ 🖥️ 🚫(not a hv)",            // 176 libvirt
  "📊 🚫 🌿❌",                       // 177 git errors NOT monitored
  "🔓 ⚡ V",                         // 178 RISC-V
  "📒 ➡️ NIS",                       // 179 NIS (Yellow Pages)
  "📄 ❌X ✅q",                       // 180 less: quit with q not X
  "📤 ➡️ 🖥️",                        // 181 STDOUT → /dev/tty
  "🧠 📊 👤",                        // 182 free -h
  "💾 🥾 (MBR)",                     // 183 grub-install
  "⚙️ 🔀 ⏰ 🚫",                      // 184 systemd service flexibility
  "🌐 🔢 🚪 (ip)",                   // 185 ip (addr+mask+gw)
  "🖥️🆚 📂 (Caja)",                  // 186 Caja = file manager
  "🔋 🕰️",                          // 187 hwclock
  "👤 🗑️ 🏠 (-r)",                   // 188 userdel -r
  "🆕 🗂️",                          // 189 mkfs
  "🔐📋 🚫↩️",                        // 190 scp no resume
  "💾 ✂️ (lvcreate)",                // 191 lvcreate
  "📦 🟥 ⬇️",                        // 192 yum / dnf
  "🧩 🆚 🐧 (false)",                // 193 module compiled IN = false
  "👤 👥 🌍",                        // 194 owner/group/others
  "🔐 🚫 'allowed'",                 // 195 'allowed' not a PAM flag
  "📓 🔄 ⬆️",                        // 196 journalctl -r
  "📦 🏷️ 📋",                        // 197 packet filtering (header+ACL)
  "🔐 📁 .d",                        // 198 /etc/pam.d/
  "⏰ 🚫 👤",                         // 199 /etc/cron.deny
  "📡 🗺️ 📊",                        // 200 ping/traceroute/iperf
  "🏃⬇️ 😌 (nice)",                  // 201 nice (launch low)
  "💻 4️⃣ 💔",                        // 202 tty4 device file
  "💽 🔌 📁 (/dev)",                 // 203 /dev
  "💾 🔄 💀 (SSD)",                  // 204 SSD swap wears out
  "🖼️ 📁 (/etc/X11)",               // 205 /etc/X11
  "💲[ ] 🔢",                        // 206 $[] math
  "🐍 💬 + 📄",                      // 207 Python REPL + script
  "🕐 5️⃣:1️⃣0️⃣ 🌅",                 // 208 cron 5:10am
  "☁️ 🟦 (blobs)",                  // 209 Azure
  "📦 🐧🐧 (anywhere)",              // 210 container
  "🖥️ 🐚 🔧",                       // 211 virsh / virt-install
  "🔄 🩹 📦",                        // 212 self-healing
  "📜 🔄 ©️ (GPL)",                  // 213 GPL copyleft
  "🌐 🚫 🏢 (proxy)",                // 214 web proxy
  "📁 🚩 (ls -F)",                  // 215 ls -F
  "🖨️ 4️⃣2️⃣.7️⃣8️⃣",                // 216 printf %.2f
  "🔧 🥾 🆕 (UEFI)",                 // 217 UEFI
  "🎯 🚫 7️⃣",                       // 218 runlevel7.target fake
  "🌊 ✏️ (sed/awk)",                // 219 stream editors
  "📶 🏷️ (essid)",                  // 220 iwconfig essid
  "🖥️ 📡 (SPICE/VNC)",              // 221 SPICE + VNC
  "🟥 🕐 📄 (localtime)",            // 222 /etc/localtime
  "👀 🚫✍️ (getent)",                // 223 getent (view only)
  "🗂️ 4️⃣ (ext4)",                  // 224 ext4
  "🗜️ 🚫📦 (gzip)",                 // 225 gzip only compresses
  "🗜️ 📚 (zlib)",                   // 226 rsync -z = zlib
  "🟥 📦 📱 (flatpak)",              // 227 flatpak
  "🧩 📁 🐧 (/lib/modules)",         // 228 module storage
  "🎫 👑 👤 (SUID)",                 // 229 SUID bit
  "🔐 ❌ 🔢 (faillock)",             // 230 faillock
  "📓 🔢 (OBJECT_PID)",              // 231 journalctl OBJECT_PID
  "🧱 🧠 🔗 (stateful)",             // 232 stateful firewall
  "⚙️📄 🆚 ⌨️ (cmdline wins)",       // 233 ssh cmdline overrides config
  "💽 🔒 🗝️ (LUKS)",                // 234 LUKS
  "🗺️ 🌐 🚦 (mtr/trace)",           // 235 mtr/tracepath/traceroute
  "🔐 🗣️🗣️🗣️ (-vvv)",               // 236 ssh -vvv
  "💾 🗺️ 📁 (/dev/mapper)",         // 237 /dev/mapper
  "💽🆕 🚫🧩 (modprobe)",            // 238 SCSI module not loaded
  "📁🆕 🔗 (mkdir)",                 // 239 mkdir mount point
  "#️⃣ ❗ (shebang)",                // 240 #!
  "🐍 📄 (python3 x.py)",            // 241 run python script
  "⏰ 📋 (crontab)",                 // 242 crontab
  "➕ 📦 (git add)",                 // 243 git add staging
  "🌐 💻 🎛️ (SDN)",                 // 244 SDN
  "📦 🖥️ 1️⃣ (OVA)",                // 245 OVA
  "🟥 🥾 🤖 (kickstart)",            // 246 kickstart
  "⚙️ 🚫 🚚 (not CD)",              // 247 continuous delivery NOT a benefit
  "💡 🅰️ 🌐 (Apache)",              // 248 LAMP = Apache
  "📁 👁️ (ls -d)",                  // 249 ls -d
  "📄 ➡️ 🖥️➕📄 (tee)",              // 250 tee
  "🐧 💍 📓 (ring buffer)",          // 251 kernel ring buffer
  "⚙️ 📁 ✏️ (/etc/systemd/system)", // 252 modified unit file
  "🥾 💽 hd(0,1)",                   // 253 GRUB set root
  "🌐 🔢 🚪 (nmtui/ip)",             // 254 nmtui + ip
  "🖥️ 🪟 (RDP)",                    // 255 Xrdp = RDP
  "🕐 🌍 📁 (zoneinfo)",             // 256 /usr/share/zoneinfo
  "👥 🔄 (newgrp)",                  // 257 newgrp
  "🔗 📁 💽 (mount points)",         // 258 mount points
  "💾 📅 ➕ 🔺 (full+diff)",          // 259 full weekly + differential
  "#️⃣ ✅ 📄 (md5/sha)",             // 260 md5sum / sha512sum
  "📦 📂 🗜️ (-zxvf)",               // 261 tar -zxvf
  "🧩 📁 🚫 (modules.d fake)",       // 262 fake module config path
  "6️⃣4️⃣4️⃣ = rw-r--r--",            // 263 644 symbolic
  "🔑 🆚 🗝️ (asymmetric)",          // 264 asymmetric crypto
  "📡 📢 ➡️ (traps)",                // 265 SNMP traps
  "🧱 🗺️ (zone)",                   // 266 firewalld zone
  "📜 👀 ➡️➡️ (tail -f)",            // 267 tail -f
  "🔒 📁 🏝️ (chroot)",              // 268 chroot
  "🌐 🔍 📛 (nslookup)",             // 269 nslookup
  "📛 ➡️ 💀 (pkill)",                // 270 pkill (by name)
  "🟥 🔐 📜 (secure)",               // 271 /var/log/secure
  "🔌 📋 ⚡ (lsdev)",                // 272 lsdev
  "🐍 🚫 📄 (Errno 13)",             // 273 IOError permission
  "🧱 🔍 (fw-cmd/ufw/iptables)",     // 274 firewall ACL tools
  "➡️ 📄 🆕 (>)",                   // 275 > overwrite
  "🐍 🚪 exit()",                    // 276 exit() REPL
  "⬅️ 🔦 (fg)",                     // 277 fg
  "🙈 📄 (.gitignore)",             // 278 .gitignore
  "⚓🐳 🎻 (k8s/Swarm)",             // 279 orchestrators
  "🖥️ 🔛 🐧 (Type II)",             // 280 Type II hypervisor
  "☁️🐣 🚫🪟 (Canonical!)",          // 281 cloud-init NOT Microsoft
  "📜 ➡️ 🏗️📦 (build auto)",         // 282 build automation
  "👹 👂 1️⃣ (daemon)",              // 283 daemon
  "📁 🆕 (mkdir)",                  // 284 mkdir
  "⌨️Ⓢ 👶💀➕⏱️ (top: S=cumulative)", // 285 top S cumulative CPU time
  "🐧💬🔔📜 (dmesg=ring buffer)",      // 286 dmesg kernel ring buffer
  "👤 r-- ➡️ 👥wheel ＋ ➕🅧 (both!)",  // 287 Tarissa: join group + g+x
  "📁✅➕📄 ❌✍️ (default-ACL inherit)", // 288 create OK, write fails = inheritance
  "🔁📦➡️1️⃣1️⃣1️⃣ (for loop)",          // 289 for iterates a series
  "🐍📢➡️🖥️ (print=STDOUT)",           // 290 print() writes STDOUT
  "🏃‍♂️➡️🌑 ＆ (background now)",        // 291 & backgrounds in session
  "🗂️🕰️ 🚫📄v2 (VCS≠filename versions)", // 292 VCS doesn't need version-numbered names
  "🛠️🔩 1️⃣ (Type I = bare metal)",     // 293 Type I direct hardware
  "💾🍃 grow-as-you-go (thin provision)", // 294 thin provisioning overprovisions
  "📜➡️🏗️🖥️ (IaC)",                    // 295 infrastructure as code
  "🐬⚡🌐 (MySQL fast web)",            // 296 MySQL speed for web apps
  "🔎error📄➡️ wc -l (count lines)",    // 297 grep pattern file | wc -l
  "⚙️🅴nv= ＋ 📄nvFile= (systemd env)",  // 298 Environment/EnvironmentFile
  "👶1️⃣ init (PID 1)",                 // 299 init = PID 1
  "🔌🃏 ethtool (wired duplex)",        // 300 ethtool wired NIC settings
  "🖥️🏠🧩 (desktop env = full suite)",  // 301 desktop environment
  "📅➕%Y%m%d (date +FORMAT)",           // 302 date custom format
  "👥❓ getent group (no s!)",           // 303 group members
  "🔎➡️📦 cpio (find | cpio)",           // 304 cpio reads file list from stdin
  "🐃⚙️ gcc (the compiler)",            // 305 gcc compiles source
  "👀🔐 getfacl (view ACL)",            // 306 getfacl views ACL
  "📂/etc/ssh ✅ 🚫/etc/sshd",           // 307 OpenSSH config location
  "📝📡 syslog (log protocol)",          // 308 syslog de facto standard
  "🧱🔢 ufw status numbered",            // 309 ufw rules with numbers
  "📖 ssh↔22/tcp (/etc/services)",       // 310 /etc/services name-port map
  "🚪🚫👑 nologin (block root login)",    // 311 nologin shell blocks root
  "⏱️💾 deadline (I/O scheduler)",       // 312 deadline for realtime/SSD/DB
  "🚶📂 x = cd (dir execute)",           // 313 execute bit to enter dir
  "📐X11=spec 🖼️X.org+Wayland=impl",     // 314 X11 standard vs implementations
  "📦🔗❓ apt-get check",                 // 315 apt-get check broken deps
  "🧑$USER=name #️⃣$UID=number",          // 316 $USER username
  "🐍 _ok 🚫1st-digit 🚫space🚫$",        // 317 valid Python variable name
  "🔌❌🖥️ nohup (survive logout)",       // 318 nohup disconnect from console
  "📂→🗂️→🏠→☁️ (git zones; blob≠zone)",  // 319 git areas
  "☁️📱 SaaS (whole app)",              // 320 SaaS full application
  "💾♾️ persistent (survives reboot)",   // 321 persistent storage
  "🗑️❓1️⃣ rm -rI (I=once)",             // 322 rm -rI single prompt
  "🎯🚫 AllowIsolate=no",                // 323 AllowIsolate blocks isolate
  "🎯❓ systemctl get-default",           // 324 get-default shows boot target
  "💀📁➡️🏠 (/etc/skel)",                // 325 /etc/skel new-user dotfiles
  "🗜️🔝👀 tar -cJvf (xz+verbose)",       // 326 tar create xz verbose
  "📋 lsmod = /proc/modules",            // 327 lsmod ~ /proc/modules
  "🔧📝Makefile (./configure)",          // 328 configure builds Makefile
  "👮📝😌 permissive (log not block)",    // 329 SELinux permissive
  "🔑🙍 ~/.ssh/id_rsa (user key)",       // 330 user SSH private key
  "⏰🗂️ cron (syslog facility)",         // 331 cron facility
  "🚪🤫 ufw deny (silent block)",         // 332 ufw deny vs reject
  "🗂️🌐 LDAP (directory auth)",          // 333 LDAP distributed auth
  "📊 1·5·15 min (uptime load)",         // 334 uptime load averages
  "🅿️🆂 BSD·UNIX·GNU (ps styles)",       // 335 ps option styles
  "🔍🧲 lsattr (see immutable bit)",     // 336 lsattr diagnose immutable
  "🏷️=1️⃣0️⃣ (no spaces!)",              // 337 bash var assignment
  "🐍🔒() tuple (immutable)",            // 338 python tuple
  "☁️🌍 public cloud (3rd-party)",       // 339 public cloud
  "🕸️📦🚇 overlay (encap+tunnel)",       // 340 overlay network
  "🧊📦 immutable (no drift)",           // 341 immutable environment
  "🔌➡️🥾 firmware→bootloader",          // 342 firmware starts bootloader
  "🔄 reload (no downtime)",             // 343 systemctl reload vs restart
  "🟣🪟 Mutter (GNOME WM)",              // 344 GNOME window manager
  "🕰️🎩 chrony (Red Hat NTP)",          // 345 chrony
  "🔑📄 .bash_profile (login, first)",   // 346 login file order
  "🔗🔢 /dev/disk/by-id (serial)",       // 347 udev by-id
  "💽➡️💽 dd if=src of=dest",            // 348 dd direction
  "🌐⬇️ wget / curl (download)",         // 349 wget/curl
  "🚨0️⃣ emerg (highest syslog)",        // 350 syslog emerg
  "📶⬆️ bandwidth (max capacity)",       // 351 bandwidth vs throughput
  "🎟️🔐 Kerberos (tickets/SSO)",        // 352 Kerberos SSO
  "📈🖥️ sar (perf over time)",          // 353 sar historical CPU
  "📤🖋️ export in ~/.profile",          // 354 export for subshells
  "🔌👀 udev (device watcher)",          // 355 udev
  "⏰0️⃣0️⃣1️⃣ (midnight, 1st of month)",  // 356 cron 0 0 1 * *
  "📄❓ [ -f file ] (exists+file)",       // 357 bash -f test
  "🐍 & (bitwise AND)",                  // 358 python bitwise and
  "⏸️ Ctrl+Z (suspend job)",            // 359 ctrl+z pause
  "🖥️🚫👑 /etc/securetty",              // 360 securetty
  "☁️🔗🏢 hybrid cloud",                 // 361 hybrid
  "🌉🖧 bridged (own LAN IP)",           // 362 bridged NIC
  "🍃📄 MongoDB = JSON",                 // 363 mongo
  "🔗♻️ hard link (same inode)",         // 364 hard link
  "🔌➡️💽 MBR (first sector)",           // 365 firmware->MBR
  "✅🥾 systemctl enable (boot)",         // 366 enable at boot
  "⌨️🔄 Ctrl+Alt+Backspace (X restart)", // 367 restart X11
  "🚪🌐 default gateway (remote)",       // 368 default router
  "🐬📁 Dolphin (KDE files)",            // 369 KDE file manager
  "🌍⏱️ TZ (session timezone)",         // 370 TZ
  "🖱️🧩 gparted (GUI partition)",        // 371 gparted
  "🔨 make (build from source)",         // 372 make
  "🚫➕ ipset add (block IP)",            // 373 ipset add
  "🫆👁️ biometrics (fingerprint)",       // 374 biometrics
  "🔀📋 swapon -s (swap details)",       // 375 swapon -s
  "🅿️🆂 ps (this shell only)",           // 376 ps default
  "🔌🔄 udevadm (reload rules)",         // 377 udevadm
  "🔌📞 /dev/ttyS# (serial port)",       // 378 serial ttyS
  "🐍📦 pip (install module)",           // 379 pip
  "➕🔢 jobs + (default job)",           // 380 default job
  "🌐⚙️ git --global (~/.gitconfig)",    // 381 git --global
  "📝👁️ auditd (access logging)",        // 382 auditd
  "☁️🛠️ PaaS (dev platform)",           // 383 PaaS
  "🥸🌐 NAT (private via host)",         // 384 NAT
  "👥♻️ replication (HA)",               // 385 replication
  "📮➡️ MTA (send remote)",             // 386 MTA
  "🐈‍⬛👻 cat -v (nonprinting)",          // 387 cat -v
  "✂️🚧 delimiter (field boundary)",     // 388 cut delimiter
  "🎯⚙️ set-default (boot target)",      // 389 set-default
  "🌍🗂️ /usr/share/zoneinfo",           // 390 zoneinfo
];
