// One static entry point: the marketplace, tool pages and feed share a single bundle.
(() => {
  // A bare address (or an empty "#/") opens on the feed, the front door of this build.
  if (location.hash.length < 3) history.replaceState(null, "", location.pathname + location.search + "#/feed");
  // Links from the original kit carried ?sample=1; the tool pages no longer need it.
  const url = new URL(location.href);
  if (url.search) {
    url.search = "";
    history.replaceState(history.state, "", url);
  }
  document.getElementById("sample")?.remove();
  for (const file of ["editor-theme.css", "editor.css"]) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = file;
    document.head.append(link);
  }
  for (const file of ["data.js", "editor.js"]) {
    const script = document.createElement("script");
    script.async = false;
    script.src = file;
    document.head.append(script);
  }
})();
