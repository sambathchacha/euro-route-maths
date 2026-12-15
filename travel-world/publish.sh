#!/bin/sh
# From a reviewed checkout, export only the five static assets.
set -eu
cd "$(dirname "$0")"
repo=sambathchacha/euro-route-maths-demo
origin=https://github.com/$repo.git
site=https://sambathchacha.github.io/euro-route-maths-demo/
test "$(git branch --show-current)" = feature/travel-world
git diff --exit-code HEAD -- public
files="index.html demo.css demo.js travel.js THREE-LICENSE.txt"
for f in $files; do
  test -f "public/$f" && test ! -L "public/$f" || exit 1
  git ls-files --error-unmatch "public/$f" >/dev/null
  if grep -Eq 'localStorage|sessionStorage|indexedDB|document\.cookie' "public/$f"; then
    echo "Vérifier le stockage dans $f"; exit 1
  fi
done
if test "${1:-}" = --check; then echo "$files"; exit 0; fi
test "$(gh api user --jq .login)" = sambathchacha
if ! gh api "repos/$repo" --silent; then
  gh api user/repos -X POST -f name=euro-route-maths-demo -F private=false --silent
fi
test "$(gh api "repos/$repo" --jq .visibility)" = public
mkdir -p .cache
d=$(mktemp -d .cache/pages.XXXXXX)
git clone --single-branch "$origin" "$d"
if git -C "$d" rev-parse --verify HEAD >/dev/null 2>&1; then
  test "$(git -C "$d" branch --show-current)" = main
  test -z "$(git -C "$d" ls-files | grep -vxE '(index\.html|demo\.css|demo\.js|travel\.js|THREE-LICENSE\.txt|\.nojekyll)' || true)"
else
  git -C "$d" symbolic-ref HEAD refs/heads/main
fi
for f in $files; do test ! -L "$d/$f"; cp "public/$f" "$d/$f"; done
test ! -L "$d/.nojekyll"
: > "$d/.nojekyll"
git -C "$d" add -- $files .nojekyll
if ! git -C "$d" diff --cached --quiet; then
  git -C "$d" -c user.name=TravelWorld -c user.email=travel-world@users.noreply.github.com commit -m "Travel World $(git rev-parse --short HEAD)"
  git -C "$d" push origin HEAD:main
fi
if ! gh api "repos/$repo/pages" --silent; then
  gh api "repos/$repo/pages" -X POST -f 'source[branch]=main' -f 'source[path]=/' --silent
fi
verify(){
  for f in $files; do
    path=$f
    if test "$f" = index.html; then path=''; fi
    curl -q -fsS --max-time 15 "$site$path" -o "$d/response" && cmp -s "$d/response" "public/$f" || return 1
  done
}
for attempt in $(seq 1 30); do
  if verify; then echo "$site"; exit 0; fi
  sleep 10
done
echo "Publication non vérifiée" >&2
exit 1
