const translations = {
  it: {
    status:"Sistema operativo 24/7", heroLine1:"Potenza digitale.", heroLine2:"Zero limiti.",
    heroText:"Bot Discord e server Discord per community, progettati per evolvere con il tuo progetto.",
    explore:"Esplora catalogo", learn:"Scopri la tecnologia <span>→</span>",
    catalogLabel:"Catalogo selezionato", catalogTitle:"Soluzioni pronte.", all:"Tutti", bots:"Bot", servers:"Server",
    bestseller:"BESTSELLER", popular:"POPOLARE", new:"NUOVO",
    edgeDesc:"Server Discord completo per community", assistantDesc:"Bot intelligente per community", miniDesc:"Server Discord compatto per community",
    add:"Aggiungi", infraLabel:"Infrastruttura", infraTitle:"Costruita per restare <em>sempre online.</em>",
    feature1Title:"Deploy istantaneo", feature1Text:"Attiva il tuo servizio in meno di 60 secondi.",
    feature2Title:"Protezione avanzata", feature2Text:"Difesa DDoS integrata e backup automatici.",
    feature3Title:"Supporto reale", feature3Text:"Persone esperte, disponibili quando serve.",
    cart:"Il tuo carrello", emptyCart:"Il carrello è vuoto", robuxPrice:"Prezzo su Roblox",
    robloxPaymentInfo:"Accedi su Roblox e paga con i Robux del tuo account. Il prezzo viene mostrato da Roblox.",
    buyRoblox:"Acquista con Robux ↗"
  },
  en: {
    status:"Systems operational 24/7", heroLine1:"Digital power.", heroLine2:"No limits.",
    heroText:"Discord bots and Discord servers for communities, designed to grow with your project.",
    explore:"Explore catalog", learn:"Discover the technology <span>→</span>",
    catalogLabel:"Selected catalog", catalogTitle:"Ready solutions.", all:"All", bots:"Bots", servers:"Servers",
    bestseller:"BESTSELLER", popular:"POPULAR", new:"NEW",
    edgeDesc:"Complete Discord server for communities", assistantDesc:"Smart bot for your community", miniDesc:"Compact Discord server for communities",
    add:"Add", infraLabel:"Infrastructure", infraTitle:"Built to stay <em>always online.</em>",
    feature1Title:"Instant deployment", feature1Text:"Launch your service in less than 60 seconds.",
    feature2Title:"Advanced protection", feature2Text:"Integrated DDoS defense and automatic backups.",
    feature3Title:"Real support", feature3Text:"Expert people, available whenever you need them.",
    cart:"Your cart", emptyCart:"Your cart is empty", robuxPrice:"Price on Roblox",
    robloxPaymentInfo:"Sign in to Roblox and pay with the Robux in your account. Roblox will show the price.",
    buyRoblox:"Buy with Robux ↗"
  }
};

let language = "it";
const langToggle = document.querySelector("#langToggle");
const langLabel = document.querySelector("#langLabel");

function setLanguage(next) {
  language = next;
  document.documentElement.lang = next;
  langLabel.textContent = next.toUpperCase();
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[next][key]) el.innerHTML = translations[next][key];
  });
  renderCart();
}

document.querySelector("#langToggle").addEventListener("click", () => setLanguage(language === "it" ? "en" : "it"));

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".product-card").forEach(card => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

const cart = [];
const cartPanel = document.querySelector("#cartPanel");
const overlay = document.querySelector("#overlay");

function openCart() {
  cartPanel.classList.add("open");
  overlay.classList.add("open");
  cartPanel.setAttribute("aria-hidden", "false");
}
function closeCart() {
  cartPanel.classList.remove("open");
  overlay.classList.remove("open");
  cartPanel.setAttribute("aria-hidden", "true");
}

document.querySelector("#cartButton").addEventListener("click", openCart);
document.querySelector("#closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

document.querySelectorAll(".add-button").forEach(button => {
  button.addEventListener("click", () => {
    cart.push({
      name: button.dataset.name,
      passId: button.dataset.passId,
      category: button.dataset.category
    });
    renderCart();
    openCart();
  });
});

function renderCart() {
  document.querySelector("#cartCount").textContent = cart.length;
  const items = document.querySelector("#cartItems");
  if (!cart.length) {
    items.innerHTML = `<p class="empty-cart">${translations[language].emptyCart}</p>`;
  } else {
    items.innerHTML = cart.map((item, index) => `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong>
          <a class="roblox-buy" href="https://www.roblox.com/game-pass/${encodeURIComponent(item.passId)}" target="_blank" rel="noopener noreferrer">${translations[language].buyRoblox}</a>
        </div>
        <button class="remove-item" type="button" data-index="${index}" aria-label="Remove">×</button>
      </div>
    `).join("");
  }
  items.querySelectorAll(".remove-item").forEach(button => {
    button.addEventListener("click", () => {
      cart.splice(Number(button.dataset.index), 1);
      renderCart();
    });
  });
}