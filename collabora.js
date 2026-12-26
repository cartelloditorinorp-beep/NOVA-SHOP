const translations = {
  it: {
    catalog:"Catalogo",
    howItWorks:"Come funziona",
    applications:"Candidature",
    backToShop:"Torna allo shop <span>→</span>",
    creatorProgram:"Creator program NOVA",
    heroTitle:"La tua idea.<br><em>La nostra community.</em>",
    heroText:"Hai creato un bot Discord o gestisci un server Discord che merita di crescere? Proponilo a NOVA Shop: le proposte approvate potranno entrare nel catalogo ed essere acquistate dalla community.",
    heroCta:"Scopri come collaborare",
    who:"Chi cerchiamo",
    whoTitle:"Bot e community Discord.",
    whoText:"Cerchiamo creator che vogliano proporre prodotti originali, affidabili e pronti a essere presentati agli utenti dello shop.",
    botLabel:"01 / BOT",
    botTitle:"Bot Discord",
    botText:"Bot originali per moderazione, automazioni, utilità o gestione della community. La proposta deve includere una descrizione chiara e una demo funzionante.",
    serverLabel:"02 / COMMUNITY",
    serverTitle:"Server Discord",
    serverText:"Community Discord curate, con uno scopo definito, regole chiare e informazioni complete su ciò che gli utenti ricevono.",
    processLabel:"Il percorso",
    step1:"STEP 01",
    step1Title:"Presenta il progetto",
    step1Text:"Prepara nome, descrizione, demo o invito e il contatto Discord del creator.",
    step2:"STEP 02",
    step2Title:"Revisione NOVA",
    step2Text:"Controlliamo qualità, disponibilità e chiarezza dell'offerta. L'invio non garantisce la pubblicazione.",
    step3:"STEP 03",
    step3Title:"Pubblicazione e vendita",
    step3Text:"Solo dopo l'approvazione il prodotto viene aggiunto al catalogo, con il relativo acquisto Roblox in Robux configurato.",
    applicationStatus:"CONTATTO DIRETTO",
    applicationTitle:"Proponi il tuo progetto su Discord",
    applicationText:"Apri Discord, cerca il mio username e mandami un messaggio privato con la tua proposta. I progetti vengono revisionati prima di essere pubblicati e messi in vendita.",
    discordLabel:"Discord:",
    discordCta:"Apri Discord",
    check1:"Nome e descrizione del bot o server Discord",
    check2:"Demo, link o invito alla community",
    check3:"Contatto Discord del creator",
    check4:"Dettagli dell'offerta e del Game Pass Roblox, se già disponibile",
    goCatalog:"Vai al catalogo"
  },
  en: {
    catalog:"Catalog",
    howItWorks:"How it works",
    applications:"Applications",
    backToShop:"Back to shop <span>→</span>",
    creatorProgram:"NOVA creator program",
    heroTitle:"Your idea.<br><em>Our community.</em>",
    heroText:"Built a Discord bot or run a Discord server with room to grow? Propose it to NOVA Shop. Approved submissions can join the catalog and be offered to the community.",
    heroCta:"See how to collaborate",
    who:"Who we're looking for",
    whoTitle:"Discord bots and communities.",
    whoText:"We're looking for creators with original, reliable products ready to be presented to shop users.",
    botLabel:"01 / BOT",
    botTitle:"Discord bots",
    botText:"Original bots for moderation, automation, utilities, or community management. Submissions should include a clear description and a working demo.",
    serverLabel:"02 / COMMUNITY",
    serverTitle:"Discord servers",
    serverText:"Well-managed Discord communities with a clear purpose, clear rules, and complete information about what members receive.",
    processLabel:"The process",
    step1:"STEP 01",
    step1Title:"Present your project",
    step1Text:"Prepare its name, description, demo or invite, and the creator's Discord contact.",
    step2:"STEP 02",
    step2Title:"NOVA review",
    step2Text:"We review quality, availability, and clarity of the offer. Submission does not guarantee publication.",
    step3:"STEP 03",
    step3Title:"Publish and sell",
    step3Text:"Once approved, the product can be added to the catalog with its Roblox Robux purchase configured.",
    applicationStatus:"DIRECT CONTACT",
    applicationTitle:"Propose your project on Discord",
    applicationText:"Open Discord, search for my username, and send me a DM with your proposal. Projects are reviewed before they are published and offered for sale.",
    discordLabel:"Discord:",
    discordCta:"Open Discord",
    check1:"Name and description of the bot or Discord server",
    check2:"Demo, link, or community invite",
    check3:"Creator's Discord contact",
    check4:"Offer details and Roblox Game Pass, if available",
    goCatalog:"Browse catalog"
  }
};

let language = "it";
const langLabel = document.querySelector("#collabLangLabel");

document.querySelector("#collabLangToggle").addEventListener("click", () => {
  language = language === "it" ? "en" : "it";
  document.documentElement.lang = language;
  langLabel.textContent = language.toUpperCase();
  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.innerHTML = translations[language][element.dataset.i18n];
  });
});