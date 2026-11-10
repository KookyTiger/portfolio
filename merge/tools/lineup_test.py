#!/usr/bin/env python3
"""A local test lineup, to look at floors whose write-ups Kay has not approved yet (the site only builds a floor that has an approved project).

    python3 merge/tools/lineup_test.py on [slug:floor ...]   merge/writeups.js as if those Studio drafts were approved (default: the three
                                                             AI pieces on `ai`, GiftMe on `design`, Hidden Treasure on `art`), and their
                                                             pictures copied to assets/projects/<slug>/ so the page finds them
    python3 merge/tools/lineup_test.py off                   the real writeups.js again (writeups_export.py), the copied pictures removed

The drafts come from the Studio's record in the apply agent (~/apply-agent/profile/portfolio). NEVER build or commit while it is on:
writeups.js is tracked and build.py bundles whatever it holds — run `off` first (build.py regenerates writeups.js itself, which also undoes it).
"""
import json, pathlib, shutil, sys, tempfile
MERGE = pathlib.Path(__file__).resolve().parent.parent; ROOT = MERGE.parent
HUB = pathlib.Path.home() / 'apply-agent' / 'profile' / 'portfolio'
sys.path.insert(0, str(MERGE)); import writeups_export
DEFAULT = ['apply-agent:ai', 'reverie:ai', 'portfolio:ai', 'giftme:design', 'scenic:art']
MARK = '.lineup-test'

def on(pairs):
    T = pathlib.Path(tempfile.mkdtemp()); (T / 'writeups').mkdir(); (T / 'vendor').mkdir()
    for f in (MERGE / 'writeups').glob('*.json'): shutil.copy2(f, T / 'writeups' / f.name)
    shutil.copy2(MERGE / 'vendor' / 'tool-icons.json', T / 'vendor' / 'tool-icons.json')
    for i, pair in enumerate(pairs):
        slug, floor = pair.split(':'); src = HUB / 'public' / f'{slug}.json'
        if not src.exists(): print(f'{slug}: not in the Studio (import its draft first)'); continue
        d = json.loads(src.read_text()); d.update(status='approved', onSite=True, floor=floor, order=d.get('order') if d.get('order') is not None else i)
        (T / 'writeups' / f'{slug}.json').write_text(json.dumps(d, ensure_ascii=False))
        dst = ROOT / 'assets' / 'projects' / slug; made = not dst.exists(); dst.mkdir(exist_ok=True)
        for f in (HUB / 'pictures' / slug).glob('*'):
            if not (dst / f.name).exists(): shutil.copy2(f, dst / f.name)
        if made: (dst / MARK).write_text('copied by merge/tools/lineup_test.py; `off` removes this folder\n')
    print('TEST lineup:', ', '.join(writeups_export.export(T))); shutil.copy2(T / 'writeups.js', MERGE / 'writeups.js'); shutil.rmtree(T)

def off():
    print('real lineup:', ', '.join(writeups_export.export(MERGE)))
    for d in (ROOT / 'assets' / 'projects').iterdir():
        if d.is_dir() and (d / MARK).exists(): shutil.rmtree(d)

if __name__ == '__main__':
    a = sys.argv[1:]
    if a[:1] == ['on']: on(a[1:] or DEFAULT)
    elif a[:1] == ['off']: off()
    else: print(__doc__)
