const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}));

const form = document.querySelector("#join-form");
const statusEl = document.querySelector("#form-status");
const configReady =
  window.APEX_SUPABASE_URL &&
  window.APEX_SUPABASE_ANON_KEY &&
  window.APEX_SUPABASE_URL.startsWith("https://") &&
  !window.APEX_SUPABASE_URL.includes("_BURAYA") &&
  !window.APEX_SUPABASE_ANON_KEY.includes("_BURAYA");

let supabaseClient = null;
if (configReady && window.supabase) {
  supabaseClient = window.supabase.createClient(
    window.APEX_SUPABASE_URL,
    window.APEX_SUPABASE_ANON_KEY
  );
} else if (statusEl) {
  statusEl.textContent = "Demo görünümü aktif. Veritabanını bağlamak için README dosyasındaki Supabase kurulumunu tamamla.";
}

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!supabaseClient) {
    statusEl.textContent = "Henüz veritabanı bağlantısı yapılmadı. Önce config.js dosyasına Supabase bilgilerini ekle.";
    return;
  }
  const submitButton = form.querySelector("button[type=submit]");
  const data = Object.fromEntries(new FormData(form).entries());
  submitButton.disabled = true;
  submitButton.textContent = "GÖNDERİLİYOR...";
  statusEl.textContent = "";
  try {
    const { error } = await supabaseClient.from("membership_requests").insert([{
      full_name: data.full_name.trim(),
      email: data.email.trim().toLowerCase(),
      interest: data.interest,
      message: data.message.trim() || null
    }]);
    if (error) throw error;
    form.reset();
    statusEl.textContent = "Başvurun başarıyla kaydedildi. APEX ATHLETIC'e ilgin için teşekkürler!";
  } catch (error) {
    console.error("Supabase kayıt hatası:", error);
    statusEl.textContent = "Kayıt sırasında bir sorun oluştu. Supabase tablo ve erişim politikalarını kontrol et.";
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'BAŞVURUYU GÖNDER <span>↗</span>';
  }
});

/* =================================
   APEX ATHLETIC - SCROLL ANIMATIONS
================================= */

const revealElements = document.querySelectorAll(
  ".section-label, .intro-grid > *, .stats > div, " +
  ".section-heading > *, .program-card, " +
  ".manifesto-content > *, .apex-product, " +
  ".join-copy > *, .join-form > *"
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach((element, index) => {
    element.classList.add("reveal");
    element.style.setProperty(
      "--reveal-delay",
      `${(index % 3) * 100}ms`
    );
    observer.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add("is-visible");
  });
}
