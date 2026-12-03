/* ============================================================
   EVERYTHING YOU FILL IN FOR THE SITE IS HERE.
   Empty "" = that button shows "coming soon" / falls back to e-mail.
   ============================================================ */
window.SITE = {
  // Contacts (shown on the page, and where the form and orders go)
  email: "reel2room@gmail.com", // e.g. "hello@justrelaxbookkeeping.ca"
  phone: "",                 // e.g. "(519) 555-0142"
  place: "Ontario, Canada",

  // Interac e-Transfer: the e-mail that receives the money
  interacEmail: "",

  // The free trial: link to the installer (GitHub Releases or any https link)
  downloadUrl: "",

  // The contact form: a Formspree endpoint (free at formspree.io), e.g.
  // "https://formspree.io/f/abcdwxyz". Empty = the form opens the visitor's e-mail.
  formEndpoint: "",

  // Card payments: a Stripe Payment Link per plan (monthly subscription),
  // made in Stripe -> Payment Links -> New. Empty = only Interac is offered.
  stripe: {
    bills: "",
    invoices: "",
    reconcile: "",
    office: "",
    everything: ""
  },

  // The product video (YouTube "embed" link or an .mp4 file in assets/)
  videoUrl: ""
};
