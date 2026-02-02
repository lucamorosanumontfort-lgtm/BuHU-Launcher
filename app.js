const buttons = document.querySelectorAll("button");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const label = button.textContent.trim();
    window.alert(`Bedankt! ${label} start binnenkort.`);
  });
});
