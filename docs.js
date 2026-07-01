/* Cram-sheet + study-plan content for the Cram and Plan tabs. */
window.D_DOCS = {
  cram: [
    {
      t: "Cross-distro package management",
      body: `<table>
        <tr><th>Task</th><th>Debian/Ubuntu</th><th>RHEL family (incl. Rocky)</th></tr>
        <tr><td>Install</td><td><code>apt install</code></td><td><code>dnf install</code></td></tr>
        <tr><td>Remove</td><td><code>apt remove/purge</code></td><td><code>dnf remove</code></td></tr>
        <tr><td>Local file</td><td><code>dpkg -i x.deb</code></td><td><code>rpm -i x.rpm</code></td></tr>
        <tr><td>Owns file?</td><td><code>dpkg -S /path</code></td><td><code>rpm -qf /path</code></td></tr>
        <tr><td>List files</td><td><code>dpkg -L pkg</code></td><td><code>rpm -ql pkg</code></td></tr>
        <tr><td>Repos</td><td><code>/etc/apt/sources.list(.d)</code></td><td><code>/etc/yum.repos.d/</code></td></tr>
      </table>
      <p><b>rpm flags:</b> <code>-i</code> install · <code>-U</code> upgrade · <code>-e</code> erase · <code>-q</code> query · <code>-a</code> all · <code>-f</code> file · <code>-l</code> list · <code>-V</code> verify.</p>
      <p>Universal formats: <b>Flatpak</b>, <b>Snap</b>, <b>AppImage</b>.</p>`,
    },
    {
      t: "systemd & journald",
      body: `<pre>systemctl start|stop|restart|reload|enable|disable|status|mask UNIT
systemctl enable --now UNIT      # enable + start
systemctl daemon-reload          # after editing a unit file
systemctl get-default / set-default graphical.target
systemctl isolate rescue.target  # switch NOW (not persistent)</pre>
      <p><b>Unit file</b> in <code>/etc/systemd/system/</code>: sections <code>[Unit]</code> (Description, After, Requires) · <code>[Service]</code> (ExecStart, Type, Restart, User) · <code>[Install]</code> (WantedBy).</p>
      <pre>journalctl -u sshd        # one unit
journalctl -f             # follow
journalctl -b / -b -1     # this / previous boot
journalctl -p err         # priority
journalctl -k             # kernel messages</pre>`,
    },
    {
      t: "Storage: LVM, RAID, filesystems",
      body: `<pre>pvcreate /dev/sdb            # PV
vgcreate vg0 /dev/sdb        # VG
lvcreate -L 10G -n lv0 vg0   # LV  (-l 100%FREE for all)
lvextend -r -L +5G /dev/vg0/lv0   # grow LV + filesystem (-r)
pvs vgs lvs / pvdisplay vgdisplay lvdisplay</pre>
      <p>Grow FS: <code>resize2fs</code> (ext) · <code>xfs_growfs</code> (XFS — grow only, never shrink).</p>
      <p><b>RAID:</b> 0 stripe (no redundancy) · 1 mirror (2 disks) · 5 parity (≥3, survives 1) · 6 double parity (≥4, survives 2) · 10 mirror+stripe (≥4). Software RAID = <code>mdadm</code>, status in <code>/proc/mdstat</code>.</p>
      <p>Inspect: <code>lsblk -f</code>, <code>blkid</code> (UUIDs), <code>df -h</code>, <code>df -i</code> (inodes), <code>du -sh</code>.</p>`,
    },
    {
      t: "Security: permissions, SELinux, firewall",
      body: `<p><b>Octal & special bits:</b> r=4 w=2 x=1. SUID=4 (runs as owner, shows <code>s</code>), SGID=2, sticky=1 (shows <code>t</code>, e.g. /tmp). <code>umask 022</code> → files 644, dirs 755.</p>
      <p>ACLs: <code>getfacl</code> / <code>setfacl -m u:bob:rw file</code> (ls shows trailing <code>+</code>). Immutable: <code>chattr +i</code> / <code>lsattr</code>.</p>
      <table>
        <tr><th></th><th>SELinux (RHEL)</th><th>AppArmor (Ubuntu)</th></tr>
        <tr><td>Model</td><td>labels/types</td><td>path profiles</td></tr>
        <tr><td>Mode</td><td><code>getenforce</code> / <code>setenforce 0|1</code></td><td><code>aa-status</code></td></tr>
        <tr><td>Fix</td><td><code>restorecon</code>, <code>chcon</code>, <code>setsebool -P</code></td><td><code>aa-enforce/complain</code></td></tr>
      </table>
      <p><b>firewalld:</b> <code>firewall-cmd --add-port=443/tcp --permanent ; firewall-cmd --reload</code>. <b>ufw:</b> <code>ufw allow 22/tcp</code>.</p>`,
    },
    {
      t: "Users & SSH",
      body: `<pre>useradd -m -s /bin/bash -G wheel bob   # -m home, -s shell, -G groups
usermod -aG docker bob                 # -aG APPENDS (omit -a = overwrite!)
userdel -r bob                         # -r removes home
passwd bob ; chage -l bob              # password aging
id bob ; getent passwd bob ; last ; w</pre>
      <p><b>SSH key perms must be tight:</b> <code>~/.ssh</code>=700, keys/<code>authorized_keys</code>=600 or SSH ignores them. Harden in <code>sshd_config</code>: <code>PermitRootLogin no</code>, <code>PasswordAuthentication no</code>.</p>`,
    },
    {
      t: "Networking",
      body: `<pre>ip a / ip link / ip r        # replaces ifconfig/route
ss -tulpn                    # listening sockets + PIDs (replaces netstat)
nmcli con show ; nmcli dev status
dig name / host name         # DNS
curl -I url ; ping ; traceroute</pre>
      <p>Files: <code>/etc/hosts</code>, <code>/etc/resolv.conf</code>, <code>/etc/nsswitch.conf</code>. Ports: 22 SSH · 53 DNS · 80 HTTP · 443 HTTPS · 123 NTP · 3306 MySQL · 5432 Postgres.</p>`,
    },
    {
      t: "Scripting, containers & automation",
      body: `<pre>#!/bin/bash
$1 $@ $#      # args, all args, count
$?            # exit status (0 = ok)
[ "$a" -eq "$b" ]   # numeric: -eq -ne -lt -gt
[ "$s" = "x" ]      # string; -z empty, -n nonempty
[ -f file ] [ -d dir ] [ -e exists ]
&&  ||  |  ;   > >> 2> &>   $(cmd)</pre>
      <p><b>Docker:</b> <code>docker run -d -p 8080:80 --name web nginx</code> · <code>exec -it</code> · <code>build -t img .</code> · <code>logs</code>. Dockerfile: FROM RUN COPY CMD ENTRYPOINT EXPOSE ENV WORKDIR.</p>
      <p><b>Automation:</b> Ansible = agentless push (YAML, SSH). Puppet/Chef = agent pull. Terraform = provisioning. cloud-init / Kickstart / preseed = automated installs. Git = source of truth.</p>`,
    },
    {
      t: "Troubleshooting toolkit",
      body: `<pre>top / htop ; ps aux --sort=-%mem | head
kill -15 (TERM, default) ; kill -9 (KILL) ; pkill -f
free -h ; vmstat ; iostat ; uptime (load)
lsof -i :80 ; ss -tulpn ; fuser
df -h (space) ; df -i (inodes!) ; du -sh *
journalctl -xe ; dmesg ; /var/log/{secure,auth.log,messages}</pre>
      <p><b>Network triage, layer up:</b> <code>ip a</code> (IP?) → <code>ip r</code> (gateway?) → ping gw → ping 8.8.8.8 (routing) → <code>dig</code> (DNS).</p>`,
    },
  ],

  plan: [
    {
      t: "Before you start — book it",
      body: `<p>Schedule the exam <b>~4 weeks out today</b>. It satisfies the company check-in and converts open-ended dread into a finite task. Grab <b>one</b> paid question bank (Jason Dion / MeasureUp). Confirm your voucher is <b>XK0-005</b> vs a newer XK0-006.</p>`,
    },
    {
      t: "Week 1 — System Management (32%)",
      body: `<ul>
        <li>Pull the official objectives PDF; star unfamiliar terms.</li>
        <li>Mnemonics deck: passwd, shadow, fstab, LVM, RAID, boot order, targets.</li>
        <li>Cram: package mgmt, systemd, storage.</li>
        <li><b>Hands-on:</b> one full LVM cycle in a VM — <code>pvcreate → vgcreate → lvcreate → lvextend -r</code>.</li>
        <li>Quiz: System Management domain only. Re-read misses.</li>
      </ul>`,
    },
    {
      t: "Week 2 — Security (21%)",
      body: `<ul>
        <li>Mnemonics: permissions/special bits, umask, SELinux context, usermod -aG, RHEL-vs-Debian.</li>
        <li>Cram: permissions, SELinux/AppArmor, firewalls, users, SSH.</li>
        <li><b>Hands-on:</b> chmod SUID/SGID/sticky; setfacl; toggle SELinux mode + <code>restorecon</code>.</li>
        <li>Quiz: Security domain. Drill misses.</li>
      </ul>`,
    },
    {
      t: "Week 3 — Scripting/Containers + Troubleshooting",
      body: `<ul>
        <li>Cram: bash, git, containers (your strong suit), automation concepts, troubleshooting toolkit.</li>
        <li><b>Hands-on:</b> tiny bash script using <code>$?</code>, <code>if [ -f ]</code>, a loop. Run <code>ss -tulpn</code>, <code>lsof -i</code>, <code>df -i</code>.</li>
        <li>Quiz: both domains. Then take your <b>first full timed practice exam</b> (paid bank).</li>
      </ul>`,
    },
    {
      t: "Week 4 — Consolidate & confirm",
      body: `<ul>
        <li>Use this site's <b>“Drill my missed questions”</b> button until it's empty.</li>
        <li>Re-drill weak areas from your practice-exam score. Second timed exam — target <b>≥80%</b>.</li>
        <li>Run the OnVUE system check if testing online. Confirm ID matches your name.</li>
        <li><b>Night before:</b> re-skim the Mnemonics + Cram tabs. Sleep. No new material.</li>
        <li><b>Exam day:</b> PBQs first but timeboxed · flag-and-move · never leave blanks · watch RHEL-vs-Debian framing.</li>
      </ul>`,
    },
  ],
};
