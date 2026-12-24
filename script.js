const products=[
{id:1,cat:"plain",ar:"قهوة تركي سادة كلاسيك",en:"Classic Turkish Coffee",descAr:"تحميص متوازن بطعم القهوة التركي الأصيل.",descEn:"Balanced roast with an authentic Turkish profile.",p:{30:65,60:110,100:175,200:320}},
{id:2,cat:"plain",ar:"قهوة تركي سادة غامقة",en:"Dark Turkish Coffee",descAr:"تحميص أغمق لعشاق المذاق القوي.",descEn:"A darker roast for bold coffee lovers.",p:{30:70,60:120,100:190,200:345}},
{id:3,cat:"plain",ar:"قهوة تركي سادة بريميوم",en:"Premium Turkish Coffee",descAr:"اختيار ناعم ومميز للذوق الهادئ.",descEn:"Smooth and refined for a mellow cup.",p:{30:80,60:135,100:210,200:380}},

{id:4,cat:"mixed",ar:"قهوة تركي محوج",en:"Classic Spiced Turkish",descAr:"خلطة محوجة عطرية بنكهة شرقية.",descEn:"Aromatic spiced blend with an oriental character.",p:{30:75,60:125,100:195,200:355}},
{id:5,cat:"mixed",ar:"محوج فاخر",en:"Premium Spiced Blend",descAr:"توابل وقهوة في توازن غني ومميز.",descEn:"A rich balance of coffee and warm spices.",p:{30:85,60:145,100:220,200:395}},
{id:6,cat:"mixed",ar:"محوج زيدا الخاص",en:"ZEDA Signature Spiced",descAr:"خلطة خاصة بهوية ZEDA.",descEn:"ZEDA's signature aromatic blend.",p:{30:95,60:160,100:245,200:430}},

{id:7,cat:"flavors",ar:"قهوة بندق",en:"Hazelnut Coffee",descAr:"نكهة بندق ناعمة مع تحميص متوازن.",descEn:"Smooth hazelnut notes with balanced roast.",p:{30:80,60:135,100:210,200:380}},
{id:8,cat:"flavors",ar:"قهوة فانيليا",en:"Vanilla Coffee",descAr:"لمسة فانيليا حلوة وعطرية.",descEn:"Sweet and aromatic vanilla notes.",p:{30:80,60:135,100:210,200:380}},
{id:9,cat:"flavors",ar:"قهوة شوكولاتة",en:"Chocolate Coffee",descAr:"قهوة غنية بلمسة شوكولاتة.",descEn:"Rich coffee with a chocolate finish.",p:{30:85,60:145,100:220,200:395}},
{id:10,cat:"flavors",ar:"قهوة كراميل",en:"Caramel Coffee",descAr:"مذاق كراميل دافئ ومميز.",descEn:"Warm caramel notes with a smooth finish.",p:{30:85,60:145,100:220,200:395}},

{id:11,cat:"vip",ar:"زيدا لكبار الزوار جولد",en:"ZEDA VIP Gold",descAr:"اختيار فاخر لعشاق القهوة المميزة.",descEn:"A premium selection for refined coffee lovers.",p:{30:110,60:185,100:285,200:510}},
{id:12,cat:"vip",ar:"زيدا لكبار الزوار بلاك",en:"ZEDA VIP Black",descAr:"تحميص جريء وشخصية قوية.",descEn:"Bold roast with a powerful character.",p:{30:115,60:195,100:300,200:540}},
{id:13,cat:"vip",ar:"زيدا لكبار الزوار ريزيرف",en:"ZEDA VIP Reserve",descAr:"تجربة خاصة بإحساس فاخر.",descEn:"An exclusive roast with a luxurious feel.",p:{30:125,60:215,100:325,200:580}},

{id:14,cat:"espresso",ar:"إسبريسو كلاسيك",en:"Espresso Classic",descAr:"تحميص مركز بكريمة غنية.",descEn:"Concentrated roast with rich crema.",p:{30:90,60:155,100:240,200:430}},
{id:15,cat:"espresso",ar:"إسبريسو إنتينسو",en:"Espresso Intenso",descAr:"قوي ومكثف لعشاق الإسبريسو.",descEn:"Strong and intense for espresso lovers.",p:{30:95,60:165,100:250,200:450}},
{id:16,cat:"espresso",ar:"إسبريسو هاوس",en:"House Espresso",descAr:"خلطة متوازنة للاستخدام اليومي.",descEn:"Balanced house blend for everyday espresso.",p:{30:90,60:155,100:240,200:430}}
];

const categories=[
{id:"all",ar:"كل المنتجات",en:"All Products"},
{id:"plain",ar:"قهوة تركي سادة",en:"Plain Turkish"},
{id:"mixed",ar:"قهوة تركي محوج",en:"Spiced Turkish"},
{id:"flavors",ar:"قهوة بالنكهات",en:"Flavored Coffee"},
{id:"vip",ar:"قهوة VIP",en:"VIP Coffee"},
{id:"espresso",ar:"إسبريسو",en:"Espresso"}
];

