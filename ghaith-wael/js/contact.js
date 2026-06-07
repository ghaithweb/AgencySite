(function () {
  const form = document.getElementById("contactForm");
  const success = document.getElementById("formSuccess");

  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');

    btn.disabled = true;
    btn.querySelector("span").textContent = "Sending...";

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: {
          Accept: "application/json"
        }
      });

      if (response.ok) {
        form.style.display = "none";
        success.style.display = "flex";
        form.reset();
      } else {
        alert("Failed to send message.");
      }
    } catch (error) {
      console.error(error);
      alert("An error occurred while sending the message.");
    }

    btn.disabled = false;
    btn.querySelector("span").textContent = "Send Message";
  });

  document
    .querySelectorAll(".form-group input, .form-group select, .form-group textarea")
    .forEach((el) => {
      el.addEventListener("focus", function () {
        this.closest(".form-group").querySelector("label").style.color =
          "var(--gold-light)";
      });

      el.addEventListener("blur", function () {
        this.closest(".form-group").querySelector("label").style.color = "";
      });
    });
})();