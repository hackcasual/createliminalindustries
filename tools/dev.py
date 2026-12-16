"""Build and deploy tooling for Create: Liminal Industries.

  python -I tools/dev.py typings [instance]    copy ProbeJS typings (run /probejs dump in game first) for KubeJS completion
  python -I tools/dev.py build                 gradlew build in mod/ (ForgeGradle, Mojang names) -> mod/build/libs/
  python -I tools/dev.py deploy <instance>     copy kubejs/ and the built jar into a Prism instance (keys in local.json)

Mod id and version come from mod/gradle.properties. Deploy only touches what it put there itself: files it copied
last time are listed in <instance>/minecraft/local/create_liminal/deployed.json, and anything listed there that is no
longer in this project is removed. The one exception is config/almostunified/unify.json, where deploy sets the entries
in UNIFY_OVERRIDES and leaves the rest as it is. Other files in the instance are never touched.

Authored primarily by Claude Opus
"""
import glob, json, os, shutil, subprocess, sys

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
KUBEJS_DIRS = ['server_scripts', 'client_scripts', 'startup_scripts', 'assets', 'data']
# Almost Unified priorityOverrides: tag -> mod whose item wins for that tag
UNIFY_OVERRIDES = {
    'forge:dusts/coal_coke': 'tfmg',  # TFMG's blast furnace only takes its own coke dust as fuel
    'forge:wires/copper': 'powergrid', # Powergrid wires actually have right click use
}


def instance_dir(key):
    name = CFG['instances'].get(key, key)
    d = os.path.join(PRISM, 'instances', name, 'minecraft')
    if not os.path.isdir(d):
        sys.exit('no such instance: %s (%s)' % (key, d))
    return d


def typings(key='test'):
    src = os.path.join(instance_dir(key), 'kubejs', 'probe')
    if not os.path.isdir(src):
        sys.exit('no ProbeJS output in %s\nLaunch the instance, open a world and run /probejs dump, then run this again.' % src)
    dst = os.path.join(ROOT, 'kubejs', 'probe')
    if os.path.isdir(dst):
        shutil.rmtree(dst)
    shutil.copytree(src, dst)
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


def set_unify_overrides(inst):
    path = os.path.join(inst, 'config', 'almostunified', 'unify.json')
    if not os.path.exists(path):
        print('no config/almostunified/unify.json: skipped the Almost Unified overrides (launch the instance once, then deploy again)')
        return
    with open(path, encoding='utf-8') as f:
        cfg = json.load(f)
    overrides = cfg.setdefault('priorityOverrides', {})
    changed = {tag: mod for tag, mod in UNIFY_OVERRIDES.items() if overrides.get(tag) != mod}
    if not changed:
        return
    overrides.update(changed)
    tmp = path + '.tmp'
    with open(tmp, 'w', encoding='utf-8', newline='\n') as f:
        json.dump(cfg, f, indent=2, ensure_ascii=False)
    os.replace(tmp, path)
    print('set in unify.json: ' + ', '.join('%s -> %s' % c for c in changed.items()))


def deploy(key):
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
    running = game_running(inst)
    if os.path.exists(JAR):
        if running:
            print('game is running: skipped the mod jar (restart needed for Java changes); KubeJS files still copied')
        else:
            files['mods/' + os.path.basename(JAR)] = JAR
            for old in glob.glob(os.path.join(inst, 'mods', MODID + '-*.jar')):
                if os.path.basename(old) != os.path.basename(JAR):
                    before.add('mods/' + os.path.basename(old))
    for rel, src in files.items():
        dst = os.path.join(inst, rel)
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        shutil.copy2(src, dst)
    keep_jars = {r for r in before if r.startswith('mods/')} if running else set()
    removed = sorted(before - set(files) - keep_jars)
    for rel in removed:
        p = os.path.join(inst, rel)
        if os.path.exists(p):
            os.remove(p)
    os.makedirs(os.path.dirname(state_path), exist_ok=True)
    json.dump(sorted(set(files) | keep_jars), open(state_path, 'w'), indent=1)
    print('deployed %d files to %s, removed %d' % (len(files), CFG['instances'].get(key, key), len(removed)))
    set_unify_overrides(inst)
    if running:
        print('run /reload in game for server scripts (client/startup scripts need a restart)')


if __name__ == '__main__':
    a = sys.argv[1:]
    if not a or a[0] not in ('typings', 'build', 'deploy'):
        sys.exit(__doc__)
    if a[0] == 'deploy' and len(a) < 2:
        sys.exit('deploy needs an instance: ' + ', '.join(CFG['instances']))
    {'typings': typings, 'build': build, 'deploy': deploy}[a[0]](*a[1:])
