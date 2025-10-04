// script.js

// ملاحظة: إذا احتاجت Gold API مفتاحاً، ضع المفتاح هنا أو استخدم proxy في السيرفر.

// مثال: const GOLD_API_KEY = "YOUR_KEY_HERE";

const GOLD_API_URL = "https://api.exchangerate.host/commodities/gold";

const EXCHANGE_API_BASE = "https://api.exchangerate.host";

const select = document.getElementById("country");

const ouncePriceEl = document.getElementById("ouncePrice");

const gramUSD = document.getElementById("gramPriceUSD");

const gramLocal = document.getElementById("gramPriceLocal");

const note = document.getElementById("note");

const errorEl = document.getElementById("error");

const refreshBtn = document.getElementById("refreshBtn");