const T={
brandName:["زيدا كوفي","ZEDA COFFEE"],
home:["الرئيسية","Home"],story:["قصتنا","Our Story"],products:["المنتجات","Products"],experience:["تجربة زيدا","ZEDA Experience"],branches:["الفروع","Locations"],contact:["تواصل معنا","Contact"],
returnPolicyLink:["سياسة الاستبدال والاسترجاع","Returns & Exchanges"],returnPolicyTitle:["سياسة الاستبدال والاسترجاع","Returns & Exchanges Policy"],policyContact:["للتواصل بخصوص الاستبدال والاسترجاع:","For returns and exchanges:"],
branchesTitle:["فروع زيدا.","ZEDA Locations."],
branchesIntro:["اختار الفرع الأقرب ليك وافتح الاتجاهات مباشرة.","Choose the nearest ZEDA branch and open directions instantly."],
branch1Name:["فرع زيدا — اكتب اسم الفرع","ZEDA Branch — Add branch name"],
branch1Address:["اكتب عنوان الفرع هنا بالتفصيل.","Add the full branch address here."],
branch2Name:["فرع زيدا — اكتب اسم الفرع","ZEDA Branch — Add branch name"],
branch2Address:["اكتب عنوان الفرع هنا بالتفصيل.","Add the full branch address here."],
branch3Name:["فرع زيدا — اكتب اسم الفرع","ZEDA Branch — Add branch name"],
branch3Address:["اكتب عنوان الفرع هنا بالتفصيل.","Add the full branch address here."],
branchHours:["يوميًا — اكتب مواعيد العمل","Daily — Add opening hours"],
directions:["الاتجاهات","Directions"],call:["اتصل","Call"],
heroTitle:["قهوة لها<br><span>شخصية.</span>","Coffee with<br><span>character.</span>"],
heroCopy:["اختار قهوتك، اختار مزاجك، وخلي كل فنجان يحكي حكاية.","Choose your coffee, choose your mood, and let every cup tell a story."],
explore:["اكتشف المنتجات","Explore Products"],discover:["اكتشف زيدا","Discover ZEDA"],more:["أكثر من مجرد قهوة","MORE THAN COFFEE"],
storyTitle:["كل حبة لها<br><em>شخصية.</em>","Every bean has<br><em>a character.</em>"],
storyText:["في زيدا بنهتم بالتفاصيل الصغيرة اللي بتفرق: الرائحة، التحميص، الطحن، وأول رشفة. هدفنا إنك تلاقي القهوة اللي تشبه مزاجك.","At ZEDA, we care about the details that matter: aroma, roast, grind and that first sip. Our goal is to help you find the coffee that matches your mood."],
storyBadge:["اختار قهوتك من عالم زيدا","Choose your coffee from ZEDA"],
stat1:["تصنيفات قهوة","coffee categories"],stat2:["أوزان مختلفة","different sizes"],stat3:["هوية زيدا","ZEDA identity"],
choose:["اختار قهوتك بمزاج.","Choose your coffee to suit your mood."],productsIntro:["مجموعة متنوعة من القهوة، مقسمة حسب ذوقك ومزاجك.","A varied coffee collection organized around your taste and mood."],
expTitle:["كل فنجان<br><span>له حكاية.</span>","Every cup<br><span>has a story.</span>"],
expText:["من أول رائحة البن لآخر رشفة، زيدا مصممة عشان تخلي لحظة القهوة مختلفة.","From the first aroma to the final sip, ZEDA is made to make your coffee moment different."],
contactUs:["تواصل معنا","Contact us"],contactTitle:["خلي القهوة<br><em>تجمعنا.</em>","Let coffee<br><em>bring us together.</em>"],
contactText:["للاستفسارات، الشراكات أو أي شيء متعلق بعالم ZEDA.","For inquiries, partnerships or anything about ZEDA."],
send:["إرسال الرسالة","Send message"],footer:["مصممة لعشاق القهوة.","Crafted for coffee people."],
cartTitle:["سلة المشتريات","Shopping Cart"],total:["الإجمالي","Total"],checkout:["إتمام الطلب","Checkout"],
checkoutTitle:["إتمام الطلب","Complete Order"],checkoutIntro:["راجع طلبك واكتب بيانات الاستلام أو التوصيل.","Review your order and add delivery or pickup details."],
orderSummary:["ملخص الطلب","Order Summary"],fullName:["الاسم بالكامل","Full Name"],phone:["رقم الموبايل","Phone"],
orderType:["طريقة الاستلام","Order Type"],delivery:["توصيل للعنوان","Delivery"],pickup:["استلام من الفرع","Pickup"],
address:["العنوان","Address"],branch:["الفرع","Branch"],notes:["ملاحظات","Notes"],
sendOrder:["إرسال الطلب إلى المتجر","Send Order to Store"],secureNote:["سيتم إرسال تفاصيل طلبك إلى البريد الإلكتروني الخاص بالمتجر.","Your order details will be emailed to the store."],
loginTitle:["تسجيل الدخول","Sign In"],loginIntro:["احفظ بياناتك لتسهيل طلباتك القادمة.","Save your details for faster future orders."],
email:["البريد الإلكتروني","Email"],loginAction:["حفظ البيانات والمتابعة","Save & Continue"],
loginNote:["لن تحتاج إلى إنشاء كلمة مرور في هذه النسخة؛ بياناتك تُحفظ محليًا على جهازك.","No password is required in this version; your details are stored locally on your device."],
emailRequired:["البريد الإلكتروني (إجباري)","Email (required)"],paymentMethod:["طريقة الدفع","Payment method"],cashOnDelivery:["الدفع عند الاستلام","Cash on delivery"],
ownerAccess:["دخول المالك","Owner access"],ownerLoginTitle:["دخول المالك","Owner Login"],ownerLoginDesc:["أدخل رمز الدخول لعرض الطلبات.","Enter your access PIN to view orders."],ownerPin:["رمز الدخول","Access PIN"],ownerLoginAction:["دخول لوحة التحكم","Open Dashboard"],dashboardTitle:["لوحة تحكم المالك","Owner Dashboard"],dashboardSubtitle:["متابعة وإدارة طلبات العملاء","Track and manage customer orders"],ownerLogout:["تسجيل الخروج","Log out"],ordersTotal:["كل الطلبات","All orders"],ordersNew:["طلبات جديدة","New orders"],ordersRevenue:["إجمالي المبيعات","Total sales"],allStatuses:["كل الحالات","All statuses"],statusNew:["جديد","New"],statusPreparing:["قيد التجهيز","Preparing"],statusShipped:["تم الشحن","Shipped"],statusDelivered:["تم التسليم","Delivered"],statusCancelled:["ملغي","Cancelled"],exportOrders:["تصدير الطلبات","Export orders"],ownerStorageNote:["تنبيه: الطلبات في هذه النسخة محفوظة على نفس المتصفح والجهاز فقط. يلزم ربط قاعدة بيانات سحابية لاستقبال طلبات جميع العملاء على أجهزة مختلفة.","Note: This version stores orders only in this browser and on this device. A cloud database is required to receive orders from customers on different devices."],
ownerWrongPin:["رمز الدخول غير صحيح.","Incorrect access PIN."],noOrders:["لا توجد طلبات حتى الآن.","No orders yet."],orderDetails:["تفاصيل الطلب","Order details"],customer:["العميل","Customer"],orderDate:["تاريخ الطلب","Order date"],deliveryMethod:["الاستلام","Fulfilment"],deliveryAddress:["عنوان التوصيل","Delivery address"],pickupBranch:["فرع الاستلام","Pickup branch"],customerNotes:["ملاحظات العميل","Customer notes"],items:["المنتجات","Items"],subtotal:["الإجمالي","Total"],invoice:["الفاتورة","Invoice"],updateStatus:["تحديث الحالة","Update status"],printInvoice:["طباعة الفاتورة","Print invoice"],newOrderAlert:["وصلك طلب جديد رقم","New order received"],orderSaved:["تم تسجيل الطلب بنجاح","Order saved successfully"],statusUpdated:["تم تحديث حالة الطلب","Order status updated"],emailLabel:["البريد الإلكتروني","Email"],paymentLabel:["طريقة الدفع","Payment"],orderNumber:["رقم الأوردر","Order number"],orderTypeDelivery:["توصيل","Delivery"],orderTypePickup:["استلام من الفرع","Branch pickup"],

scrollLabel:["مرّر للأسفل","SCROLL"],
storySectionLabel:["01 — قصتنا","01 — OUR STORY"],
collectionSectionLabel:["02 — المجموعة","02 — COLLECTION"],
locationsSectionLabel:["03 — الفروع","03 — LOCATIONS"],
contactSectionLabel:["04 — تواصل معنا","04 — CONTACT"],
roastWords:["قهوة • تحميص • تحضير • استمتع","COFFEE • ROAST • BREW • REPEAT"],
experienceEyebrow:["تجربة زيدا","THE ZEDA EXPERIENCE"],
searchPlaceholder:["ابحث عن منتج...","Search for a product..."],
yourName:["اسمك بالكامل","Your full name"],
phonePlaceholder:["01xxxxxxxxx","01xxxxxxxxx"],
addressPlaceholder:["المنطقة، الشارع، رقم المبنى","Area, street, building number"],
notesPlaceholder:["أي ملاحظات على الطلب...","Any notes about your order..."],
closeLabel:["إغلاق","Close"],
weightLabel:["الوزن","Weight"],
quantityLabel:["الكمية","Qty"],
totalLabel:["الإجمالي","Total"],
invoiceLabel:["الفاتورة","Invoice"],
orderLabel:["الطلب","Order"],
dateLabel:["التاريخ","Date"],
customerLabel:["العميل","Customer"],
phoneLabel:["الهاتف","Phone"],
emailLabel:["البريد الإلكتروني","Email"],
addressLabel:["العنوان","Address"],
paymentLabel:["الدفع","Payment"],
itemsLabel:["المنتجات","Items"],
notesLabel:["ملاحظات","Notes"],
newOrderMessage:["طلب جديد","NEW ORDER"],
welcome:["أهلًا بك في زيدا","WELCOME TO ZEDA"],
privateArea:["زيدا كوفي — منطقة خاصة","ZEDA COFFEE — PRIVATE"],
deliveryLabel:["عنوان التوصيل","Delivery address"],
pickupLabel:["فرع الاستلام","Pickup branch"],
notAvailable:["غير متاح","N/A"],
noneLabel:["لا يوجد","None"],
egp:["جنيه","EGP"],
grams:["جم","g"]

};

