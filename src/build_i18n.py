#!/usr/bin/env python3
"""재료 탐정 다국어 빌드: season/{index,case,ch1..3}.html -> *.en/.zh/.ja.html
번역표: i18n/out*.json  {ko: {en, zh, ja}}"""
import re, json, glob, sys, os
sys.path.insert(0, '/home/claude')
from i18n_extract import PAT, H

SEASON = '/home/claude/season'
PAGES = ['index', 'case', 'ch1', 'ch2', 'ch3']
LANGS = ['en', 'zh', 'ja']
HTML_LANG = {'en': 'en', 'zh': 'zh-Hans', 'ja': 'ja'}
FONTS = {
    'en': ('"Noto Serif","Georgia",', '"Inter","Segoe UI","Helvetica Neue",'),
    'zh': ('"Noto Serif SC","Songti SC","SimSun",', '"Noto Sans SC","PingFang SC","Microsoft YaHei",'),
    'ja': ('"Noto Serif JP","Hiragino Mincho ProN","Yu Mincho",', '"Noto Sans JP","Hiragino Sans","Yu Gothic",'),
}
GF = {
    'en': 'family=Noto+Serif:wght@700;900&family=Inter:wght@400;600;800',
    'zh': 'family=Noto+Serif+SC:wght@700;900&family=Noto+Sans+SC:wght@400;700',
    'ja': 'family=Noto+Serif+JP:wght@700;900&family=Noto+Sans+JP:wght@400;700',
}

TR = {}
for f in sorted(glob.glob('/home/claude/i18n/out*.json')):
    TR.update(json.load(open(f, encoding='utf-8')))

LABEL = {'ko': '한국어', 'en': 'English', 'zh': '中文', 'ja': '日本語'}
FLAG = {
    'ko': '<svg viewBox="0 0 36 24" width="20" height="14"><rect width="36" height="24" fill="#fff"/><g transform="translate(18 12) rotate(33.7)"><path d="M-6 0a6 6 0 0 1 12 0z" fill="#cd2e3a"/><path d="M-6 0a6 6 0 0 0 12 0z" fill="#0047a0"/><circle cx="-3" r="3" fill="#cd2e3a"/><circle cx="3" r="3" fill="#0047a0"/></g><g fill="#000"><g transform="translate(18 12) rotate(-56.3) translate(0 -10)"><rect x="-3" y="-1.6" width="6" height=".8"/><rect x="-3" y="-.4" width="6" height=".8"/><rect x="-3" y=".8" width="6" height=".8"/></g><g transform="translate(18 12) rotate(56.3) translate(0 -10)"><rect x="-3" y="-1.6" width="6" height=".8"/><rect x="-3" y="-.4" width="6" height=".8"/><rect x="-3" y=".8" width="6" height=".8"/></g><g transform="translate(18 12) rotate(123.7) translate(0 -10)"><rect x="-3" y="-1.6" width="6" height=".8"/><rect x="-3" y="-.4" width="6" height=".8"/><rect x="-3" y=".8" width="6" height=".8"/></g><g transform="translate(18 12) rotate(-123.7) translate(0 -10)"><rect x="-3" y="-1.6" width="6" height=".8"/><rect x="-3" y="-.4" width="6" height=".8"/><rect x="-3" y=".8" width="6" height=".8"/></g></g></svg>',
    'en': '<svg viewBox="0 0 38 20" width="21" height="14"><rect width="38" height="20" fill="#fff"/><g fill="#b22234"><rect width="38" height="1.54"/><rect y="3.08" width="38" height="1.54"/><rect y="6.15" width="38" height="1.54"/><rect y="9.23" width="38" height="1.54"/><rect y="12.3" width="38" height="1.54"/><rect y="15.4" width="38" height="1.54"/><rect y="18.46" width="38" height="1.54"/></g><rect width="15.2" height="10.77" fill="#3c3b6e"/><g fill="#fff"><circle cx="2.5" cy="2" r=".7"/><circle cx="6" cy="2" r=".7"/><circle cx="9.5" cy="2" r=".7"/><circle cx="13" cy="2" r=".7"/><circle cx="4.2" cy="4.5" r=".7"/><circle cx="7.7" cy="4.5" r=".7"/><circle cx="11.2" cy="4.5" r=".7"/><circle cx="2.5" cy="7" r=".7"/><circle cx="6" cy="7" r=".7"/><circle cx="9.5" cy="7" r=".7"/><circle cx="13" cy="7" r=".7"/><circle cx="4.2" cy="9.3" r=".7"/><circle cx="7.7" cy="9.3" r=".7"/><circle cx="11.2" cy="9.3" r=".7"/></g></svg>',
    'zh': '<svg viewBox="0 0 30 20" width="21" height="14"><rect width="30" height="20" fill="#de2910"/><g fill="#ffde00"><path d="M5 2l1.18 3.62H10l-3.09 2.24 1.18 3.63L5 9.25 1.91 11.5l1.18-3.63L0 5.62h3.82z"/><circle cx="10" cy="2" r=".9"/><circle cx="12" cy="4" r=".9"/><circle cx="12" cy="7" r=".9"/><circle cx="10" cy="9" r=".9"/></g></svg>',
    'ja': '<svg viewBox="0 0 30 20" width="21" height="14"><rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#bc002d"/></svg>',
}
SWITCH = """<div id="langsw" style="position:fixed;top:10px;right:10px;z-index:99999;display:flex;gap:4px;font:600 12px/1 system-ui,sans-serif">%s</div>
<script>(function(){var p=location.pathname.split('/').pop()||'index.html',b=p.replace(/\\.(en|zh|ja)\\.html$/,'.html').replace(/\\.html$/,'');
document.querySelectorAll('#langsw a').forEach(function(a){a.onclick=function(e){e.preventDefault();var l=a.dataset.l;try{localStorage.setItem('mt-lang',l)}catch(_){}location.href=b+(l==='ko'?'':'.'+l)+'.html'+location.search;};});})();</script>"""


