"use strict";
/* ===== إعدادات المحل: عدّل هذه القيم فقط ===== */
const CONFIG = {
  storeName: "متجر القطاوية للكمبيوتر", // اسم المحل (يظهر في الهيدر وعنوان التبويب)
  isDemo: true, // اجعلها false عند التحويل للبيانات الفعلية لإخفاء تنبيهات النسخة التجريبية
  whatsapp: "201000000000", // رقم واتساب المحل بصيغة دولية بدون + (تجريبي)
  defaultGovernorate: "الشرقية", // المحافظة المختارة مسبقاً في التوصيل
  /* الشحن حسب المحافظة: أي محافظة غير مذكورة تأخذ السعر الافتراضي */
  shipping: {
    default: 80,
    byGovernorate: { الشرقية: 40, القاهرة: 60, الجيزة: 60, الإسكندرية: 50 },
  },
  currency: "ج.م",
  vodafoneCash: "01000000000", // رقم فودافون كاش (يظهر في رسالة الطلب)
  instapay: "shop@instapay", // عنوان إنستاباي
  /* روابط صفحات المحل (استبدل store-name باسم الصفحة الحقيقي). اترك الرابط فارغاً "" لإخفاء الأيقونة */
  facebook: "https://facebook.com/store-name",
  instagram: "https://instagram.com/store-name",
  phone: "01000000000", // رقم هاتف المحل للاتصال المباشر
  hours: "يومياً من 10:00 صباحاً حتى 10:00 مساءً (عدا الجمعة من 2:00 ظهراً)", // ساعات العمل
  /* أيقونة واتساب تُبنى تلقائياً من رقم whatsapp أعلاه */
};

const SERVICES = [
  ["إكسسوارات جيمنج", "ماوس، كيبورد، سماعات، ومقاعد"],
  ["لابتوب وتجميعات", "جديد ومستعمل، وتجميع حسب ميزانيتك"],
  ["هاردات ورامات", "SSD وHDD وذاكرات DDR4 وDDR5"],
  ["كابلات وشواحن", "HDMI وUSB وشواحن لابتوب أصلية"],
  ["صيانة وتجميع", "تشخيص، تنظيف، تغيير تركيب وتثبيت ويندوز"],
];

/* صور منتجات جاهزة من Pexels — يتم تحميل نسخة مضغوطة عالية الدقة من CDN */
const pexelsImg = (id, width = 2000) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;