let lang=localStorage.getItem("zedaLang")||"ar";
let cart=JSON.parse(localStorage.getItem("zedaCart")||"[]");
let activeCategory="all";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const text=(a,b)=>lang==="ar"?a:b;
const currency = value => `${Number(value||0).toLocaleString(lang==="ar"?"ar-EG":"en-US")} ${T.egp[lang==="ar"?0:1]}`;
const weightText = value => `${value} ${T.grams[lang==="ar"?0:1]}`;

function renderCategories(){
  $("#categoryTabs").innerHTML=categories.map(c=>`
    <button class="category-tab ${activeCategory===c.id?"active":""}" data-cat="${c.id}">
      ${text(c.ar,c.en)}
    </button>`).join("");
}

function renderProducts(){
  const list=activeCategory==="all"?products:products.filter(p=>p.cat===activeCategory);
  $("#productGrid").innerHTML=list.map(x=>`
    <article class="product-card reveal visible" data-id="${x.id}">
      <div class="product-image"><div class="bean"></div></div>
      <div class="product-info">
        <div class="product-top">
          <div><h3>${text(x.ar,x.en)}</h3><p>${text(x.descAr,x.descEn)}</p></div>
          <div class="price" id="price${x.id}">${currency(x.p[30])}</div>
        </div>
        <div class="weights">
          ${[30,60,100,200].map((w,i)=>`<button class="weight ${i===0?"active":""}" data-weight="${w}">${weightText(w)}</button>`).join("")}
        </div>
        <button class="add" data-add="${x.id}">${text("أضف للسلة","ADD TO CART")}</button>
      </div>
    </article>`).join("");
}

function applyLang(){
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  document.body.classList.toggle("en",lang==="en");
  $("#langBtn").textContent=lang==="ar"?"EN":"AR";
  $$("[data-i18n]").forEach(e=>{const v=T[e.dataset.i18n];if(v)e.innerHTML=v[lang==="ar"?0:1]});
  $$("[data-ar][data-en]").forEach(e=>{
    const value=e.dataset[lang==="ar"?"ar":"en"];
    if(e.matches("input,textarea")) e.placeholder=value;
    if(e.dataset.textAr && e.dataset.textEn) e.textContent=e.dataset[lang==="ar"?"textAr":"textEn"];
    if(e.hasAttribute("aria-label")) e.setAttribute("aria-label",value);
    if(e.hasAttribute("title")) e.title=value;
  });
  renderCategories();renderProducts();renderCart();updateOwnerBadge();if(ownerUnlocked)renderOwnerDashboard();
}

function save(){localStorage.setItem("zedaCart",JSON.stringify(cart))}
function renderCart(){
  $("#cartCount").textContent=cart.reduce((n,x)=>n+x.qty,0);
  if(!cart.length){
    $("#cartItems").innerHTML=`<div class="empty">${text("السلة فارغة ☕","Your cart is empty ☕")}</div>`;
    $("#cartTotal").textContent=currency(0);return;
  }
  $("#cartItems").innerHTML=cart.map((x,i)=>`
    <div class="cart-item">
      <div class="thumb">☕</div>
      <div>
        <h4>${text(x.ar,x.en)} — ${weightText(x.w)}</h4><p>${currency(x.price)}</p>
        <div class="qty"><button data-minus="${i}">−</button><span>${x.qty}</span><button data-plus="${i}">+</button></div>
      </div>
      <button class="remove" data-remove="${i}">×</button>
    </div>`).join("");
  $("#cartTotal").textContent=cart.reduce((n,x)=>n+x.price*x.qty,0).toLocaleString()+" "+T.egp[lang==="ar"?0:1];
}

function toast(m){$("#toast").textContent=m;$("#toast").classList.add("show");setTimeout(()=>$("#toast").classList.remove("show"),2200)}

document.addEventListener("click",e=>{
  const tab=e.target.closest("[data-cat]");
  if(tab){activeCategory=tab.dataset.cat;renderCategories();renderProducts();document.getElementById("products").scrollIntoView({behavior:"smooth",block:"start"});return}

  const w=e.target.closest(".weight");
  if(w){
    const card=w.closest(".product-card"),x=products.find(a=>a.id==card.dataset.id);
    card.querySelectorAll(".weight").forEach(a=>a.classList.remove("active"));
    w.classList.add("active");$("#price"+x.id).textContent=x.p[w.dataset.weight]+" "+T.egp[lang==="ar"?0:1];
  }

  const add=e.target.closest("[data-add]");
  if(add){
    const card=add.closest(".product-card"),x=products.find(a=>a.id==add.dataset.add);
    const w=+card.querySelector(".weight.active").dataset.weight,price=x.p[w];
    const old=cart.find(a=>a.id===x.id&&a.w===w);
    old?old.qty++:cart.push({id:x.id,w,price,qty:1,ar:x.ar,en:x.en});
    save();renderCart();toast(text("تمت إضافة المنتج للسلة ✓","Added to cart ✓"));
  }

  if(e.target.matches("[data-plus]")){cart[e.target.dataset.plus].qty++;save();renderCart()}
  if(e.target.matches("[data-minus]")){let i=+e.target.dataset.minus;cart[i].qty--;if(cart[i].qty<1)cart.splice(i,1);save();renderCart()}
  if(e.target.matches("[data-remove]")){cart.splice(+e.target.dataset.remove,1);save();renderCart()}
});

$("#langBtn").onclick=()=>{lang=lang==="ar"?"en":"ar";localStorage.setItem("zedaLang",lang);applyLang()};
$("#menuBtn").onclick=()=>$("#nav").classList.toggle("open");
$$(".nav a").forEach(a=>a.onclick=()=>$("#nav").classList.remove("open"));

$("#cartBtn").onclick=()=>{$("#cartDrawer").classList.add("open");$("#backdrop").classList.add("show")};
function closeCart(){$("#cartDrawer").classList.remove("open");$("#backdrop").classList.remove("show")}
$("#closeCart").onclick=closeCart;$("#backdrop").onclick=closeCart;

$("#searchBtn").onclick=()=>{$("#searchPanel").classList.add("open");$("#searchInput").focus()};
$("#closeSearch").onclick=()=>$("#searchPanel").classList.remove("open");
$("#searchInput").oninput=e=>{
  const q=e.target.value.toLowerCase().trim();
  const f=products.filter(x=>(x.ar+x.en+x.descAr+x.descEn).toLowerCase().includes(q));
  $("#searchResults").innerHTML=q?f.map(x=>`<div class="search-result"><span>${text(x.ar,x.en)}</span><strong>${currency(x.p[30])}+</strong></div>`).join(""):"";
};