def switch_html(cur):
    out = []
    for l in ['ko', 'en', 'zh', 'ja']:
        on = l == cur
        out.append('<a href="#" data-l="%s" title="%s" style="display:inline-flex;align-items:center;gap:5px;padding:5px 8px;border-radius:6px;text-decoration:none;%s"><span style="display:inline-flex;border-radius:2px;overflow:hidden;box-shadow:0 0 0 1px rgba(0,0,0,.25)">%s</span>%s</a>' % (
            l, LABEL[l], 'background:#e8d9b0;color:#222' if on else 'background:rgba(0,0,0,.45);color:#eee', FLAG[l], LABEL[l]))
    return SWITCH % ''.join(out)

# 한국어 허브: 저장된 언어(또는 첫 방문 시 브라우저 언어)로 이동
REDIRECT = """<script>(function(){try{var l=localStorage.getItem('mt-lang');if(!l){var n=(navigator.language||'').toLowerCase();l=n.startsWith('ko')?'ko':n.startsWith('zh')?'zh':n.startsWith('ja')?'ja':'en';localStorage.setItem('mt-lang',l);}
if(l&&l!=='ko'){var p=location.pathname.split('/').pop()||'index.html';location.replace(p.replace(/\\.html$/,'')+'.'+l+'.html'+location.search+location.hash);}}catch(e){}})();</script>"""


def safe(t):
    # 번역문 속 따옴표가 JS 문자열/속성을 끊지 않도록 활자 따옴표로
    t = t.replace("'", "\u2019").replace('`', "\u2019")
    out, op = [], True
    for ch in t:
        if ch == '"':
            out.append('\u201c' if op else '\u201d'); op = not op
        else:
            out.append(ch)
    return ''.join(out).replace('\\', '')


def translate(src, lang, missing):
    def rep(m):
        t = m.group(0)
        s = t.strip()
        if not s or not re.search('[' + H + ']', s):
            return t
        if s in TR and TR[s].get(lang) is not None:
            lead = t[:len(t) - len(t.lstrip())]
            trail = t[len(t.rstrip()):]
            return lead + safe(TR[s][lang]) + trail
        missing.add(s)
        return t
    # 주석 속 한글은 건드리지 않아도 되므로 그대로 둔다(번역표에 없으면 유지)
    return PAT.sub(rep, src)


# 조각 번역으로 어순이 어색한 곳 손질
POST = {
    'en': [
        ('`First, ${prev+1}: “${CASES[prev][0]}” first. Cases open in order from Episode 1.`',
         '`Solve Episode ${prev+1}, “${CASES[prev][0]}”, first. Cases open in order from Episode 1.`'),
        ('`${n-1} must be solved before ${n} episode opens.`', '`Solve Episode ${n-1} to unlock Episode ${n}.`'),
        ('${n-1} — clear it to unlock', 'Clear Ep. ${n-1} to unlock'),
        ('Mistakes ${miss} times · Hints ${hints}x', 'Mistakes ${miss} · Hints ${hints}'),
        ('<td>${s[0]} compartment</td>', '<td>Compartment ${s[0]}</td>'),
    ],
}