/* المنتجات تجريبية. لاحقاً تُحمَّل من products.json أو Google Sheets */
const PRODUCTS = [
  {
    id: 1,
    name: "ماوس جيمنج RGB 7200 DPI",
    cat: "إكسسوارات جيمنج",
    price: 350,
    stock: true,
    icon: "🖱️",
    images: [pexelsImg(28779687), pexelsImg(28779690), pexelsImg(6932748)],
  },
  {
    id: 2,
    name: "كيبورد ميكانيكال عربي/إنجليزي",
    cat: "إكسسوارات جيمنج",
    price: 950,
    stock: true,
    icon: "⌨️",
    images: [pexelsImg(32755757), pexelsImg(32755782), pexelsImg(32755765)],
  },
  {
    id: 3,
    name: "سماعة جيمنج بمايك",
    cat: "إكسسوارات جيمنج",
    price: 600,
    stock: true,
    icon: "🎧",
    images: [pexelsImg(32755791), pexelsImg(10670819), pexelsImg(7862502)],
  },
  {
    id: 4,
    name: "ماوس باد كبير 80 سم",
    cat: "إكسسوارات جيمنج",
    price: 180,
    stock: false,
    icon: "🟦",
    images: [pexelsImg(28779690), pexelsImg(28779687)],
  },
  {
    id: 5,
    name: "لابتوب Core i5 جيل 11 - رام 8",
    cat: "لابتوب وتجميعات",
    price: 17500,
    stock: true,
    icon: "💻",
    images: [pexelsImg(20692999), pexelsImg(27200831), pexelsImg(12470762)],
  },
  {
    id: 6,
    name: "لابتوب Core i7 مستعمل ممتاز",
    cat: "لابتوب وتجميعات",
    price: 12500,
    stock: true,
    icon: "💻",
    images: [pexelsImg(21391574), pexelsImg(4930091), pexelsImg(6045231)],
  },
  {
    id: 7,
    name: "تجميعة جيمنج Ryzen 5 + GTX",
    cat: "لابتوب وتجميعات",
    price: 21000,
    stock: true,
    icon: "🖥️",
    images: [pexelsImg(20860011), pexelsImg(30469971), pexelsImg(17784701)],
  },
  {
    id: 8,
    name: "SSD سعة 256 جيجا SATA",
    cat: "هاردات ورامات",
    price: 850,
    stock: true,
    icon: "💾",
    images: [pexelsImg(13595075), pexelsImg(11553188), pexelsImg(5335964)],
  },
  {
    id: 9,
    name: "SSD NVMe سعة 512 جيجا",
    cat: "هاردات ورامات",
    price: 1500,
    stock: true,
    icon: "💾",
    images: [pexelsImg(37368171), pexelsImg(13595075)],
  },
  {
    id: 10,
    name: "هارد خارجي 1 تيرا",
    cat: "هاردات ورامات",
    price: 1900,
    stock: false,
    icon: "🗄️",
    images: [pexelsImg(20076002), pexelsImg(5951759), pexelsImg(13595075)],
  },
  {
    id: 11,
    name: "رام DDR4 8 جيجا 3200",
    cat: "هاردات ورامات",
    price: 700,
    stock: true,
    icon: "🧠",
    images: [pexelsImg(40933989), pexelsImg(34006659), pexelsImg(37113174)],
  },
  {
    id: 12,
    name: "رام لابتوب DDR4 8 جيجا",
    cat: "هاردات ورامات",
    price: 750,
    stock: true,
    icon: "🧠",
    images: [pexelsImg(40933989), pexelsImg(7594824), pexelsImg(34006659)],
  },
  {
    id: 13,
    name: "كابل HDMI 2.0 طول 3 متر",
    cat: "كابلات وشواحن",
    price: 120,
    stock: true,
    icon: "🔌",
    images: [pexelsImg(12997230), pexelsImg(12997239), pexelsImg(914915)],
  },
  {
    id: 14,
    name: "شاحن لابتوب أصلي (حسب الموديل)",
    cat: "كابلات وشواحن",
    price: 650,
    stock: true,
    icon: "🔋",
    images: [pexelsImg(15882042), pexelsImg(12997239)],
  },
  {
    id: 15,
    name: "محول USB-C متعدد المنافذ",
    cat: "كابلات وشواحن",
    price: 420,
    stock: true,
    icon: "🔗",
    images: [pexelsImg(7054723), pexelsImg(7742586), pexelsImg(7742583)],
  },
  {
    id: 16,
    name: "فلاشة 64 جيجا USB 3.0",
    cat: "كابلات وشواحن",
    price: 200,
    stock: true,
    icon: "📀",
    images: [pexelsImg(13595068), pexelsImg(461461)],
  },
];

const $ = (s) => document.querySelector(s);
const fmt = (n) => n.toLocaleString("ar-EG") + " " + CONFIG.currency;
const PHONE_RE = /^01[0125][0-9]{8}$/;

const GOVS = [
  "القاهرة",
  "الجيزة",
  "الإسكندرية",
  "القليوبية",
  "الشرقية",
  "الدقهلية",
  "الغربية",
  "المنوفية",
  "البحيرة",
  "كفر الشيخ",
  "دمياط",
  "بورسعيد",
  "الإسماعيلية",
  "السويس",
  "شمال سيناء",
  "جنوب سيناء",
  "الفيوم",
  "بني سويف",
  "المنيا",
  "أسيوط",
  "سوهاج",
  "قنا",
  "الأقصر",
  "أسوان",
  "البحر الأحمر",
  "الوادي الجديد",
  "مطروح",
];
const shipFee = (gov) =>
  CONFIG.shipping.byGovernorate[gov] ?? CONFIG.shipping.default;

$("#gov").replaceChildren(
  h("option", { value: "" }, "اختر المحافظة"),
  ...GOVS.map((g) =>
    h(
      "option",
      {
        value: g,
        ...(g === CONFIG.defaultGovernorate ? { selected: "" } : {}),
      },
      g,
    ),
  ),
);

