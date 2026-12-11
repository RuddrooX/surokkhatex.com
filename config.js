// SurokkhaTEX site settings. Edit this file only; the page reads everything from here.
window.SITE = {
  bkashNumber: "01707104594",          // bKash merchant number shown at checkout
  bkashType: "Payment",                // bKash menu option buyers choose for a merchant

  // Paste your Google Apps Script web-app URL here (see README, step 2).
  // While empty, orders are saved only in the visitor's browser and the live counter shows 0.
  ordersEndpoint: "",

  // Names on the pre-order list: false shows "Rafio T.", true shows the full name.
  showFullNames: false,

  // B2C: everyday products for people
  people: [
    { id: "headmask", name: "Head mask", price: 20, unit: "piece", icon: "mask", note: "Jute + copper, washable" },
    { id: "hanky", name: "Handkerchief", price: 30, unit: "piece", icon: "hanky", note: "Soft, reetha-softened jute" },
    { id: "combo", name: "Carry Clean combo", price: 45, unit: "pack", icon: "combo", note: "1 head mask + 1 handkerchief" }
  ],

  // B2B: hospital line for hospitals and clinics
  hospitals: [
    { id: "gown", name: "Patient gown", price: 450, unit: "piece", img: "gown.jpg", note: "180 GSM jute, copper-treated" },
    { id: "sheet", name: "Bed-sheet", price: 550, unit: "piece", img: "sheet.jpg", note: "200 GSM jute, single bed" },
    { id: "curtain", name: "Privacy curtain", price: 1250, unit: "panel", img: "curtain.jpg", note: "250 GSM jute, 4.2 m panel" },
    { id: "kit", name: "Starter kit", price: 1800, unit: "bed", img: "kit.jpg", note: "2 sheets + 2 gowns: one on the bed, one in the wash" }
  ],

  // Certificates and test reports. When one arrives, put the scan in /certs and set img + status "Received".
  certs: [
    { name: "Antibacterial test", std: "ISO 20743 / AATCC 100", by: "Intertek or Bureau Veritas", when: "Month 2", img: "", status: "Pending" },
    { name: "Wash durability", std: "25 / 50 / 100 washes", by: "Intertek or Bureau Veritas", when: "Months 2-5", img: "", status: "Pending" },
    { name: "Skin safety", std: "ISO 10993-5 / -10 / -23", by: "Intertek or Bureau Veritas", when: "Months 3-5", img: "", status: "Pending" },
    { name: "Copper content", std: "ICP-OES", by: "Intertek or Bureau Veritas", when: "Month 2", img: "", status: "Pending" },
    { name: "DGDA classification", std: "Written letter", by: "DGDA", when: "Month 2", img: "", status: "Pending" },
    { name: "Quality system", std: "ISO 9001", by: "Certification body", when: "2028", img: "", status: "Pending" }
  ],

  // Doctors who recorded video testimonials. Put each video in /videos and write its file name,
  // or paste a YouTube link.
  doctors: [
    { name: "Dr. Rafi Bin Wares", place: "Mugda Medical College & Hospital", video: "rafi.mp4", poster: "poster-rafi.jpg" },
    { name: "Dr. Soham Bijoy", place: "Rajshahi Medical College & Hospital", video: "soham.mp4", poster: "poster-soham.jpg" },
    { name: "Dr. Abu Huraira Bin Hossain", place: "Popular Hospital, Dhanmondi", video: "huraira.mp4", poster: "poster-huraira.jpg" },
    { name: "Dr. Ramim Islam Akib", place: "Greenlife Medical College & Hospital", video: "ramim.mp4", poster: "poster-ramim.jpg" }
  ]
};
