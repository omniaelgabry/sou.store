let cart = JSON.parse(localStorage.getItem('myCart')) || [];
const products = [
    { name: "Ploaze", price: 150, category: "قميص", image: "https://ynn787qihi.ufs.sh/f/Qj6TSP5Fj9mqnButCwr7bwUGEWuKTDMolfsIS4qC26ByLF91" },
    { name: "Ploaze", price: 150, category: "قميص", image: "https://ynn787qihi.ufs.sh/f/Qj6TSP5Fj9mq3EQxxOf5wbKATWFNmCY90PDjGhvXoad2QgzO" },
    { name: "Ploaze", price: 150, category: "قميص", image: "https://ynn787qihi.ufs.sh/f/Qj6TSP5Fj9mqHvMomhQNWxk5QMT8qmKJCiDSvrP3ghfjXsZo" },
    { name: "Ploaze", price: 150, category: "قميص", image: "https://ynn787qihi.ufs.sh/f/Qj6TSP5Fj9mqfchtuNW5eMIFL2TXl7dCyi1nUPBtO38kv4Qu" },
    { name: "Ploaze", price: 150, category: "قميص", image: "https://ynn787qihi.ufs.sh/f/Qj6TSP5Fj9mqR4rcRtphsQ4BHmpTMCzkbOSXGDZx26vV831o" },
    { name: "Dress", price: 250, category: "فستان", image: "https://ynn787qihi.ufs.sh/f/Qj6TSP5Fj9mqUkA5aQRkeGQ7mtg8JEoyaXh1RI9uWLHwB0Ms" },
    { name: "Dress", price: 250, category: "فستان", image: "https://ynn787qihi.ufs.sh/f/Qj6TSP5Fj9mqvYtDhOnLfBep7YFVcuXMnA526TP1IlmZ8Jjz" },
    { name: "Dress", price: 250, category: "فستان", image: "https://ynn787qihi.ufs.sh/f/Qj6TSP5Fj9mqL79qcz00ponaXOdrEfKbc782CgiNDTsYw4hl" },
    { name: "Dress", price: 250, category: "فستان", image: "https://ynn787qihi.ufs.sh/f/Qj6TSP5Fj9mq9XBqm0GXFYNPRzr4S6yJE8ua0doDZBnGAhce" },
    { name: "Dress", price: 250, category: "فستان", image: "https://ynn787qihi.ufs.sh/f/Qj6TSP5Fj9mqwKAZGs9TZDa7jGic0gCOWNm95oUJzflnH3KL" },
    { name: "Pantaloon", price: 150, category: "PANTALOON", image: "https://ynn787qihi.ufs.sh/f/Qj6TSP5Fj9mqghivPIMotwYQqSAU69710bCXOyfIuLnJcvMj" },
    { name: "Pantaloon", price: 150, category: "PANTALOON", image: "https://ynn787qihi.ufs.sh/f/Qj6TSP5Fj9mqDDzH4cgnlVHAjkwho31eTMO4cu0UImLt9iaW" },
    { name: "Pantaloon", price: 150, category: "PANTALOON", image: "https://ynn787qihi.ufs.sh/f/Qj6TSP5Fj9mqUs0rpdRkeGQ7mtg8JEoyaXh1RI9uWLHwB0Ms" },
    { name: "Pantaloon", price: 150, category: "PANTALOON", image: "https://ynn787qihi.ufs.sh/f/Qj6TSP5Fj9mqVRc7KktzTIh2l0srQixq6BbgvNGd9kWOHSoY" },
    { name: "Pantaloon", price: 150, category: "PANTALOON", image: "https://ynn787qihi.ufs.sh/f/Qj6TSP5Fj9mqSngCb4HckNqIpyho1zrg9vnKFGHuT2MRbU0W" },
];

