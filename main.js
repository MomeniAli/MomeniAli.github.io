/* Assemble email addresses in the browser and show them on hover. */
document.querySelectorAll("[data-user][data-host]").forEach((a) => {
  const address = a.dataset.user + "@" + a.dataset.host;
  a.href = "mailto:" + address;
  a.title = address;
});