/* بناء عناصر DOM بأمان (نصوص فقط، بدون innerHTML) */
function h(tag, props, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (k === "class") e.className = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v);
  }
  kids.flat().forEach((c) => e.append(c));
  return e;
}

/* ---------- الخدمات ---------- */
$("#services-list").replaceChildren(
  ...SERVICES.map(([t, d]) =>
    h("div", { class: "svc-item" }, h("b", {}, t), h("span", {}, d)),
  ),
);

/* ---------- الكتالوج ---------- */
const state = { q: "", cat: "الكل" };
const cats = ["الكل", ...new Set(PRODUCTS.map((p) => p.cat))];

function renderCats() {
  $("#cats").replaceChildren(
    ...cats.map((c) =>
      h(
        "button",
        {
          class: "chip",
          type: "button",
          "aria-pressed": String(state.cat === c),
          onclick: () => {
            state.cat = c;
            renderCats();
            renderProducts();
          },
        },
        c,
      ),
    ),
  );
}

function card(p) {
  return h(
    "article",
    { class: "card prod" },
    h(
      "a",
      {
        class: "pic",
        href: "#p" + p.id,
        tabindex: "-1",
        "aria-hidden": "true",
      },
      h("img", { src: imgsOf(p)[0], alt: "", loading: "lazy" }),
    ),
    h("span", { class: "cat" }, p.cat),
    h("h3", {}, h("a", { href: "#p" + p.id }, p.name)),
    h("div", { class: "price" }, fmt(p.price)),
    h(
      "span",
      { class: "stock " + (p.stock ? "in" : "out") },
      p.stock ? "متوفر" : "غير متوفر حالياً",
    ),
    h(
      "button",
      {
        class: "btn",
        type: "button",
        ...(p.stock ? {} : { disabled: "" }),
        onclick: () => {
          addToCart(p.id);
          openCart();
        },
      },
      "أضف إلى السلة",
    ),
  );
}

function renderProducts() {
  const q = state.q.trim().toLowerCase();
  const list = PRODUCTS.filter(
    (p) =>
      (state.cat === "الكل" || p.cat === state.cat) &&
      p.name.toLowerCase().includes(q),
  );
  $("#grid").replaceChildren(...list.map(card));
  $("#empty").hidden = list.length > 0;
}
$("#search").addEventListener("input", (e) => {
  state.q = e.target.value.slice(0, 60);
  renderProducts();
});

/* ---------- السلة ---------- */
let cart = {};
try {
  const saved = JSON.parse(localStorage.getItem("cart") || "{}");
  for (const [id, q] of Object.entries(saved)) {
    // تحقق من البيانات المخزنة
    const p = PRODUCTS.find((x) => x.id === Number(id));
    if (p && p.stock && Number.isInteger(q) && q > 0)
      cart[p.id] = Math.min(q, 20);
  }
} catch (_) {
  cart = {};
}

const save = () => {
  try {
    localStorage.setItem("cart", JSON.stringify(cart));
  } catch (_) {}
};
const items = () =>
  Object.entries(cart).map(([id, q]) => ({
    p: PRODUCTS.find((x) => x.id === Number(id)),
    q,
  }));
const method = () =>
  document.querySelector('input[name="method"]:checked').value;

function addToCart(id) {
  cart[id] = Math.min((cart[id] || 0) + 1, 20);
  save();
  renderCart();
}
function setQty(id, q) {
  if (q < 1) delete cart[id];
  else cart[id] = Math.min(q, 20);
  save();
  renderCart();
}

