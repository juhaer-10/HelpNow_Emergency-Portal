// ============ Main Page Interactions ============

// Handle Emergency Alert Modal
document.addEventListener("DOMContentLoaded", function () {
  const modal = document.getElementById("alertModal");
  const alertBtn = document.getElementById("alertBtn");
  const closeBtn = document.querySelector(".close");

  alertBtn.addEventListener("click", () => {
    modal.style.display = "block";
    // Optional: Try to get user location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          document.getElementById("locationText").innerText =
            `Your location: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
        },
        () => {
          document.getElementById("locationText").innerText =
            "Unable to access location.";
        }
      );
    }
  });

  closeBtn.addEventListener("click", () => (modal.style.display = "none"));
  window.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });

  // Handle call buttons
  document.querySelectorAll(".number").forEach((btn) => {
    btn.addEventListener("click", () => {
      const num = btn.dataset.number;
      alert(`Dialing ${num}...`);
      window.location.href = `tel:${num}`;
    });
  });

  // Load feedback on page load
  loadFeedbackFromServer();
});

// ============ Feedback Section ============

// Handle form submit
document.addEventListener("DOMContentLoaded", function () {
  const feedbackForm = document.getElementById("feedback-form");

  if (feedbackForm) {
    feedbackForm.addEventListener("submit", async function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const message = document.getElementById("message").value.trim();
      if (!message) {
        alert("Please write a message before submitting!");
        return;
      }

      try {
        const res = await fetch("http://localhost:3000/feedback", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, message }),
        });

        const data = await res.json();
        if (data.success) {
          alert("✅ Feedback submitted!");
          document.getElementById("name").value = "";
          document.getElementById("message").value = "";
          loadFeedbackFromServer();
        } else {
          alert("❌ Failed to save feedback.");
        }
      } catch (err) {
        console.error("Error submitting feedback:", err);
        alert("⚠️ Could not connect to server.");
      }
    });
  }
});

// Fetch feedback list from backend


// Escape HTML (security)
function escapeHtml(text) {
  return String(text || "").replace(/[&<>"']/g, (m) => {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[
      m
    ];
  });
}

// ============ Footer Year ============

document.addEventListener("DOMContentLoaded", function () {
  const yearSpan = document.getElementById("year");
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();
});


async function loadSafetyTips() {
  try {
    const res = await fetch('http://localhost:3000/safetytips');
    const tips = await res.json();
    const tipsDiv = document.getElementById('tips');
    tipsDiv.innerHTML = `<h2>Safety Tips</h2><ul>${tips.map(t => `<li>${t.tip}</li>`).join('')}</ul>`;
  } catch (err) {
    console.error(err);
  }
}

loadSafetyTips();
