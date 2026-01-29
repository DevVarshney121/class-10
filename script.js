document.addEventListener("DOMContentLoaded", function () {

  const questions = document.querySelectorAll(".qa-question-10");

  questions.forEach(function (btn) {
    btn.addEventListener("click", function () {

      const answer = btn.nextElementSibling;

      // pehle se open answer band karo
      document.querySelectorAll(".qa-answer-10").forEach(function (item) {
        if (item !== answer) {
          item.classList.remove("show");
        }
      });

      // current answer open / close
      answer.classList.toggle("show");
    });
  });

});

//  yaha tk thik hai js 


/* ===========================
   CHAPTER BUTTON ACTIVE STATE
   =========================== */

const chapterButtons = document.querySelectorAll(".chapter-buttons-10 button");

chapterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {

    chapterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    // Placeholder for chapter change logic
    alert("Chapter content will load here");
  });
});


/* ===========================
   BUY PDF BUTTON
   =========================== */

const buyBtn = document.querySelector(".btn-buy-10");

if (buyBtn) {
  buyBtn.addEventListener("click", () => {
    alert("Redirecting to payment page...");
    // window.location.href = "payment.html";
  });
}


/* ===========================
   MCQ TEST BUTTON
   =========================== */

const testBtn = document.querySelector(".btn-test-10");

if (testBtn) {
  testBtn.addEventListener("click", () => {
    alert("Starting MCQ Test...");
    // window.location.href = "firstflight-ch1-test.html";
  });
}


// ====================== FINAL YAHA TK SAHI HAI JS ===================================

// ====================== CONTANCT PART 

// Select all social icons
const icons = document.querySelectorAll('.contact-icon');

// Add a simple click animation
icons.forEach(icon => {
  icon.addEventListener('click', () => {
    icon.style.transform = 'scale(1.2)';
    setTimeout(() => {
      icon.style.transform = 'scale(1)';
    }, 150); // revert back after 0.15s
  });
});
