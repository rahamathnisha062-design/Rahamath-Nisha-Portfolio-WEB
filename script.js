// Auto year in footer

document.getElementById("year").textContent = new Date().getFullYear();

// Contact form

const form = document.getElementById("contactForm");

const waLink = document.getElementById("waLink");

const formMsg = document.getElementById("formMsg");

form.addEventListener("submit", (e) => {

  e.preventDefault();

  formMsg.textContent = "✅ Your message has been sent!";

});

// WhatsApp dynamic link

waLink.addEventListener("click", () => {

  const name = document.getElementById("name").value;

  const msg = document.getElementById("message").value;

  waLink.href = `https://wa.me/918248437685?text=Hi, I am ${name}. ${msg}`;

});

// Animated stats counter

document.addEventListener("DOMContentLoaded", () => {

  const counters = document.querySelectorAll(".stat-num");

  counters.forEach(counter => {

    const updateCount = () => {

      const target = +counter.getAttribute("data-count");

      const count = +counter.innerText;

      const speed = 20; // lower = faster

      const increment = Math.ceil(target / 100);

      if (count < target) {

        counter.innerText = count + increment;

        setTimeout(updateCount, speed);

      } else {

        counter.innerText = target;

      }

    };

    updateCount();

  });

});
 

