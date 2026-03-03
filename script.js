// ======== Custom Cursor Logic ========
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

// Only run cursor logic if not on a touch device
if (window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        // Dot follows cursor immediately
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Outline animates smoothly
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, {
            duration: 500,
            fill: "forwards"
        });
    });

    // Add Hover Effect to Interactive Elements
    const interactives = document.querySelectorAll('a, button, .course-card, .clickable');

    interactives.forEach(el => {
        el.addEventListener('mouseenter', () => {
            document.body.classList.add('cursor-hover');
        });
        el.addEventListener('mouseleave', () => {
            document.body.classList.remove('cursor-hover');
        });
    });
}

// ======== Language Toggling Logic ========
let currentLang = 'en';
const langBtn = document.getElementById('lang-btn');
const langMenuLinks = document.querySelectorAll('.lang-menu a');
const htmlTag = document.documentElement;
const langIcon = '<i class="fa-solid fa-globe"></i>';

// Toggle menu visibility
langBtn.addEventListener('click', () => {
    langBtn.parentElement.classList.toggle('active');
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.lang-dropdown')) {
        const dropdown = document.querySelector('.lang-dropdown');
        if (dropdown) dropdown.classList.remove('active');
    }
});

langMenuLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const selectedLang = link.getAttribute('data-lang');
        currentLang = selectedLang;

        // Update HTML dir attribute for RTL support
        htmlTag.setAttribute('dir', (currentLang === 'ur' || currentLang === 'ar') ? 'rtl' : 'ltr');
        htmlTag.setAttribute('lang', currentLang);

        // Update button text
        langBtn.innerHTML = `${langIcon} ${link.innerText}`;

        // Update all elements with translations
        document.querySelectorAll('[data-en]').forEach(el => {
            const translatedText = el.getAttribute(`data-${currentLang}`);
            if (translatedText) el.innerText = translatedText;
        });

        // Close dropdown
        document.querySelector('.lang-dropdown').classList.remove('active');

        // Update dynamic content
        updateDynamicTranslations();
    });
});

// Mobile menu toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when a nav link is clicked
    document.querySelectorAll('.nav-links a:not(.lang-menu a)').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
}

// ======== Navigation & Section Logic ========
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(sec => {
        sec.classList.remove('active-section');
    });

    // Remove active class from nav links
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
    });

    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active-section');
    }

    // Update nav link formatting if applicable
    const navLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
    if (navLink) {
        navLink.classList.add('active');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Initial interception of nav clicks to prevent default hash jumping
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const href = link.getAttribute('href');
        if (href.startsWith('#')) {
            showSection(href.substring(1));
        }
    });
});

// ======== Course Content Loader ========
// For demonstration, we'll map course IDs to specific content generation functions.
// In a full app, this might fetch from a backend or separate HTML files.

function openCourse(courseId) {
    showSection('course-content-area');
    const container = document.getElementById('dynamic-content');

    // Ensure interactives within new content get cursor effects
    const attachHoverEvents = () => {
        if (window.matchMedia("(pointer: fine)").matches) {
            container.querySelectorAll('button, .interactive').forEach(el => {
                el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
                el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
            });
        }
    };

    if (courseId === 'qaida') {
        renderQaida(container);
    } else if (courseId === 'quran') {
        renderQuran(container);
    } else if (courseId === 'namaz') {
        renderNamaz(container);
    } else if (courseId === 'kalimas') {
        renderKalimas(container);
    } else if (courseId === 'duas') {
        renderDuas(container);
    } else {
        container.innerHTML = '<h2>Content coming soon...</h2>';
    }

    attachHoverEvents();
}