function renderCart() {
  const list = items();
  $("#checkout").hidden = list.length === 0;
  const sub = list.reduce((s, { p, q }) => s + p.price * q, 0);
  const delivering = method() === "delivery" && list.length > 0;
  const gov = $("#gov").value;
  const ship = delivering && gov ? shipFee(gov) : 0;
  $("#cart-count").textContent = list.reduce((s, { q }) => s + q, 0);
  $("#cart-items").replaceChildren(
    ...(list.length
      ? list.map(({ p, q }) =>
          h(
            "div",
            { class: "line" },
            h("b", {}, p.name),
            h("span", {}, fmt(p.price * q)),
            h(
              "div",
              { class: "q" },
              h(
                "button",
                {
                  type: "button",
                  "aria-label": "زيادة",
                  onclick: () => setQty(p.id, q + 1),
                },
                "+",
              ),
              h("span", {}, String(q)),
              h(
                "button",
                {
                  type: "button",
                  "aria-label": "إنقاص",
                  onclick: () => setQty(p.id, q - 1),
                },
                "−",
              ),
            ),
            h(
              "button",
              { class: "rm", type: "button", onclick: () => setQty(p.id, 0) },
              "حذف",
            ),
          ),
        )
      : [h("p", { class: "muted" }, "السلة فارغة. أضف منتجات من القائمة.")]),
  );
  $("#t-sub").textContent = fmt(sub);
  $("#t-ship-row").hidden = !delivering;
  $("#t-ship").textContent = gov ? fmt(ship) : "اختر المحافظة";
  $("#t-total").textContent = fmt(sub + ship);
}

/* فتح وإغلاق السلة */
const drawer = $("#drawer"),
  scrim = $("#scrim");
function openCart() {
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  scrim.hidden = false;
  $("#close-cart").focus();
}
function closeCart() {
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  scrim.hidden = true;
}
$("#open-cart").addEventListener("click", openCart);
$("#close-cart").addEventListener("click", closeCart);
scrim.addEventListener("click", closeCart);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeCart();
});

$("#gov").addEventListener("change", renderCart);
document.querySelectorAll('input[name="method"]').forEach((r) =>
  r.addEventListener("change", () => {
    $("#addr-wrap").hidden = method() !== "delivery";
    renderCart();
  }),
);

/* ---------- الإرسال على واتساب ---------- */
const clean = (s) =>
  String(s || "")
    .replace(/[\u0000-\u001f<>]/g, " ")
    .trim();
const waUrl = (text) =>
  "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(text);
function newId(prefix) {
  // مثال: O241206-0482 (التاريخ + 4 أرقام عشوائية)
  const t = new Date(),
    p2 = (n) => String(n).padStart(2, "0");
  const r = crypto.getRandomValues(new Uint16Array(1))[0] % 10000;
  return `${prefix}${String(t.getFullYear()).slice(2)}${p2(t.getMonth() + 1)}${p2(t.getDate())}-${String(r).padStart(4, "0")}`;
}
function validate(f, errEl, needAddr) {
  const d = new FormData(f);
  if (d.get("website")) return null; // فخ السبام
  const name = clean(d.get("name")),
    phone = clean(d.get("phone"));
  if (name.length < 2) {
    errEl.textContent = "اكتب اسمك.";
    return null;
  }
  if (!PHONE_RE.test(phone)) {
    errEl.textContent = "رقم الموبايل غير صحيح. مثال: 01012345678";
    return null;
  }
  if (needAddr) {
    if (!GOVS.includes(clean(d.get("gov")))) {
      errEl.textContent = "اختر المحافظة.";
      return null;
    }
    if (clean(d.get("area")).length < 2) {
      errEl.textContent = "اكتب المدينة أو المركز.";
      return null;
    }
    if (clean(d.get("street")).length < 3) {
      errEl.textContent = "اكتب الشارع ورقم المبنى.";
      return null;
    }
  }
  errEl.textContent = "";
  return d;
}

/* ---------- شاشة الشكر بعد الإرسال ---------- */
const done = $("#done");
function showDone({ id, lines, note, text }) {
  $("#done-id").textContent = id;
  $("#done-lines").replaceChildren(...lines.map((l) => h("li", {}, l)));
  const n = $("#done-note");
  n.textContent = note || "";
  n.hidden = !note;
  $("#done-wa").setAttribute("href", waUrl(text)); // احتياطي لو لم يفتح واتساب
  done.hidden = false;
  document.body.style.overflow = "hidden";
  window.open(waUrl(text), "_blank", "noopener,noreferrer"); // يفتح واتساب بالرسالة الجاهزة
  $("#done-ok").focus();
}
function closeDone() {
  done.hidden = true;
  document.body.style.overflow = "";
}
$("#done-ok").addEventListener("click", closeDone);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !done.hidden) closeDone();
});

