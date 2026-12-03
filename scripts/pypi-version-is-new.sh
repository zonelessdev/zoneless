#!/bin/bash
# Reports whether a version of a package is missing from PyPI, as `new=true`
# or `new=false` in the step's outputs, so that a later step publishes only a
# version that is not there yet.
#
# Usage:
#   ./scripts/pypi-version-is-new.sh <package> <version>

set -euo pipefail

NAME="${1:?package name is required}"
VERSION="${2:?version is required}"

STATUS="$(curl --silent --output /dev/null --write-out '%{http_code}' \
  "https://pypi.org/pypi/${NAME}/${VERSION}/json")"

case "$STATUS" in
  200)
    echo "${NAME} ${VERSION} is already published. Nothing to do."
    NEW=false
    ;;
  404)
    echo "${NAME} ${VERSION} is not on PyPI yet."
    NEW=true
    ;;
  *)
    echo "Could not check ${NAME} ${VERSION}: PyPI returned ${STATUS}." >&2
    exit 1
    ;;
esac

echo "new=${NEW}" >> "${GITHUB_OUTPUT:-/dev/null}"
