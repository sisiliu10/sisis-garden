"""Take the comments out of the built page (25 Dec 2026): they stay in src/, a player's phone does not have to download
them (about a fifth of the page). Line breaks stay where they are, so Sentry's line numbers (build.py, __SRCMAP__) still
point at src/. Used by build.py."""
import re
_KEEP = re.compile(r'/\*!|@license|copyright|palette:off', re.I)   # palette:off: the palette test reads it in the built page
_WORD = re.compile(r'[A-Za-z0-9_$]+')
# after one of these words a slash starts a regular expression, after any other word it divides
_BEFORE_RE = {'return', 'typeof', 'case', 'in', 'of', 'do', 'else', 'void', 'delete', 'throw', 'new', 'instanceof', 'yield', 'await'}

def strip_js(s):
    out, i, n, last, braces = [], 0, len(s), '', []   # last: the token before; braces: open { and ${ (True = back into a template at its })
    def template(j):   # from inside a template literal to its end or its next ${
        while s[j] != '`':
            if s[j] == '\\': j += 2; continue
            if s.startswith('${', j): braces.append(True); return j + 2, '{'
            j += 1
        return j + 1, 'x'
    while i < n:
        c = s[i]; j = i + 1
        if c in ' \t':
            while j < n and s[j] in ' \t': j += 1
            # spaces at the start and end of a line go, any other run becomes one
            if j < n and s[j] != '\n' and out and out[-1][-1] not in ' \n': out.append(' ')
            i = j; continue
        if c == '\n':
            while out and out[-1] == ' ': out.pop()
            out.append(c); i = j; continue
        if s.startswith('//', i):
            j = s.find('\n', i); i = n if j < 0 else j; continue
        if s.startswith('/*', i):
            j = s.index('*/', i) + 2; t = s[i:j]; i = j
            if _KEEP.search(t): out.append(t)
            elif '\n' in t: out.append('\n' * t.count('\n'))
            elif out and out[-1][-1] not in ' \n': out.append(' ')
            continue
        if c in '"\'':
            while s[j] != c: j += 2 if s[j] == '\\' else 1
            j += 1; last = 'x'
        elif c == '`': j, last = template(j)
        elif c == '/' and (not last or last in _BEFORE_RE or last in tuple('(,=:[!&|?{};+-*%~^<>')):
            cls = False
            while cls or s[j] != '/':
                if s[j] == '\\': j += 1
                elif s[j] == '[': cls = True
                elif s[j] == ']': cls = False
                elif s[j] == '\n': raise ValueError('strip_comments: not a regular expression: ' + s[i:j][:80])
                j += 1
            j += 1; last = 'x'
        elif c == '}' and braces and braces.pop(): j, last = template(j)
        elif _WORD.match(c): j = _WORD.match(s, i).end(); last = s[i:j]
        else:
            if c == '{': braces.append(False)
            last = c
        out.append(s[i:j]); i = j
    return ''.join(out)

def strip_css(s):
    return re.sub(r'"(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\'|/\*.*?\*/', lambda m: m.group(0) if m.group(0)[0] != '/' or _KEEP.search(m.group(0)) else '', s, flags=re.S)
