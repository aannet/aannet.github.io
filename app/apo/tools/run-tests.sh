#!/bin/sh
# Batterie de non-régression : build, serveur local sur 8765 (racine du dépôt), puis chaque test.
# Usage : tools/run-tests.sh [test ...]   (sans argument : toute la batterie). Captures dans $APO_SHOTS (/tmp/apo-shots).
ROOT=$(cd "$(dirname "$0")/.." && pwd)
cd "$ROOT" && node tools/build.mjs || exit 1
curl -s -o /dev/null http://localhost:8765/index.html || (setsid nohup python3 -m http.server 8765 --directory "$ROOT" >/tmp/apo-srv.log 2>&1 &)
sleep 1
TESTS=${*:-"parity flow4 flow-l2 flow-l3 stairs-l3 factions dismember campaign smoke-destruction switch library horde melee placement specials difficulty hud l3-fixes weapons perf-lod sound"}
FAIL=""
for t in $TESTS; do
  echo "== $t"
  timeout 600 python3 "$ROOT/tools/tests/$t.py" >"/tmp/apo-test-$t.log" 2>&1; rc=$?
  grep -v "GL Driver\|agent-proxy\|accounts.google\|llow\|Read tool\|need a host\|^$" "/tmp/apo-test-$t.log" | tail -2
  # échec : code de sortie non nul, trace Python, erreur de page ou verdict KO (journal complet dans /tmp/apo-test-<test>.log)
  if [ $rc -ne 0 ] || grep -q "Traceback\|PAGEERROR\| KO$" "/tmp/apo-test-$t.log"; then echo "!! échec : $t"; FAIL="$FAIL $t"; fi
done
[ -z "$FAIL" ] && echo "== tout est vert" || { echo "== échecs :$FAIL"; exit 1; }
