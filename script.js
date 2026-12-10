
const form = document.getElementById("msgForm");
const statusEl = document.getElementById("msgStatus");

const myEmail = "auliasaja0199@gmail.com";

form?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const senderEmail = document.getElementById("senderEmail").value.trim();
  const phone = document.getElementById("senderPhone").value.trim();
  const message = document.getElementById("senderMsg").value.trim();

  const fullName = `${firstName} ${lastName}`.trim();
  const button = form.querySelector(".send-btn");

  if (!firstName || !senderEmail || !message) {
    statusEl.textContent = "Mohon lengkapi nama, email, dan pesan.";
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(senderEmail)) {
    statusEl.textContent = "Format email tidak valid.";
    return;
  }

  const formData = {
    name: fullName,
    email: senderEmail,
    phone: phone || "-",
    message: message,
    _subject: `Pesan Portfolio dari ${fullName}`,
    _template: "table",
    _captcha: "false"
  };

  button.disabled = true;
  button.textContent = "Sending...";
  statusEl.textContent = "Sedang mengirim pesan...";

  try {
    const response = await fetch(
      `https://formsubmit.co/ajax/${myEmail}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(formData)
      }
    );

    const result = await response.json();

        if (
      response.ok &&
      (result.success === true || result.success === "true")
    ) {
    } else {
      statusEl.textContent =
        result.message || "Pesan gagal dikirim. Silakan coba kembali.";
    }

  } catch (error) {
    console.error("Form Error:", error);

    statusEl.textContent =
      "Gagal mengirim pesan. Periksa koneksi atau akses website melalui server.";
  } finally {
    button.disabled = false;
    button.textContent = "Send Message";
  }
});
