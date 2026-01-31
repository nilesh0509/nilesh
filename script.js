// Initialize Three.js Background
let scene, camera, renderer, particles;

function initThreeJS() {
  scene = new THREE.Scene();

  camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000,
  );
  camera.position.z = 5;

  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;

  renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  createStarfield();
  animate();
}

function createStarfield() {
  const particleCount = 1500;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const sizes = new Float32Array(particleCount);

  for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3;

    // Random positions in a sphere
    const radius = 15;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 2 - 1);
    const r = Math.cbrt(Math.random()) * radius;

    positions[i3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i3 + 2] = r * Math.cos(phi);

    // Blue to purple gradient colors
    colors[i3] = 0.2 + Math.random() * 0.3; // R
    colors[i3 + 1] = 0.5 + Math.random() * 0.3; // G
    colors[i3 + 2] = 0.8 + Math.random() * 0.2; // B

    // Random sizes
    sizes[i] = 0.02 + Math.random() * 0.03;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

  const material = new THREE.PointsMaterial({
    size: 0.03,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    sizeAttenuation: true,
    blending: THREE.AdditiveBlending,
  });

  particles = new THREE.Points(geometry, material);
  scene.add(particles);
}

function animate() {
  requestAnimationFrame(animate);

  if (particles) {
    particles.rotation.x += 0.0002;
    particles.rotation.y += 0.0003;
  }

  if (renderer && scene && camera) {
    renderer.render(scene, camera);
  }
}

// Create 2D Floating Particles
function createFloatingParticles() {
  const container = document.querySelector(".particles-container");
  if (!container) return;

  const particleCount = 40;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.classList.add("particle");

    // Random properties
    const size = 2 + Math.random() * 4;
    const posX = Math.random() * 100;
    const posY = Math.random() * 100;
    const duration = 15 + Math.random() * 25;
    const delay = Math.random() * 5;

    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${posX}%`;
    particle.style.top = `${posY}%`;
    particle.style.animationDuration = `${duration}s`;
    particle.style.animationDelay = `${delay}s`;
    particle.style.opacity = Math.random() * 0.5 + 0.3;

    // Random color
    const colors = ["#38bdf8", "#a855f7", "#10b981", "#f59e0b"];
    const color = colors[Math.floor(Math.random() * colors.length)];
    particle.style.background = color;
    particle.style.boxShadow = `0 0 10px ${color}`;

    container.appendChild(particle);
  }
}

// Landing Page Count Animation
function animateStats() {
  const stats = document.querySelectorAll(".stat-number");

  stats.forEach((stat) => {
    const target = parseInt(stat.getAttribute("data-count"));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      stat.textContent = Math.floor(current);
    }, 16);
  });
}

// Landing Page Transition
function initLandingPage() {
  const enterBtn = document.getElementById("enter-portfolio");
  const landingPage = document.getElementById("landing");
  const portfolio = document.getElementById("portfolio");
  const navbar = document.querySelector(".navbar");

  if (!enterBtn || !landingPage || !portfolio || !navbar) return;

  enterBtn.addEventListener("click", () => {
    // Animate stats before transition
    animateStats();

    // Add click effect
    enterBtn.style.transform = "scale(0.95)";

    setTimeout(() => {
      // Hide landing page
      landingPage.style.opacity = "0";
      landingPage.style.transform = "translateY(-20px)";
      landingPage.style.pointerEvents = "none";

      // Show portfolio
      setTimeout(() => {
        portfolio.classList.add("visible");
        navbar.classList.add("visible");
        landingPage.style.display = "none";

        // Scroll to top
        window.scrollTo({ top: 0, behavior: "smooth" });

        // Initialize portfolio animations
        initPortfolioAnimations();
      }, 500);
    }, 800);
  });

  // Also allow scrolling to enter
  window.addEventListener("wheel", handleLandingScroll);

  function handleLandingScroll(e) {
    if (e.deltaY > 0) {
      enterBtn.click();
      window.removeEventListener("wheel", handleLandingScroll);
    }
  }
}

// Animate Skill Bars
function animateSkillBars() {
  const skillBars = document.querySelectorAll(".level-bar");

  skillBars.forEach((bar) => {
    const level = bar.getAttribute("data-level") || "0";
    bar.style.width = `${level}%`;
  });
}

// Active Navigation Link
function setActiveNavLink() {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= sectionTop - 200) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });
}

// Smooth Scrolling
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      if (targetId === "#" || !targetId) return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const offset = 80;
        const targetPosition = targetElement.offsetTop - offset;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });

        // Close mobile menu if open
        const navLinks = document.getElementById("navLinks");
        const navToggle = document.getElementById("navToggle");
        if (
          window.innerWidth <= 992 &&
          navLinks &&
          navLinks.classList.contains("active")
        ) {
          navLinks.classList.remove("active");
          navToggle.classList.remove("active");
        }
      }
    });
  });
}

// Resume Button
function initResumeButton() {
  const resumeBtn = document.getElementById("resumeBtn");
  if (!resumeBtn) return;

  resumeBtn.addEventListener("click", (e) => {
    e.preventDefault();

    // Create resume modal or download
    resumeBtn.innerHTML =
      '<i class="fas fa-spinner fa-spin"></i><span>Loading...</span>';

    setTimeout(() => {
      // Simulate resume download
      const link = document.createElement("a");
      link.href = "Nilesh_Resume.pdf";
      link.download = "Nilesh_Resume.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      resumeBtn.innerHTML =
        '<i class="fas fa-file-alt"></i><span>Resume</span>';

      // Show success message
      const successMsg = document.createElement("div");
      successMsg.className = "resume-success";
      successMsg.innerHTML =
        '<i class="fas fa-check"></i> Resume downloaded successfully!';
      successMsg.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--success);
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
      `;

      document.body.appendChild(successMsg);

      setTimeout(() => {
        successMsg.style.animation = "slideOut 0.3s ease";
        setTimeout(() => {
          document.body.removeChild(successMsg);
        }, 300);
      }, 3000);
    }, 1000);
  });
}

