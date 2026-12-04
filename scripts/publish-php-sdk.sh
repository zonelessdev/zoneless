#!/bin/bash
# Publishes the PHP SDK. Packagist reads a package from the root of a
# repository, so the history of sdks/php is pushed to the main branch of
# zonelessdev/zoneless-php, a mirror nobody commits to. A version is released
# by a tag there: one is made for the VERSION of lib/Zoneless.php when the
# mirror has none for it yet.
#
# Needs DEPLOY_KEY: the private half of a deploy key of the mirror that may
# write to it. The Publish PHP SDK workflow has it as the secret
# PHP_SDK_DEPLOY_KEY of the `packagist` environment, which only main may use.
#
# Usage:
#   DEPLOY_KEY=... ./scripts/publish-php-sdk.sh

set -euo pipefail

: "${DEPLOY_KEY:?the deploy key of zonelessdev/zoneless-php is required}"

MIRROR="git@github.com:zonelessdev/zoneless-php.git"
# The key GitHub publishes at https://api.github.com/meta, so that the push
# goes to GitHub and to nothing that claims to be it.
GITHUB_HOST_KEY="github.com ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOMqqnkVzrm0SdG6UOoqKLsabgH5C9okWi0dh2l9GKJl"

SSH_DIR="$(mktemp -d)"
trap 'rm -rf "$SSH_DIR"' EXIT
printf '%s\n' "$DEPLOY_KEY" > "$SSH_DIR/key"
printf '%s\n' "$GITHUB_HOST_KEY" > "$SSH_DIR/known_hosts"
chmod 600 "$SSH_DIR/key"
export GIT_SSH_COMMAND="ssh -i $SSH_DIR/key -o IdentitiesOnly=yes -o UserKnownHostsFile=$SSH_DIR/known_hosts -o StrictHostKeyChecking=yes"

VERSION="$(sed -n "s/.*VERSION = '\(.*\)';.*/\1/p" sdks/php/lib/Zoneless.php)"
if [ -z "$VERSION" ]; then
  echo "No VERSION in sdks/php/lib/Zoneless.php." >&2
  exit 1
fi

# The commits of sdks/php alone, with the folder as their root. It is the
# same commit each time for the same history, so the push only adds to main.
SPLIT="$(git subtree split --prefix=sdks/php HEAD)"
git push "$MIRROR" "$SPLIT:refs/heads/main"

if git ls-remote --exit-code --tags "$MIRROR" "refs/tags/v$VERSION" > /dev/null; then
  echo "v$VERSION is already tagged. Nothing to release."
else
  git push "$MIRROR" "$SPLIT:refs/tags/v$VERSION"
  echo "Released v$VERSION."
fi