function renderQaida(container) {
    container.innerHTML = `
        <h2 class="section-title text-center" data-en="Noorani Qaida - Lesson 1" data-ur="نورانی قاعدہ - پہلا سبق" data-ar="القاعدة النورانية - الدرس الأول">Noorani Qaida - Lesson 1</h2>
        <div style="text-align: center; margin: 2rem 0;">
            <p style="color: var(--text-muted); margin-bottom: 2rem;" data-en="Learn the singular letters with Tajweed colors" data-ur="تجوید کے رنگوں کے ساتھ حروف مفردات سیکھیں۔" data-ar="تعلم الحروف المفردة بألوان التجويد">Learn the singular letters with Tajweed colors</p>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(100px, 1fr)); gap: 1rem; direction: rtl;">
                <div class="course-card arabic-text t-black" style="font-size: 4rem; padding: 1.5rem;">ا</div>
                <div class="course-card arabic-text t-ghunna" style="font-size: 4rem; padding: 1.5rem;">ب</div>
                <div class="course-card arabic-text t-black" style="font-size: 4rem; padding: 1.5rem;">ت</div>
                <div class="course-card arabic-text t-qalqala" style="font-size: 4rem; padding: 1.5rem;">ث</div>
                <div class="course-card arabic-text t-idgham" style="font-size: 4rem; padding: 1.5rem;">ج</div>
                <div class="course-card arabic-text t-black" style="font-size: 4rem; padding: 1.5rem;">ح</div>
                <div class="course-card arabic-text t-bold" style="font-size: 4rem; padding: 1.5rem;">خ</div>
                <div class="course-card arabic-text t-black" style="font-size: 4rem; padding: 1.5rem;">د</div>
                <div class="course-card arabic-text t-qalqala" style="font-size: 4rem; padding: 1.5rem;">ذ</div>
                <div class="course-card arabic-text t-bold" style="font-size: 4rem; padding: 1.5rem;">ر</div>
            </div>
            
            <div style="margin-top: 3rem; display: flex; flex-wrap: wrap; justify-content: center; gap: 1.5rem; background: var(--bg-card); padding: 1rem; border-radius: var(--border-radius);">
                <span class="t-ghunna"><i class="fa-solid fa-circle"></i> Ghunna / Ikhfa</span>
                <span class="t-qalqala"><i class="fa-solid fa-circle"></i> Qalqala</span>
                <span class="t-idgham"><i class="fa-solid fa-circle"></i> Idgham</span>
                <span class="t-madd"><i class="fa-solid fa-circle"></i> Madd</span>
                <span class="t-bold"><i class="fa-solid fa-circle"></i> Thick Letters</span>
                <span class="t-black"><i class="fa-solid fa-circle"></i> Normal</span>
            </div>
        </div>
    `;
    updateDynamicTranslations();
}

function renderQuran(container) {
    container.innerHTML = `
        <h2 class="section-title text-center" data-en="Quran Majeed - Tajweed" data-ur="قرآن مجید - تجوید کے ساتھ" data-ar="القرآن المجيد - التجويد">Quran Majeed - Tajweed</h2>
        <div style="max-width: 800px; margin: 0 auto; background: var(--bg-card); padding: 3rem; border-radius: var(--border-radius); border: 1px solid var(--primary); box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
            <div class="arabic-text" style="text-align: center; margin-bottom: 2rem; font-size: 3rem; color: var(--secondary);">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
            <div class="arabic-text quran-lines" style="text-align: justify; text-align-last: center; line-height: 2.5; font-size: 2.2rem;">
                <span class="t-black">ٱلْحَمْدُ</span> <span class="t-black">لِلَّهِ</span> <span class="t-black">رَبِّ</span> <span class="t-black">ٱلْعَـٰلَمِينَ</span> ۝ 
                <span class="t-bold">ٱلرَّحْمَـٰنِ</span> <span class="t-bold">ٱلرَّحِيمِ</span> ۝ 
                <span class="t-black">مَـٰلِكِ</span> <span class="t-black">يَوْمِ</span> <span class="t-madd">ٱلدِّينِ</span> ۝ 
                <span class="t-black">إِيَّاكَ</span> <span class="t-black">نَعْبُدُ</span> <span class="t-black">وَإِيَّاكَ</span> <span class="t-black">نَسْتَعِينُ</span> ۝ 
                <span class="t-black">ٱهْدِنَا</span> <span class="t-bold">ٱلصِّرَٰطَ</span> <span class="t-qalqala">ٱلْمُسْتَقِيمَ</span> ۝ 
                <span class="t-bold">صِرَٰطَ</span> <span class="t-black">ٱلَّذِينَ</span> <span class="t-ghunna">أَنْعَمْتَ</span> <span class="t-black">عَلَيْهِمْ</span> <span class="t-idgham">غَيْرِ</span> <span class="t-madd">ٱلْمَغْضُوبِ</span> <span class="t-black">عَلَيْهِمْ</span> <span class="t-black">وَلَا</span> <span class="t-madd" style="font-size: 2.5rem;">ٱلضَّآلِّينَ</span> ۝
            </div>
            
            <div style="margin-top: 3rem; padding-top: 1.5rem; border-top: 1px solid rgba(255,255,255,0.1); display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center;">
                <span class="t-ghunna" style="font-size: 0.9rem;"><i class="fa-solid fa-circle"></i> Ghunna / Ikhfa (Green)</span>
                <span class="t-qalqala" style="font-size: 0.9rem;"><i class="fa-solid fa-circle"></i> Qalqala (Blue)</span>
                <span class="t-idgham" style="font-size: 0.9rem;"><i class="fa-solid fa-circle"></i> Idgham (Purple)</span>
                <span class="t-madd" style="font-size: 0.9rem;"><i class="fa-solid fa-circle"></i> Madd (Red)</span>
                <span class="t-bold" style="font-size: 0.9rem;"><i class="fa-solid fa-circle"></i> Thick Letters (Gold)</span>
            </div>
        </div>
    `;
    updateDynamicTranslations();
}

