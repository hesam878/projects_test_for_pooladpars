const products = [
 {id:1,name:"میلگرد آجدار سایز ۱۶",category:"آهن‌آلات",spec:"استاندارد A3 • شاخه ۱۲ متری",seller:"تأمین‌کننده نمونه الف",price:385000,unit:"هر کیلوگرم",icon:"▥",updated:"امروز ۱۰:۳۰"},
 {id:2,name:"تیرآهن IPE سایز ۱۴",category:"آهن‌آلات",spec:"طول ۱۲ متر • مشخصات نمونه",seller:"بازرگانی نمونه ب",price:6900000,unit:"هر شاخه",icon:"╫",updated:"امروز ۰۹:۱۵"},
 {id:3,name:"سیمان تیپ ۲",category:"مصالح",spec:"کیسه ۵۰ کیلویی • نمونه",seller:"مصالح‌فروشی نمونه",price:118000,unit:"هر کیسه",icon:"▧",updated:"دیروز ۱۷:۰۰"},
 {id:4,name:"لوله پنج‌لایه",category:"تأسیسات",spec:"سایز ۲۰ • مشخصات نمونه",seller:"تأسیسات نمونه",price:72000,unit:"هر متر",icon:"◎",updated:"امروز ۱۱:۰۰"},
 {id:5,name:"پنجره دوجداره UPVC",category:"درب و پنجره",spec:"قیمت وابسته به ابعاد و یراق",seller:"صنایع نمونه پنجره",price:1850000,unit:"هر مترمربع",icon:"▣",updated:"نیازمند استعلام"},
 {id:6,name:"سنگ تراورتن نما",category:"سنگ و سرامیک",spec:"درجه و ابعاد نیازمند انتخاب",seller:"سنگ‌بری نمونه",price:980000,unit:"هر مترمربع",icon:"▤",updated:"امروز ۰۸:۴۵"},
 {id:7,name:"بلوک سیمانی",category:"مصالح",spec:"ابعاد نمونه ۲۰×۲۰×۴۰",seller:"مصالح ساختمانی نمونه",price:26500,unit:"هر عدد",icon:"▦",updated:"دیروز ۱۵:۲۰"},
 {id:8,name:"پروفیل ساختمانی",category:"آهن‌آلات",spec:"ضخامت و ابعاد نیازمند انتخاب",seller:"آهن‌فروشی نمونه",price:415000,unit:"هر کیلوگرم",icon:"⌗",updated:"امروز ۱۲:۰۰"}
];
let selected = new Set();
let currentCategory = "همه";
let query = "";
const fmt = n => new Intl.NumberFormat("fa-IR").format(n);
const grid = document.getElementById("productGrid");
function renderProducts(){
 let list = products.filter(p => (currentCategory==="همه" || p.category===currentCategory) && (p.name+" "+p.category+" "+p.spec+" "+p.seller).includes(query));
 const sort = document.getElementById("sortSelect").value;
 if(sort==="low") list.sort((a,b)=>a.price-b.price);
 if(sort==="high") list.sort((a,b)=>b.price-a.price);
 grid.innerHTML = list.map(p=>`<article class="product-card">
  <div class="product-image"><span class="product-tag">${p.category}</span>${p.icon}</div>
  <div class="product-body"><h3>${p.name}</h3><div class="product-spec">${p.spec}</div>
  <div class="seller-row"><span><i class="seller-dot"></i>${p.seller}</span><span>${p.updated}</span></div>
  <div class="price-row"><div><small>قیمت نمایشی</small><strong>${fmt(p.price)} تومان</strong><small>${p.unit}</small></div><b>استعلام ←</b></div>
  <div class="product-actions"><button class="btn btn-primary" data-product="${p.id}">درخواست قیمت</button><label class="compare-check"><input type="checkbox" data-compare="${p.id}" ${selected.has(p.id)?"checked":""}> مقایسه</label></div></div></article>`).join("");
 document.getElementById("emptyState").hidden = list.length>0;
 document.getElementById("compareCount").textContent=fmt(selected.size);
}
renderProducts();
document.querySelectorAll(".category-card").forEach(btn=>btn.addEventListener("click",()=>{
 document.querySelectorAll(".category-card").forEach(b=>b.classList.remove("active"));
 btn.classList.add("active"); currentCategory=btn.dataset.category; renderProducts();
}));
document.getElementById("searchForm").addEventListener("submit",e=>{e.preventDefault();query=document.getElementById("mainSearch").value.trim();currentCategory="همه";document.querySelectorAll(".category-card").forEach(b=>b.classList.toggle("active",b.dataset.category==="همه"));document.getElementById("products").scrollIntoView();renderProducts();});
document.getElementById("sortSelect").addEventListener("change",renderProducts);
grid.addEventListener("change",e=>{if(e.target.matches("[data-compare]")){const id=Number(e.target.dataset.compare);e.target.checked?selected.add(id):selected.delete(id);document.getElementById("compareCount").textContent=fmt(selected.size);}});
grid.addEventListener("click",e=>{const btn=e.target.closest("[data-product]");if(btn)showToast("در نسخه عملیاتی، درخواست قیمت برای فروشنده ارسال می‌شود.");});
document.getElementById("compareButton").addEventListener("click",()=>{
 if(selected.size<2){showToast("برای مقایسه، حداقل دو کالا را انتخاب کن.");return;}
 const names=products.filter(p=>selected.has(p.id)).map(p=>p.name+" — "+fmt(p.price)+" تومان").join(" | ");
 alert("مقایسه نمایشی محصولات:\n"+names+"\n\nتوجه: قیمت‌ها نمونه و غیرواقعی هستند.");
});
document.querySelectorAll("[data-open-modal]").forEach(b=>b.addEventListener("click",()=>openModal(b.dataset.openModal)));
document.querySelectorAll("[data-close-modal]").forEach(b=>b.addEventListener("click",()=>b.closest(".modal").classList.remove("open")));
document.querySelectorAll(".demo-form").forEach(f=>f.addEventListener("submit",e=>{e.preventDefault();f.closest(".modal").classList.remove("open");f.reset();showToast("درخواست شما در نمونه نمایشی ثبت شد؛ اتصال به سرور هنوز پیاده‌سازی نشده است.");}));
document.querySelectorAll("[data-craft]").forEach(b=>b.addEventListener("click",()=>showToast("پروفایل نمونه: "+b.dataset.craft+" — اطلاعات تماس در نسخه عملیاتی نمایش داده می‌شود.")));
function openModal(id){document.getElementById(id).classList.add("open");}
function showToast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove("show"),3200);}
document.getElementById("mobileMenu").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
