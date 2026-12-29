"""Adds to the styles of the page what Chromium 64 (SketchUp 2019 to 2021.0) needs. Newer browsers take the original line, which comes after."""
import re

def split(s): # at commas outside brackets
    out, d, cur = [], 0, ''
    for c in s:
        d += (c == '(') - (c == ')')
        if c == ',' and not d: out.append(cur); cur = ''
        else: cur += c
    return out + [cur]

def lower(css):
    spaces = []
    def rule(m):
        sel, body = m.group(1), m.group(2); out = []; d = {}
        for q in filter(None, (x.strip() for x in re.split(r';(?![^(]*\))', body))):
            k, v = q.split(':', 1); d[k] = v
            if k == 'gap': out.append('grid-gap:' + v)
            elif k == 'inset': assert v == '0', v; out.append('top:0;right:0;bottom:0;left:0')
            elif k == 'inset-inline-start': out.append('right:' + v)
            elif k == 'inset-inline-end': out.append('left:' + v)
            elif k == 'inset-inline': a = v.split(); out.append(f'right:{a[0]};left:{a[-1]}')
            elif re.match(r'(margin|padding|border)-inline-(start|end)$', k): out.append('-webkit-' + k.replace('-inline', '') + ':' + v)
            elif v.startswith('min('): out.append(f'{k}:{split(v[4:-1])[0]};max-{k}:{split(v[4:-1])[1]}')
            elif k == 'aspect-ratio': print('css.py: aspect-ratio in', sel.strip()[-60:])
            out.append(q)
        if 'gap' in d and 'flex' in d.get('display', ''):
            side = 'margin-top' if d.get('flex-direction') == 'column' else '-webkit-margin-start'
            spaces.append(','.join(f'.nogap {s.strip()}>*+*' for s in split(sel)) + f'{{{side}:{d["gap"].split()[-1]}}}')
        if d.get('display') == 'grid' and d.get('place-items') == 'center' and 'button' in sel + ('button' if 'swatch' in sel else ''): # a button could not be a grid
            spaces.append(','.join(f'.nogap {s.strip()}' for s in split(sel)) + '{display:flex!important;align-items:center;justify-content:center}')
        return sel + '{' + ';'.join(out) + '}'
    # The margins come first, so that a rule as strong as theirs still has its say.
    css = re.sub(r'([^{}]+)\{([^{}]*)\}', rule, css); return '\n' + '\n'.join(spaces) + '\n.nogap .chk input{margin-left:7px}' + css

def page(h):
    return re.sub(r'(<style>)(.*?)(</style>)', lambda m: m.group(1) + lower(m.group(2)) + m.group(3), h, flags=re.S)
