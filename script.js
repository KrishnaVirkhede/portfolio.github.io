const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const formData = new FormData(contactForm);

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    if (formStatus) formStatus.textContent = "Sending message...";

    try {
      const res = await fetch(
        "https://formsubmit.co/ajax/krishnavirkhede2804@gmail.com",
        {
          method: "POST",
          headers: { Accept: "application/json" },
          body: formData,
        }
      );
      const data = await res.json();

      if (res.ok && (data.success === "true" || data.success === true)) {
        contactForm.reset();
        if (formStatus) {
          formStatus.textContent = "Sent! Check krishnavirkhede2804@gmail.com (confirm activation on first test).";
        }
      } else {
        throw new Error(data.message || "Submission failed");
      }
    } catch (err) {
      if (formStatus) {
        formStatus.textContent = "Could not send automatically. Try again or email krishnavirkhede2804@gmail.com.";
      }
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message";
    }
  });
}