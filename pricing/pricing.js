document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("compareToggle");
  const tableSection = document.getElementById("compareTable");

  toggleBtn.addEventListener("click", () => {
    const isOpen = tableSection.classList.toggle("show");

    toggleBtn.textContent = isOpen
      ? "Hide Plan Features"
      : "Compare Plan Features";

    if (isOpen) {
      tableSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    const icon = item.querySelector(".icon");

    question.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");

      // close all
      faqItems.forEach(i => {
        i.classList.remove("open");
        i.querySelector(".faq-answer").style.maxHeight = null;
        i.querySelector(".icon").textContent = "+";
      });

      // open clicked
      if (!isOpen) {
        item.classList.add("open");
        answer.style.maxHeight = answer.scrollHeight + "px";
        icon.textContent = "×";
      }
    });
  });

