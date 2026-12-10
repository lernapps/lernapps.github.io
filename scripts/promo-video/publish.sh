#!/usr/bin/env bash
# Publishes the films of the site: uploads src/media/films/*.mp4 to the release "promo-videos"
# of the repository and creates that release if it is not there. The release is a pre-release
# with a fixed tag and holds only the videos: they are too large for the git history. A new
# version of a film replaces its file. The next build of the site fetches the videos from there
# (fetch.mjs).
#
# Needs the GitHub CLI (gh), logged in with write access to the repository.
set -euo pipefail

cd "$(dirname "$0")/../.."
tag=promo-videos
files=(src/media/films/*.mp4)
[ -f "${files[0]}" ] || { echo "publish: no videos in src/media/films; run \"node render.mjs <film> --site\" first" >&2; exit 1; }

if ! gh release view "$tag" > /dev/null 2>&1; then
  gh release create "$tag" --prerelease --title "Promotion videos" --notes \
    "The films of lernapps.net. This is not a release of software: a new version of a film replaces its file here. How they are made: scripts/promo-video/README.md"
fi
# The music of the films is not in the repository either: it goes into the release with the videos.
music=(scripts/promo-video/music/*.mp3)
[ -f "${music[0]}" ] && files+=("${music[@]}")
gh release upload "$tag" "${files[@]}" --clobber
echo "publish: ${files[*]} are in the release $tag; build the site again to show them"
