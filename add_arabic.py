import re
import os

html_file = 'index.html'
js_file = 'script.js'

with open(html_file, 'r', encoding='utf-8') as f:
    html = f.read()

with open(js_file, 'r', encoding='utf-8') as f:
    js = f.read()

# Dictionary of English to Arabic translation for specific strings found
translations = {
    'Arfa Quran Academy': 'أكاديمية عرفة للقرآن',
    'Home': 'الرئيسية',
    'Services': 'الخدمات',
    'Courses': 'الدورات',
    'Gallery': 'المعرض',
    'About Us': 'معلومات عنا',
    'Contact': 'اتصل بنا',
    'Learn Quran with Tajweed Online': 'تعلم القرآن بالتجويد عبر الإنترنت',
    'Welcome to Arfa Online Quran Academy. Start your journey of learning the Book of Allah with our expert tutors.': 'مرحبًا بكم في أكاديمية عرفة للقرآن عبر الإنترنت. ابدأ رحلتك في تعلم كتاب الله مع معلمينا الخبراء.',
    'Start Learning': 'ابدأ التعلم',
    'Free Trial': 'التجربة المجانية',
    'Our Teachings': 'تعاليمنا',
    'We will teach you all of the following. Whatever you wish to learn, you can learn with us under the guidance of expert tutors.': 'سنعلمك كل ما يلي. كل ما ترغب في تعلمه، يمكنك تعلمه معنا تحت إشراف معلمين خبراء.',
    'Our Comprehensive Syllabus': 'منهجنا الشامل',
    'Noorani Qaida': 'القاعدة النورانية',
    'Colorful Tajweedi Qaida for beginners.': 'القاعدة التجويدية الملونة للمبتدئين.',
    'Quran Majeed': 'القرآن المجيد',
    '16 Lines Tajweedi Quran for recitation.': 'القرآن التجويدي ذو الـ 16 سطرًا للتلاوة.',
    'Namaz-e-Hanafi': 'الصلاة الحنفية',
    'Learn the complete method of Salah with translation.': 'تعلم الطريقة الكاملة للصلاة مع الترجمة.',
    '6 Kalimas': 'الكلمات الست',
    'Memorize the fundamental beliefs of Islam.': 'احفظ المعتقدات الأساسية للإسلام.',
    'Masnoon Duas': 'الأدعية المأثورة',
    'Daily life supplications for kids.': 'أدعية الحياة اليومية للأطفال.',
    'Islamic Environment': 'البيئة الإسلامية',
    'Holy Quran': 'القرآن الكريم',
    'Madina Munawwara': 'المدينة المنورة',
    'Beautiful Masjid': 'مسجد جميل',
    'Learning Environment': 'بيئة التعلم',
    'Back to Courses': 'العودة إلى الدورات',
    'Contact Us': 'اتصل بنا',
    'Get in Touch': 'تواصل معنا',
    'Join Arfa Online Quran Academy today and start your blessed journey.': 'انضم إلى أكاديمية عرفة للقرآن الكريم اليوم وابدأ رحلتك المباركة.',
    'Phone': 'الهاتف',
    'Email': 'البريد الإلكتروني',
    'Address': 'العنوان',
    'Lahore, Pakistan (Online Worldwide)': 'لاهور، باكستان (عبر الإنترنت حول العالم)',
    'Noorani Qaida - Lesson 1': 'القاعدة النورانية - الدرس الأول',
    'Learn the singular letters with Tajweed colors': 'تعلم الحروف المفردة بألوان التجويد',
    'Quran Majeed - Tajweed': 'القرآن المجيد - التجويد',
    'Method of Salah (Namaz)': 'طريقة الصلاة',
    '1. Takbeer-e-Tahreema': '١. تكبيرة الإحرام',
    '2. Sana': '٢. الثناء',
    'Six Kalimas': 'الكلمات الست',
    'First Kalima (Tayyab)': 'الكلمة الأولى (الطيب)',
    'Daily Duas for Kids': 'أدعية يومية للأطفال',
    'Dua Before Sleeping': 'دعاء قبل النوم',
    'Dua Before Eating': 'دعاء قبل الأكل'
}

def replacer(match):
    en_text = match.group(1)
    ur_attr = match.group(2)
    # Check if Arabic attribute already exists
    if 'data-ar=' in match.group(0):
        return match.group(0)
    ar_text = translations.get(en_text, "")
    if ar_text:
        return f'data-en="{en_text}" {ur_attr} data-ar="{ar_text}"'
    else:
        return match.group(0)

# Regex to match data-en="XXX" data-ur="YYY"
pattern = r'data-en="([^"]+)"\s+(data-ur="[^"]+")'

new_html = re.sub(pattern, replacer, html)
new_js = re.sub(pattern, replacer, js)

with open(html_file, 'w', encoding='utf-8') as f:
    f.write(new_html)

with open(js_file, 'w', encoding='utf-8') as f:
    f.write(new_js)

print("Added arabic tags to HTML and JS")