// Mobile Navigation Toggle
function initMobileNav() {
  const toggleBtn = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    toggleBtn.classList.toggle("active");
  });

  // Close menu when clicking on a link
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      toggleBtn.classList.remove("active");
    });
  });

  // Close menu when clicking outside
  document.addEventListener("click", (e) => {
    if (!toggleBtn.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove("active");
      toggleBtn.classList.remove("active");
    }
  });
}

// Back to Top Button
function initBackToTop() {
  const backBtn = document.getElementById("back-to-top");
  if (!backBtn) return;

  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      backBtn.classList.add("visible");
    } else {
      backBtn.classList.remove("visible");
    }
  });

  backBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

//captcha system
let currentCaptcha = {
  question: "",
  answer: 0,
  difficulty: "easy",
};

// Initialize random CAPTCHA
function initRandomCaptcha() {
  generateRandomCaptcha();
  setupCaptchaEvents();
}

// Generate random math question
function generateRandomCaptcha() {
  const types = ["addition", "subtraction", "multiplication"];
  const difficultyLevels = ["easy", "medium", "hard"];

  // Randomly select difficulty
  const difficulty =
    difficultyLevels[Math.floor(Math.random() * difficultyLevels.length)];
  currentCaptcha.difficulty = difficulty;

  let num1, num2, question, answer;

  switch (difficulty) {
    case "easy":
      num1 = Math.floor(Math.random() * 10) + 1; 
      num2 = Math.floor(Math.random() * 10) + 1; 
      break;
    case "medium":
      num1 = Math.floor(Math.random() * 50) + 10; 
      num2 = Math.floor(Math.random() * 20) + 5; 
      break;
    case "hard":
      num1 = Math.floor(Math.random() * 100) + 50; 
      num2 = Math.floor(Math.random() * 50) + 25; 
      break;
  }

  // Randomly select operation type
  const operation = types[Math.floor(Math.random() * types.length)];

  switch (operation) {
    case "addition":
      question = `${num1} + ${num2}`;
      answer = num1 + num2;
      break;
    case "subtraction":
      if (num1 < num2) [num1, num2] = [num2, num1];
      question = `${num1} - ${num2}`;
      answer = num1 - num2;
      break;
    case "multiplication":
      if (difficulty === "hard") {
        num1 = Math.floor(Math.random() * 15) + 5; 
        num2 = Math.floor(Math.random() * 10) + 3; 
      }
      question = `${num1} × ${num2}`;
      answer = num1 * num2;
      break;
  }


  const variations = [
    () => question, 
    () => `What is ${question}?`, 
    () => `Solve: ${question}`, 
    () => `Calculate: ${question}`,
    () => `${question} = ?`, 
  ];

  const variation = variations[Math.floor(Math.random() * variations.length)];
  question = variation();

  // Add difficulty indicator
  const difficultyIcons = {
    easy: '<i class="fas fa-star"></i>',
    medium: '<i class="fas fa-star-half-alt"></i>',
    hard: '<i class="fas fa-fire"></i>',
  };

  // Update UI
  const captchaQuestion = document.getElementById("captchaQuestion");
  if (captchaQuestion) {
    captchaQuestion.innerHTML = `
            <span class="difficulty-${difficulty}">
                ${difficultyIcons[difficulty]} ${question}
            </span>
        `;
    captchaQuestion.className = `difficulty-${difficulty}`;
  }

  // Store current captcha
  currentCaptcha.question = question.replace(/<[^>]*>/g, ""); // Remove HTML tags for storage
  currentCaptcha.answer = answer;

  // Clear input
  const captchaInput = document.getElementById("captchaAnswer");
  if (captchaInput) {
    captchaInput.value = "";
    captchaInput.focus();
  }

  console.log(`New CAPTCHA: ${question} = ${answer} (${difficulty})`);
}

