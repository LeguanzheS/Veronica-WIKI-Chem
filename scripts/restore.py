"""Restore the three read-only chemistry data files. Python 3.10+."""
import argparse,hashlib,json,os,shutil,subprocess,tempfile,zipfile
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
META=json.loads((ROOT/'scripts/manifest.json').read_bytes())
REMOTE='LeguanzheS/Veronica-WIKI-Chem'
TARGETS={'data/molecules.sqlite3','data/research-lab/desk8.sqlite3','data/research-lab/structure.bin'}

def sha(file):
    h=hashlib.sha256()
    with file.open('rb') as src:
        for block in iter(lambda:src.read(1024**2),b''):
            h.update(block)
    return h.hexdigest()

def run():
    args=argparse.ArgumentParser(description=__doc__)
    args.add_argument('--from-dir',type=Path,help='Offline folder containing all release parts')
    args.add_argument('--verify',action='store_true',help='Check installed files only')
    opt=args.parse_args()
    if set(META['files'])!=TARGETS:raise SystemExit('Unexpected file list')
    missing=set()
    for name,info in META['files'].items():
        target=ROOT/name
        if not target.resolve().is_relative_to(ROOT):raise SystemExit('Outside project: '+name)
        if not target.exists():
            missing.add(name)
        elif sha(target)!=info['sha256']:
            raise SystemExit('Existing file differs, will not overwrite: '+name)
    if not missing:
        print('Verified all three data files.')
        return
    if opt.verify:raise SystemExit('Not installed: '+', '.join(sorted(missing)))
    if not opt.from_dir and not shutil.which('gh'):
        raise SystemExit('Install GitHub CLI and run gh auth login, or supply --from-dir.')
    folder=opt.from_dir or ROOT/'cache/download'
    if not opt.from_dir: folder.mkdir(exist_ok=True,parents=True)
    with tempfile.TemporaryDirectory(prefix='restore-',dir=ROOT)as tmp:
        arc=Path(tmp)/'data.zip'
        with arc.open('wb')as stream:
            for idx,(part,expected)in enumerate(sorted(META['parts'].items()),1):
                if part!=f'chem-v1.zip.{idx:03d}':raise SystemExit('Unexpected part name')
                path=folder/part
                if not opt.from_dir and not path.exists():
                    print('Downloading',part,flush=True)
                    with tempfile.TemporaryDirectory(dir=folder)as d:
                        subprocess.run(['gh','release','download',META['release'],'--repo',REMOTE,'--pattern',part,'--dir',d],check=True)
                        if sha(Path(d)/part)!=expected:raise SystemExit('Bad download: '+part)
                        os.replace(Path(d)/part,path)
                if not path.is_file()or sha(path)!=expected:raise SystemExit('Missing or invalid part: '+part)
                with path.open('rb')as src:shutil.copyfileobj(src,stream)
        with zipfile.ZipFile(arc)as z:
            if sorted(z.namelist())!=sorted(TARGETS):raise SystemExit('Unexpected archive contents')
            for name in sorted(missing):
                entry=z.getinfo(name)
                if entry.file_size!=META['files'][name]['bytes']:raise SystemExit('Unexpected size: '+name)
                file=Path(tmp)/name
                file.parent.mkdir(parents=True,exist_ok=True)
                with z.open(name)as src,file.open('xb')as dest:shutil.copyfileobj(src,dest)
                if sha(file)!=META['files'][name]['sha256']:raise SystemExit('Checksum mismatch: '+name)
            for name in sorted(missing):
                dest=ROOT/name
                dest.parent.mkdir(exist_ok=True,parents=True)
                if dest.exists():raise SystemExit('File exists: '+name)
                os.rename(Path(tmp)/name,dest)
    print('Chemistry data restored and verified.')

if __name__=='__main__':run()
