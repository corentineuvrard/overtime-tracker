"""Layout audit: runs the app headless (Edge) at 280-412 px widths and 100/130/160 % font
sizes with synthetic data, and reports clipped or overflowing text. Output: tests/result.txt."""
import html, os, re, shutil, subprocess, tempfile

here = os.path.dirname(os.path.abspath(__file__))
root = os.path.dirname(here)
s = open(os.path.join(root, 'index.html'), encoding='utf-8').read()
probe = open(os.path.join(here, 'probe.js'), encoding='utf-8').read()
i = s.rindex('}\n</script>')
open(os.path.join(here, 't.html'), 'w', encoding='utf-8').write(s[:i] + probe + '\n' + s[i:])
shutil.copy(os.path.join(root, 'chart.umd.min.js'), here)

edge = next(p for p in (r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
                        r'C:\Program Files\Microsoft\Edge\Application\msedge.exe') if os.path.exists(p))
url = 'file:///' + os.path.join(here, 'h.html').replace('\\', '/')
with tempfile.TemporaryDirectory() as prof:
    out = subprocess.run([edge, '--headless=new', '--disable-gpu', '--no-first-run', '--allow-file-access-from-files',
                          '--user-data-dir=' + prof, '--window-size=1400,900', '--virtual-time-budget=40000',
                          '--dump-dom', url], capture_output=True, text=True, encoding='utf-8', timeout=200).stdout
m = re.search(r'<pre id="probe">(.*?)</pre>', out, re.S)
report = html.unescape(m.group(1)) if m else 'no output'
open(os.path.join(here, 'result.txt'), 'w', encoding='utf-8').write(report)
print(report)