// Setup CAPTCHA events
function setupCaptchaEvents() {
  const refreshBtn = document.getElementById("refreshCaptcha");
  const captchaInput = document.getElementById("captchaAnswer");

  if (refreshBtn) {
    refreshBtn.addEventListener("click", function () {
      // Add animation
      this.classList.add("refreshing");

      // Generate new captcha
      generateRandomCaptcha();

      // Remove animation after completion
      setTimeout(() => {
        this.classList.remove("refreshing");
      }, 500);

      // Show notification
      showCaptchaStatus("New question generated!", "info");
    });

    // Also allow Enter key to refresh
    refreshBtn.addEventListener("keypress", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        this.click();
      }
    });
  }

  if (captchaInput) {
    // Real-time validation
    captchaInput.addEventListener("input", function () {
      validateCaptchaInput(this.value);
    });

    // Auto-check on Enter
    captchaInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        validateCaptcha();
      }
    });
  }
}

// Validate CAPTCHA input in real-time
function validateCaptchaInput(value) {
  const statusElement =
    document.getElementById("captchaStatus") || createCaptchaStatusElement();

  if (!value.trim()) {
    statusElement.style.display = "none";
    return;
  }

  const userAnswer = parseFloat(value);
  const correctAnswer = currentCaptcha.answer;

  if (isNaN(userAnswer)) {
    statusElement.textContent = "Please enter a valid number";
    statusElement.className = "captcha-status incorrect";
    statusElement.style.display = "block";
  } else if (Math.abs(userAnswer - correctAnswer) < 0.01) {
    statusElement.textContent = "✓ Correct answer!";
    statusElement.className = "captcha-status correct";
    statusElement.style.display = "block";
  } else {
    statusElement.textContent = "Incorrect answer";
    statusElement.className = "captcha-status incorrect";
    statusElement.style.display = "block";
  }
}

// Create CAPTCHA status element if it doesn't exist
function createCaptchaStatusElement() {
  const statusElement = document.createElement("div");
  statusElement.id = "captchaStatus";
  statusElement.className = "captcha-status";

  const captchaContainer = document.querySelector(".captcha-container");
  if (captchaContainer) {
    captchaContainer.appendChild(statusElement);
  }

  return statusElement;
}

// Validate CAPTCHA on form submission
function validateCaptcha() {
  const captchaInput = document.getElementById("captchaAnswer");
  if (!captchaInput) return false;

  const userAnswer = parseFloat(captchaInput.value.trim());
  const correctAnswer = currentCaptcha.answer;

  if (isNaN(userAnswer)) {
    showCaptchaStatus("Please enter a valid number", "error");
    captchaInput.focus();
    return false;
  }

  // Allow small rounding errors
  if (Math.abs(userAnswer - correctAnswer) < 0.01) {
    showCaptchaStatus("CAPTCHA verified successfully!", "success");
    return true;
  } else {
    showCaptchaStatus("Incorrect answer. Please try again.", "error");

    // Shake animation for wrong answer
    captchaInput.classList.add("shake");
    setTimeout(() => {
      captchaInput.classList.remove("shake");
    }, 500);

    // Clear input and focus
    captchaInput.value = "";
    captchaInput.focus();

    // Generate new captcha after 3 failed attempts
    incrementFailedAttempts();

    return false;
  }
}

