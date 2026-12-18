// 1) البحث في جدول الكتب (صفحة About)
var searchBox = document.getElementById("searchBox"); // نجيب مربع البحث
if (searchBox) { // نتأكد أنه موجود بهذي الصفحة
  searchBox.addEventListener("input", function () { // كلما كتب المستخدم حرف
    var word = searchBox.value.trim(); // نأخذ الكلمة وننظفها من الفراغات
    var rows = document.querySelectorAll("#booksTable tr"); // كل صفوف الجدول
    var found = 0; // عداد النتائج
    rows.forEach(function (row) { // نمر على كل صف
      var match = row.textContent.includes(word); // هل الصف يحتوي الكلمة؟
      row.classList.toggle("hidden", !match); // نخفيه إذا ما طابق
      if (match) { found++; } // نزيد العداد
    });
    document.getElementById("noResult").classList.toggle("hidden", found > 0); // رسالة لا نتائج
  });
}

// 2) التحقق من نموذج الاتصال (صفحة Contact)
var form = document.getElementById("contactForm"); // نجيب النموذج
if (form) {
  form.addEventListener("submit", function (e) { // عند الضغط على إرسال
    e.preventDefault(); // نمنع إعادة تحميل الصفحة
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var subject = document.getElementById("subject").value.trim();
    var message = document.getElementById("message").value.trim();
    var error = document.getElementById("formError");
    var ok = document.getElementById("formOk");
    ok.classList.add("hidden"); // نخفي رسالة النجاح القديمة
    if (!name || !email || !subject || !message) { // إذا في حقل فارغ
      error.textContent = "الرجاء تعبئة جميع الحقول.";
      return;
    }
    if (!email.includes("@") || !email.includes(".")) { // تحقق بسيط من الإيميل
      error.textContent = "الرجاء إدخال بريد إلكتروني صحيح.";
      return;
    }
    error.textContent = ""; // نمسح الخطأ
    ok.classList.remove("hidden"); // نعرض النجاح
    form.reset(); // نفرغ النموذج
  });
}
