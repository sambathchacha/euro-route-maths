#!/bin/sh
# Only the pre-existing demo remote is allowed. No changes to Pages settings.
set -eu
cd "$(dirname "$0")"
if [ "${1:---check}" = --check ] && [ "$(git branch --show-current)" = feature/v9-world-map ]; then
  git diff --exit-code HEAD -- ../air
else
  test "$(git branch --show-current)" = feature/integration-3d-pedagogie
fi
case "${1:---check}" in --check|--publish) ;; *) exit 2 ;; esac
git diff --exit-code HEAD -- ../index.html ../assets ../js ../css public/travel.js
dir=$(mktemp -d)
version=$(python3 export-demo.py "$dir/site")
echo "Export $version dans $dir/site"
test "${1:-}" = --publish || exit 0
remote=https://github.com/sambathchacha/euro-route-maths-demo.git
git clone --depth 1 --branch main "$remote" "$dir/demo"
cd "$dir/demo"
for path in .nojekyll index.html THREE-LICENSE.txt "$version"; do
  test ! -L "$path"
done
if test -e "$version"; then
  diff -qr "$version" "../site/$version"
else
  cp -R "../site/$version" .
fi
cp ../site/index.html ../site/THREE-LICENSE.txt ../site/.nojekyll .
git add -- .nojekyll index.html THREE-LICENSE.txt "$version"
if ! git diff --cached --quiet; then
  git -c user.name=TravelWorld -c user.email=travelworld@users.noreply.github.com commit -m "Euro-Route Maths V4 · $version"
  git push "$remote" HEAD:main
fi
echo 'Vérifier le déploiement sur https://sambathchacha.github.io/euro-route-maths-demo/'