// Track failed attempts
let failedAttempts = 0;
function incrementFailedAttempts() {
  failedAttempts++;

  if (failedAttempts >= 3) {
    // Generate new captcha
    generateRandomCaptcha();

    // Show message
    showCaptchaStatus(
      "Too many failed attempts. New question generated.",
      "warning",
    );

    // Reset counter
    failedAttempts = 0;
  }
}

// Show CAPTCHA status
function showCaptchaStatus(message, type) {
  // Remove existing status if any
  const existingStatus = document.querySelector(".captcha-toast");
  if (existingStatus) {
    existingStatus.remove();
  }

  // Create toast notification
  const toast = document.createElement("div");
  toast.className = `captcha-toast captcha-${type}`;
  toast.innerHTML = `
        <i class="fas fa-${getStatusIcon(type)}"></i>
        <span>${message}</span>
    `;

  // Add styles
  toast.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${getStatusColor(type)};
        color: white;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 0.8rem;
        z-index: 10000;
        animation: slideInRight 0.3s ease, fadeOut 0.3s ease 2.7s forwards;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    `;

  document.body.appendChild(toast);

  // Auto remove after 3 seconds
  setTimeout(() => {
    if (toast.parentNode) {
      toast.remove();
    }
  }, 3000);
}

// Helper functions
function getStatusIcon(type) {
  const icons = {
    success: "check-circle",
    error: "exclamation-circle",
    warning: "exclamation-triangle",
    info: "info-circle",
  };
  return icons[type] || "info-circle";
}

function getStatusColor(type) {
  const colors = {
    success: "#10b981",
    error: "#ef4444",
    warning: "#f59e0b",
    info: "#3b82f6",
  };
  return colors[type] || "#3b82f6";
}

// Add CSS animations for CAPTCHA
const captchaStyles = document.createElement("style");
captchaStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
    
    .shake {
        animation: shake 0.5s ease;
    }
    
    /* Difficulty colors */
    .difficulty-easy {
        color: #10b981 !important;
    }
    
    .difficulty-medium {
        color: #f59e0b !important;
    }
    
    .difficulty-hard {
        color: #ef4444 !important;
    }
    
    /* Toast styles */
    .captcha-toast {
        font-weight: 500;
    }
    
    .captcha-toast i {
        font-size: 1.2rem;
    }
`;
document.head.appendChild(captchaStyles);

// ===== ENHANCED CAPTCHA WITH TIMER =====
// Add timer for CAPTCHA (optional)
let captchaTimer;
const CAPTCHA_TIMEOUT = 300; // 5 minutes in seconds

function startCaptchaTimer() {
  clearInterval(captchaTimer);

  let timeLeft = CAPTCHA_TIMEOUT;
  updateTimerDisplay(timeLeft);

  captchaTimer = setInterval(() => {
    timeLeft--;
    updateTimerDisplay(timeLeft);

    if (timeLeft <= 0) {
      clearInterval(captchaTimer);
      // Generate new captcha when timer expires
      generateRandomCaptcha();
      showCaptchaStatus("CAPTCHA expired. New question generated.", "warning");
    }
  }, 1000);
}

function updateTimerDisplay(seconds) {
  const timerElement =
    document.getElementById("captchaTimer") || createTimerElement();

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  timerElement.textContent = `⏰ ${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;

  // Change color based on time
  if (seconds < 60) {
    timerElement.style.color = "#ef4444";
  } else if (seconds < 120) {
    timerElement.style.color = "#f59e0b";
  } else {
    timerElement.style.color = "#10b981";
  }
}

function createTimerElement() {
  const timerElement = document.createElement("div");
  timerElement.id = "captchaTimer";
  timerElement.style.cssText = `
        margin-top: 0.5rem;
        font-size: 0.9rem;
        font-weight: 600;
        text-align: right;
    `;

  const captchaContainer = document.querySelector(".captcha-container");
  if (captchaContainer) {
    captchaContainer.appendChild(timerElement);
  }

  return timerElement;
}

// Contact Form
// function initContactForm() {
//   const contactForm = document.getElementById("message-form");
//   if (!contactForm) return;

//   contactForm.addEventListener("submit", function (e) {
//     e.preventDefault();

//     const submitBtn = this.querySelector('button[type="submit"]');
//     const originalText = submitBtn.innerHTML;

//     // Simulate form submission
//     submitBtn.innerHTML =
//       '<i class="fas fa-spinner fa-spin"></i><span>Sending...</span>';
//     submitBtn.disabled = true;

//     setTimeout(() => {
//       submitBtn.innerHTML =
//         '<i class="fas fa-check"></i><span>Message Sent!</span>';
//       submitBtn.style.background = "var(--success)";

//       // Reset form
//       this.reset();

//       // Reset button after 3 seconds
//       setTimeout(() => {
//         submitBtn.innerHTML = originalText;
//         submitBtn.style.background = "";
//         submitBtn.disabled = false;
//       }, 3000);
//     }, 1500);
//   });
// }

//update Contact Form
// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyAhxYAj53usxZMWlyuk80Ba0DIOqE2O40Y",
  authDomain: "nileshportfolio-8f425.firebaseapp.com",
  projectId: "nileshportfolio-8f425",
  storageBucket: "nileshportfolio-8f425.firebasestorage.app",
  messagingSenderId: "761343626985",
  appId: "1:761343626985:web:4d2690024bd93e8b7e2a78",
  measurementId: "G-E55168039V",
};

// Initialize Firebase (only if not already initialized)
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

// Get Firestore reference
const db = firebase.firestore();

// Contact Form Handler
function initContactForm() {
  const contactForm = document.getElementById("firebaseContactForm");
  const submitBtn = document.getElementById("contactSubmitBtn");
  const statusMessage = document.getElementById("contactStatus");
  const messageCount = document.getElementById("messageCount");

  if (!contactForm) return;

  // Initialize random CAPTCHA
  initRandomCaptcha();

  // Start timer (optional)
  // startCaptchaTimer()

  // Count total messages
  db.collection("messages")
    .get()
    .then((snapshot) => {
      messageCount.textContent = snapshot.size;
    });

  // Form submission
  contactForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    // CAPTCHA verification
    // const captchaAnswer = document.getElementById("captchaAnswer").value;
    // if (parseInt(captchaAnswer) !== 8) {
    //   showStatus("Please answer the CAPTCHA correctly.", "error");
    //   return;
    // }
    // Validate CAPTCHA first
    if (!validateCaptcha()) {
      showStatus("Please solve the CAPTCHA correctly.", "error");
      return;
    }

    // Get form data
    const messageData = {
      name: document.getElementById("contactName").value.trim(),
      email: document.getElementById("contactEmail").value.trim(),
      subject: document.getElementById("contactSubject").value.trim(),
      message: document.getElementById("contactMessage").value.trim(),
      timestamp: new Date().toISOString(),
      ip: await getClientIP(),
      read: false,
    };

    // Validation
    if (!messageData.name || !messageData.email || !messageData.message) {
      showStatus("Please fill all required fields.", "error");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(messageData.email)) {
      showStatus("Please enter a valid email address.", "error");
      return;
    }

    // Show loading state
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;

    try {
      // Save to Firestore
      await db.collection("messages").add(messageData);

      // Success
      showStatus(
        "✅ Message sent successfully! I'll get back to you soon.",
        "success",
      );

      // Reset form
      contactForm.reset();

      // Generate new CAPTCHA
      generateRandomCaptcha();

      // Update message count
      messageCount.textContent = parseInt(messageCount.textContent) + 1;

      // Send email notification (optional)
      await sendEmailNotification(messageData);
    } catch (error) {
      console.error("Error saving message:", error);
      showStatus("❌ Failed to send message. Please try again.", "error");
    } finally {
      // Reset button
      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }, 3000);
    }
  });

  // Show status message
  function showStatus(message, type) {
    statusMessage.textContent = message;
    statusMessage.className = `status-message ${type}`;
    statusMessage.style.display = "block";

    // Hide after 5 seconds
    setTimeout(() => {
      statusMessage.style.display = "none";
    }, 5000);
  }

  // Get client IP
  async function getClientIP() {
    try {
      const response = await fetch("https://api.ipify.org?format=json");
      const data = await response.json();
      return data.ip;
    } catch (error) {
      return "Unknown";
    }
  }

  // Send email notification (using EmailJS as backend)
  async function sendEmailNotification(messageData) {
    console.log('Email notification would be sent:', messageData);
    try{
      emailjs.init("CvjGgQhg5tdpGszXE");

      const template_params = {
        to_email: "nilesh12105@gmail.com",
        from_name : messageData.name,
        from_email : messageData.email,
        subject : messageData.subject,
        message : messageData.message,
        timestamp : new Date().toLocaleString()
      };

      await emailjs.send(
        "service_89tv8aj",
        "template_g8ey2uh",
        template_params
      );

      console.log("Email notification sent");
    } catch (error){
        console.error("Emailnotification failed:", error);
    }
  }
}

const captchaDatabase = {
  math: [
    { question: "What is 7 × 8?", answer: 56, difficulty: "medium" },
    { question: "Solve: 15 + 27", answer: 42, difficulty: "easy" },
    { question: "Calculate: 100 ÷ 4", answer: 25, difficulty: "easy" },
    { question: "What is 3² + 4²?", answer: 25, difficulty: "medium" },
    { question: "Solve: 45 - 18", answer: 27, difficulty: "easy" },
    { question: "What is 12 × 11?", answer: 132, difficulty: "medium" },
    { question: "Calculate: √144", answer: 12, difficulty: "medium" },
    { question: "What is 5! (factorial)?", answer: 120, difficulty: "hard" },
    { question: "Solve: 2³ × 3²", answer: 72, difficulty: "hard" },
    { question: "What is 25% of 200?", answer: 50, difficulty: "medium" },
  ],
  logic: [
    { question: "What comes next: 2, 4, 6, ?", answer: 8, difficulty: "easy" },
    { question: "If x + 5 = 12, what is x?", answer: 7, difficulty: "easy" },
    {
      question: "What is the missing number: 3, 9, 27, ?",
      answer: 81,
      difficulty: "medium",
    },
  ],
};

// Function to get random question from database (optional)
function getRandomQuestionFromDatabase() {
  const allQuestions = [...captchaDatabase.math, ...captchaDatabase.logic];
  return allQuestions[Math.floor(Math.random() * allQuestions.length)];
}


// Add to your main init function
document.addEventListener("DOMContentLoaded", function () {
  // ... other initializations ...
  // Initialize random CAPTCHA system
  initRandomCaptcha();
  initContactForm();
});

// Portfolio Animations
function initPortfolioAnimations() {
  // Animate elements on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-in");

        // Animate skill bars when skills section is in view
        if (entry.target.id === "skills") {
          setTimeout(animateSkillBars, 300);
        }
      }
    });
  }, observerOptions);

  // Observe all sections
  document.querySelectorAll("section").forEach((section) => {
    observer.observe(section);
  });
}

// Initialize everything when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  try {
    // Check if Three.js is available
    if (typeof THREE !== "undefined") {
      initThreeJS();
    }

    createFloatingParticles();
    initLandingPage();
    initSmoothScroll();
    initBackToTop();
    initMobileNav();
    initResumeButton();
    initContactForm();
    setActiveNavLink();

    // Handle window resize
    window.addEventListener("resize", () => {
      if (camera && renderer) {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      }
    });

    // Add CSS for animations
    const style = document.createElement("style");
    style.textContent = `
      @keyframes slideIn {
        from {
          transform: translateX(100%);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
      
      @keyframes slideOut {
        from {
          transform: translateX(0);
          opacity: 1;
        }
        to {
          transform: translateX(100%);
          opacity: 0;
        }
      }
      
      section.animate-in {
        animation: fadeInUp 0.8s ease forwards;
      }
      
      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `;
    document.head.appendChild(style);
  } catch (error) {
    console.error("Error initializing portfolio:", error);
  }
});
