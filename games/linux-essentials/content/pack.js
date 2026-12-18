/* Content pack: LPI Linux Essentials (010-160).
 * The engine in js/ reads only window.CONTENT. To build the same game for
 * another exam, write a new pack with the same shape and point index.html at it.
 *
 *   meta      names and copy
 *   topics    the exam domains used for filtering and the readiness bars
 *   bank      loaded from bank.json: { mc: [...], tf: [...] } (your question decks)
 *   typed     type-the-answer items (the real exam has fill-in-the-blank)
 *   tf        extra true/false items
 *   pairs     term / meaning pairs for Match Rush
 *   tree      "where does it live" items for Tree Hunt
 *   missions  terminal labs; check() reads the end state, not the keystrokes
 */
window.CONTENT = {
  meta: {
    exam: 'LPI Linux Essentials 010-160',
    title: 'Linux Essentials Arcade',
    short: 'LE-010-160',
    bankUrl: 'content/bank.json',
    storageKey: 'lea.v1',
    brand: ['Linux Essentials', 'Arcade'],
    games: ['lab', 'quest', 'blitz', 'match', 'tree']
  },

  topics: [
    { id: 1, name: 'Community & career', long: 'The Linux community and a career in open source', obj: '1.x' },
    { id: 2, name: 'Finding your way', long: 'Finding your way on a Linux system', obj: '2.x' },
    { id: 3, name: 'Command line power', long: 'The power of the command line', obj: '3.x' },
    { id: 4, name: 'The Linux OS', long: 'The Linux operating system', obj: '4.x' },
    { id: 5, name: 'Security & permissions', long: 'Security and file permissions', obj: '5.x' }
  ],

  /* ---- type-the-answer: ok = accepted answers after trimming and collapsing spaces ---- */
  typed: [
    { t: 1, q: 'Type the two-letter Creative Commons element that forbids sharing adapted versions of a work.', ok: ['ND', 'nd'], why: 'ND means NoDerivatives.' },
    { t: 1, q: 'Type the command that installs a package on Debian or Ubuntu, using the high-level tool (command and verb only, no package name).', ok: ['apt install', 'apt-get install'], why: 'apt install name. The low-level tool is dpkg.' },
    { t: 2, q: 'Type the name of the environment variable that lists the directories searched for commands.', ok: ['PATH', '$PATH'], why: 'echo $PATH shows it.' },
    { t: 2, q: 'Type the ls option that shows hidden files.', ok: ['-a', '--all', 'ls -a'], why: 'Hidden files start with a dot.' },
    { t: 2, q: 'Type one command (without the keyword) that searches manual page names and descriptions.', ok: ['apropos', 'man -k'], why: 'apropos and man -k do the same job.' },
    { t: 2, q: 'Type the command that prints the current working directory.', ok: ['pwd'], why: 'pwd = print working directory.' },
    { t: 2, q: 'Type the command that creates a directory named docs.', ok: ['mkdir docs'], why: 'mkdir NAME.' },
    { t: 2, q: 'Type the command that copies the directory photos to backup, including its contents. Use the short option.', ok: ['cp -r photos backup', 'cp -R photos backup', 'cp -r photos backup/', 'cp -R photos backup/'], why: 'cp needs -r (or -R) for directories.' },
    { t: 2, q: 'Type the command that shows the manual page for ls.', ok: ['man ls'], why: 'man COMMAND.' },
    { t: 3, q: 'Type the command that decompresses file.gz (command and file name).', ok: ['gunzip file.gz', 'gzip -d file.gz'], why: 'Both work.' },
    { t: 3, q: 'Type the two characters that begin a script\'s interpreter line.', ok: ['#!'], why: 'The shebang, as in #!/bin/bash.' },
    { t: 3, q: 'Type the command that counts the lines in notes.txt.', ok: ['wc -l notes.txt', 'wc -l < notes.txt'], why: 'wc -l counts lines.' },
    { t: 3, q: 'Type the command that creates a gzip-compressed archive named docs.tar.gz from the directory docs.', ok: ['tar -czf docs.tar.gz docs', 'tar czf docs.tar.gz docs', 'tar -czf docs.tar.gz docs/', 'tar -zcf docs.tar.gz docs', 'tar -cvzf docs.tar.gz docs', 'tar -czvf docs.tar.gz docs'], why: 'c create, z gzip, f file name.' },
    { t: 3, q: 'Type the shell variable that holds the exit status of the last command.', ok: ['$?', '?'], why: '0 means success.' },
    { t: 4, q: 'Type the command that lists USB devices.', ok: ['lsusb'], why: 'lspci is the PCI equivalent.' },
    { t: 4, q: 'Type the full command that shows the end of /var/log/syslog and keeps printing new lines.', ok: ['tail -f /var/log/syslog', 'tail -F /var/log/syslog', 'tail --follow /var/log/syslog'], why: 'tail -f follows a growing file.' },
    { t: 4, q: 'Type a command that shows running processes and keeps refreshing.', ok: ['top', 'htop'], why: 'ps gives only a snapshot.' },
    { t: 4, q: 'Type the command that reports free and used memory.', ok: ['free'], why: 'free shows RAM and swap. df is for disk.' },
    { t: 4, q: 'Type the full path of the file that lists the DNS servers the resolver uses.', ok: ['/etc/resolv.conf'], why: 'Look for nameserver lines.' },
    { t: 5, q: 'Type the user ID number of root.', ok: ['0'], why: 'UID 0 is the superuser.' },
    { t: 5, q: 'Type the full path of the file that stores password hashes.', ok: ['/etc/shadow'], why: 'Only root can read it.' },
    { t: 5, q: 'Type the command (name only) that changes the group of a file.', ok: ['chgrp'], why: 'chown :group file also works.' },
    { t: 5, q: 'Type the chmod command that gives the owner read, write and execute and everyone else read and execute on run.sh. Use octal.', ok: ['chmod 755 run.sh'], why: '7 = rwx, 5 = r-x.' },
    { t: 5, q: 'Type the command that creates a symbolic link named link that points to target.', ok: ['ln -s target link'], why: 'Target first, then the link name.' }
  ],

  /* ---- extra true/false (the question decks supply most of them) ---- */
  tf: [
    { t: 1, q: 'The Linux kernel was written by Richard Stallman.', a: false, why: 'Linus Torvalds wrote the kernel. Stallman started the GNU project.' },
    { t: 1, q: 'Software under the GPL may be sold.', a: true, why: 'Selling is allowed, but buyers get the source and the same freedoms.' },
    { t: 1, q: 'Ubuntu is based on Debian.', a: true, why: 'Ubuntu builds on Debian packages.' },
    { t: 1, q: 'Fedora uses the .deb package format.', a: false, why: 'Fedora uses RPM. .deb belongs to Debian and Ubuntu.' },
    { t: 1, q: 'The MIT license is a copyleft license.', a: false, why: 'MIT is permissive. GPL is copyleft.' },
    { t: 2, q: 'File names in Linux are case sensitive: Notes.txt and notes.txt are different files.', a: true, why: 'Linux treats them as two files.' },
    { t: 2, q: 'rm sends files to a trash folder you can restore from.', a: false, why: 'rm deletes immediately. There is no trash.' },
    { t: 2, q: 'A path that starts with / is an absolute path.', a: true, why: 'Absolute paths begin at the root directory.' },
    { t: 2, q: 'ls -a shows files whose names start with a dot.', a: true, why: 'Dot files are hidden by default.' },
    { t: 2, q: 'The command cd with no arguments takes you to your home directory.', a: true, why: 'Same as cd ~.' },
    { t: 3, q: 'tar compresses files by itself without any extra option.', a: false, why: 'tar only bundles. Add -z (gzip), -j (bzip2) or -J (xz) to compress.' },
    { t: 3, q: 'The > operator appends to a file.', a: false, why: '> overwrites. >> appends.' },
    { t: 3, q: 'uniq only removes duplicate lines that are next to each other.', a: true, why: 'Sort first, or use sort -u.' },
    { t: 3, q: 'A script can be run as ./script.sh without the execute permission.', a: false, why: 'Direct execution needs x. bash script.sh needs only read.' },
    { t: 3, q: 'grep -v prints the lines that do NOT match the pattern.', a: true, why: '-v inverts the match.' },
    { t: 4, q: 'The /proc directory holds real files stored on disk.', a: false, why: '/proc is a virtual filesystem the kernel generates.' },
    { t: 4, q: 'RAM loses its contents when the power is turned off.', a: true, why: 'RAM is volatile.' },
    { t: 4, q: 'SSH uses TCP port 22 by default.', a: true, why: 'HTTP is 80, HTTPS is 443.' },
    { t: 4, q: 'DNS assigns IP addresses to hosts that join the network.', a: false, why: 'DHCP assigns addresses. DNS resolves names.' },
    { t: 4, q: 'On a modern Linux system the first process, PID 1, is the init system (often systemd).', a: true, why: 'Every other process descends from it.' },
    { t: 5, q: 'chmod 777 is a safe way to fix a permission problem.', a: false, why: '777 lets everyone read, write and execute. Grant only what is needed.' },
    { t: 5, q: 'Regular user accounts normally have a UID of 1000 or higher.', a: true, why: 'Lower UIDs are for root and system accounts.' },
    { t: 5, q: 'sudo asks for the root password.', a: false, why: 'sudo asks for your own password.' },
    { t: 5, q: 'The sticky bit on /tmp lets users delete only their own files there.', a: true, why: 'That is why /tmp shows drwxrwxrwt.' },
    { t: 5, q: 'Password hashes are stored in /etc/passwd.', a: false, why: 'They live in /etc/shadow. /etc/passwd is readable by everyone.' }
  ],

  /* ---- Match Rush: term -> meaning ---- */
  pairs: [
    { t: 1, l: 'GPL', r: 'Copyleft license: derivatives stay open' },
    { t: 1, l: 'MIT', r: 'Permissive license with few conditions' },
    { t: 1, l: 'Debian', r: 'Community distribution that uses .deb' },
    { t: 1, l: 'Fedora', r: 'Community distribution sponsored by Red Hat' },
    { t: 1, l: 'Samba', r: 'Shares files and printers with Windows' },
    { t: 1, l: 'MariaDB', r: 'Open source relational database' },
    { t: 1, l: 'Apache HTTP Server', r: 'Open source web server' },
    { t: 1, l: 'LibreOffice', r: 'Open source office suite' },
    { t: 1, l: 'Linus Torvalds', r: 'Created the Linux kernel' },
    { t: 1, l: 'Richard Stallman', r: 'Started the GNU project' },
    { t: 1, l: 'Android', r: 'Mobile OS built on the Linux kernel' },
    { t: 1, l: 'OSI', r: 'Maintains the Open Source Definition' },
    { t: 2, l: 'pwd', r: 'Print the current directory' },
    { t: 2, l: 'ls', r: 'List directory contents' },
    { t: 2, l: 'cd', r: 'Change directory' },
    { t: 2, l: 'mkdir', r: 'Create a directory' },
    { t: 2, l: 'rmdir', r: 'Remove an empty directory' },
    { t: 2, l: 'cp', r: 'Copy files' },
    { t: 2, l: 'mv', r: 'Move or rename files' },
    { t: 2, l: 'rm', r: 'Delete files' },
    { t: 2, l: 'touch', r: 'Create an empty file' },
    { t: 2, l: 'man', r: 'Show a manual page' },
    { t: 2, l: 'apropos', r: 'Search manual page descriptions' },
    { t: 2, l: '~', r: 'Your home directory' },
    { t: 2, l: '..', r: 'The parent directory' },
    { t: 3, l: 'grep', r: 'Search text for a pattern' },
    { t: 3, l: 'wc', r: 'Count lines, words and bytes' },
    { t: 3, l: 'sort', r: 'Put lines in order' },
    { t: 3, l: 'uniq', r: 'Collapse adjacent duplicate lines' },
    { t: 3, l: 'cut', r: 'Extract fields or columns' },
    { t: 3, l: 'head', r: 'Show the first lines' },
    { t: 3, l: 'tail', r: 'Show the last lines' },
    { t: 3, l: 'tar', r: 'Bundle files into one archive' },
    { t: 3, l: 'gzip', r: 'Compress a file' },
    { t: 3, l: 'find', r: 'Search a directory tree for files' },
    { t: 3, l: '|', r: 'Send output into the next command' },
    { t: 3, l: '>>', r: 'Append output to a file' },
    { t: 3, l: '2>', r: 'Redirect error messages' },
    { t: 3, l: '#!/bin/bash', r: 'Shebang: names the script interpreter' },
    { t: 4, l: 'ps', r: 'Snapshot of running processes' },
    { t: 4, l: 'top', r: 'Live view of processes' },
    { t: 4, l: 'df', r: 'Free space on filesystems' },
    { t: 4, l: 'du', r: 'Space used by directories' },
    { t: 4, l: 'free', r: 'Memory and swap usage' },
    { t: 4, l: 'uname -r', r: 'Running kernel release' },
    { t: 4, l: 'lsusb', r: 'List USB devices' },
    { t: 4, l: 'lspci', r: 'List PCI devices' },
    { t: 4, l: 'dmesg', r: 'Kernel ring buffer messages' },
    { t: 4, l: 'ping', r: 'Test reachability of a host' },
    { t: 4, l: 'DNS', r: 'Turns names into IP addresses' },
    { t: 4, l: 'DHCP', r: 'Hands out IP addresses automatically' },
    { t: 5, l: 'chmod', r: 'Change permissions' },
    { t: 5, l: 'chown', r: 'Change file owner' },
    { t: 5, l: 'chgrp', r: 'Change file group' },
    { t: 5, l: 'useradd', r: 'Create a user account' },
    { t: 5, l: 'passwd', r: 'Set or change a password' },
    { t: 5, l: 'sudo', r: 'Run one command as another user' },
    { t: 5, l: 'su', r: 'Switch to another user' },
    { t: 5, l: 'id', r: 'Show UID, GID and groups' },
    { t: 5, l: '/etc/shadow', r: 'Password hashes' },
    { t: 5, l: '/etc/passwd', r: 'Account list: name, UID, home, shell' },
    { t: 5, l: '/etc/group', r: 'Group definitions' },
    { t: 5, l: 'umask', r: 'Default permissions for new files' }
  ],

  /* ---- Tree Hunt: first option is correct, the engine shuffles ---- */
  tree: [
    { t: 4, q: 'System-wide configuration files', a: ['/etc', '/var', '/usr', '/opt'] },
    { t: 4, q: 'Log files such as syslog and auth.log', a: ['/var/log', '/etc/log', '/tmp', '/home'] },
    { t: 4, q: 'Home directories of regular users', a: ['/home', '/root', '/usr', '/srv'] },
    { t: 4, q: 'The home directory of the root user', a: ['/root', '/home/root', '/etc/root', '/'] },
    { t: 4, q: 'Device files such as /dev/sda', a: ['/dev', '/sys', '/proc', '/mnt'] },
    { t: 4, q: 'Virtual files describing processes and the kernel, like cpuinfo', a: ['/proc', '/etc', '/dev', '/boot'] },
    { t: 4, q: 'Information about hardware devices exposed by the kernel', a: ['/sys', '/dev', '/lib', '/opt'] },
    { t: 4, q: 'Kernel images and the boot loader files', a: ['/boot', '/lib', '/sbin', '/root'] },
    { t: 4, q: 'Temporary files that may be deleted at reboot', a: ['/tmp', '/var/log', '/opt', '/srv'] },
    { t: 4, q: 'Temporary files that survive a reboot', a: ['/var/tmp', '/tmp', '/run', '/proc'] },
    { t: 4, q: 'Essential commands for all users, such as ls and cp', a: ['/bin', '/sbin', '/boot', '/opt'] },
    { t: 4, q: 'System administration commands, such as fsck', a: ['/sbin', '/bin', '/home', '/etc'] },
    { t: 4, q: 'Shared libraries needed by programs in /bin', a: ['/lib', '/opt', '/srv', '/media'] },
    { t: 4, q: 'Removable media such as USB sticks are usually mounted here', a: ['/media', '/boot', '/proc', '/srv'] },
    { t: 4, q: 'A place to mount a filesystem temporarily by hand', a: ['/mnt', '/tmp', '/dev', '/lib'] },
    { t: 4, q: 'Optional add-on software packages', a: ['/opt', '/boot', '/sys', '/lib'] },
    { t: 4, q: 'Most installed programs and their shared data', a: ['/usr', '/dev', '/home', '/tmp'] },
    { t: 4, q: 'Variable data such as spool directories and caches', a: ['/var', '/etc', '/usr', '/sys'] },
    { t: 5, q: 'The file that lists user accounts (passwd)', a: ['/etc', '/var', '/root', '/dev'] },
    { t: 5, q: 'The file with password hashes (shadow)', a: ['/etc', '/boot', '/tmp', '/home'] },
    { t: 5, q: 'A directory where the sticky bit is set so users delete only their own files', a: ['/tmp', '/etc', '/boot', '/sbin'] },
    { t: 2, q: 'Documentation that packages install (/usr/share/doc lives under...)', a: ['/usr', '/var', '/opt', '/home'] },
    { t: 4, q: 'Data served by this system, for example web or FTP content', a: ['/srv', '/sys', '/boot', '/lib'] }
  ],

  /* ---- Terminal Lab ---- */
  missions: [
    {
      id: 'm01', t: 2, obj: '2.3', title: 'Where am I?',
      brief: 'You start in your home directory. Move into the system log directory, /var/log.',
      hints: ['cd takes a path. Absolute paths start with /.', 'cd /var/log'],
      spec: [], cwd: '/home/tux',
      check: function (a) { return a.cwd() === '/var/log'; }
    },
    {
      id: 'm02', t: 2, obj: '2.4', title: 'Build a workspace',
      brief: 'Create a directory named projects in your home directory, then create an empty file named todo.txt inside it.',
      hints: ['mkdir makes directories. touch makes empty files.', 'mkdir projects  then  touch projects/todo.txt'],
      spec: [],
      check: function (a) { return a.isDir('~/projects') && a.isFile('~/projects/todo.txt'); }
    },
    {
      id: 'm03', t: 2, obj: '2.4', title: 'Back it up',
      brief: 'report.txt needs a backup. Copy it into the backup directory and keep the original where it is.',
      hints: ['cp SOURCE DEST. If DEST is a directory, the file lands inside it.', 'cp report.txt backup/'],
      spec: [['/home/tux/report.txt', 'Q1 numbers: all green.\n'], ['/home/tux/backup', null]],
      check: function (a) { return a.read('~/backup/report.txt') === 'Q1 numbers: all green.\n' && a.exists('~/report.txt'); }
    },
    {
      id: 'm04', t: 2, obj: '2.4', title: 'Sweep the logs',
      brief: 'The logs directory holds three .log files and a readme. Move every .log file into the archive directory and leave readme.txt where it is.',
      hints: ['A wildcard * matches any characters: *.log', 'mv logs/*.log archive/'],
      spec: [['/home/tux/logs/app.log', 'a\n'], ['/home/tux/logs/db.log', 'b\n'], ['/home/tux/logs/web.log', 'c\n'], ['/home/tux/logs/readme.txt', 'Keep me here.\n'], ['/home/tux/archive', null]],
      check: function (a) { return a.list('~/archive').join() === 'app.log,db.log,web.log' && a.list('~/logs').join() === 'readme.txt'; }
    },
    {
      id: 'm05', t: 2, obj: '2.4', title: 'Clean the scratch folder',
      brief: 'The scratch directory is full of .tmp files. Delete them all, but keep keep.txt.',
      hints: ['cd into scratch first, or give rm a path. Use a wildcard.', 'rm scratch/*.tmp'],
      spec: [['/home/tux/scratch/a.tmp', 'x'], ['/home/tux/scratch/b.tmp', 'x'], ['/home/tux/scratch/c.tmp', 'x'], ['/home/tux/scratch/keep.txt', 'important\n']],
      check: function (a) { return a.list('~/scratch').join() === 'keep.txt'; }
    },
    {
      id: 'm06', t: 2, obj: '2.4', title: 'Deep structure',
      brief: 'Create the nested directories a/b/c inside your home directory with a single command.',
      hints: ['mkdir fails when the parent does not exist, unless you add an option.', 'mkdir -p a/b/c'],
      spec: [],
      check: function (a) { return a.isDir('~/a/b/c'); }
    },
    {
      id: 'm07', t: 2, obj: '2.2', title: 'Hidden treasure',
      brief: 'A hidden file in your home directory contains a passcode. Copy it to a normal, visible file named passcode.txt.',
      hints: ['Hidden files start with a dot. ls -a reveals them.', 'ls -a  to find the name, then  cp .vault-code passcode.txt'],
      spec: [['/home/tux/.vault-code', 'ZX-4471\n']],
      check: function (a) { return a.read('~/passcode.txt') === 'ZX-4471\n'; }
    },
    {
      id: 'm08', t: 5, obj: '5.3', title: 'Lock it down',
      brief: 'secret.txt is readable by everyone. Change it so only you, the owner, can read and write it, and nobody else has any access.',
      hints: ['chmod accepts octal modes. Read = 4, write = 2, execute = 1.', 'chmod 600 secret.txt'],
      spec: [['/home/tux/secret.txt', 'launch codes\n']],
      check: function (a) { return a.mode('~/secret.txt') === 0o600; }
    },
    {
      id: 'm09', t: 5, obj: '5.3', title: 'Make it runnable',
      brief: 'hello.sh will not run. Give yourself the execute permission on it, then run it from your home directory.',
      hints: ['chmod u+x adds execute for the owner. Run a script in the current directory with ./name.', 'chmod u+x hello.sh  then  ./hello.sh'],
      spec: [['/home/tux/hello.sh', '#!/bin/bash\necho "Hello, Linux!"\n']],
      check: function (a) { return (a.mode('~/hello.sh') & 0o100) !== 0 && a.ran(/^\.\/hello\.sh\b|^bash hello\.sh/); }
    },
    {
      id: 'm10', t: 5, obj: '5.3', title: 'Group effort',
      brief: 'team.txt is mode 644. Let members of its group write to it, without changing anything else about the permissions.',
      hints: ['Symbolic modes change only what you name. g means group.', 'chmod g+w team.txt'],
      spec: [['/home/tux/team.txt', 'sprint notes\n']],
      check: function (a) { return a.mode('~/team.txt') === 0o664; }
    },
    {
      id: 'm11', t: 5, obj: '5.3', title: 'Take ownership',
      brief: 'You are in /srv/www, where index.html belongs to root. Make the user www the owner. Changing an owner needs root privileges.',
      hints: ['chown OWNER FILE changes the owner. Prefix it with sudo.', 'sudo chown www index.html'],
      spec: [['/srv/www/index.html', '<h1>Welcome</h1>\n']], cwd: '/srv/www',
      check: function (a) { return a.own('/srv/www/index.html') === 'www'; }
    },
    {
      id: 'm12', t: 3, obj: '3.2', title: 'Find the errors',
      brief: 'app.log mixes INFO, WARN and ERROR lines. Save only the lines that contain ERROR into errors.txt.',
      hints: ['grep prints matching lines. > sends output to a file.', 'grep ERROR app.log > errors.txt'],
      spec: [['/home/tux/app.log', 'INFO service started\nERROR disk full\nWARN retrying\nERROR connection lost\nINFO no errors detected\nINFO done\n']],
      check: function (a) { return a.read('~/errors.txt') === 'ERROR disk full\nERROR connection lost\n'; }
    },
    {
      id: 'm13', t: 3, obj: '3.2', title: 'Head count',
      brief: 'How many users are listed in users.txt, one per line? Write the line count into count.txt. The file may also contain the file name, as wc prints it.',
      hints: ['wc -l counts lines.', 'wc -l users.txt > count.txt'],
      spec: [['/home/tux/users.txt', 'ana\nben\ncy\ndee\neli\nfay\ngus\n']],
      check: function (a) { return /^\s*7(\s|$)/.test(a.read('~/count.txt') || ''); }
    },
    {
      id: 'm14', t: 3, obj: '3.2', title: 'Last words',
      brief: 'Save the last three lines of events.log into a new file named last3.txt.',
      hints: ['tail shows the end of a file. -n sets how many lines.', 'tail -n 3 events.log > last3.txt'],
      spec: [['/home/tux/events.log', 'e01 boot\ne02 login\ne03 mount\ne04 sync\ne05 backup\ne06 idle\ne07 login\ne08 logout\ne09 sync\ne10 shutdown\n']],
      check: function (a) { return a.read('~/last3.txt') === 'e08 logout\ne09 sync\ne10 shutdown\n'; }
    },
    {
      id: 'm15', t: 3, obj: '3.2', title: 'Unique visitors',
      brief: 'visitors.txt lists names, with repeats and in no order. Create unique.txt with each name once, in alphabetical order.',
      hints: ['uniq only collapses adjacent lines, so sort first. Chain them with a pipe.', 'sort visitors.txt | uniq > unique.txt'],
      spec: [['/home/tux/visitors.txt', 'dave\nalice\nbob\ndave\ncarol\nalice\nbob\ndave\n']],
      check: function (a) { return a.read('~/unique.txt') === 'alice\nbob\ncarol\ndave\n'; }
    },
    {
      id: 'm16', t: 3, obj: '3.2', title: 'Hunt the configs',
      brief: 'Find every file under /etc whose name ends in .conf and save the list of paths into confs.txt in your home directory.',
      hints: ['find takes a start path and tests like -name. Quote the pattern.', 'find /etc -name "*.conf" > confs.txt'],
      spec: [['/etc/app.conf', 'x'], ['/etc/nginx/nginx.conf', 'x'], ['/etc/nginx/mime.types', 'x'], ['/etc/cron/jobs.conf', 'x'], ['/etc/motd', 'x']],
      check: function (a) {
        var got = (a.read('~/confs.txt') || '').split('\n').filter(Boolean).sort().join(',');
        return got === ['/etc/app.conf', '/etc/cron/jobs.conf', '/etc/nginx/nginx.conf', '/etc/resolv.conf'].join(',');
      }
    },
    {
      id: 'm17', t: 3, obj: '3.1', title: 'Pack it up',
      brief: 'Create a gzip-compressed tar archive named project.tar.gz that contains the project directory.',
      hints: ['tar options: c create, z gzip, f file name (f takes the next word).', 'tar -czf project.tar.gz project'],
      spec: [['/home/tux/project/main.c', 'int main(void){return 0;}\n'], ['/home/tux/project/util.c', '/* helpers */\n'], ['/home/tux/project/README', 'Build me.\n']],
      check: function (a) {
        var t = a.tar('~/project.tar.gz');
        return !!t && t.gz && t.entries.indexOf('project/main.c') > -1 && t.entries.indexOf('project/util.c') > -1 && t.entries.indexOf('project/README') > -1;
      }
    },
    {
      id: 'm18', t: 3, obj: '3.1', title: 'Unpack',
      brief: 'data.tar.gz arrived in your home directory. Extract it here so the data directory appears.',
      hints: ['tar -t lists an archive, -x extracts it. z handles gzip.', 'tar -xzf data.tar.gz'],
      spec: [['/home/tux/data.tar.gz', { tar: [['data', null], ['data/jan.csv', 'jan,10\n'], ['data/feb.csv', 'feb,12\n']], gz: true }]],
      check: function (a) { return a.read('~/data/jan.csv') === 'jan,10\n' && a.read('~/data/feb.csv') === 'feb,12\n'; }
    }
  ]
};