function openModal(id){const m=$(id);m.classList.add("open");m.setAttribute("aria-hidden","false")}
function closeModal(id){const m=$(id);m.classList.remove("open");m.setAttribute("aria-hidden","true")}
function renderCheckout(){
  $("#checkoutItems").innerHTML=cart.map(x=>`<div class="checkout-item"><span>${text(x.ar,x.en)} <b>× ${x.qty}</b></span><strong>${currency(x.price*x.qty)}</strong></div>`).join("");
  $("#checkoutTotal").textContent=cart.reduce((n,x)=>n+x.price*x.qty,0).toLocaleString()+" "+T.egp[lang==="ar"?0:1];
}
$("#checkout").onclick=()=>{
  if(!cart.length)return toast(text("السلة فارغة","Your cart is empty"));
  renderCheckout();
  const user=JSON.parse(localStorage.getItem("zedaUser")||"null");
  if(user){$("#orderName").value=user.name||"";$("#orderPhone").value=user.phone||""}
  closeCart();openModal("#checkoutModal");
};
$("#closeCheckout").onclick=()=>closeModal("#checkoutModal");
$("#closeLogin").onclick=()=>closeModal("#loginModal");
$("#loginBtn").onclick=()=>{
  const user=JSON.parse(localStorage.getItem("zedaUser")||"null");
  if(user){$("#loginName").value=user.name||"";$("#loginEmail").value=user.email||"";$("#loginPhone").value=user.phone||""}
  openModal("#loginModal");
};
$$(".modal-overlay").forEach(m=>m.addEventListener("click",e=>{if(e.target===m)closeModal("#"+m.id)}));
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"){closeModal("#checkoutModal");closeModal("#loginModal")}
});
$("#orderType").onchange=e=>{
  const pickup=e.target.value==="pickup";
  $("#addressField").classList.toggle("hidden-field",pickup);
  $("#branchField").classList.toggle("hidden-field",!pickup);
  $("#orderAddress").required=!pickup;
};
$("#loginForm").onsubmit=e=>{
  e.preventDefault();
  const user={name:$("#loginName").value.trim(),email:$("#loginEmail").value.trim(),phone:$("#loginPhone").value.trim()};
  localStorage.setItem("zedaUser",JSON.stringify(user));
  $("#orderName").value=user.name;$("#orderPhone").value=user.phone;
  closeModal("#loginModal");toast(text("تم حفظ بياناتك ✓","Your details were saved ✓"));
};
// Save customer orders to Supabase
const SUPABASE_URL = "https://hghsximzjbkjpsazprzj.supabase.co";
const SUPABASE_KEY = "sb_publishable_yEClpjVIWwolCvbVXtjs-Q_nKpULX6S";

