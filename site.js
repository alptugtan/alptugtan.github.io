// Small helpers shared by every page.

// Home page: greet by time of day, and say "tekrar" to people who came before.
const greeting = document.getElementById("greeting");
if (greeting) {
  const hour = new Date().getHours();
  const [emoji, hello] =
    hour >= 5 && hour < 11
      ? ["☀️", "Günaydın"]
      : hour >= 11 && hour < 17
        ? ["🌤️", "İyi günler"]
        : hour >= 17 && hour < 22
          ? ["🌇", "İyi akşamlar"]
          : ["🌙", "İyi geceler"];

  let returning = false;
  try {
    returning = localStorage.getItem("visited") === "1";
    localStorage.setItem("visited", "1");
  } catch {
    // Storage blocked (private mode etc.): just treat it as a first visit.
  }

  greeting.textContent = `${emoji} ${hello}, ${returning ? "tekrar hoş geldin!" : "hoş geldin!"}`;
}

// Keep the footer year current.
document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});

// A copy button on every code box (<pre class="code-box">).
document.querySelectorAll(".code-box").forEach((box) => {
  const codeEl = box.querySelector("code");
  if (!codeEl) return;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "copy-btn";
  btn.textContent = "Kopyala";
  box.appendChild(btn);

  const reset = () => {
    btn.textContent = "Kopyala";
    btn.classList.remove("copied");
  };

  btn.addEventListener("click", () => {
    navigator.clipboard
      .writeText(codeEl.textContent.trim())
      .then(() => {
        btn.textContent = "Kopyalandı!";
        btn.classList.add("copied");
      })
      .catch(() => {
        btn.textContent = "Kopyalanamadı";
      })
      .finally(() => setTimeout(reset, 1500));
  });
});