function renderNamaz(container) {
    container.innerHTML = `
        <h2 class="section-title text-center" data-en="Method of Salah (Namaz)" data-ur="طریقہ نماز" data-ar="طريقة الصلاة">Method of Salah (Namaz)</h2>
        <div style="display: flex; flex-direction: column; gap: 2rem; max-width: 800px; margin: 0 auto;">
            <div class="course-card" style="text-align: left; direction: ltr;">
                <h3 style="color: var(--primary); margin-bottom: 1rem;" data-en="1. Takbeer-e-Tahreema" data-ur="۱۔ تکبیر تحریمہ" data-ar="١. تكبيرة الإحرام">1. Takbeer-e-Tahreema</h3>
                <div class="arabic-text" style="font-size: 2.5rem; margin-bottom: 1rem;">اللَّهُ أَكْبَرُ</div>
                <p><strong>Translation:</strong> Allah is the greatest.</p>
            </div>
            <div class="course-card" style="text-align: left; direction: ltr;">
                <h3 style="color: var(--primary); margin-bottom: 1rem;" data-en="2. Sana" data-ur="۲۔ ثناء" data-ar="٢. الثناء">2. Sana</h3>
                <div class="arabic-text" style="font-size: 2rem; margin-bottom: 1rem;">سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ وَلَا إِلَهَ غَيْرُكَ</div>
                <p><strong>Translation:</strong> Glory be to You, O Allah, and all praises are due unto You, and blessed is Your name and high is Your majesty and none is worthy of worship but You.</p>
            </div>
        </div>
    `;
    updateDynamicTranslations();
}

function renderKalimas(container) {
    container.innerHTML = `
        <h2 class="section-title text-center" data-en="Six Kalimas" data-ur="چھ کلمے" data-ar="الكلمات الست">Six Kalimas</h2>
        <div style="display: flex; flex-direction: column; gap: 2rem; max-width: 800px; margin: 0 auto;">
            <div class="course-card">
                <h3 style="color: var(--primary); margin-bottom: 1rem;" data-en="First Kalima (Tayyab)" data-ur="پہلا کلمہ (طیب)" data-ar="الكلمة الأولى (الطيب)">First Kalima (Tayyab)</h3>
                <div class="arabic-text" style="font-size: 2.5rem; margin-bottom: 1rem;">لَا إِلَٰهَ إِلَّا ٱللَّٰهُ مُحَمَّدٌ رَسُولُ ٱللَّٰهِ</div>
                <p dir="ltr" style="text-align: left; margin-bottom: 0.5rem"><strong>English:</strong> There is no God but Allah, Muhammad (PBUH) is the messenger of Allah.</p>
                <p dir="rtl" style="text-align: right; font-family: var(--font-ur);"><strong>اردو:</strong> اللہ کے سوا کوئی معبود نہیں، محمد صلی اللہ علیہ و سلم اللہ کے رسول ہیں۔</p>
            </div>
        </div>
    `;
    updateDynamicTranslations();
}

function renderDuas(container) {
    container.innerHTML = `
        <h2 class="section-title text-center" data-en="Daily Duas for Kids" data-ur="بچوں کے لئے روزمرہ کی دعائیں" data-ar="أدعية يومية للأطفال">Daily Duas for Kids</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem;">
            <div class="course-card">
                <div class="card-icon" style="font-size: 2rem;"><i class="fa-solid fa-moon"></i></div>
                <h3 data-en="Dua Before Sleeping" data-ur="سونے سے پہلے کی دعا" data-ar="دعاء قبل النوم">Dua Before Sleeping</h3>
                <div class="arabic-text" style="font-size: 2rem; margin: 1.5rem 0;">اللَّهُمَّ بِاسْمِكَ أَمُوتُ وَأَحْيَا</div>
                <p>O Allah, with Your name I die and I live.</p>
            </div>
            
            <div class="course-card">
                <div class="card-icon" style="font-size: 2rem;"><i class="fa-solid fa-utensils"></i></div>
                <h3 data-en="Dua Before Eating" data-ur="کھانا کھانے سے پہلے کی دعا" data-ar="دعاء قبل الأكل">Dua Before Eating</h3>
                <div class="arabic-text" style="font-size: 2rem; margin: 1.5rem 0;">بِسْمِ اللَّهِ وَعَلَى بَرَكَةِ اللَّهِ</div>
                <p>In the name of Allah and with the blessings of Allah.</p>
            </div>
        </div>
    `;
    updateDynamicTranslations();
}

// Utility to re-translate elements injected dynamically if language is not English
function updateDynamicTranslations() {
    document.getElementById('dynamic-content').querySelectorAll('[data-en]').forEach(el => {
        const translatedText = el.getAttribute(`data-${currentLang}`);
        if (translatedText) el.innerText = translatedText;
    });
}
