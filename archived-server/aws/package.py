"""Package the existing static build with the public contact endpoint."""
import json
import re
import sys
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

root = Path(__file__).resolve().parents[1]
site = root / 'out'
url = (sys.argv[1] if len(sys.argv) > 1 else json.loads((root / 'public/contact.json').read_text())['url']).strip()
if url != json.loads((root / "public/contact.json").read_text())["url"] and not re.fullmatch(r'https://[a-z0-9]+\.execute-api\.[a-z0-9-]+\.amazonaws\.com/contact', url):
    sys.exit('Expected the complete ContactUrl ending with /contact')
if not (site / 'index.html').exists() or not (site / 'contact.json').exists():
    sys.exit('Run npm run build first.')
archive = root / 'verse-contact.zip'
with ZipFile(archive, 'w', ZIP_DEFLATED) as z:
    for f in site.rglob('*'):
        if f.is_file() and f != site / 'contact.json':
            z.write(f, f.relative_to(site))
    z.writestr('contact.json', json.dumps({'url': url}))
with ZipFile(archive) as z:
    assert z.testzip() is None and json.loads(z.read('contact.json'))['url'] == url
print('Upload', archive)