async function saveOrderToSupabase(order) {
  const payload = {
    order_number: order.orderNo,
    invoice_number: order.invoiceNo,
    customer_name: order.customer.name,
    customer_phone: order.customer.phone,
    customer_email: order.customer.email || null,
    customer_address: order.fulfilment === "delivery" ? order.address : null,
    fulfilment: order.fulfilment,
    pickup_branch: order.fulfilment === "pickup" ? order.branch : null,
    items: order.items.map(i => ({
      name: i.name,
      weight: i.weight,
      quantity: i.qty,
      unit_price: i.unitPrice,
      line_total: i.lineTotal
    })),
    subtotal: order.total,
    shipping_fee: 0,
    total: order.total,
    payment_method: order.payment,
    customer_notes: order.notes || null,
    status: order.status,
    created_at: order.createdAt
  };

  const response = await fetch(`${SUPABASE_URL}/rest/v1/orders`, {
    method: "POST",
    headers: {
      "apikey": SUPABASE_KEY,
      "Content-Type": "application/json",
"Prefer": "return=minimal"    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error);
  }

return true;}
$("#checkoutForm").onsubmit=async e=>{
  e.preventDefault();
  if(!cart.length)return toast(text("السلة فارغة","Your cart is empty"));
  const submitButton=$("#checkoutForm").querySelector('button[type="submit"]');
  const originalLabel=submitButton.textContent;
  submitButton.disabled=true;
  submitButton.textContent=text("جارٍ إرسال الطلب...","Sending order...");
  try{
    const {order,msg}=createOrderFromCheckout();
await saveOrderToSupabase(order);
sendOrderEmail(order,msg).catch(error => console.error("Email error:",error));    closeModal("#checkoutModal");
    cart=[];save();renderCart();
    toast(`${text("تم إرسال طلبك بنجاح إلى المتجر","Your order was emailed to the store")} — ${order.orderNo}`);
  }catch(error){
    console.error("ZEDA order email error:",error);
    toast(text("تعذر إرسال الطلب بالبريد. تأكدي من اتصال الإنترنت وإعداد البريد ثم حاولي مرة أخرى.","The order email could not be sent. Check the internet connection and email setup, then try again."));
  }finally{
    submitButton.disabled=false;
    submitButton.textContent=originalLabel;
  }
};

// Owner dashboard — Supabase Auth + database
let ownerUnlocked = false;
let ownerAccessToken = null;
let ownerOrders = [];

const getOrders = () => ownerOrders;
const saveOrders = rows => { ownerOrders = rows; };

const safe = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const money = value => currency(value);

const statusText = status => {
  const key = ({new:"statusNew",preparing:"statusPreparing",shipped:"statusShipped",delivered:"statusDelivered",cancelled:"statusCancelled"})[status] || "statusNew";
  return T[key][lang==="ar"?0:1];
};

function mapSupabaseOrder(row) {
  return {
    id: row.id,
    orderNo: row.order_number,
    invoiceNo: row.invoice_number,
    customer: {
      name: row.customer_name,
      phone: row.customer_phone,
      email: row.customer_email
    },
    address: row.customer_address,
    branch: row.pickup_branch,
    fulfilment: row.fulfilment,
    fulfilmentLabel: row.fulfilment === "pickup" ? text("استلام من الفرع","Pickup") : text("توصيل","Delivery"),
    payment: row.payment_method,
    paymentLabel: row.payment_method || "—",
    notes: row.customer_notes,
    items: (row.items || []).map(i => ({
      name: i.name,
      weight: i.weight,
      qty: i.quantity,
      unitPrice: i.unit_price,
      lineTotal: i.line_total
    })),
    total: row.total,
    status: row.status || "new",
    createdAt: row.created_at,
    seen: true
  };
}

async function loadOwnerOrders() {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/orders?select=*&order=created_at.desc`, {
    headers: {
      "apikey": SUPABASE_KEY,
      "Authorization": `Bearer ${ownerAccessToken}`
    }
  });

  if (!response.ok) {
    throw new Error(await response.text());
  }

  const rows = await response.json();
  saveOrders(rows.map(mapSupabaseOrder));
}

function updateOwnerBadge() {
  const count = getOrders().filter(o => o.status === "new").length;
  const badge = $("#ownerUnread");
  if (badge) badge.textContent = count;
}

function showOwnerModal() {
  openModal("#ownerModal");
  $("#ownerLoginView").classList.remove("hidden-field");
  $("#ownerDashboardView").classList.add("hidden-field");
  $("#ownerEmailInput").value = "";
  $("#ownerPasswordInput").value = "";
  $("#ownerLoginError").textContent = "";
  ownerUnlocked = false;
  ownerAccessToken = null;
  saveOrders([]);
  updateOwnerBadge();
}

$("#ownerEntry").onclick = showOwnerModal;
$("#closeOwner").onclick = () => closeModal("#ownerModal");

$("#ownerLoginForm").onsubmit = async e => {
  e.preventDefault();

  const email = $("#ownerEmailInput").value.trim();
  const password = $("#ownerPasswordInput").value;
  const errorBox = $("#ownerLoginError");
  const submitButton = $("#ownerLoginForm").querySelector('button[type="submit"]');

  errorBox.textContent = "";
  submitButton.disabled = true;
  submitButton.textContent = text("جارٍ تسجيل الدخول...","Signing in...");

  try {
    const loginResponse = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: {
        "apikey": SUPABASE_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const loginData = await loginResponse.json();

    if (!loginResponse.ok) {
      throw new Error(loginData.msg || loginData.message || loginData.error_description || "Login failed");
    }

    ownerAccessToken = loginData.access_token;
    await loadOwnerOrders();

    ownerUnlocked = true;
    $("#ownerLoginView").classList.add("hidden-field");
    $("#ownerDashboardView").classList.remove("hidden-field");

    updateOwnerBadge();
    renderOwnerDashboard();

    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  } catch (error) {
    console.error("Owner login error:", error);
    ownerAccessToken = null;
    ownerUnlocked = false;
    saveOrders([]);
    errorBox.textContent = text("تعذر تسجيل الدخول أو تحميل الطلبات. تأكدي من بيانات الدخول وصلاحيات المالك.","Login or order loading failed. Check your credentials and owner permissions.");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = T.ownerLoginAction[lang==="ar"?0:1];
  }
};

$("#ownerLogout").onclick = () => {
  ownerUnlocked = false;
  ownerAccessToken = null;
  saveOrders([]);
  updateOwnerBadge();
  $("#ownerDashboardView").classList.add("hidden-field");
  $("#ownerLoginView").classList.remove("hidden-field");
  $("#ownerEmailInput").value = "";
  $("#ownerPasswordInput").value = "";
};

function renderOwnerDashboard() {
  if (!ownerUnlocked) return;

  const rows = getOrders().sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
  const total = rows.reduce((n,o) => n + Number(o.total || 0), 0);

  $("#ownerTotalCount").textContent = rows.length;
  $("#ownerNewCount").textContent = rows.filter(o => o.status === "new").length;
  $("#ownerRevenue").textContent = money(total);

  const query = ($("#ownerSearch").value || "").toLowerCase().trim();
  const filter = $("#ownerStatusFilter").value;

  const filtered = rows.filter(o =>
    (filter === "all" || o.status === filter) &&
    [o.orderNo,o.invoiceNo,o.customer?.name,o.customer?.phone,o.customer?.email].join(" ").toLowerCase().includes(query)
  );

  $("#ownerOrdersList").innerHTML = filtered.length ? filtered.map(o => `
    <article class="owner-order">
      <div class="owner-order-top">
        <div><strong>${safe(o.orderNo)}</strong><small>${safe(new Date(o.createdAt).toLocaleString(lang==="ar"?"ar-EG":"en-US"))}</small></div>
        <span class="owner-status status-${safe(o.status)}">${safe(statusText(o.status))}</span>
      </div>
      <div class="owner-order-summary"><b>${safe(o.customer.name)}</b><span>${safe(o.customer.phone)}</span><strong>${money(o.total)}</strong></div>
      <div class="owner-order-meta"><span>${safe(T.invoice[lang==="ar"?0:1])}: ${safe(o.invoiceNo)}</span><span>${o.items.length} ${safe(T.items[lang==="ar"?0:1])}</span></div>
      <div class="owner-order-controls">
        <select data-order-status="${safe(o.orderNo)}" aria-label="${safe(T.updateStatus[lang==="ar"?0:1])}">
          ${["new","preparing","shipped","delivered","cancelled"].map(s => `<option value="${s}" ${o.status===s?"selected":""}>${safe(statusText(s))}</option>`).join("")}
        </select>
        <button class="owner-action" data-order-detail="${safe(o.orderNo)}">${safe(T.orderDetails[lang==="ar"?0:1])}</button>
        <button class="owner-action" data-order-print="${safe(o.orderNo)}">${safe(T.printInvoice[lang==="ar"?0:1])}</button>
      </div>
      <div class="owner-order-detail hidden-field" id="detail-${safe(o.orderNo)}">
        <p><b>${safe(T.customer[lang==="ar"?0:1])}:</b> ${safe(o.customer.name)} — ${safe(o.customer.phone)}</p>
        <p><b>${safe(T.emailLabel[lang==="ar"?0:1])}:</b> ${safe(o.customer.email||"—")}</p>
        <p><b>${safe(T.orderDate[lang==="ar"?0:1])}:</b> ${safe(new Date(o.createdAt).toLocaleString(lang==="ar"?"ar-EG":"en-US"))}</p>
        <p><b>${safe(T.deliveryMethod[lang==="ar"?0:1])}:</b> ${safe(o.fulfilmentLabel)}</p>
        <p><b>${safe(o.fulfilmentLabel)}:</b> ${safe(o.address||o.branch||"—")}</p>
        <p><b>${safe(T.paymentLabel[lang==="ar"?0:1])}:</b> ${safe(o.paymentLabel)}</p>
        <p><b>${safe(T.customerNotes[lang==="ar"?0:1])}:</b> ${safe(o.notes||"—")}</p>
        <p><b>${safe(T.items[lang==="ar"?0:1])}:</b></p>
        <ul>${o.items.map(i => `<li>${safe(i.name)} — ${weightText(i.weight)} × ${i.qty} = ${money(i.lineTotal)}</li>`).join("")}</ul>
        <p class="owner-detail-total"><b>${safe(T.subtotal[lang==="ar"?0:1])}: ${money(o.total)}</b></p>
      </div>
    </article>
  `).join("") : `<div class="owner-empty">${safe(T.noOrders[lang==="ar"?0:1])}</div>`;
}

$("#ownerSearch").oninput = renderOwnerDashboard;
$("#ownerStatusFilter").onchange = renderOwnerDashboard;

$("#ownerOrdersList").addEventListener("change", async e => {
  const orderNo = e.target.dataset.orderStatus;
  if (!orderNo) return;

  const order = getOrders().find(o => o.orderNo === orderNo);
  if (!order) return;

  const newStatus = e.target.value;
  e.target.disabled = true;

  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/orders?order_number=eq.${encodeURIComponent(orderNo)}`,
      {
        method: "PATCH",
        headers: {
          "apikey": SUPABASE_KEY,
          "Authorization": `Bearer ${ownerAccessToken}`,
          "Content-Type": "application/json",
          "Prefer": "return=minimal"
        },
        body: JSON.stringify({ status: newStatus })
      }
    );

    if (!response.ok) throw new Error(await response.text());

    order.status = newStatus;
    if (newStatus === "shipped" || newStatus === "delivered") {
  const customerEmail = order.customer?.email;
  const customerName = order.customer?.name || "عميل زيدا";
  const message = newStatus === "shipped"
    ? `أهلًا ${customerName} ❤️ طلبك رقم ${orderNo} تم شحنه، وهيوصلك قريب. شكرًا لثقتك في ZEDA COFFEE ☕`
    : `أهلًا ${customerName} ❤️ تم تسليم طلبك رقم ${orderNo} بنجاح. نتمنى تجربتك مع زيدا تكون عجبتك ☕`;

  console.log("ZEDA customer notification prepared:", {
    email: customerEmail,
    message
  });
}
    saveOrders(getOrders());
    renderOwnerDashboard();
    updateOwnerBadge();
    toast(T.statusUpdated[lang==="ar"?0:1]);
    if (["shipped", "delivered"].includes(newStatus)) {
  try {
    const notificationResponse = await fetch(
      `${SUPABASE_URL}/functions/v1/send-order-update`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "apikey": SUPABASE_KEY,
          "Authorization": `Bearer ${ownerAccessToken}`
        },
        body: JSON.stringify({
          orderNumber: orderNo,
          status: newStatus
        })
      }
    );

    const notificationResult = await notificationResponse.json();

    if (!notificationResponse.ok) {
      console.error("ZEDA email notification error:", notificationResult);
    } else {
      console.log("ZEDA test email sent successfully:", notificationResult);
    }
  } catch (emailError) {
    console.error("ZEDA email notification failed:", emailError);
  }
}
  } catch (error) {
    console.error("Order status update error:", error);
    toast(text("تعذر تحديث حالة الطلب. حاولي مرة أخرى.","Could not update order status. Please try again."));
    renderOwnerDashboard();
  }
});