const PAYS = ["الدفع عند الاستلام", "فودافون كاش", "إنستاباي"];
function payNote(pay, total) {
  const amount = fmt(total);
  if (pay === "فودافون كاش")
    return `حوّل ${amount} إلى فودافون كاش على الرقم ${CONFIG.vodafoneCash}، ثم أرسل صورة التحويل في نفس محادثة واتساب.`;
  if (pay === "إنستاباي")
    return `حوّل ${amount} إلى إنستاباي على العنوان ${CONFIG.instapay}، ثم أرسل صورة التحويل في نفس محادثة واتساب.`;
  return `الدفع عند الاستلام: جهّز مبلغ ${amount} وقت التسليم.`;
}

$("#checkout").addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.target,
    err = $("#co-err"),
    list = items();
  if (!list.length) {
    err.textContent = "السلة فارغة.";
    return;
  }
  const delivery = method() === "delivery";
  const d = validate(form, err, delivery);
  if (!d) return;
  const sub = list.reduce((s, { p, q }) => s + p.price * q, 0);
  const gov = clean(d.get("gov"));
  const fee = delivery ? shipFee(gov) : 0; // يُحسب من الإعدادات وليس من الصفحة
  const total = sub + fee;
  const pay = PAYS.includes(clean(d.get("pay")))
    ? clean(d.get("pay"))
    : PAYS[0];
  const name = clean(d.get("name")),
    phone = clean(d.get("phone"));
  const address = delivery
    ? [gov, clean(d.get("area")), clean(d.get("hood")), clean(d.get("street"))]
        .filter(Boolean)
        .join("، ")
    : "";
  const id = newId("O");
  const text = [
    `${CONFIG.isDemo ? "[طلب تجريبي - نسخة عرض] " : ""}طلب جديد من الموقع - رقم الطلب: ${id}`,
    `طلب جديد من الموقع - رقم الطلب: ${id}`,
    ...list.map(
      ({ p, q }) => `- ${p.name} × ${q} = ${p.price * q} ${CONFIG.currency}`,
    ),
    delivery
      ? `التوصيل إلى ${gov}: ${fee} ${CONFIG.currency}`
      : "الاستلام من المحل",
    `الإجمالي: ${total} ${CONFIG.currency}`,
    `الدفع: ${pay}`,
    `الاسم: ${name}`,
    `الموبايل: ${phone}`,
    ...(delivery
      ? [
          `المحافظة: ${gov}`,
          `المدينة/المركز: ${clean(d.get("area"))}`,
          ...(clean(d.get("hood"))
            ? [`الحي/القرية: ${clean(d.get("hood"))}`]
            : []),
          `الشارع: ${clean(d.get("street"))}`,
        ]
      : []),
  ].join("\n");
  /*------------------ SAVE ORDER TO EXCEL SHEET -----------------*/
  saveToExcel({
    kind: "order",
    id,
    name,
    phone,
    itemsText: list
      .map(({ p, q }) => `${p.name} × ${q} (${p.price * q})`)
      .join(" + "),
    sub,
    delivery,
    gov: delivery ? gov : "",
    area: delivery ? clean(d.get("area")) : "",
    hood: delivery ? clean(d.get("hood")) : "",
    street: delivery ? clean(d.get("street")) : "",
    fee,
    pay,
  });
  /*----------------- END  SAVE ORDER TO EXCEL SHEET -----------------*/
  cart = {};
  save();
  closeCart();
  form.reset(); // تُفرَّغ السلة فوراً عند الإرسال
  $("#addr-wrap").hidden = true;
  renderCart();
  showDone({
    id,
    text,
    lines: [
      ...list.map(({ p, q }) => `${p.name} × ${q} - ${fmt(p.price * q)}`),
      delivery
        ? `التوصيل إلى ${gov}: ${fmt(fee)}`
        : "الاستلام من المحل في القطاوية",
      `الإجمالي: ${fmt(total)}`,
      `الدفع: ${pay}`,
      ...(delivery ? [`العنوان: ${address}`] : []),
    ],
    note: payNote(pay, total),
  });
});

