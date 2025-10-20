// -------------------------------
// Brew Haven Café - JavaScript
// -------------------------------

// Smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
  
  // Create a "Back to Top" button
  const backToTopBtn = document.createElement("button");
  backToTopBtn.innerText = "↑";
  backToTopBtn.classList.add("back-to-top");
  document.body.appendChild(backToTopBtn);
  
  // Style for the back-to-top button (inserted dynamically)
  const style = document.createElement("style");
  style.innerHTML = `
    .back-to-top {
      position: fixed;
      bottom: 25px;
      right: 25px;
      background: #4b2e05;
      color: white;
      border: none;
      padding: 0.6rem 1rem;
      border-radius: 8px;
      cursor: pointer;
      display: none;
      font-size: 1.2rem;
      z-index: 1000;
      transition: all 0.3s ease;
    }
    .back-to-top:hover {
      background: #ffb347;
      color: #4b2e05;
    }
  `;
  document.head.appendChild(style);
  
  // Show/hide the button when scrolling
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTopBtn.style.display = "block";
    } else {
      backToTopBtn.style.display = "none";
    }
  });
  
  // Scroll smoothly to the top when clicked
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  
  // Show a friendly greeting in console
  console.log("Welcome to Brew Haven Café! ☕ Enjoy your visit!");
  