"""Build and deploy tooling for Create: Liminal Industries.

  python -I tools/dev.py typings [instance]    copy ProbeJS 8 typings (run /probejs dump in game first) for KubeJS completion
  python -I tools/dev.py build                 gradlew build in mod/ (ForgeGradle, Mojang names) -> mod/build/libs/
  python -I tools/dev.py deploy [instance]     copy kubejs/contentpacks and kubejs/assets into a Prism instance

The instance is a key in local.json or a Prism instance folder name, and defaults to li1211. It has to be a 1.21.1 one:
the 1.20.1 packs use the old layout. The mod jar isn't deployed until mod/ is ported to NeoForge.

Mod id and version come from mod/gradle.properties. Deploy only touches what it put there itself: files it copied
last time are listed in <instance>/minecraft/local/create_liminal/deployed.json, and anything listed there that is no
longer in this project is removed. Other files in the instance are never touched.

Authored primarily by Claude Opus
"""
import json, os, shutil, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CFG = json.load(open(os.path.join(ROOT, 'project.json')))
LOCAL = os.path.join(ROOT, 'local.json')
if not os.path.exists(LOCAL):
    sys.exit('Copy local.example.json to local.json and set your paths')
CFG.update(json.load(open(LOCAL, encoding='utf-8')))
PRISM = CFG['prism']
JDK = os.path.join(PRISM, 'java', CFG['jdk'], 'bin')
MOD = os.path.join(ROOT, 'mod')
PROPS = dict(l.split('=', 1) for l in open(os.path.join(MOD, 'gradle.properties'), encoding='utf-8').read().splitlines()
             if '=' in l and not l.lstrip().startswith('#'))
MODID, VERSION = PROPS['mod_id'].strip(), PROPS['mod_version'].strip()
JAR = os.path.join(MOD, 'build', 'libs', '%s-%s.jar' % (MODID, VERSION))
KUBEJS_DIRS = ['contentpacks', 'assets']
DEFAULT_INSTANCE = 'li1211'
MC_VERSION = '1.21.1'
PROBE_DIRS = ['@package', '@side-only', '@special']  # what kubejs/tsconfig.*.json read; the rest of .probe is cache


def instance_dir(key):
    name = CFG['instances'].get(key, key)
    d = os.path.join(PRISM, 'instances', name, 'minecraft')
    if not os.path.isdir(d):
        sys.exit('no such instance: %s (%s)' % (key, d))
    with open(os.path.join(os.path.dirname(d), 'mmc-pack.json'), encoding='utf-8') as f:
        version = next((c.get('version') for c in json.load(f)['components'] if c['uid'] == 'net.minecraft'), None)
    if version != MC_VERSION:
        sys.exit('%s is Minecraft %s, this needs %s' % (name, version, MC_VERSION))
    return d


def typings(key=DEFAULT_INSTANCE):
    src = os.path.join(instance_dir(key), '.probe')
    if not all(os.path.isdir(os.path.join(src, d)) for d in PROBE_DIRS):
        sys.exit('no ProbeJS output in %s\nLaunch the instance, open a world and run /probejs dump, then run this again.' % src)
    dst = os.path.join(ROOT, 'kubejs', 'probe')
    if os.path.isdir(dst):
        shutil.rmtree(dst)
    for d in PROBE_DIRS:
        shutil.copytree(os.path.join(src, d), os.path.join(dst, d))
    n = sum(len(f) for _, _, f in os.walk(dst))
    print('copied %d ProbeJS files into kubejs/probe (git-ignored)' % n)


def build():
    env = dict(os.environ, JAVA_HOME=os.path.dirname(JDK))
    gradlew = os.path.join(MOD, 'gradlew.bat' if os.name == 'nt' else 'gradlew')
    r = subprocess.run([gradlew, 'build', '--console=plain'], cwd=MOD, env=env)
    if r.returncode or not os.path.exists(JAR):
        sys.exit('gradle build failed')
    print('built', os.path.relpath(JAR, ROOT))


def game_running(inst):
    if os.name != 'nt':
        return False
    out = subprocess.run(['powershell', '-NoProfile', '-Command',
                          "(Get-CimInstance Win32_Process -Filter \"Name like 'java%'\").CommandLine"],
                         capture_output=True, text=True).stdout.replace('\\', '/').lower()
    return ('instances/%s/' % os.path.basename(os.path.dirname(inst))).lower() in out


def deploy(key=DEFAULT_INSTANCE):
    inst = instance_dir(key)
    state_path = os.path.join(inst, 'local', 'create_liminal', 'deployed.json')
    before = set(json.load(open(state_path))) if os.path.exists(state_path) else set()
    files = {}
    for d in KUBEJS_DIRS:
        base = os.path.join(ROOT, 'kubejs', d)
        for dp, _, fs in os.walk(base):
            for f in fs:
                if f == '.gitkeep':
                    continue
                p = os.path.join(dp, f)
                files['kubejs/' + os.path.relpath(p, os.path.join(ROOT, 'kubejs')).replace('\\', '/')] = p
    for rel, src in files.items():
        dst = os.path.join(inst, rel)
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        shutil.copy2(src, dst)
    removed = sorted(before - set(files))
    for rel in removed:
        p = os.path.join(inst, rel)
        if os.path.exists(p):
            os.remove(p)
    os.makedirs(os.path.dirname(state_path), exist_ok=True)
    json.dump(sorted(files), open(state_path, 'w'), indent=1)
    print('deployed %d files to %s, removed %d' % (len(files), CFG['instances'].get(key, key), len(removed)))
    if game_running(inst):
        print('game is running: /reload picks up server scripts and recipes, startup and client scripts need a restart')


if __name__ == '__main__':
    a = sys.argv[1:]
    if not a or a[0] not in ('typings', 'build', 'deploy'):
        sys.exit(__doc__)
    {'typings': typings, 'build': build, 'deploy': deploy}[a[0]](*a[1:])