$("#svc").addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.target,
    err = $("#svc-err");
  const d = validate(form, err, false);
  if (!d) return;
  const details = clean(d.get("details"));
  if (details.length < 5) {
    err.textContent = "اشرح المشكلة أو المواصفات المطلوبة.";
    return;
  }
  const type = clean(d.get("type")),
    name = clean(d.get("name")),
    phone = clean(d.get("phone"));
  const id = newId("S");
  const text = [
    `${CONFIG.isDemo ? "[طلب تجريبي - نسخة عرض] " : ""}طلب جديد من الموقع - رقم الطلب: ${id}`,
    `طلب جديد من الموقع - رقم الطلب: ${id}`,
    `النوع: ${type}`,
    `الاسم: ${name}`,
    `الموبايل: ${phone}`,
    `التفاصيل: ${details}`,
  ].join("\n");
  /*------------------ SAVE ORDER TO EXCEL SHEET -----------------*/
  saveToExcel({
    kind: "service",
    id,
    type,
    name,
    phone,
    details,
  });
  /*----------------- END  SAVE ORDER TO EXCEL SHEET -----------------*/
  form.reset();
  showDone({ id, text, lines: [type, details], note: "" });
});

/* ---------- صور المنتجات ---------- */
/* للصور الحقيقية أضف للمنتج: images: ["images/5-1.webp", "images/5-2.webp"] (يفضل 1200px فأكثر)
   وأضف اختيارياً desc: "وصف" و specs: ["مواصفة 1", "مواصفة 2"]. بدونها تظهر صور مؤقتة. */
