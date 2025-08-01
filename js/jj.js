// الحصول على العناصر من الـ DOM
const menu = document.getElementById("menu");
const action = document.getElementById("actions");

// إضافة مستمع الحدث للنقر على العنصر 'menu'
menu.addEventListener("click", () => {
     handleMenu();  // استدعاء الدالة عند النقر على 'menu'
});

// دالة لتبديل (toggle) الفئات 'is-active' بين العناصر
function handleMenu() {
    // إضافة أو إزالة الفئة 'is-active' من العنصر 'menu'
    menu.classList.toggle("is-active");
    
    // إضافة أو إزالة الفئة 'is-active' من العنصر 'actions'
    action.classList.toggle("is-active");
}
