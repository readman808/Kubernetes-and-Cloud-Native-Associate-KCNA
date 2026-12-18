/* Simulated Linux shell with an in-memory filesystem.
 * No DOM here. createSession(spec) returns an object the UI drives.
 * Missions read the resulting state through session.api, so any valid
 * way of solving a task counts, not one exact command. */
(function (root) {
  'use strict';
  var HOME = '/home/tux', USER = 'tux', HOST = 'linux-lab';
  var USERS = ['root', 'tux', 'www', 'alice', 'bob'];
  var T_OLD = 'Mar 14 09:30', T_NEW = 'Mar 15 10:00';

  var HELP = {
    ls: 'ls [OPTION]... [FILE]...\nList directory contents.\n  -a  show hidden files (names starting with .)\n  -l  long listing: permissions, owner, group, size, date\n  -R  list subdirectories recursively\n  -S  sort by size    -r  reverse order',
    cd: 'cd [DIR]\nChange directory. "cd" or "cd ~" goes home, "cd .." goes up one level, "cd -" returns to the previous directory.',
    pwd: 'pwd\nPrint the absolute path of the current directory.',
    cat: 'cat [FILE]...\nPrint files to the screen. -n numbers the lines.',
    echo: 'echo [-n] [STRING]...\nPrint text. Use > to write it to a file, >> to append.',
    touch: 'touch FILE...\nCreate an empty file, or update the timestamp of an existing one.',
    mkdir: 'mkdir [-p] DIR...\nCreate directories. -p creates parent directories as needed and ignores ones that exist.',
    rmdir: 'rmdir DIR...\nRemove empty directories.',
    cp: 'cp [-r] SOURCE... DEST\nCopy files. -r copies directories and everything inside them.',
    mv: 'mv SOURCE... DEST\nMove or rename files and directories.',
    rm: 'rm [-r] [-f] FILE...\nDelete files. -r deletes directories and their contents, -f never prompts. There is no trash can.',
    head: 'head [-n N] [FILE]...\nPrint the first N lines (default 10).',
    tail: 'tail [-n N] [FILE]...\nPrint the last N lines (default 10).',
    wc: 'wc [-l] [-w] [-c] [FILE]...\nCount lines, words and bytes.',
    grep: 'grep [-i] [-v] [-c] [-n] [-r] PATTERN [FILE]...\nPrint lines that match a pattern.\n  -i  ignore case   -v  invert match\n  -c  count matches -n  show line numbers   -r  search directories',
    find: 'find [PATH] [-name PATTERN] [-type f|d]\nSearch a directory tree. Quote patterns: find /etc -name "*.conf"',
    sort: 'sort [-r] [-n] [-u] [FILE]...\nSort lines. -r reverse, -n numeric, -u drop duplicates.',
    uniq: 'uniq [-c] [FILE]\nCollapse ADJACENT duplicate lines. Sort first. -c prefixes counts.',
    cut: 'cut -d DELIM -f FIELDS [FILE]...\nExtract fields, for example: cut -d: -f1 /etc/passwd',
    chmod: 'chmod MODE FILE...\nChange permissions. MODE is octal (644, 755) or symbolic (u+x, g-w, o=r, a+r).',
    chown: 'chown OWNER[:GROUP] FILE...\nChange file owner. Needs root, so run it with sudo.',
    chgrp: 'chgrp GROUP FILE...\nChange the group of a file.',
    tar: 'tar [OPTIONS] -f ARCHIVE [FILE]...\n  -c create   -x extract   -t list\n  -z gzip     -v verbose   -f archive file name\nExample: tar -czf backup.tar.gz project',
    gzip: 'gzip FILE\nCompress a file to FILE.gz and remove the original. gzip -d (or gunzip) reverses it.',
    gunzip: 'gunzip FILE.gz\nDecompress a gzip file.',
    sudo: 'sudo COMMAND\nRun one command with root privileges, using your own password.',
    whoami: 'whoami\nPrint the current user name.',
    id: 'id\nPrint your user ID, group ID and group memberships.',
    man: 'man COMMAND\nShow the manual page for a command. (Here you get a short summary.)',
    history: 'history\nShow the commands you have typed in this session.',
    clear: 'clear\nClear the terminal.',
    bash: 'bash SCRIPT\nRun a script file. ./script.sh needs the execute permission instead.'
  };
  var COMMANDS = Object.keys(HELP).concat(['help', 'type', 'which', 'hostname', 'uname', 'date']);

  /* ---------- filesystem ---------- */
  function mkNode(t, o) {
    var base = t === 'd' ? { t: 'd', kids: {}, mode: 0o755 } : { t: 'f', data: '', mode: 0o644 };
    return Object.assign(base, { own: 'root', grp: 'root', mt: T_OLD }, o || {});
  }

  function baseSpec() {
    return [
      ['/home/tux/Documents', null], ['/home/tux/Downloads', null], ['/home/tux/Desktop', null],
      ['/home/tux/.bashrc', '# ~/.bashrc\nalias ll=\'ls -l\'\n'],
      ['/home/tux/.profile', '# ~/.profile\n'],
      ['/etc/passwd', 'root:x:0:0:root:/root:/bin/bash\ndaemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin\nwww:x:33:33:www:/var/www:/usr/sbin/nologin\ntux:x:1000:1000:Tux:/home/tux:/bin/bash\n'],
      ['/etc/group', 'root:x:0:\nsudo:x:27:tux\nwww:x:33:\ntux:x:1000:\n'],
      ['/etc/shadow', 'root:$6$x:19000:0:99999:7:::\ntux:$6$y:19000:0:99999:7:::\n', { mode: 0o640, grp: 'shadow' }],
      ['/etc/hostname', HOST + '\n'],
      ['/etc/hosts', '127.0.0.1 localhost\n127.0.1.1 ' + HOST + '\n'],
      ['/etc/resolv.conf', 'nameserver 1.1.1.1\n'],
      ['/etc/os-release', 'NAME="Ubuntu"\nVERSION="24.04 LTS"\n'],
      ['/var/log/syslog', 'Mar 15 09:58:01 linux-lab systemd[1]: Started Session 4 of user tux.\nMar 15 09:59:12 linux-lab kernel: eth0: link up\n', { mode: 0o640 }],
      ['/var/log/auth.log', 'Mar 15 09:57:40 linux-lab sshd[812]: Accepted publickey for tux\n', { mode: 0o640 }],
      ['/tmp', null, { mode: 0o1777 }], ['/var/tmp', null, { mode: 0o1777 }],
      ['/usr/bin', null], ['/usr/sbin', null], ['/bin', null], ['/sbin', null], ['/lib', null], ['/opt', null],
      ['/mnt', null], ['/media', null], ['/dev', null], ['/proc', null], ['/sys', null], ['/boot', null], ['/srv', null],
      ['/root', null, { mode: 0o700 }]
    ];
  }

  function createSession(spec, opt) {
    opt = opt || {};
    var rootNode = mkNode('d');
    var cwd = opt.cwd || HOME, prevDir = cwd, hist = [], lastCode = 0;

    function split(p) { return p.split('/').filter(Boolean); }
    function pstr(parts) { return '/' + parts.join('/'); }
    function resolve(p) {
      if (p === '~' || p.indexOf('~/') === 0) p = HOME + p.slice(1);
      var parts = (p.charAt(0) === '/' ? p : cwd + '/' + p).split('/'), o = [];
      parts.forEach(function (s) { if (!s || s === '.') return; if (s === '..') o.pop(); else o.push(s); });
      return o;
    }
    function node(parts) {
      var n = rootNode;
      for (var i = 0; i < parts.length; i++) {
        if (n.t !== 'd' || !Object.prototype.hasOwnProperty.call(n.kids, parts[i])) return null;
        n = n.kids[parts[i]];
      }
      return n;
    }
    function ownedByUser(parts) { return pstr(parts).indexOf(HOME) === 0; }

    function addEntry(path, content, o) {
      var parts = split(path), n = rootNode, i, s;
      o = o || {};
      for (i = 0; i < parts.length - 1; i++) {
        s = parts[i];
        if (!n.kids[s]) n.kids[s] = mkNode('d', ownedByUser(parts.slice(0, i + 1)) ? { own: USER, grp: USER } : {});
        n = n.kids[s];
      }
      var name = parts[parts.length - 1];
      var own = o.own || (ownedByUser(parts) ? USER : 'root');
      var grp = o.grp || (own === USER ? USER : (own === 'root' ? 'root' : own));
      var extra = { own: own, grp: grp };
      if (o.mode != null) extra.mode = o.mode;
      if (content === null) {
        if (n.kids[name]) Object.assign(n.kids[name], extra); else n.kids[name] = mkNode('d', extra);
      } else if (typeof content === 'string') {
        extra.data = content; n.kids[name] = mkNode('f', extra);
      } else if (content && content.tar) {
        extra.arch = content.tar.map(function (e) { return { p: e[0], d: e[1] === null, data: e[1] === null ? '' : e[1], mode: e[1] === null ? 0o755 : 0o644 }; });
        extra.gz = !!content.gz; extra.data = 'binary'; extra.size = 2048;
        n.kids[name] = mkNode('f', extra);
      }
    }
    baseSpec().concat(spec || []).forEach(function (e) { addEntry(e[0], e[1], e[2]); });

    /* ---------- permissions ---------- */
    function allowed(n, bit, sudo) {
      if (sudo) return bit !== 1 || n.t === 'd' || (n.mode & 0o111) !== 0;
      var b = n.own === USER ? (n.mode >> 6) & 7 : (n.grp === USER ? (n.mode >> 3) & 7 : n.mode & 7);
      return !!(b & bit);
    }
    function modeStr(n) {
      var s = n.t === 'd' ? 'd' : '-', sh, b, m = n.mode;
      for (sh = 6; sh >= 0; sh -= 3) {
        b = (m >> sh) & 7;
        s += (b & 4 ? 'r' : '-') + (b & 2 ? 'w' : '-') + (b & 1 ? 'x' : '-');
      }
      var c = s.split('');
      if (m & 0o4000) c[3] = c[3] === 'x' ? 's' : 'S';
      if (m & 0o2000) c[6] = c[6] === 'x' ? 's' : 'S';
      if (m & 0o1000) c[9] = c[9] === 'x' ? 't' : 'T';
      return c.join('');
    }
    function sizeOf(n) { return n.t === 'd' ? 4096 : (n.size != null ? n.size : n.data.length); }
    function base(p) { var s = split(p); return s.length ? s[s.length - 1] : '/'; }
    function clone(n) { return JSON.parse(JSON.stringify(n)); }

    /* ---------- option parsing ---------- */
    function opts(args, withVal) {
      var f = {}, rest = [], done = false, i, a, body, j, c, v;
      withVal = withVal || '';
      for (i = 0; i < args.length; i++) {
        a = args[i];
        if (done || a === '-' || a.charAt(0) !== '-') { rest.push(a); continue; }
        if (a === '--') { done = true; continue; }
        if (a.slice(0, 2) === '--') { f[a.slice(2)] = true; continue; }
        body = a.slice(1);
        if (/^\d+$/.test(body)) { f.num = +body; continue; }
        for (j = 0; j < body.length; j++) {
          c = body.charAt(j);
          if (withVal.indexOf(c) > -1) { v = body.slice(j + 1) || args[++i]; f[c] = v; break; }
          f[c] = true;
        }
      }
      return { f: f, rest: rest };
    }
    function lines(text) {
      if (text === '') return [];
      var l = text.split('\n'); if (l[l.length - 1] === '') l.pop(); return l;
    }
    function globRe(p) {
      return new RegExp('^' + p.replace(/[.+^${}()|\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$');
    }

    /* ---------- file helpers ---------- */
    function readFile(arg, io, cmd) {
      var p = resolve(arg), n = node(p);
      if (!n) { io.error(cmd + ': ' + arg + ': No such file or directory'); return null; }
      if (n.t === 'd') { io.error(cmd + ': ' + arg + ': Is a directory'); return null; }
      if (!allowed(n, 4, io.sudo)) { io.error(cmd + ': ' + arg + ': Permission denied'); return null; }
      return n.data;
    }
    function inputs(files, io, cmd) {
      if (!files.length) return [[null, io.stdin == null ? '' : io.stdin]];
      var out = [];
      files.forEach(function (f) { var d = readFile(f, io, cmd); if (d !== null) out.push([f, d]); else io.code = 1; });
      return out;
    }
    function writeFile(arg, data, append, io) {
      var p = resolve(arg), n = node(p);
      if (n && n.t === 'd') { io.error('bash: ' + arg + ': Is a directory'); return false; }
      if (n) {
        if (!allowed(n, 2, io.sudo)) { io.error('bash: ' + arg + ': Permission denied'); return false; }
        n.data = append ? n.data + data : data; n.mt = T_NEW; return true;
      }
      var par = node(p.slice(0, -1));
      if (!par || par.t !== 'd') { io.error('bash: ' + arg + ': No such file or directory'); return false; }
      if (!allowed(par, 2, io.sudo)) { io.error('bash: ' + arg + ': Permission denied'); return false; }
      par.kids[p[p.length - 1]] = mkNode('f', { data: data, own: io.sudo ? 'root' : USER, grp: io.sudo ? 'root' : USER, mt: T_NEW });
      return true;
    }
    function parentFor(p, io, cmd, arg, what) {
      var par = node(p.slice(0, -1));
      if (!par || par.t !== 'd') { io.error(cmd + ': cannot ' + what + ' \'' + arg + '\': No such file or directory'); return null; }
      if (!allowed(par, 2, io.sudo)) { io.error(cmd + ': cannot ' + what + ' \'' + arg + '\': Permission denied'); return null; }
      return par;
    }
    function walk(n, path, fn, depth) {
      fn(n, path, depth || 0);
      if (n.t === 'd') Object.keys(n.kids).sort().forEach(function (k) { walk(n.kids[k], path.concat([k]), fn, (depth || 0) + 1); });
    }

    /* ---------- commands ---------- */
    var CMDS = {};

    CMDS.pwd = function (a, io) { io.print(cwd); };

    CMDS.cd = function (a, io) {
      var t = a[0];
      if (!t || t === '~') t = HOME;
      else if (t === '-') { t = prevDir; io.print(t); }
      var p = resolve(t), n = node(p);
      if (!n) { io.error('bash: cd: ' + a[0] + ': No such file or directory'); return 1; }
      if (n.t !== 'd') { io.error('bash: cd: ' + a[0] + ': Not a directory'); return 1; }
      if (!allowed(n, 1, io.sudo)) { io.error('bash: cd: ' + a[0] + ': Permission denied'); return 1; }
      prevDir = cwd; cwd = pstr(p);
    };

    function longRows(entries) {
      var rows = entries.map(function (e) {
        return [modeStr(e.n), e.n.t === 'd' ? '2' : '1', e.n.own, e.n.grp, String(sizeOf(e.n)), e.n.mt || T_OLD, e.name];
      });
      var w = [1, 2, 3, 4].map(function (c) { return Math.max.apply(null, rows.map(function (r) { return r[c].length; })); });
      return rows.map(function (r) {
        return r[0] + ' ' + r[1].padStart(w[0]) + ' ' + r[2].padEnd(w[1]) + ' ' + r[3].padEnd(w[2]) + ' ' + r[4].padStart(w[3]) + ' ' + r[5] + ' ' + r[6];
      });
    }
    CMDS.ls = function (a, io) {
      var o = opts(a), f = o.f, long = f.l, all = f.a || f.all, code = 0;
      var targets = o.rest.length ? o.rest : ['.'];
      var sorter = function (x, y) {
        if (f.S) return sizeOf(y.n) - sizeOf(x.n) || x.name.localeCompare(y.name);
        return x.name.replace(/^\./, '').toLowerCase().localeCompare(y.name.replace(/^\./, '').toLowerCase());
      };
      function listing(dirNode, dispPath, header, showHeader) {
        if (!allowed(dirNode, 4, io.sudo)) { io.error("ls: cannot open directory '" + dispPath + "': Permission denied"); code = 2; return; }
        var ents = Object.keys(dirNode.kids).filter(function (k) { return all || k.charAt(0) !== '.'; })
          .map(function (k) { return { name: k, n: dirNode.kids[k] }; });
        if (all) { ents.push({ name: '.', n: dirNode }); ents.push({ name: '..', n: dirNode }); }
        ents.sort(sorter); if (f.r) ents.reverse();
        if (showHeader) io.print(header + ':');
        if (long) {
          var tot = ents.reduce(function (s, e) { return s + (e.n.t === 'd' ? 4 : Math.max(4, Math.ceil(sizeOf(e.n) / 1024))); }, 0);
          io.print('total ' + tot); longRows(ents).forEach(function (l) { io.print(l); });
        } else if (ents.length) io.print(ents.map(function (e) { return e.name; }).join('  '));
        if (f.R) ents.forEach(function (e) {
          if (e.n.t === 'd' && e.name !== '.' && e.name !== '..') { io.print(''); listing(e.n, dispPath + '/' + e.name, dispPath + '/' + e.name, true); }
        });
      }
      var files = [], dirs = [];
      targets.forEach(function (t) {
        var n = node(resolve(t));
        if (!n) { io.error("ls: cannot access '" + t + "': No such file or directory"); code = 2; return; }
        (n.t === 'd' && !f.d ? dirs : files).push({ name: t, n: n });
      });
      if (files.length) { if (long) longRows(files).forEach(function (l) { io.print(l); }); else io.print(files.map(function (e) { return e.name; }).join('  ')); }
      dirs.forEach(function (d, i) {
        if (files.length || i > 0) io.print('');
        listing(d.n, d.name, d.name, targets.length > 1 || f.R);
      });
      return code;
    };

    CMDS.cat = function (a, io) {
      var o = opts(a), n = 0;
      inputs(o.rest, io, 'cat').forEach(function (x) {
        lines(x[1]).forEach(function (l) { io.print(o.f.n ? String(++n).padStart(6) + '  ' + l : l); });
      });
      return io.code || 0;
    };

    CMDS.echo = function (a, io) {
      var nl = true, i = 0, esc = false;
      while (i < a.length && (a[i] === '-n' || a[i] === '-e' || a[i] === '-ne' || a[i] === '-en')) { if (a[i].indexOf('n') > -1) nl = false; if (a[i].indexOf('e') > -1) esc = true; i++; }
      var s = a.slice(i).join(' ');
      if (esc) s = s.replace(/\\n/g, '\n').replace(/\\t/g, '\t');
      io.write(s + (nl ? '\n' : ''));
    };

    CMDS.touch = function (a, io) {
      var code = 0;
      a.filter(function (x) { return x.charAt(0) !== '-'; }).forEach(function (t) {
        var p = resolve(t), n = node(p);
        if (n) { n.mt = T_NEW; return; }
        var par = parentFor(p, io, 'touch', t, 'touch'); if (!par) { code = 1; return; }
        par.kids[p[p.length - 1]] = mkNode('f', { own: io.sudo ? 'root' : USER, grp: io.sudo ? 'root' : USER, mt: T_NEW });
      });
      return code;
    };

    CMDS.mkdir = function (a, io) {
      var o = opts(a), code = 0;
      if (!o.rest.length) { io.error('mkdir: missing operand'); return 1; }
      o.rest.forEach(function (t) {
        var p = resolve(t), n = node(p);
        if (n) { if (!o.f.p) { io.error("mkdir: cannot create directory '" + t + "': File exists"); code = 1; } return; }
        var own = io.sudo ? 'root' : USER;
        if (o.f.p) {
          var cur = rootNode, i;
          for (i = 0; i < p.length; i++) {
            if (!cur.kids[p[i]]) {
              if (!allowed(cur, 2, io.sudo)) { io.error("mkdir: cannot create directory '" + t + "': Permission denied"); code = 1; return; }
              cur.kids[p[i]] = mkNode('d', { own: own, grp: own, mt: T_NEW });
            }
            cur = cur.kids[p[i]];
            if (cur.t !== 'd') { io.error("mkdir: cannot create directory '" + t + "': Not a directory"); code = 1; return; }
          }
        } else {
          var par = parentFor(p, io, 'mkdir', t, 'create directory'); if (!par) { code = 1; return; }
          par.kids[p[p.length - 1]] = mkNode('d', { own: own, grp: own, mt: T_NEW });
        }
      });
      return code;
    };

    CMDS.rmdir = function (a, io) {
      var code = 0;
      a.forEach(function (t) {
        var p = resolve(t), n = node(p);
        if (!n) { io.error("rmdir: failed to remove '" + t + "': No such file or directory"); code = 1; return; }
        if (n.t !== 'd') { io.error("rmdir: failed to remove '" + t + "': Not a directory"); code = 1; return; }
        if (Object.keys(n.kids).length) { io.error("rmdir: failed to remove '" + t + "': Directory not empty"); code = 1; return; }
        var par = parentFor(p, io, 'rmdir', t, 'remove'); if (!par) { code = 1; return; }
        delete par.kids[p[p.length - 1]];
      });
      return code;
    };

    function copyInto(src, dst, io, cmd, recursive, move) {
      var sp = resolve(src), sn = node(sp);
      if (!sn) { io.error(cmd + ": cannot stat '" + src + "': No such file or directory"); return 1; }
      if (sn.t === 'd' && !recursive && !move) { io.error(cmd + ": -r not specified; omitting directory '" + src + "'"); return 1; }
      var dp = resolve(dst), dn = node(dp), target;
      if (dn && dn.t === 'd') target = dp.concat([sp[sp.length - 1] || 'root']);
      else target = dp;
      if (sn.t === 'd' && pstr(target).indexOf(pstr(sp) + '/') === 0) { io.error(cmd + ": cannot move '" + src + "' to a subdirectory of itself, '" + dst + "'"); return 1; }
      if (pstr(target) === pstr(sp)) { io.error(cmd + ": '" + src + "' and '" + dst + "' are the same file"); return 1; }
      var par = node(target.slice(0, -1));
      if (!par || par.t !== 'd') { io.error(cmd + ": cannot " + (move ? 'move' : 'create regular file') + " '" + dst + "': No such file or directory"); return 1; }
      if (!allowed(par, 2, io.sudo)) { io.error(cmd + ": cannot " + (move ? 'move' : 'create') + " '" + dst + "': Permission denied"); return 1; }
      if (!move && !allowed(sn, 4, io.sudo)) { io.error(cmd + ": cannot open '" + src + "' for reading: Permission denied"); return 1; }
      var existing = par.kids[target[target.length - 1]];
      if (existing && existing.t === 'd' && sn.t !== 'd') { io.error(cmd + ": cannot overwrite directory '" + dst + "' with non-directory"); return 1; }
      var copy = move ? sn : clone(sn);
      if (!move) { copy.own = io.sudo ? 'root' : USER; copy.grp = copy.own; copy.mt = T_NEW; }
      if (move) { var sPar = node(sp.slice(0, -1)); delete sPar.kids[sp[sp.length - 1]]; }
      par.kids[target[target.length - 1]] = copy;
      return 0;
    }
    CMDS.cp = function (a, io) {
      var o = opts(a), r = o.f.r || o.f.R || o.f.a;
      if (o.rest.length < 2) { io.error('cp: missing destination file operand after \'' + (o.rest[0] || '') + '\''); return 1; }
      var dst = o.rest[o.rest.length - 1], srcs = o.rest.slice(0, -1), code = 0;
      if (srcs.length > 1) { var dn = node(resolve(dst)); if (!dn || dn.t !== 'd') { io.error("cp: target '" + dst + "' is not a directory"); return 1; } }
      srcs.forEach(function (s) { code = copyInto(s, dst, io, 'cp', r, false) || code; });
      return code;
    };
    CMDS.mv = function (a, io) {
      var o = opts(a);
      if (o.rest.length < 2) { io.error('mv: missing destination file operand after \'' + (o.rest[0] || '') + '\''); return 1; }
      var dst = o.rest[o.rest.length - 1], srcs = o.rest.slice(0, -1), code = 0;
      if (srcs.length > 1) { var dn = node(resolve(dst)); if (!dn || dn.t !== 'd') { io.error("mv: target '" + dst + "' is not a directory"); return 1; } }
      srcs.forEach(function (s) { code = copyInto(s, dst, io, 'mv', true, true) || code; });
      return code;
    };

    CMDS.rm = function (a, io) {
      var o = opts(a), r = o.f.r || o.f.R, code = 0;
      if (!o.rest.length) { io.error('rm: missing operand'); return 1; }
      o.rest.forEach(function (t) {
        var p = resolve(t), n = node(p);
        if (!p.length) { io.error("rm: it is dangerous to operate recursively on '/'"); code = 1; return; }
        if (!n) { if (!o.f.f) { io.error("rm: cannot remove '" + t + "': No such file or directory"); code = 1; } return; }
        if (n.t === 'd' && !r) { io.error("rm: cannot remove '" + t + "': Is a directory"); code = 1; return; }
        var par = node(p.slice(0, -1));
        if (!allowed(par, 2, io.sudo)) { io.error("rm: cannot remove '" + t + "': Permission denied"); code = 1; return; }
        delete par.kids[p[p.length - 1]];
      });
      return code;
    };

    function headTail(which) {
      return function (a, io) {
        var o = opts(a, 'n'), n = o.f.n != null ? parseInt(o.f.n, 10) : (o.f.num != null ? o.f.num : 10);
        if (isNaN(n)) { io.error(which + ': invalid number of lines'); return 1; }
        var ins = inputs(o.rest, io, which);
        ins.forEach(function (x, i) {
          if (ins.length > 1) io.print((i ? '\n' : '') + '==> ' + x[0] + ' <==');
          var l = lines(x[1]);
          (which === 'head' ? l.slice(0, n) : l.slice(Math.max(0, l.length - n))).forEach(function (s) { io.print(s); });
        });
        return io.code || 0;
      };
    }
    CMDS.head = headTail('head');
    CMDS.tail = headTail('tail');

    CMDS.wc = function (a, io) {
      var o = opts(a), f = o.f, any = f.l || f.w || f.c, tot = [0, 0, 0];
      var rows = inputs(o.rest, io, 'wc').map(function (x) {
        var l = (x[1].match(/\n/g) || []).length, w = (x[1].trim() ? x[1].trim().split(/\s+/).length : 0), c = x[1].length;
        tot[0] += l; tot[1] += w; tot[2] += c;
        return [[l, w, c], x[0]];
      });
      function fmt(v, name) {
        var parts = [];
        if (!any || f.l) parts.push(v[0]); if (!any || f.w) parts.push(v[1]); if (!any || f.c) parts.push(v[2]);
        return parts.join(' ') + (name ? ' ' + name : '');
      }
      rows.forEach(function (r) { io.print(fmt(r[0], r[1])); });
      if (rows.length > 1) io.print(fmt(tot, 'total'));
      return io.code || 0;
    };

    CMDS.grep = function (a, io) {
      var o = opts(a, 'e'), f = o.f, pat = f.e != null ? f.e : o.rest.shift();
      if (pat == null) { io.error('Usage: grep [OPTION]... PATTERNS [FILE]...'); return 2; }
      var re;
      try { re = new RegExp(pat.replace(/\\\|/g, '|'), f.i ? 'i' : ''); } catch (e) { re = new RegExp(pat.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), f.i ? 'i' : ''); }
      var files = o.rest, srcs = [];
      if (f.r || f.R) {
        (files.length ? files : ['.']).forEach(function (t) {
          var p = resolve(t), n = node(p);
          if (!n) { io.error('grep: ' + t + ': No such file or directory'); return; }
          walk(n, p, function (nn, pp) {
            if (nn.t === 'f' && allowed(nn, 4, io.sudo)) {
              var shown = t === '.' ? pp.slice(p.length).join('/') : t.replace(/\/$/, '') + (pp.length > p.length ? '/' + pp.slice(p.length).join('/') : '');
              srcs.push([shown, nn.data]);
            }
          });
        });
      } else srcs = inputs(files, io, 'grep');
      var multi = srcs.length > 1 || f.r || f.R || f.H, any = false;
      srcs.forEach(function (x) {
        var cnt = 0;
        lines(x[1]).forEach(function (l, i) {
          var hit = re.test(l); if (f.v) hit = !hit;
          if (!hit) return;
          cnt++; any = true;
          if (f.c || f.l) return;
          io.print((multi && x[0] ? x[0] + ':' : '') + (f.n ? (i + 1) + ':' : '') + l);
        });
        if (f.c) io.print((multi && x[0] ? x[0] + ':' : '') + cnt);
        else if (f.l && cnt) io.print(x[0]);
      });
      return any ? 0 : 1;
    };

    CMDS.find = function (a, io) {
      var start = '.', i = 0;
      if (a.length && a[0].charAt(0) !== '-') { start = a[0]; i = 1; }
      var nameRe = null, iname = false, type = null, maxd = Infinity;
      for (; i < a.length; i++) {
        if (a[i] === '-name' || a[i] === '-iname') { nameRe = globRe(a[++i] || ''); if (a[i - 1] === '-iname') nameRe = new RegExp(nameRe.source, 'i'); }
        else if (a[i] === '-type') type = a[++i];
        else if (a[i] === '-maxdepth') maxd = parseInt(a[++i], 10);
        else { io.error("find: unknown predicate '" + a[i] + "'"); return 1; }
      }
      var p = resolve(start), n = node(p);
      if (!n) { io.error("find: '" + start + "': No such file or directory"); return 1; }
      var startStr = start.replace(/\/+$/, '') || '/';
      walk(n, p, function (nn, pp, depth) {
        if (depth > maxd) return;
        var nm = pp.length ? pp[pp.length - 1] : '/';
        if (nameRe && !nameRe.test(nm)) return;
        if (type === 'f' && nn.t !== 'f') return;
        if (type === 'd' && nn.t !== 'd') return;
        io.print(depth === 0 ? startStr : startStr + (startStr === '/' ? '' : '/') + pp.slice(p.length).join('/'));
      });
    };

    CMDS.sort = function (a, io) {
      var o = opts(a), all = [];
      inputs(o.rest, io, 'sort').forEach(function (x) { all = all.concat(lines(x[1])); });
      all.sort(o.f.n ? function (x, y) { return parseFloat(x) - parseFloat(y); } : function (x, y) { return x.localeCompare(y); });
      if (o.f.u) all = all.filter(function (v, i) { return i === 0 || v !== all[i - 1]; });
      if (o.f.r) all.reverse();
      all.forEach(function (l) { io.print(l); });
    };
    CMDS.uniq = function (a, io) {
      var o = opts(a), out = [];
      inputs(o.rest.slice(0, 1), io, 'uniq').forEach(function (x) {
        lines(x[1]).forEach(function (l) { if (out.length && out[out.length - 1][0] === l) out[out.length - 1][1]++; else out.push([l, 1]); });
      });
      out.forEach(function (e) { io.print(o.f.c ? String(e[1]).padStart(7) + ' ' + e[0] : e[0]); });
    };
    CMDS.cut = function (a, io) {
      var o = opts(a, 'dfc'), d = o.f.d != null ? o.f.d : '\t', fl = o.f.f;
      if (fl == null) { io.error('cut: you must specify a list of bytes, characters, or fields'); return 1; }
      var idx = [];
      String(fl).split(',').forEach(function (r) {
        var m = r.split('-'), s = +m[0], e = m.length > 1 ? (m[1] === '' ? 99 : +m[1]) : s;
        for (var k = s; k <= e; k++) idx.push(k);
      });
      inputs(o.rest, io, 'cut').forEach(function (x) {
        lines(x[1]).forEach(function (l) {
          var parts = l.split(d);
          io.print(parts.length === 1 && l.indexOf(d) < 0 ? l : idx.map(function (k) { return parts[k - 1]; }).filter(function (v) { return v !== undefined; }).join(d));
        });
      });
    };

    function applyMode(spec, n) {
      var m = n.mode & 0o7777;
      if (/^[0-7]{1,4}$/.test(spec)) return parseInt(spec, 8);
      var clauses = spec.split(',');
      for (var c = 0; c < clauses.length; c++) {
        var mm = clauses[c].match(/^([ugoa]*)((?:[+\-=][rwxXst]*)+)$/);
        if (!mm) return null;
        var who = mm[1] || 'a'; if (who.indexOf('a') > -1) who = 'ugo';
        var ops = mm[2].match(/[+\-=][rwxXst]*/g);
        for (var k = 0; k < ops.length; k++) {
          var op = ops[k].charAt(0), p = ops[k].slice(1), bits = 0, sp = 0;
          for (var w = 0; w < who.length; w++) {
            var sh = who.charAt(w) === 'u' ? 6 : who.charAt(w) === 'g' ? 3 : 0, b = 0;
            if (p.indexOf('r') > -1) b |= 4;
            if (p.indexOf('w') > -1) b |= 2;
            if (p.indexOf('x') > -1 || (p.indexOf('X') > -1 && (n.t === 'd' || (m & 0o111)))) b |= 1;
            bits |= b << sh;
            if (op === '=') m &= ~(7 << sh);
          }
          if (p.indexOf('s') > -1) { if (who.indexOf('u') > -1) sp |= 0o4000; if (who.indexOf('g') > -1) sp |= 0o2000; }
          if (p.indexOf('t') > -1) sp |= 0o1000;
          if (op === '-') m &= ~(bits | sp); else m |= bits | sp;
        }
      }
      return m;
    }
    CMDS.chmod = function (a, io) {
      var args = a.filter(function (x) { return !/^-[Rvc]+$/.test(x); }), mode = args.shift(), code = 0;
      if (!mode || !args.length) { io.error('chmod: missing operand'); return 1; }
      args.forEach(function (t) {
        var n = node(resolve(t));
        if (!n) { io.error("chmod: cannot access '" + t + "': No such file or directory"); code = 1; return; }
        if (!io.sudo && n.own !== USER) { io.error("chmod: changing permissions of '" + t + "': Operation not permitted"); code = 1; return; }
        var m = applyMode(mode, n);
        if (m === null) { io.error("chmod: invalid mode: '" + mode + "'"); code = 1; return; }
        n.mode = m;
      });
      return code;
    };
    function chownLike(name, isGrp) {
      return function (a, io) {
        var args = a.filter(function (x) { return !/^-[Rv]+$/.test(x); }), spec = args.shift(), code = 0;
        if (!spec || !args.length) { io.error(name + ': missing operand'); return 1; }
        var own = null, grp = null;
        if (isGrp) grp = spec; else { var sp = spec.split(/[:.]/); own = sp[0] || null; grp = sp[1] || null; }
        if (own && USERS.indexOf(own) < 0) { io.error(name + ": invalid user: '" + spec + "'"); return 1; }
        if (grp && USERS.concat(['sudo', 'shadow']).indexOf(grp) < 0) { io.error(name + ": invalid group: '" + spec + "'"); return 1; }
        args.forEach(function (t) {
          var n = node(resolve(t));
          if (!n) { io.error(name + ": cannot access '" + t + "': No such file or directory"); code = 1; return; }
          if (!io.sudo && (own || n.own !== USER)) { io.error(name + ": changing ownership of '" + t + "': Operation not permitted"); code = 1; return; }
          if (own) n.own = own; if (grp) n.grp = grp;
        });
        return code;
      };
    }
    CMDS.chown = chownLike('chown', false);
    CMDS.chgrp = chownLike('chgrp', true);

    CMDS.whoami = function (a, io) { io.print(io.sudo ? 'root' : USER); };
    CMDS.id = function (a, io) { io.print(io.sudo ? 'uid=0(root) gid=0(root) groups=0(root)' : 'uid=1000(tux) gid=1000(tux) groups=1000(tux),27(sudo)'); };
    CMDS.hostname = function (a, io) { io.print(HOST); };
    CMDS.uname = function (a, io) { io.print(a.indexOf('-r') > -1 ? '6.8.0-31-generic' : 'Linux'); };
    CMDS.date = function (a, io) { io.print('Sun Mar 15 10:00:00 UTC 2026'); };
    CMDS.history = function (a, io) { hist.forEach(function (h, i) { io.print(String(i + 1).padStart(5) + '  ' + h); }); };
    CMDS.clear = function (a, io) { io.clear = true; };
    CMDS.which = function (a, io) { var c = 0; a.forEach(function (x) { if (COMMANDS.indexOf(x) > -1) io.print('/usr/bin/' + x); else c = 1; }); return c; };
    CMDS.type = function (a, io) { a.forEach(function (x) { io.print(x === 'cd' || x === 'echo' || x === 'pwd' || x === 'history' ? x + ' is a shell builtin' : COMMANDS.indexOf(x) > -1 ? x + ' is /usr/bin/' + x : 'bash: type: ' + x + ': not found'); }); };
    CMDS.man = function (a, io) {
      if (!a.length) { io.error('What manual page do you want?'); return 1; }
      var t = HELP[a[0]];
      if (!t) { io.error('No manual entry for ' + a[0]); return 16; }
      io.print(a[0].toUpperCase() + '(1)                 User Commands\n');
      io.print(t);
    };
    CMDS.help = function (a, io) {
      io.print('Commands available in this lab:');
      io.print(Object.keys(HELP).sort().join('  '));
      io.print('\nTry: man <command>, or <command> --help. Press Tab to complete names, Up for history.');
    };

    /* gzip / tar */
    CMDS.gzip = function (a, io) {
      var o = opts(a), code = 0;
      o.rest.forEach(function (t) {
        var p = resolve(t), n = node(p);
        if (!n) { io.error('gzip: ' + t + ': No such file or directory'); code = 1; return; }
        if (n.t === 'd') { io.error('gzip: ' + t + ' is a directory -- ignored'); code = 1; return; }
        var par = node(p.slice(0, -1));
        if (o.f.d) {
          if (!/\.gz$/.test(t)) { io.error('gzip: ' + t + ': unknown suffix -- ignored'); code = 1; return; }
          var back = clone(n); back.data = n.orig != null ? n.orig : ''; delete back.orig;
          par.kids[p[p.length - 1].replace(/\.gz$/, '')] = back; delete par.kids[p[p.length - 1]];
        } else {
          var z = clone(n); z.orig = n.data; z.data = 'gz' + n.data.length; z.size = Math.max(30, Math.floor(n.data.length * 0.6)); z.mt = T_NEW;
          par.kids[p[p.length - 1] + '.gz'] = z; if (!o.f.k) delete par.kids[p[p.length - 1]];
        }
      });
      return code;
    };
    CMDS.gunzip = function (a, io) { return CMDS.gzip(['-d'].concat(a), io); };

    CMDS.tar = function (a, io) {
      var args = a.slice(), flags = '', archive = null, outDir = null, members = [], i = 0, f = {};
      if (args.length && args[0].charAt(0) !== '-') args[0] = '-' + args[0];
      for (; i < args.length; i++) {
        var x = args[i];
        if (x === '-C') { outDir = args[++i]; continue; }
        if (x.charAt(0) === '-' && x.length > 1 && x.slice(0, 2) !== '--') {
          x.slice(1).split('').forEach(function (c) { f[c] = true; });
          if (/f/.test(x.slice(1))) archive = args[++i];
          continue;
        }
        members.push(x);
      }
      if (!archive) { io.error('tar: Refusing to read archive contents from terminal (missing -f option?)'); return 2; }
      var ap = resolve(archive), an = node(ap);
      if (f.c) {
        var entries = [], code = 0;
        members.forEach(function (m) {
          var mp = resolve(m), mn = node(mp);
          if (!mn) { io.error('tar: ' + m + ': Cannot stat: No such file or directory'); code = 2; return; }
          var prefix = m.replace(/^\.\//, '').replace(/^\/+/, '').replace(/\/+$/, '');
          walk(mn, mp, function (nn, pp) {
            var rel = pp.slice(mp.length).join('/'), pth = rel ? prefix + '/' + rel : prefix;
            entries.push({ p: pth, d: nn.t === 'd', data: nn.t === 'f' ? nn.data : '', mode: nn.mode });
            if (f.v) io.print(pth + (nn.t === 'd' ? '/' : ''));
          });
        });
        if (!entries.length && !code) { io.error('tar: Cowardly refusing to create an empty archive'); return 2; }
        var par = node(ap.slice(0, -1));
        if (!par) { io.error('tar: ' + archive + ': Cannot open: No such file or directory'); return 2; }
        par.kids[ap[ap.length - 1]] = mkNode('f', { own: USER, grp: USER, mt: T_NEW, arch: entries, gz: !!f.z, data: 'binary', size: Math.max(120, entries.reduce(function (s, e) { return s + e.data.length; }, 0) / 2 + 200) });
        return code;
      }
      if (!an || !an.arch) {
        io.error(an ? 'tar: This does not look like a tar archive' : 'tar: ' + archive + ': Cannot open: No such file or directory'); return 2;
      }
      if (f.t) { an.arch.forEach(function (e) { io.print(e.p + (e.d ? '/' : '')); }); return 0; }
      if (f.x) {
        var base = outDir ? resolve(outDir) : resolve('.');
        var bn = node(base);
        if (!bn || bn.t !== 'd') { io.error('tar: ' + outDir + ': Cannot open: No such file or directory'); return 2; }
        if (!allowed(bn, 2, io.sudo)) { io.error('tar: ' + (outDir || '.') + ': Cannot open: Permission denied'); return 2; }
        an.arch.forEach(function (e) {
          var parts = base.concat(e.p.split('/').filter(Boolean)), cur = rootNode, k;
          for (k = 0; k < parts.length - 1; k++) {
            if (!cur.kids[parts[k]]) cur.kids[parts[k]] = mkNode('d', { own: USER, grp: USER, mt: T_NEW });
            cur = cur.kids[parts[k]];
          }
          var nm = parts[parts.length - 1];
          if (e.d) { if (!cur.kids[nm]) cur.kids[nm] = mkNode('d', { own: USER, grp: USER, mt: T_NEW, mode: e.mode }); }
          else cur.kids[nm] = mkNode('f', { own: USER, grp: USER, mt: T_NEW, data: e.data, mode: e.mode });
          if (f.v) io.print(e.p + (e.d ? '/' : ''));
        });
        return 0;
      }
      io.error('tar: You must specify one of the -c, -t or -x options'); return 2;
    };

    /* ---------- scripts ---------- */
    var depth = 0;
    function runScript(path, arg, io, needExec) {
      var n = node(resolve(path));
      if (!n) { io.error('bash: ' + arg + ': No such file or directory'); return 127; }
      if (n.t === 'd') { io.error('bash: ' + arg + ': Is a directory'); return 126; }
      if (needExec ? !allowed(n, 1, io.sudo) : !allowed(n, 4, io.sudo)) { io.error('bash: ' + arg + ': Permission denied'); return 126; }
      if (depth > 5) return 0;
      depth++;
      lines(n.data).forEach(function (l) {
        if (!l.trim() || l.trim().charAt(0) === '#') return;
        execLine(l, io);
      });
      depth--;
      return 0;
    }
    CMDS.bash = function (a, io) { if (!a.length) return 0; return runScript(a[0], a[0], io, false); };
    CMDS.sh = CMDS.bash;

    /* ---------- parser ---------- */
    function envVal(k) {
      return { HOME: HOME, USER: USER, PWD: cwd, SHELL: '/bin/bash', HOSTNAME: HOST, '?': String(lastCode), PATH: '/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin' }[k] || '';
    }
    function tokenize(line) {
      var toks = [], i = 0, c;
      while (i < line.length) {
        c = line.charAt(i);
        if (c === ' ' || c === '\t') { i++; continue; }
        if (c === '#') break;
        if (c === '|') { if (line.charAt(i + 1) === '|') { toks.push({ op: '||' }); i += 2; } else { toks.push({ op: '|' }); i++; } continue; }
        if (c === '&') { if (line.charAt(i + 1) === '&') { toks.push({ op: '&&' }); i += 2; } else i++; continue; }
        if (c === ';') { toks.push({ op: ';' }); i++; continue; }
        if (c === '>') { if (line.charAt(i + 1) === '>') { toks.push({ op: '>>' }); i += 2; } else { toks.push({ op: '>' }); i++; } continue; }
        if (c === '2' && line.charAt(i + 1) === '>') { toks.push({ op: '2>' }); i += 2; continue; }
        var w = '', glob = false, quoted = false, startTilde = c === '~', j, m;
        while (i < line.length && ' \t|&;><'.indexOf(line.charAt(i)) < 0) {
          c = line.charAt(i);
          if (c === "'") { j = line.indexOf("'", i + 1); if (j < 0) throw new Error('unexpected EOF while looking for matching `\'\''); w += line.slice(i + 1, j); i = j + 1; quoted = true; }
          else if (c === '"') {
            j = line.indexOf('"', i + 1); if (j < 0) throw new Error('unexpected EOF while looking for matching `"\'');
            w += line.slice(i + 1, j).replace(/\$(\w+|\?)/g, function (_, k) { return envVal(k); }); i = j + 1; quoted = true;
          }
          else if (c === '\\') { w += line.charAt(i + 1); i += 2; quoted = true; }
          else if (c === '$' && (m = line.slice(i).match(/^\$(\w+|\?)/))) { w += envVal(m[1]); i += m[0].length; }
          else { if (c === '*' || c === '?') glob = true; w += c; i++; }
        }
        if (startTilde && !quoted && (w === '~' || w.indexOf('~/') === 0)) w = HOME + w.slice(1);
        toks.push({ w: w, glob: glob });
      }
      return toks;
    }
    function expandGlob(w) {
      var slash = w.lastIndexOf('/'), dir = slash >= 0 ? w.slice(0, slash + 1) : '', pat = w.slice(slash + 1);
      var dn = node(resolve(dir || '.'));
      if (!dn || dn.t !== 'd') return [w];
      var re = globRe(pat);
      var m = Object.keys(dn.kids).filter(function (k) { return re.test(k) && (k.charAt(0) !== '.' || pat.charAt(0) === '.'); }).sort();
      return m.length ? m.map(function (k) { return dir + k; }) : [w];
    }
    function mkio(stdin, sudo) {
      var o = [], e = [];
      return {
        stdin: stdin, sudo: sudo, code: 0, clear: false,
        print: function (s) { o.push(s + '\n'); }, write: function (s) { o.push(s); }, error: function (s) { e.push(s + '\n'); },
        outText: function () { return o.join(''); }, errText: function () { return e.join(''); }
      };
    }
    function execCmd(words, io) {
      var name = words[0], args = words.slice(1);
      if (name === 'sudo') {
        if (!args.length) { io.error('usage: sudo command'); return 1; }
        io.sudo = true; return execCmd(args, io);
      }
      if (name.indexOf('/') > -1) return runScript(name, name, io, true);
      if (args.indexOf('--help') > -1 && HELP[name]) { io.print(HELP[name]); return 0; }
      var fn = CMDS[name];
      if (!fn) { io.error(name + ': command not found'); return 127; }
      var r = fn(args, io);
      return typeof r === 'number' ? r : 0;
    }
    var pending; // chunks collector for current top-level run
    function execLine(line, parentIo) {
      var toks = tokenize(line), segs = [], cur = { cmds: [], sep: null }, cmd = { words: [], redirs: [] }, i, t;
      for (i = 0; i < toks.length; i++) {
        t = toks[i];
        if (t.op === '|') { cur.cmds.push(cmd); cmd = { words: [], redirs: [] }; }
        else if (t.op === '>' || t.op === '>>' || t.op === '2>') {
          var nx = toks[++i]; if (!nx || nx.op) throw new Error("syntax error near unexpected token `newline'");
          cmd.redirs.push({ op: t.op, target: nx.w });
        }
        else if (t.op === ';' || t.op === '&&' || t.op === '||') { cur.cmds.push(cmd); cur.sep = t.op; segs.push(cur); cur = { cmds: [], sep: null }; cmd = { words: [], redirs: [] }; }
        else if (t.glob) cmd.words = cmd.words.concat(expandGlob(t.w));
        else cmd.words.push(t.w);
      }
      cur.cmds.push(cmd); segs.push(cur);
      var prevSep = null, sudoed = parentIo && parentIo.sudo;
      segs.forEach(function (seg) {
        if (prevSep === '&&' && lastCode !== 0) { prevSep = seg.sep; return; }
        if (prevSep === '||' && lastCode === 0) { prevSep = seg.sep; return; }
        var stdin = null;
        seg.cmds.forEach(function (c, idx) {
          if (!c.words.length) return;
          var io = mkio(stdin, !!sudoed);
          lastCode = execCmd(c.words, io);
          var out = io.outText(), err = io.errText();
          c.redirs.forEach(function (r) {
            var wio = mkio(null, false);
            if (r.op === '2>') { writeFile(r.target, err, false, wio); err = ''; }
            else { writeFile(r.target, out, r.op === '>>', wio); out = ''; }
            if (wio.errText()) err += wio.errText();
          });
          if (io.clear) pending.push({ k: 'clear' });
          if (err) pending.push({ k: 'e', t: err });
          if (idx < seg.cmds.length - 1) stdin = out; else if (out) pending.push({ k: 'o', t: out });
        });
        prevSep = seg.sep;
      });
    }

    function run(line) {
      var raw = line;
      line = line.trim();
      if (!line) return [];
      hist.push(raw.trim());
      pending = [];
      try { execLine(line, null); }
      catch (e) { pending.push({ k: 'e', t: 'bash: ' + e.message + '\n' }); lastCode = 2; }
      var r = pending; pending = null; return r;
    }

    function prompt() {
      var d = cwd === HOME ? '~' : cwd.indexOf(HOME + '/') === 0 ? '~' + cwd.slice(HOME.length) : cwd;
      return { user: USER + '@' + HOST, path: d };
    }

    function complete(buf) {
      var m = buf.match(/^(.*?)(\S*)$/), head = m[1], word = m[2], first = !/\S/.test(head), cands;
      if (first && word.indexOf('/') < 0) cands = COMMANDS.filter(function (c) { return c.indexOf(word) === 0; });
      else {
        var slash = word.lastIndexOf('/'), dir = slash >= 0 ? word.slice(0, slash + 1) : '', part = word.slice(slash + 1);
        var dn = node(resolve(dir || '.'));
        cands = dn && dn.t === 'd' ? Object.keys(dn.kids).filter(function (k) { return k.indexOf(part) === 0 && (k.charAt(0) !== '.' || part.charAt(0) === '.'); }).sort().map(function (k) { return dir + k + (dn.kids[k].t === 'd' ? '/' : ''); }) : [];
      }
      if (!cands.length) return { buf: buf, options: [] };
      var pre = cands[0];
      cands.forEach(function (c) { while (c.indexOf(pre) !== 0) pre = pre.slice(0, -1); });
      if (cands.length === 1) return { buf: head + cands[0] + (/\/$/.test(cands[0]) ? '' : ' '), options: [] };
      return { buf: head + pre, options: cands };
    }

    var api = {
      cwd: function () { return cwd; },
      exists: function (p) { return !!node(resolve(p)); },
      isDir: function (p) { var n = node(resolve(p)); return !!n && n.t === 'd'; },
      isFile: function (p) { var n = node(resolve(p)); return !!n && n.t === 'f'; },
      read: function (p) { var n = node(resolve(p)); return n && n.t === 'f' ? n.data : null; },
      mode: function (p) { var n = node(resolve(p)); return n ? n.mode & 0o7777 : null; },
      own: function (p) { var n = node(resolve(p)); return n ? n.own : null; },
      grp: function (p) { var n = node(resolve(p)); return n ? n.grp : null; },
      list: function (p) { var n = node(resolve(p)); return n && n.t === 'd' ? Object.keys(n.kids).sort() : []; },
      tar: function (p) { var n = node(resolve(p)); return n && n.arch ? { gz: !!n.gz, entries: n.arch.map(function (e) { return e.p; }) } : null; },
      ran: function (re) { return hist.some(function (h) { return re.test(h); }); }
    };
    return { run: run, prompt: prompt, complete: complete, api: api, history: hist };
  }

  var Shell = { createSession: createSession, commands: COMMANDS };
  if (typeof module !== 'undefined' && module.exports) module.exports = Shell; else root.Shell = Shell;
})(typeof window !== 'undefined' ? window : this);
