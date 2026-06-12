// دالة فتح النافذة المنبثقة
function openLightbox(imgSrc, imgDate, imgDesc) {
    // إظهار النافذة
    document.getElementById('lightbox').style.display = 'block';
    // وضع الصورة في عنصر الصورة
    document.getElementById('lightbox-img').src = imgSrc;
    // وضع التاريخ
    document.getElementById('lightbox-date').textContent = '📅 ' + imgDate;
    // وضع الوصف
    document.getElementById('lightbox-desc').textContent = imgDesc;
}

// دالة إغلاق النافذة
function closeLightbox() {
    document.getElementById('lightbox').style.display = 'none';
}
// دالة إظهار/إخفاء نص الفصل
function toggleChapter(button) {
    // نبحث عن عنصر chapter-body المجاور للزر
    var body = button.nextElementSibling;
    if (body.style.display === 'none') {
        body.style.display = 'block';
        button.textContent = '📕 إخفاء الفصل';
    } else {
        body.style.display = 'none';
        button.textContent = '📖 اقرأ الفصل';
    }
}
// دالة فتح نافذة الفيديو
function openVideoModal(videoId, title, date, description) {
    // بناء رابط تضمين اليوتيوب (مع تشغيل تلقائي)
    var embedUrl = 'https://www.youtube.com/embed/' + videoId + '?autoplay=1';
    document.getElementById('video-frame').src = embedUrl;
    document.getElementById('video-title').textContent = title;
    document.getElementById('video-date').textContent = '📅 ' + date;
    document.getElementById('video-desc').textContent = description;
    document.getElementById('video-modal').style.display = 'block';
}

// دالة إغلاق نافذة الفيديو
function closeVideoModal() {
    document.getElementById('video-modal').style.display = 'none';
    // إيقاف الفيديو عند الإغلاق
    document.getElementById('video-frame').src = '';
}
// ===== قسم هدية اليوم =====
// مصفوفة تحوي الهدايا (يمكنك إضافة أو تعديل المحتوى)
var gifts = [
    '🌟 أنتِ أجمل ما حدث لي في هذه الحياة.',
    '🌸 تذكري دائماً أنكِ قوية، ذكية، وتستطيعين فعل أي شيء.',
    '☀️ اليوم يوم جديد، مليء بالفرص الجميلة. ابتسمي!',
    '🎈 الحياة أجمل بكثير منذ أن عرفتكِ.',
    '💫 "بعض الأشخاص يجعلون الحياة أجمل بمجرد وجودهم فيها."',
    '🍀 دعاء اليوم: اللهم ارزقها السعادة في كل خطوة، والنجاح في كل طريق.',
    '🌙 لا تنسي أنكِ تملئين قلبي فرحاً كل يوم.',
    '🕊️ تذكري: أنا هنا دائماً، في السراء والضراء.',
    '🌻 أنتِ مثل زهرة دوار الشمس، تجلبين النور أينما كنتِ.',
    '📚 أنتِ أذكى مما تتصورين، وأقوى مما تتخيلين.',
    '🎶 "حياتي بدأت يوم التقينا."',
    '❤️ رسالة خاصة: شكراً لأنكِ أنتِ.'
];

// دالة فتح الهدية
function openGift() {
    // إخفاء صندوق الهدية الأصلي
    var giftBox = document.querySelector('.gift-box');
    giftBox.style.display = 'none';
    
    // اختيار هدية عشوائية من المصفوفة
    var randomIndex = Math.floor(Math.random() * gifts.length);
    var selectedGift = gifts[randomIndex];
    
    // وضع الهدية في المكان المخصص
    document.getElementById('gift-message').textContent = selectedGift;
    
    // إظهار المفاجأة
    var surpriseDiv = document.getElementById('gift-surprise');
    surpriseDiv.style.display = 'block';
    
    // إعادة تشغيل الأنيميشن
    surpriseDiv.style.animation = 'none';
    surpriseDiv.offsetHeight; // trigger reflow
    surpriseDiv.style.animation = 'popIn 0.5s ease';
    
    // إظهار الصندوق مجدداً بعد لحظة (في حال أراد المستخدم فتح هدية أخرى)
    giftBox.style.display = 'flex';
}
// ===== صندوق الرسائل =====
// كائن يحوي الرسائل حسب الفئات
var messages = {
    happy: '🌸 وجودكِ في حياتي يجعلها مليئة بالفرح والألوان. كل يوم معك هو عيد.',
    tired: '☁️ أعرف أن اليوم كان متعباً، لكن تذكري أنكِ قوية جداً. استريحي الآن، فأنا هنا لأجلك.',
    bored: '🎈 حتى في لحظات الملل، أفكر فيكِ وأبتسم. تعالي نصنع ذكرى جديدة اليوم.',
    encourage: '💪 أنا أؤمن بكِ جداً. مهما كان التحدي، أنتِ قادرة على تجاوزه. لا تستسلمي أبداً.',
    special: '🎉 في هذا اليوم المميز، أريد أن أقول لكِ أنكِ أغلى ما لدي. كل عام وأنتِ روحي.'
};