const PH_COLORS = [
  ["#0e6b5e", "#12907e"],
  ["#c98a0b", "#f0b840"],
  ["#27475e", "#3d6b8a"],
  ["#5a3d7a", "#7d57a8"],
];
function ph(p, i) {
  const [a, b] = PH_COLORS[i % 4];
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">` +
    `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>` +
    `<rect width="1200" height="1200" fill="url(#g)"/><text x="600" y="680" font-size="440" text-anchor="middle">${p.icon}</text>` +
    `<text x="600" y="1080" font-size="80" text-anchor="middle" fill="#fff" font-family="sans-serif">${i + 1}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
function imgsOf(p) {
  return p.images && p.images.length
    ? p.images
    : [0, 1, 2, 3].map((i) => ph(p, i));
}

/* ---------- عارض التكبير (عجلة الماوس، قرص بإصبعين، سحب، نقر مزدوج) ---------- */
const lb = $("#lb"),
  lbImg = $("#lb-img"),
  stage = $("#lb-stage");
const L = {
  imgs: [],
  name: "",
  i: 0,
  s: 1,
  x: 0,
  y: 0,
  ptrs: new Map(),
  d0: 0,
  s0: 1,
};
const dist = () => {
  const [a, b] = [...L.ptrs.values()];
  return Math.hypot(a.x - b.x, a.y - b.y);
};

function lbApply() {
  const mx = ((L.s - 1) * lbImg.clientWidth) / 2,
    my = ((L.s - 1) * lbImg.clientHeight) / 2;
  L.x = Math.max(-mx, Math.min(mx, L.x));
  L.y = Math.max(-my, Math.min(my, L.y));
  lbImg.style.transform = `translate(${L.x}px, ${L.y}px) scale(${L.s})`;
  stage.classList.toggle("zoomed", L.s > 1);
}
function lbZoom(s) {
  L.s = Math.max(1, Math.min(5, s));
  if (L.s === 1) {
    L.x = 0;
    L.y = 0;
  }
  lbApply();
}
function lbShow(i) {
  L.i = (i + L.imgs.length) % L.imgs.length;
  lbImg.src = L.imgs[L.i];
  lbImg.alt = `${L.name} - صورة ${L.i + 1}`;
  $("#lb-count").textContent = `${L.i + 1} / ${L.imgs.length}`;
  lbZoom(1);
}
function openLb(imgs, i, name) {
  L.imgs = imgs;
  L.name = name;
  $("#lb-prev").hidden = imgs.length < 2;
  $("#lb-next").hidden = imgs.length < 2;
  lb.hidden = false;
  document.body.style.overflow = "hidden";
  lbShow(i);
  $("#lb-x").focus();
}
function closeLb() {
  if (lb.hidden) return;
  lb.hidden = true;
  document.body.style.overflow = "";
  L.ptrs.clear();
}

stage.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    lbZoom(L.s * (e.deltaY < 0 ? 1.2 : 1 / 1.2));
  },
  { passive: false },
);
stage.addEventListener("dblclick", () => lbZoom(L.s > 1 ? 1 : 2.5));
stage.addEventListener("pointerdown", (e) => {
  stage.setPointerCapture(e.pointerId);
  L.ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (L.ptrs.size === 2) {
    L.d0 = dist();
    L.s0 = L.s;
  }
});
stage.addEventListener("pointermove", (e) => {
  const prev = L.ptrs.get(e.pointerId);
  if (!prev) return;
  L.ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (L.ptrs.size === 2 && L.d0) lbZoom((L.s0 * dist()) / L.d0);
  else if (L.ptrs.size === 1 && L.s > 1) {
    L.x += e.clientX - prev.x;
    L.y += e.clientY - prev.y;
    lbApply();
  }
});
const lbUp = (e) => {
  L.ptrs.delete(e.pointerId);
  L.d0 = 0;
};
stage.addEventListener("pointerup", lbUp);
stage.addEventListener("pointercancel", lbUp);

$("#lb-in").addEventListener("click", () => lbZoom(L.s * 1.5));
$("#lb-out").addEventListener("click", () => lbZoom(L.s / 1.5));
$("#lb-reset").addEventListener("click", () => lbZoom(1));
$("#lb-x").addEventListener("click", () => {
  closeLb();
  $("#pv-main").focus();
});
$("#lb-prev").addEventListener("click", () => lbShow(L.i - 1));
$("#lb-next").addEventListener("click", () => lbShow(L.i + 1));
document.addEventListener("keydown", (e) => {
  if (lb.hidden) return;
  if (e.key === "Escape") {
    closeLb();
    $("#pv-main").focus();
  } else if (e.key === "+" || e.key === "=") lbZoom(L.s * 1.5);
  else if (e.key === "-") lbZoom(L.s / 1.5);
  else if (e.key === "ArrowLeft") lbShow(L.i + 1); /* اتجاه RTL */
  else if (e.key === "ArrowRight") lbShow(L.i - 1);
});

/* ---------- صفحة المنتج + التوجيه عبر الرابط (#p5) ---------- */
$("#brand-name").textContent = CONFIG.storeName;
document.title =
  CONFIG.storeName + " - إكسسوارات الكمبيوتر واللابتوب في القطاوية";
const BASE_TITLE = document.title;

function showProduct(p) {
  const imgs = imgsOf(p),
    main = $("#pv-img"),
    thumbs = $("#pv-thumbs");
  let cur = 0;
  const select = (i) => {
    cur = i;
    main.src = imgs[i];
    main.alt = `${p.name} - صورة ${i + 1}`;
    [...thumbs.children].forEach((b, k) =>
      b.setAttribute("aria-current", String(k === i)),
    );
  };
  thumbs.replaceChildren(
    ...imgs.map((src, i) =>
      h(
        "button",
        {
          class: "thumb",
          type: "button",
          "aria-label": `عرض الصورة ${i + 1}`,
          onclick: () => select(i),
        },
        h("img", { src, alt: "", loading: "lazy" }),
      ),
    ),
  );
  $("#pv-main").onclick = () => openLb(imgs, cur, p.name);
  select(0);

  const ask =
    "https://wa.me/" +
    CONFIG.whatsapp +
    "?text=" +
    encodeURIComponent(`أريد الاستفسار عن: ${p.name}\n${location.href}`);
  $("#pv-info").replaceChildren(
    h("h1", {}, p.name),
    h("span", { class: "cat" }, p.cat),
    h("div", { class: "price big" }, fmt(p.price)),
    h(
      "span",
      { class: "stock " + (p.stock ? "in" : "out") },
      p.stock ? "متوفر" : "غير متوفر حالياً",
    ),
    h(
      "p",
      {},
      p.desc || "للاستفسار عن التفاصيل أو طلب الكمية، تواصل معنا على واتساب.",
    ),
    p.specs
      ? h(
          "ul",
          { class: "specs" },
          p.specs.map((s) => h("li", {}, s)),
        )
      : "",
    h(
      "div",
      { class: "pv-actions" },
      h(
        "button",
        {
          class: "btn",
          type: "button",
          ...(p.stock ? {} : { disabled: "" }),
          onclick: () => {
            addToCart(p.id);
            openCart();
          },
        },
        "أضف إلى السلة",
      ),
      h(
        "a",
        {
          class: "btn ghost",
          href: ask,
          target: "_blank",
          rel: "noopener noreferrer",
        },
        "اسأل عن المنتج على واتساب",
      ),
    ),
  );
}

function route() {
  closeLb();
  const m = /^#p(\d+)$/.exec(location.hash);
  const p = m && PRODUCTS.find((x) => x.id === Number(m[1]));
  const wasProduct = !$("#pview").hidden;
  document.querySelectorAll(".home").forEach((el) => {
    el.hidden = !!p;
  });
  $("#pview").hidden = !p;
  if (p) {
    showProduct(p);
    document.title = p.name + " - " + BASE_TITLE;
    window.scrollTo(0, 0);
  } else {
    document.title = BASE_TITLE;
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
    else if (wasProduct) window.scrollTo(0, 0);
  }
}
window.addEventListener("hashchange", route);

/* ---------- أيقونات التواصل في الفوتر ---------- */
const SVG_NS = "http://www.w3.org/2000/svg";
const ICONS = {
  facebook: {
    fill: true,
    shapes: [
      [
        "path",
        {
          d: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
        },
      ],
    ],
  },
  instagram: {
    fill: false,
    shapes: [
      ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "5.5" }],
      ["circle", { cx: "12", cy: "12", r: "4.2" }],
      [
        "circle",
        {
          cx: "17.4",
          cy: "6.6",
          r: "1.1",
          fill: "currentColor",
          stroke: "none",
        },
      ],
    ],
  },
  whatsapp: {
    fill: true,
    shapes: [
      [
        "path",
        {
          d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z",
        },
      ],
    ],
  },
  phone: {
    fill: true,
    shapes: [
      [
        "path",
        {
          d: "M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.07 21 3 13.93 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z",
        },
      ],
    ],
  },
};
function iconSvg(def) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  if (def.fill) svg.setAttribute("fill", "currentColor");
  else {
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
  }
  def.shapes.forEach(([tag, attrs]) => {
    const el = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    svg.append(el);
  });
  return svg;
}
function renderSocial() {
  const cleanPhone = String(CONFIG.phone || "").replace(/[^\d+]/g, "");
  const links = [
    ["facebook", "فيسبوك", CONFIG.facebook],
    ["instagram", "إنستجرام", CONFIG.instagram],
    [
      "whatsapp",
      "واتساب",
      /^\d{11,15}$/.test(CONFIG.whatsapp)
        ? "https://wa.me/" + CONFIG.whatsapp
        : "",
    ],
    ["phone", `اتصل بنا: ${CONFIG.phone}`, cleanPhone ? "tel:" + cleanPhone : ""],
  ].filter(([, , url]) => /^(https:\/\/|tel:)/i.test(url || ""));

  $("#social").replaceChildren(
    ...links.map(([key, label, url]) =>
      h(
        "a",
        {
          href: url,
          ...(url.startsWith("https://")
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {}),
          "aria-label": label,
          title: label,
        },
        iconSvg(ICONS[key]),
      ),
    ),
  );

  /* تعبئة بيانات التواصل وساعات العمل والتنبيه التجريبي */
  if ($("#store-hours")) $("#store-hours").textContent = CONFIG.hours;
  if ($("#store-phone-link")) {
    $("#store-phone-link").textContent = CONFIG.phone;
    $("#store-phone-link").href = "tel:" + cleanPhone;
  }
  if ($("#footer-contact")) {
    $("#footer-contact").textContent = `ساعات العمل: ${CONFIG.hours} | هاتف: ${CONFIG.phone}`;
  }
  document.querySelectorAll(".demo-note").forEach((el) => {
    el.hidden = !CONFIG.isDemo;
  });
}

function saveToExcel(payload) {
  fetch("/api/save", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }).catch(() => {});
}

renderCats();
renderProducts();
renderCart();
renderSocial();
route();
