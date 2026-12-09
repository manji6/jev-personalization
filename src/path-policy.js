// 末尾スラッシュの有無だけの違い（/x と /x/）は同じページとして扱う。
// GitHub Pages などは /x を /x/ へリダイレクトするため、どちらで書いても一致させる。
export function pathEquals(a, b) {
  const trim = (p) => (p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p);
  return trim(a) === trim(b);
}
export function pathStartsWith(path, prefix) {
  return (
    path.startsWith(prefix) ||
    (prefix.length > 1 && prefix.endsWith("/") && path === prefix.slice(0, -1))
  );
}
export function pathAllowed(path, site) {
  let decoded;
  try {
    decoded = decodeURIComponent(path);
  } catch {
    return false;
  }
  if (decoded.includes("..") || /[\\?#%\u0000-\u001f]/.test(decoded))
    return false;
  return (
    site.allowedPathPrefixes.some((p) => pathStartsWith(decoded, p)) &&
    !site.excludedPathPrefixes.some((p) => pathStartsWith(decoded, p))
  );
}
