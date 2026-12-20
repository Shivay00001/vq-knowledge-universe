// Open links in a new tab and close the popup. No remote code, no storage.
for (const link of document.querySelectorAll("a.btn")) {
  link.addEventListener("click", () => {
    setTimeout(() => window.close(), 150);
  });
}