function renderProducts(items = products) {
    const container = document.getElementById('product-container');
    container.innerHTML = items.map(p => `
        <div class="product-card">
            <!-- جعلنا الصورة تضغط وتأخذ بيانات المنتج لصفحة جديدة -->
            <img src="${p.image}" class="product-image" onclick="viewProduct('${p.name}', '${p.price}', '${p.image}')" style="cursor:pointer;">
            <h3>${p.name}</h3>
            <p>${p.price} جنيه</p>
            <button class="details-btn"
onclick="viewProduct('${p.name}', ${p.price}, '${p.image}')">
عرض التفاصيل
</button>
        </div>
    `).join('');
}

// دالة الانتقال لصفحة التفاصيل (سنستخدم التخزين المحلي لنقل البيانات)
function viewProduct(name, price, image) {
    localStorage.setItem('selectedProduct', JSON.stringify({name, price, image}));
    window.location.href = 'product.html';
    
}

// دالة لعرض البيانات في صفحة product.html عند التحميل
if (window.location.pathname.includes('product.html')) {
    const p = JSON.parse(localStorage.getItem('selectedProduct'));
    document.getElementById('p-name').innerText = p.name;
    document.getElementById('p-image').src = p.image;
    document.getElementById('p-price').innerText = p.price + " جنيه";
}

 function addToCart(name, price) {
    cart.push({ name, price });
    localStorage.setItem('myCart', JSON.stringify(cart));
    updateCartUI();
}

function updateCartUI() {
    const count = document.getElementById('cart-count');
if (count) {
    count.innerText = cart.length;
}
    const itemsDiv = document.getElementById('cart-items');
    if (!itemsDiv) return;
    
    // 1. عرض المنتجات مع زر X للحذف
    itemsDiv.innerHTML = cart.map((i, index) => `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <span>${i.name} - ${i.price} جنيه</span>

        <span
            onclick="removeFromCart(${index})"
            style="color:red;font-size:22px;font-weight:bold;cursor:pointer;">
            ✖
        </span>
    </div>
`).join('');

    // 2. تصحيح عملية الجمع الحسابي
    const total = cart.reduce((sum, i) => sum + Number(i.price), 0);
    document.getElementById('total-price').innerText = 'الإجمالي: ' + total + ' جنيه';
}

// 3. دالة الحذف الجديدة
function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('myCart', JSON.stringify(cart));
    updateCartUI();
}

function toggleCart() { document.getElementById('side-cart').classList.toggle('active'); }

function filterProducts(cat) {
    renderProducts(cat === 'الكل' ? products : products.filter(p => p.category === cat));
}

if (document.getElementById('product-container')) {
    renderProducts();
}

updateCartUI();

// دالة إتمام الطلب من داخل الموقع
function checkout() {
    if (cart.length === 0) {
        alert("سلتك فارغة!");
        return;
    }

    // 1. تجهيز نص الرسالة
    let message = "أهلاً، أريد طلب المنتجات التالية من sou.store:\n\n";
    let total = 0;

    cart.forEach(item => {
        message += `- ${item.name} | السعر: ${item.price} جنيه\n`;
        total += parseFloat(item.price);
    });

    message += `\nالإجمالي: ${total} جنيه`;

    // 2. تحويل الرسالة لرابط واتساب (استبدلي 0123456789 برقمك الخاص)
    let phoneNumber = "+201028678244"; 
    let url = "https://wa.me/" + phoneNumber + "?text=" + encodeURIComponent(message);

    // 3. فتح الواتساب
    window.open(url, '_blank');
}




// ... باقي الدوال السابقة ...

function addToCartFromPage() {
    const p = JSON.parse(localStorage.getItem('selectedProduct'));
    const size = document.getElementById('size-selector').value;
    
    // إضافة المقاس مع اسم المنتج
    cart.push({ name: p.name + " (" + size + ")", price: p.price });
    localStorage.setItem('myCart', JSON.stringify(cart));
    
    
    
    // العودة للرئيسية بعد الإضافة لتجنب أخطاء السلة في صفحة التفاصيل
    window.location.href = 'index.html'; 
}