// دالة عرض الرسالة حسب الاختيار
function showMessage() {
    var select = document.getElementById('message-select');
    var category = select.value;
    var card = document.getElementById('message-card');
    var icon = document.querySelector('.message-icon');
    var text = document.getElementById('message-text');
    
    if (category && messages[category]) {
        // نضع الأيقونة المناسبة (نفس رموز الاختيار)
        var icons = {
            happy: '🌸',
            tired: '☁️',
            bored: '🎈',
            encourage: '💪',
            special: '🎉'
        };
        icon.textContent = icons[category];
        text.textContent = messages[category];
        card.style.display = 'block';
        // إعادة تشغيل الأنيميشن
        card.style.animation = 'none';
        card.offsetHeight;
        card.style.animation = 'fadeSlideIn 0.5s ease';
    } else {
        card.style.display = 'none';
    }
}
// ===== ركن الاقتباسات =====
var quotes = [
    { text: 'بعض الأشخاص مثل النجوم، لا نراهم دائماً لكننا نعلم أنهم موجودون.', author: 'مجهول' },
    { text: 'السعادة الحقيقية هي أن تجد شخصاً يفهمك دون أن تتكلم.', author: 'جبران خليل جبران' },
    { text: 'في قلب كل شتاء ربيع ينبض، وخلف كل ليل فجر يبتسم.', author: 'محمود درويش' },
    { text: 'أجمل ما في الحب أنه لا يحمل مفتاحاً، لكنه يفتح كل الأبواب.', author: 'نزار قباني' },
    { text: 'لا تتوقف عن الابتسام، فقد تكون سبباً في إسعاد قلب لا تعرفه.', author: 'مجهول' },
    { text: 'الأشياء الجميلة تأتي لمن ينتظر، والأجمل تأتي لمن يسعى.', author: 'حكمة' },
    { text: 'حياتنا هي ما تصنعه أفكارنا.', author: 'ماركوس أوريليوس' },
    { text: 'الأمل هو الشيء الوحيد الذي لا يمكن أن يموت.', author: 'نجيب محفوظ' }
];

function showRandomQuote() {
    var randomIndex = Math.floor(Math.random() * quotes.length);
    var selectedQuote = quotes[randomIndex];
    document.getElementById('quote-text').textContent = selectedQuote.text;
    document.getElementById('quote-author').textContent = '— ' + selectedQuote.author;
}

// عرض اقتباس فور تحميل الصفحة
window.onload = function() {
    showRandomQuote();
};
// ===== صندوق الأمنيات =====
// عند تحميل الصفحة، نستدعي الأمنيات المخزنة
document.addEventListener('DOMContentLoaded', function() {
    loadWishes();
});

// دالة تحميل الأمنيات من التخزين المحلي وعرضها
function loadWishes() {
    var storedWishes = localStorage.getItem('wishes');
    var wishes = storedWishes ? JSON.parse(storedWishes) : [];
    var list = document.getElementById('wishes-list');
    list.innerHTML = '';
    
    wishes.forEach(function(wish, index) {
        var li = document.createElement('li');
        
        var textSpan = document.createElement('span');
        textSpan.className = 'wish-text' + (wish.done ? ' wish-done' : '');
        textSpan.textContent = wish.text;
        
        var doneBtn = document.createElement('button');
        doneBtn.className = 'wish-done-btn';
        doneBtn.textContent = wish.done ? '✅' : '⬜';
        doneBtn.title = 'إنجاز / تراجع';
        doneBtn.onclick = function() {
            toggleWishDone(index);
        };
        
        var deleteBtn = document.createElement('button');
        deleteBtn.className = 'wish-delete-btn';
        deleteBtn.textContent = '🗑️';
        deleteBtn.title = 'حذف';
        deleteBtn.onclick = function() {
            deleteWish(index);
        };
        
        li.appendChild(textSpan);
        li.appendChild(doneBtn);
        li.appendChild(deleteBtn);
        list.appendChild(li);
    });
}

// دالة إضافة أمنية جديدة
function addWish() {
    var input = document.getElementById('wish-input');
    var text = input.value.trim();
    if (text === '') return;
    
    var storedWishes = localStorage.getItem('wishes');
    var wishes = storedWishes ? JSON.parse(storedWishes) : [];
    wishes.push({ text: text, done: false });
    localStorage.setItem('wishes', JSON.stringify(wishes));
    
    input.value = '';
    loadWishes();
}

// دالة تبديل حالة الإنجاز
function toggleWishDone(index) {
    var storedWishes = localStorage.getItem('wishes');
    var wishes = JSON.parse(storedWishes);
    wishes[index].done = !wishes[index].done;
    localStorage.setItem('wishes', JSON.stringify(wishes));
    loadWishes();
}

