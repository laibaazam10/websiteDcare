document.addEventListener('DOMContentLoaded', function () {
  // Navbar shrink
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', function () {
    navbar.classList.toggle('shrink', window.scrollY > 50);
  });

  // Mobile submenu toggle
  const submenuLinks = document.querySelectorAll('.dropdown-submenu > a');

  submenuLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      if (window.innerWidth < 992) {
        const submenu = link.nextElementSibling;
        if (!submenu) return;

        e.preventDefault();
        e.stopPropagation();

        submenu.style.display = submenu.style.display === 'block' ? 'none' : 'block';
      }
    });
  });

  // Close all submenus when clicking outside
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.dropdown')) {
      document.querySelectorAll('.dropdown-submenu > .dropdown-menu').forEach(sm => {
        sm.style.display = 'none';
      });
    }
  });
});


const heroBg = document.querySelector('.hero-bg');

if (heroBg) {
    let currentPos = 0;
    const speed = 0.1;
    const parallaxFactor = 0.2;

    function parallax() {
        const scrollTop = window.pageYOffset;

        const targetPos = scrollTop * parallaxFactor;
        currentPos += (targetPos - currentPos) * speed;

        heroBg.style.transform = `translateY(${-currentPos}px)`;

        requestAnimationFrame(parallax);
    }

    requestAnimationFrame(parallax);
}



  document.addEventListener("DOMContentLoaded", function () {

  document.querySelectorAll('.counter').forEach(counter => {

    const target = parseInt(counter.getAttribute('data-target'));
    let count = 0;

    const speed = 30;

    const interval = setInterval(() => {

      count += Math.ceil(target / 100); // smooth increment

      if (count >= target) {
        counter.innerText = target + "+"; // optional + sign
        clearInterval(interval);
      } else {
        counter.innerText = count;
      }

    }, speed);

  });

});

document.addEventListener("DOMContentLoaded", function () {

  document.querySelectorAll('.dropdown-submenu > a').forEach(function(el) {

    el.addEventListener('click', function (e) {

      e.preventDefault();
      e.stopPropagation();

      let submenu = this.nextElementSibling;

      // close other submenus
      document.querySelectorAll('.dropdown-submenu .dropdown-menu').forEach(function(menu) {
        if (menu !== submenu) {
          menu.classList.remove('show');
        }
      });

      submenu.classList.toggle('show');

    });

  });

});

// BACK BUTTON SAFE RESET
window.addEventListener("pageshow", function () {

  document.querySelectorAll('.dropdown-menu').forEach(function(menu) {
    menu.classList.remove('show');
  });

});

const scrollBox = document.getElementById("scrollBox");

// 👇 click pe card center mein
function focusCard(element) {
  element.scrollIntoView({
    behavior: "smooth",
    inline: "center",
    block: "nearest"
  });
}

window.addEventListener("scroll", function () {
  let nav = document.querySelector(".navbar");

  if (window.scrollY > 50) {
    nav.classList.add("shrink");
  } else {
    nav.classList.remove("shrink");
  }
});

function changeMainVideo(videoId, title) {
  
  let mainFrame = document.getElementById("mainVideoFrame");

  // Replace video + autoplay
  mainFrame.src = "https://www.youtube.com/embed/" + videoId + "?autoplay=1";

  // Optional: change title
  document.querySelector(".col-lg-8 h4").innerText = title;
}




function changeMainVideo(id) {
  let frame = document.getElementById("mainVideoFrame");
  let video = document.getElementById("mainVideo");

  video.pause();
  video.style.display = "none";
  frame.style.display = "block";

  frame.src = "https://www.youtube.com/embed/" + id + "?autoplay=1";
}

function playMP4(src) {
  let frame = document.getElementById("mainVideoFrame");
  let video = document.getElementById("mainVideo");

  frame.src = "";
  frame.style.display = "none";

  video.style.display = "block";
  video.src = src;
  video.load();
  video.play();
}

function openInquiry() {
    document.getElementById("inquiryModal").style.display = "block";
}

function closeInquiry() {
    document.getElementById("inquiryModal").style.display = "none";
}

function sendInquiry(e) {
    e.preventDefault();

    alert(
        "Product: " + document.getElementById("productName").value +
        "\nName: " + document.getElementById("name").value +
        "\nEmail: " + document.getElementById("email").value
    );

    closeInquiry();
}


document.querySelector("form").addEventListener("submit", function () {

  // popup show instantly
  document.getElementById("successPopup").style.display = "flex";

  // close popup + modal after 3 sec
  setTimeout(() => {
    document.getElementById("successPopup").style.display = "none";
    closeInquiry();
  }, 3000);

});

document.getElementById("inquiryForm").addEventListener("submit", function(e){

  e.preventDefault(); // 🚫 redirect block

  let form = this;

  // email send (background)
  fetch(form.action, {
    method: "POST",
    body: new FormData(form)
  });

  // popup show
  document.getElementById("successPopup").style.display = "flex";

  // reset form
  form.reset();

  // close popup + modal
  setTimeout(() => {
    document.getElementById("successPopup").style.display = "none";
    closeInquiry();
  }, 2500);

});
