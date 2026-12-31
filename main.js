/* E-mail link: put together in the browser so that simple spam bots do not find it. */
document.querySelectorAll("[data-user][data-host]").forEach((a) => {
  a.href = "mailto:" + a.dataset.user + "@" + a.dataset.host;
});

/* "Show all authors" buttons. */
document.querySelectorAll("button[data-authors]").forEach((button) => {
  button.addEventListener("click", () => {
    const rest = document.getElementById(button.dataset.authors);
    rest.hidden = false;
    button.remove();
  });
});
