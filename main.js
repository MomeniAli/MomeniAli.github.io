/* E-mail link: put together in the browser so that simple spam bots do not find it. */
document.querySelectorAll("[data-user][data-host]").forEach((a) => {
  a.href = "mailto:" + a.dataset.user + "@" + a.dataset.host;
});
