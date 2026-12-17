#!/bin/sh
# Starts a tiny web server for this demo (macOS and Linux). Usage: ./serve.sh [port]   then open http://localhost:5200/
# Needs one of: python3, ruby (both are usually already on a Mac) or Node.js. Nothing is installed.
PORT="${1:-5200}"
cd "$(dirname "$0")" || exit 1
if command -v lsof >/dev/null 2>&1 && lsof -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1; then
    echo "Port $PORT is already in use, probably a demo you started earlier that is still running." >&2
    echo "Close that terminal window (or press Ctrl+C in it), or use another port: ./serve.sh 5202" >&2
    exit 1
fi
echo "Demo running at http://localhost:$PORT/  (press Ctrl+C to stop)"
if python3 -c 'import sys' >/dev/null 2>&1; then exec python3 -m http.server "$PORT"; fi
if command -v ruby >/dev/null 2>&1; then exec ruby -run -e httpd . -p "$PORT"; fi
if command -v npx >/dev/null 2>&1; then exec npx --yes serve -l "$PORT" .; fi
echo "Could not find python3, ruby or Node.js to run a web server. Ask your assistant to help install one." >&2
exit 1
