// Login Button

 
loginBtn.addEventListener("click", () => {
    alert("Login Page Coming Soon!");
});

// Appointment Button

const appointBtn = document.querySelector(".hero-text button");

appointBtn.addEventListener("click", () => {
    alert("Appointment Booking Started!");
});
const counters = document.querySelectorAll('.city-counter');

const runCounter = () => {
  counters.forEach(counter => {
    counter.innerText = "0";

    const updateCounter = () => {
      const target = +counter.getAttribute('data-target');
      const current = +counter.innerText;

      const increment = target / 100;

      if(current < target){
        counter.innerText = Math.ceil(current + increment);
        setTimeout(updateCounter, 20);
      } else {
        counter.innerText = target;
      }
    };

    updateCounter();
  });
};

// run when page loads
window.addEventListener('load', runCounter);
document.addEventListener("DOMContentLoaded", function () {
  let slides = document.querySelectorAll(".city-slide");
  let index = 0;

  function showSlide() {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");

    index++;
    if (index >= slides.length) {
      index = 0;
    }
  }

  showSlide();
  setInterval(showSlide, 2000);
});