SVG_TR = {
    '끊어진 앵커 로드': ('Broken anchor rod', '断裂的锚杆', '破断したアンカーロッド'),
    '날개 회전축 부품': ('Wing pivot fitting', '机翼转轴部件', '主翼回転軸の部品'),
    '뒤쪽 압력 격벽': ('Aft pressure bulkhead', '后压力隔框', '後部圧力隔壁'),
    '바퀴 타이어 안쪽': ('Inside the wheel tyre', '车轮轮箍内侧', '車輪タイヤの内側'),
    '스테인리스 고정봉': ('Stainless steel hanger', '不锈钢吊杆', 'ステンレス吊り金具'),
    '창문 모서리': ('Window corner', '舷窗拐角', '窓の角'),
}


def build_svgs():
    import glob as g
    for f in g.glob(f'{SEASON}/img/c*.svg'):
        if re.search(r'\.(en|zh|ja)\.svg$', f):
            continue
        src = open(f, encoding='utf-8').read()
        for i, lang in enumerate(LANGS):
            t = src
            for k, v in SVG_TR.items():
                t = t.replace('>' + k + '<', '>' + v[i] + '<')
            open(f[:-4] + f'.{lang}.svg', 'w', encoding='utf-8').write(t)


def clean(s):
    s = re.sub(r"\n?<script>\(function\(\)\{try\{var l=localStorage.getItem\('mt-lang'\).*?</script>", '', s, flags=re.S)
    s = re.sub(r'<div id="langsw".*?</script>\n?', '', s, flags=re.S)
    return s


def localize(page, lang):
    src = clean(open(f'{SEASON}/{page}.html', encoding='utf-8').read())
    missing = set()
    s = translate(src, lang, missing)
    s = s.replace('<html lang="ko">', f'<html lang="{HTML_LANG[lang]}">', 1)
    d, b = FONTS[lang]
    s = s.replace('--display:"Noto Serif KR",', '--display:' + d + '"Noto Serif KR",')
    s = s.replace('--body:"Pretendard",', '--body:' + b + '"Pretendard",')
    s = s.replace('family=Noto+Serif+KR:wght@700;900', GF[lang] + '&family=Noto+Serif+KR:wght@700;900')
    # 내부 링크를 같은 언어판으로
    s = re.sub(r'(?<=[\'"/(])(ch\d+|index|case)\.html', lambda m: f'{m.group(1)}.{lang}.html', s)
    s = s.replace('성효경TV', 'Sung Hyokyung TV')
    s = re.sub(r"'(c\d+)\.svg'", lambda m: f"'{m.group(1)}.{lang}.svg'", s)
    for a, b2 in POST.get(lang, []):
        s = s.replace(a, b2)
    pf = f'/home/claude/i18n/post_{lang}_{page}.json'
    if os.path.exists(pf):
        for a, b2 in json.load(open(pf, encoding='utf-8')):
            if s.count(a) != 1:
                print('POST skip', lang, page, s.count(a), a[:60])
                continue
            s = s.replace(a, b2)
    if page in ('index', 'case'):
        s = s.replace('</body>', switch_html(lang) + '\n</body>', 1)
    return s, missing


def main():
    build_svgs()
    allmiss = {}
    for page in PAGES:
        for lang in LANGS:
            s, miss = localize(page, lang)
            open(f'{SEASON}/{page}.{lang}.html', 'w', encoding='utf-8').write(s)
            if lang == 'en':
                allmiss[page] = sorted(miss)
        # 한국어 원본: 허브·사건파일에 언어 선택 + 자동 이동
        if page in ('index', 'case'):
            ko = open(f'{SEASON}/{page}.html', encoding='utf-8').read()
            ko = clean(ko)
            ko = ko.replace('<head>', '<head>\n' + REDIRECT, 1)
            ko = ko.replace('</body>', switch_html('ko') + '\n</body>', 1)
            open(f'{SEASON}/{page}.html', 'w', encoding='utf-8').write(ko)
    n = sum(len(v) for v in allmiss.values())
    print('missing spans:', n)
    for p, v in allmiss.items():
        for x in v[:8]:
            print(' ', p, '|', x[:70])


if __name__ == '__main__':
    main()