// دالة حذف أمنية
function deleteWish(index) {
    var storedWishes = localStorage.getItem('wishes');
    var wishes = JSON.parse(storedWishes);
    wishes.splice(index, 1);
    localStorage.setItem('wishes', JSON.stringify(wishes));
    loadWishes();
}
// ===== عداد الأيام =====
// ضع هنا تاريخ البداية (السنة، الشهر - 1 لأن الشهور تبدأ من 0، اليوم)
var startDate = new Date(2023, 0, 1); // 1 يناير 2023

function updateDayCounter() {
    var today = new Date();
    // الفرق بالمللي ثانية
    var diffTime = today.getTime() - startDate.getTime();
    // تحويل إلى أيام (بقسمة الفرق على عدد المللي ثانية في اليوم)
    var diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    document.getElementById('days-count').textContent = diffDays;
    
    // عرض التاريخ بصيغة عربية
    var options = { year: 'numeric', month: 'long', day: 'numeric' };
    var formattedDate = startDate.toLocaleDateString('ar-SA', options);
    document.getElementById('start-date-text').textContent = 'منذ ' + formattedDate;
}

// تشغيل الدالة عند تحميل الصفحة وتحديثها كل دقيقة (اختياري)
document.addEventListener('DOMContentLoaded', function() {
    updateDayCounter();
    // تحديث العداد كل ساعة (اختياري، لأن الأيام لا تتغير إلا مرة واحدة)
    setInterval(updateDayCounter, 3600000); // 3600000 مللي ثانية = ساعة واحدة
});
// ===== ماذا أفكر اليوم =====
// استرجاع الفكرة المحفوظة عند فتح الصفحة
document.addEventListener('DOMContentLoaded', function() {
    var savedThought = localStorage.getItem('todayThought');
    var savedDate = localStorage.getItem('thoughtDate');
    if (savedThought && savedDate) {
        document.getElementById('thought-text').textContent = savedThought;
        document.getElementById('thought-date').textContent = '✍️ ' + savedDate;
        document.getElementById('thought-display').style.display = 'block';
    }
});

// دالة حفظ الفكرة
function saveThought() {
    var input = document.getElementById('thought-input');
    var thoughtText = input.value.trim();
    if (thoughtText === '') return;
    
    // الحصول على تاريخ اليوم
    var today = new Date();
    var options = { year: 'numeric', month: 'long', day: 'numeric' };
    var formattedDate = today.toLocaleDateString('ar-SA', options);
    
    // حفظ في localStorage
    localStorage.setItem('todayThought', thoughtText);
    localStorage.setItem('thoughtDate', formattedDate);
    
    // عرض الفكرة
    document.getElementById('thought-text').textContent = thoughtText;
    document.getElementById('thought-date').textContent = '✍️ ' + formattedDate;
    document.getElementById('thought-display').style.display = 'block';
    input.value = '';
}

// دالة مسح الفكرة
function clearThought() {
    localStorage.removeItem('todayThought');
    localStorage.removeItem('thoughtDate');
    document.getElementById('thought-display').style.display = 'none';
}
// ===== الركن السري =====
var secretPassword = 'شروكتي'; // يمكنك تغيير كلمة المرور هنا

function unlockSecret() {
    var passwordInput = document.getElementById('secret-password');
    var enteredPassword = passwordInput.value.trim();
    var errorMsg = document.getElementById('secret-error');
    
    if (enteredPassword === secretPassword) {
        // إخفاء صندوق كلمة المرور وإظهار المحتوى
        document.getElementById('secret-login').style.display = 'none';
        document.getElementById('secret-content').style.display = 'flex';
        errorMsg.style.display = 'none';
        passwordInput.value = ''; // مسح الحقل
    } else {
        errorMsg.style.display = 'block';
        passwordInput.value = '';
    }
}

function lockSecret() {
    document.getElementById('secret-content').style.display = 'none';
    document.getElementById('secret-login').style.display = 'flex';
}
// ===== التحسينات النهائية =====

// تفعيل التمرير السلس عند الضغط على روابط التنقل
function smoothScroll(event, sectionId) {
    event.preventDefault(); // منع القفز المفاجئ
    var target = document.getElementById(sectionId);
    if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// زر العودة إلى الأعلى (يظهر/يختفي حسب التمرير)
window.onscroll = function() {
    var backToTopBtn = document.getElementById('back-to-top');
    if (document.documentElement.scrollTop > 400) {
        backToTopBtn.style.display = 'block';
    } else {
        backToTopBtn.style.display = 'none';
    }
};

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// إعادة ضبط بداية الصفحة (نظام تحميل واحد)
document.addEventListener('DOMContentLoaded', function() {
    // هذه الدالة كانت موجودة سابقاً، ولكننا نضمن تنفيذ ما يلي مرة واحدة
    showRandomQuote(); // نستدعيها هنا لتتفادى تعارض window.onload
    updateDayCounter();
    loadWishes();
    // ... أي دوال بداية أخرى
});