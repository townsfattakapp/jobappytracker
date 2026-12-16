#!/bin/sh
# Runs inside the sandbox container. The source arrives base64-encoded in $SRC,
# the program's input on stdin. A compile failure is reported on stderr after
# the line "$NONCE", which the runner service strips; the learner's program never
# sees $NONCE or $SRC.
set -u
LANG_ID="$1"
cd /box || exit 70

case "$LANG_ID" in
  python)     FILE=main.py;   COMPILE="";                                     RUN="python3 main.py" ;;
  javascript) FILE=main.js;   COMPILE="";                                     RUN="node main.js" ;;
  typescript) FILE=main.ts;   COMPILE="";                                     RUN="node --experimental-transform-types --no-warnings main.ts" ;;
  java)       FILE=Main.java; COMPILE="javac -encoding UTF-8 -nowarn Main.java"; RUN="java -XX:+UseSerialGC -XX:TieredStopAtLevel=1 -Xshare:auto Main" ;;
  cpp)        FILE=main.cpp;  COMPILE="g++ -std=gnu++20 -O2 -I/opt/pch -o main main.cpp"; RUN="./main" ;;
  go)         FILE=main.go;   COMPILE="go build -o main main.go";            RUN="./main" ;;
  *) echo "unknown language $LANG_ID" >&2; exit 70 ;;
esac

printf '%s' "$SRC" | base64 -d > "$FILE" || exit 70
# The file is always Main.java, so a public top-level class named otherwise must lose "public".
[ "$LANG_ID" = java ] && sed -i -E 's/^([[:space:]]*)public[[:space:]]+((final|abstract)[[:space:]]+)?class[[:space:]]+/\1\2class /' "$FILE"
COMPILE_TIMEOUT="${COMPILE_TIMEOUT:-20}"
RUN_TIMEOUT="${RUN_TIMEOUT:-10}"
MARK="$NONCE"
unset SRC NONCE

if [ -n "$COMPILE" ]; then
  # Go writes to its warmed cache in /opt/gocache; the container's layer is discarded afterwards.
  if ! timeout -s KILL "$COMPILE_TIMEOUT" sh -c "$COMPILE" </dev/null >/box/.compile 2>&1; then
    printf '\n%s\n' "$MARK" >&2
    cat /box/.compile >&2
    exit 1
  fi
fi

if [ "$LANG_ID" = java ] && [ ! -f Main.class ]; then
  # The learner named their class something else: run the first class that declares main().
  MAIN_CLASS=$(awk '/class[ \t]+[A-Za-z_][A-Za-z0-9_]*/ { for (i = 1; i < NF; i++) if ($i == "class") { c = $(i + 1); sub(/[^A-Za-z0-9_].*/, "", c) } }
                    /static[ \t]+void[ \t]+main[ \t]*\(/ { if (c != "") { print c; exit } }' "$FILE")
  RUN="java -XX:+UseSerialGC -XX:TieredStopAtLevel=1 -Xshare:auto ${MAIN_CLASS:-Main}"
fi
START=$(date +%s%N)
timeout -s KILL "$RUN_TIMEOUT" $RUN
RC=$?
if [ "$RC" -eq 137 ]; then
  # Killed: either the time limit ran out or the kernel stopped it at the memory limit.
  ELAPSED_MS=$(( ($(date +%s%N) - START) / 1000000 ))
  if [ "$ELAPSED_MS" -lt $(( RUN_TIMEOUT * 1000 - 250 )) ]; then
    printf '\nMemory limit exceeded: the program used more than %s and was stopped.\n' "${MEMORY_LIMIT:-512 MB}" >&2
  else
    printf '\nTime limit exceeded: the program ran longer than %s seconds and was stopped.\n' "$RUN_TIMEOUT" >&2
  fi
fi
exit "$RC"