$("#ownerOrdersList").addEventListener("click", e => {
  const detail = e.target.closest("[data-order-detail]")?.dataset.orderDetail;
  if (detail) {
    $("#detail-" + CSS.escape(detail)).classList.toggle("hidden-field");
    return;
  }

  const print = e.target.closest("[data-order-print]")?.dataset.orderPrint;
  if (print) {
    const order = getOrders().find(x => x.orderNo === print);
    if (order) printOrder(order);
  }
});
function printOrder(o){
  const w=window.open("","_blank");if(!w)return;
  const lines=o.items.map(i=>`<tr><td>${safe(i.name)}</td><td>${weightText(i.weight)}</td><td>${i.qty}</td><td>${money(i.lineTotal)}</td></tr>`).join("");
  w.document.write(`<!doctype html><html lang="${lang}" dir="${lang==="ar"?"rtl":"ltr"}"><meta charset="utf-8"><title>${safe(o.invoiceNo)}</title><style>body{font-family:Arial;padding:30px;color:#222}h1{color:#e8751b}table{width:100%;border-collapse:collapse;margin:24px 0}td,th{border:1px solid #ddd;padding:10px;text-align:right}</style><h1>ZEDA COFFEE</h1><h2>${safe(T.invoice[lang==="ar"?0:1])}: ${safe(o.invoiceNo)}</h2><p>${safe(T.orderNumber[lang==="ar"?0:1])}: ${safe(o.orderNo)}</p><p>${safe(o.customer.name)} — ${safe(o.customer.phone)}</p><p>${safe(o.address||o.branch||"")}</p><table><tr><th>${safe(T.items[lang==="ar"?0:1])}</th><th>${safe(T.weightLabel[lang==="ar"?0:1])}</th><th>${safe(T.quantityLabel[lang==="ar"?0:1])}</th><th>${safe(T.totalLabel[lang==="ar"?0:1])}</th></tr>${lines}</table><h3>${money(o.total)}</h3><script>window.onload=()=>window.print()<\/script></html>`);
  w.document.close();
}
$("#ownerExport").onclick=()=>{
  const rows=getOrders();const csv=[[T.orderLabel[lang==="ar"?0:1],T.invoiceLabel[lang==="ar"?0:1],T.dateLabel[lang==="ar"?0:1],T.customerLabel[lang==="ar"?0:1],T.phoneLabel[lang==="ar"?0:1],T.emailLabel[lang==="ar"?0:1],T.addressLabel[lang==="ar"?0:1],T.paymentLabel[lang==="ar"?0:1],T.allStatuses[lang==="ar"?0:1],T.totalLabel[lang==="ar"?0:1]],
    ...rows.map(o=>[o.orderNo,o.invoiceNo,o.createdAt,o.customer.name,o.customer.phone,o.customer.email,o.address||o.branch,o.paymentLabel,o.status,o.total])];
  const content="\\uFEFF"+csv.map(r=>r.map(v=>`"${String(v??"").replace(/"/g,'""')}"`).join(",")).join("\\n");
  const blob=new Blob([content],{type:"text/csv;charset=utf-8;"}),url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download="zeda-orders.csv";a.click();URL.revokeObjectURL(url);
};
// Send every completed checkout to the ZEDA COFFEE owner email.
const ZEDA_ORDER_EMAIL = "zedacoffee67@gmail.com";
async function sendOrderEmail(order, detailsText){
  const payload={
    _subject:`ZEDA COFFEE | New order ${order.orderNo} | Invoice ${order.invoiceNo}`,
    _template:"table",
    _replyto:order.customer.email || "",
    store_email:ZEDA_ORDER_EMAIL,
    order_number:order.orderNo,
    invoice_number:order.invoiceNo,
    order_date:new Date(order.createdAt).toLocaleString("ar-EG"),
    customer_name:order.customer.name,
    customer_phone:order.customer.phone,
    customer_email:order.customer.email || "Not provided",
    fulfilment:order.fulfilmentLabel,
    delivery_address:order.address || "—",
    pickup_branch:order.branch || "—",
    payment_method:order.paymentLabel,
    products:order.items.map(i=>`${i.name} - ${weightText(i.weight)} × ${i.qty} = ${currency(i.lineTotal)}`).join("\\n"),
    total:currency(order.total),
    notes:order.notes || "—",
    full_order_details:detailsText
  };
  const response=await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(ZEDA_ORDER_EMAIL)}`,{
    method:"POST",
    headers:{"Content-Type":"application/json","Accept":"application/json"},
    body:JSON.stringify(payload)
  });
  if(!response.ok) throw new Error(`Email service returned ${response.status}`);
  const result=await response.json();
  if(!result.success) throw new Error(result.message || "Email service rejected the order");
  return result;
}

function createOrderFromCheckout(){
  const type=$("#orderType").value, isDelivery=type==="delivery";
  const customer={name:$("#orderName").value.trim(),phone:$("#orderPhone").value.trim(),email:$("#orderEmail").value.trim()};
  const total=cart.reduce((n,x)=>n+x.price*x.qty,0), orderNo=makeOrderNumber();
  const order={
    orderNo,invoiceNo:`INV-${orderNo.replace("ZEDA-","")}`,createdAt:new Date().toISOString(),
    customer,fulfilment:type,fulfilmentLabel:T[isDelivery?"orderTypeDelivery":"orderTypePickup"][lang==="ar"?0:1],
    address:isDelivery?$("#orderAddress").value.trim():"",branch:isDelivery?"":$("#orderBranch").value,
    payment:"cash",paymentLabel:T.cashOnDelivery[lang==="ar"?0:1],notes:$("#orderNotes").value.trim(),
    items:cart.map(x=>({name:lang==="ar"?x.ar:x.en,weight:x.w,qty:x.qty,unitPrice:x.price,lineTotal:x.price*x.qty})),
    total,status:"new",seen:false
  };
  const rows=getOrders();rows.push(order);saveOrders(rows);updateOwnerBadge();
  if("Notification" in window && Notification.permission==="granted"){
    new Notification("ZEDA COFFEE",{body:`${T.newOrderAlert[lang==="ar"?0:1]} ${orderNo}`});
  }
  const ar=lang==="ar";
  const lines=order.items.map(i=>`• ${i.name} - ${weightText(i.weight)} × ${i.qty} = ${currency(i.lineTotal)}`).join("\\n");
  const msg=`ZEDA COFFEE — ${text("طلب جديد","NEW ORDER")}\\n${text("رقم الطلب","Order")}: ${order.orderNo}\\n${text("رقم الفاتورة","Invoice")}: ${order.invoiceNo}\\n${text("التاريخ","Date")}: ${new Date(order.createdAt).toLocaleString(ar?"ar-EG":"en-US")}\\n\\n${text("العميل","Customer")}: ${customer.name}\\n${text("الهاتف","Phone")}: ${customer.phone}\\n${text("البريد الإلكتروني","Email")}: ${customer.email||(ar?"غير متاح":"N/A")}\\n${isDelivery?text("عنوان التوصيل","Delivery address")+": "+order.address:text("فرع الاستلام","Pickup branch")+": "+order.branch}\\n${text("طريقة الدفع","Payment")}: ${order.paymentLabel}\\n\\n${text("المنتجات","Items")}:\\n${lines}\\n\\n${text("الإجمالي","Total")}: ${currency(total)}\\n${text("ملاحظات","Notes")}: ${order.notes||(ar?"لا يوجد":"None")}`;
  return {order,msg};
}


const storePolicies = {
  privacy: {
    ar: ["سياسة الخصوصية", `
      <h3>المعلومات التي نجمعها</h3>
      <p>قد نجمع الاسم ورقم الهاتف والبريد الإلكتروني وعنوان التوصيل وتفاصيل الطلب التي تدخلها عند استخدام الموقع أو إتمام الشراء.</p>
      <h3>كيف نستخدم معلوماتك</h3>
      <p>نستخدم البيانات لتأكيد الطلبات وتجهيزها وتوصيلها، والرد على الاستفسارات، وتحسين تجربة التسوق. ولا نبيع بياناتك الشخصية للغير.</p>
      <h3>مشاركة البيانات</h3>
      <p>قد نشارك الحد الأدنى اللازم من بيانات الطلب مع مقدمي خدمات التوصيل أو الخدمات التقنية لإتمام طلبك، أو عندما يلزم ذلك قانونًا.</p>
      <h3>حفظ البيانات وأمانها</h3>
      <p>نتخذ إجراءات معقولة لحماية البيانات. وقد تُحفظ بعض بيانات هذا الإصدار التجريبي محليًا في متصفح جهازك، كما أن إرسال الطلب يتم عبر واتساب؛ لذلك تخضع البيانات المرسلة أيضًا لسياسات الخدمة المستخدمة.</p>
      <h3>حقوقك والتواصل</h3>
      <p>يمكنك طلب الاطلاع على بياناتك أو تصحيحها أو حذفها، حيثما ينطبق ذلك. للتواصل بشأن الخصوصية استخدم وسائل التواصل الموضحة في الموقع.</p>
      <p>قد نحدّث هذه السياسة من وقت لآخر، ويُعمل بالتحديث عند نشره على الموقع.</p>`],
    en: ["Privacy Policy", `
      <h3>Information We Collect</h3>
      <p>We may collect your name, phone number, email address, delivery address, and order details that you provide when using the website or placing an order.</p>
      <h3>How We Use Your Information</h3>
      <p>We use this information to confirm, prepare and deliver orders, respond to enquiries, and improve the shopping experience. We do not sell your personal information.</p>
      <h3>Sharing Information</h3>
      <p>We may share the minimum information necessary with delivery providers or technical service providers to fulfil your order, or when required by law.</p>
      <h3>Data Storage and Security</h3>
      <p>We take reasonable steps to protect information. Some data in this demo version may be stored locally in your browser. Order details are transmitted by email using a third-party form delivery service, which is subject to its own privacy policy.</p>
      <h3>Your Choices and Contact</h3>
      <p>You may request access to, correction of, or deletion of your information where applicable. For privacy enquiries, contact us through the channels shown on this website.</p>
      <p>We may update this policy from time to time. Changes take effect when published on the website.</p>`]
  },
  shipping: {
    ar: ["سياسة الشحن والاسترجاع", `
      <h3>تجهيز الطلبات</h3>
      <p>نبدأ في تجهيز الطلب بعد تأكيد تفاصيله. قد نتواصل معك لتأكيد العنوان أو توافر المنتجات قبل الشحن.</p>
      <h3>الشحن والتوصيل</h3>
      <p>تختلف مدة وتكلفة التوصيل حسب المنطقة وتُؤكد مع العميل قبل إتمام الطلب. يرجى التأكد من صحة رقم الهاتف والعنوان، وتوفير وسيلة للتواصل وقت التسليم.</p>
      <h3>الاستلام من الفرع</h3>
      <p>إذا اخترت الاستلام من الفرع، يرجى انتظار تأكيد جاهزية الطلب قبل التوجه للاستلام.</p>
      <h3>الاستبدال والاسترجاع</h3>
      <p>لأن منتجات القهوة من المنتجات الغذائية، لا يُقبل إرجاع أو استبدال المنتج المفتوح أو المستخدم، إلا في حالات العيب أو الخطأ في الطلب أو غير ذلك مما يقرره القانون. إذا وصلك منتج تالف أو غير مطابق، تواصل معنا في أقرب وقت مع رقم الطلب وصور توضح المشكلة، مع الاحتفاظ بالعبوة.</p>
      <h3>المبالغ المستردة</h3>
      <p>إذا تمت الموافقة على الاسترداد، يتم الاتفاق مع العميل على طريقة وموعد رد المبلغ وفق وسيلة الدفع والإجراءات المتاحة.</p>
      <h3>التواصل</h3>
      <p>للمساعدة بخصوص الشحن أو الاستبدال والاسترجاع، تواصل معنا عبر واتساب أو بيانات التواصل الموجودة بالموقع.</p>`],
    en: ["Shipping & Returns Policy", `
      <h3>Order Processing</h3>
      <p>We begin preparing an order after its details are confirmed. We may contact you to verify the address or product availability before dispatch.</p>
      <h3>Shipping & Delivery</h3>
      <p>Delivery times and fees vary by area and will be confirmed with the customer before the order is completed. Please provide an accurate phone number and address and remain reachable around the delivery time.</p>
      <h3>Branch Pickup</h3>
      <p>If you select branch pickup, please wait for confirmation that your order is ready before visiting the branch.</p>
      <h3>Exchanges & Returns</h3>
      <p>As coffee products are food items, opened or used products are not eligible for return or exchange, except where a product is defective, an order is incorrect, or otherwise required by applicable law. If an item arrives damaged or does not match your order, contact us as soon as possible with your order number and photos showing the issue, and keep the packaging.</p>
      <h3>Refunds</h3>
      <p>If a refund is approved, the method and timing will be agreed with the customer based on the payment method and available procedures.</p>
      <h3>Contact</h3>
      <p>For shipping, exchange, or return assistance, contact us through WhatsApp or the contact details provided on this website.</p>`]
  },
  terms: {
    ar: ["الشروط والأحكام", `
      <h3>استخدام الموقع</h3>
      <p>باستخدامك هذا الموقع، فإنك توافق على الالتزام بهذه الشروط. يرجى قراءة تفاصيل المنتجات والأسعار وسياسات المتجر قبل إرسال الطلب.</p>
      <h3>الطلبات والأسعار</h3>
      <p>إرسال الطلب يُعد طلبًا للشراء وليس تأكيدًا نهائيًا لقبوله. يخضع قبول الطلب لتأكيد التوافر والتفاصيل مع العميل. الأسعار بالجنيه المصري ما لم يُذكر خلاف ذلك، وقد تتغير قبل تأكيد الطلب.</p>
      <h3>المنتجات والصور</h3>
      <p>نبذل جهدًا لعرض المنتجات ومعلوماتها بدقة. قد توجد اختلافات بسيطة في المظهر أو التغليف، ولا تؤثر على وصف المنتج الأساسي.</p>
      <h3>الدفع والتوصيل</h3>
      <p>تُعرض طرق الدفع وخيارات الاستلام المتاحة أثناء الطلب. يتم تأكيد تفاصيل التوصيل وأي رسوم مرتبطة به مع العميل.</p>
      <h3>الاستخدام المقبول</h3>
      <p>تتعهد بعدم إساءة استخدام الموقع أو محاولة تعطيله أو إدخال بيانات مضللة أو استخدامه بما يخالف القانون.</p>
      <h3>الملكية الفكرية</h3>
      <p>اسم ZEDA COFFEE والشعارات والمحتوى والتصميمات الخاصة بالموقع مملوكة لأصحابها، ولا يجوز استخدامها أو نسخها دون إذن.</p>
      <h3>التعديلات والقانون</h3>
      <p>قد نحدّث هذه الشروط عند الحاجة. لا تهدف هذه الشروط إلى الانتقاص من أي حقوق إلزامية للمستهلك بموجب القوانين المعمول بها في مصر.</p>`],
    en: ["Terms & Conditions", `
      <h3>Website Use</h3>
      <p>By using this website, you agree to these terms. Please review product details, prices, and store policies before submitting an order.</p>
      <h3>Orders & Pricing</h3>
      <p>Submitting an order is a purchase request and does not constitute final acceptance. Orders are subject to availability and confirmation of details with the customer. Prices are in Egyptian pounds unless stated otherwise and may change before an order is confirmed.</p>
      <h3>Products & Images</h3>
      <p>We make reasonable efforts to display products and information accurately. Minor variations in appearance or packaging may occur without changing the essential product description.</p>
      <h3>Payment & Delivery</h3>
      <p>Available payment and fulfilment options are shown during checkout. Delivery details and any related fees are confirmed with the customer.</p>
      <h3>Acceptable Use</h3>
      <p>You agree not to misuse or disrupt the website, submit misleading information, or use the website in violation of applicable law.</p>
      <h3>Intellectual Property</h3>
      <p>The ZEDA COFFEE name, logos, website content, and designs belong to their respective owners and may not be used or copied without permission.</p>
      <h3>Changes & Governing Law</h3>
      <p>We may update these terms when needed. Nothing in these terms is intended to limit mandatory consumer rights under applicable Egyptian law.</p>`]
  }
};

function showPolicy(key) {
  const policy = storePolicies[key];
  if (!policy) return;
  const version = policy[lang === "ar" ? "ar" : "en"];
  $("#policyTitle").textContent = version[0];
  $("#policyContent").innerHTML = version[1];
  $("#policyContent").dir = lang === "ar" ? "rtl" : "ltr";
  $("#policyModal .policy-card").dir = lang === "ar" ? "rtl" : "ltr";
  openModal("#policyModal");
}
document.addEventListener("click", e => {
  const link = e.target.closest("[data-policy]");
  if (link) { e.preventDefault(); showPolicy(link.dataset.policy); }
});
$("#closePolicy").onclick = () => closeModal("#policyModal");
$("#policyModal").addEventListener("click", e => {
  if (e.target === $("#policyModal")) closeModal("#policyModal");
});

$("#contactForm").onsubmit=e=>{
  e.preventDefault();
  const fields=[...e.target.querySelectorAll("input,textarea")].map(x=>x.value.trim());
  const message=`رسالة من موقع ZEDA COFFEE\\nالاسم: ${fields[0]}\\nالبريد الإلكتروني: ${fields[1]}\\nالرسالة: ${fields[2]}`;
  window.open("https://wa.me/201551053724?text="+encodeURIComponent(message),"_blank","noopener");
  toast(text("تم فتح واتساب لإرسال رسالتك ✓","WhatsApp opened to send your message ✓"));
  e.target.reset();
};

window.addEventListener("scroll",()=>$("#header").classList.toggle("scrolled",scrollY>30));
window.addEventListener("load",()=>{applyLang();updateOwnerBadge();setTimeout(()=>$("#loader").classList.add("hide"),700)});

const observer=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("visible")),{threshold:.12});
setTimeout(()=>$$(".reveal").forEach(x=>observer.observe(x)),800);

// ZEDA COFFEE — Customer order tracking
const TRACKING_API = `${SUPABASE_URL}/functions/v1/dynamic-api`;

const trackingForm = document.querySelector("#trackingForm");
const trackingResult = document.querySelector("#trackingResult");

if (trackingForm && trackingResult) {
  const statusNames = {
    new: "جديد",
    preparing: "قيد التجهيز",
    shipped: "تم الشحن",
    delivered: "تم التسليم",
    cancelled: "ملغي"
  };

  async function trackOrder(action) {
    const orderNumber = document.querySelector("#trackingOrderNumber").value.trim();
    const phone = document.querySelector("#trackingPhone").value.trim();

    trackingResult.textContent = "جاري البحث عن طلبك...";

    const response = await fetch(TRACKING_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": SUPABASE_KEY
      },
      body: JSON.stringify({ action, orderNumber, phone })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "تعذر تنفيذ الطلب");
    }

    return data;
  }

  function showTracking(data) {
    trackingResult.replaceChildren();

    const message = document.createElement("p");
    message.textContent = data.success
      ? `رقم الطلب: ${data.orderNumber} — الحالة: ${statusNames[data.status] || data.status}`
      : (data.error || "حدث خطأ");
    trackingResult.appendChild(message);

    if (data.success && ["new", "preparing"].includes(data.status)) {
      const cancelButton = document.createElement("button");
      cancelButton.type = "button";
      cancelButton.className = "btn primary";
      cancelButton.textContent = "إلغاء الطلب";

      cancelButton.addEventListener("click", async () => {
        if (!confirm("هل أنت متأكد من إلغاء الطلب؟")) return;

        cancelButton.disabled = true;

        try {
          const result = await trackOrder("cancel");
          showTracking(result);
        } catch (error) {
          message.textContent = error.message;
          cancelButton.disabled = false;
        }
      });

      trackingResult.appendChild(cancelButton);
    }
  }

  trackingForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    try {
      const data = await trackOrder("track");
      showTracking(data);
    } catch (error) {
      trackingResult.textContent = error.message;
    }
  });
}
