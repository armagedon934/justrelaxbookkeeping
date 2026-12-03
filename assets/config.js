/* ============================================================
   EVERYTHING YOU FILL IN FOR THE SITE IS HERE.
   Empty "" = that button shows "coming soon" / falls back to e-mail.
   ============================================================ */
window.SITE = {
  // Contacts (shown on the page, and where the form and orders go)
  email: "reel2room@gmail.com", // e.g. "hello@justrelaxbookkeeping.ca"
  phone: "",                 // e.g. "(519) 555-0142"
  place: "Ontario, Canada",

  // Interac e-Transfer: the e-mail that receives the money.
  // Empty = the "Get" buttons ask people to write to us (no money goes anywhere).
  interacEmail: "",

  // The program download (GitHub Releases). For a new version change these four
  // lines: the link and SHA-256 come from SHA256_INSTALLER.bat / the release page.
  downloadUrl: "https://github.com/armagedon934/just-relax-assistant/releases/download/v1.2.0/JustRelaxAssistant-Setup-1.2.0.exe",
  releasePage: "https://github.com/armagedon934/just-relax-assistant/releases/tag/v1.2.0",
  version: "1.2.0",
  sizeMB: "113",
  sha256: "75fc833ff034c9138915156b295b10dcfaa1c3fb0f8bfe65a3ce5e139fc4262d",

  // The contact form: a Formspree endpoint (free at formspree.io), e.g.
  // "https://formspree.io/f/abcdwxyz". Empty = the form opens the visitor's e-mail.
  formEndpoint: "",

  // Card payments: a Stripe Payment Link per plan (monthly subscription),
  // made in Stripe -> Payment Links -> New. Empty = no card payment shown.
  stripe: {
    bills: "",
    invoices: "",
    reconcile: "",
    office: "",
    everything: ""
  },

  // The product video (an .mp4 file in assets/, or a YouTube "embed" link)
  videoUrl: "assets/demo.mp4"
};
