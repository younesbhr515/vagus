// ========== STICKY HEADER ==========
const header = document.getElementById('siteHeader');
if (header) {
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 60);
    });
}

// ========== FADE-IN ON SCROLL ==========
const fadeElements = document.querySelectorAll('.fade-in');
const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

fadeElements.forEach(el => observer.observe(el));

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        if (this.getAttribute('href') === '#closing') return;
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

window.dispatchEvent(new Event('scroll'));

// ========== إعداد روابط التواصل ==========
const WHATSAPP_NUMBER = '213776020680';
const TELEGRAM_USERNAME = 'vagusmind';

function setupContactLinks() {
    const whatsappBtn = document.querySelector('.btn-whatsapp');
    const telegramBtn = document.querySelector('.btn-telegram');

    if (whatsappBtn) {
        whatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}`;
        whatsappBtn.target = '_blank';
        whatsappBtn.rel = 'noopener noreferrer';
    }

    if (telegramBtn) {
        telegramBtn.href = `https://t.me/${TELEGRAM_USERNAME}`;
        telegramBtn.target = '_blank';
        telegramBtn.rel = 'noopener noreferrer';
    }
}

window.addEventListener('DOMContentLoaded', setupContactLinks);

// ========== SUPABASE & MODAL ==========
try {


    const modal = document.getElementById('orderModal');
    const orderForm = document.getElementById('orderForm');
    const successMessage = document.getElementById('successMessage');

    if (modal && orderForm && successMessage) {
        document.querySelectorAll('a[href="#closing"]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                modal.classList.add('active');
                orderForm.style.display = 'block';
                successMessage.style.display = 'none';
            });
        });

        window.closeModal = function() {
            modal.classList.remove('active');
        };

        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.remove('active');
        });

        orderForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const customerData = {
                name: document.getElementById('clientName')?.value.trim() || '',
                email: document.getElementById('clientEmail')?.value.trim() || '',
                phone: document.getElementById('clientPhone')?.value.trim() || '',
                company: document.getElementById('company')?.value.trim() || '',
                country: document.getElementById('clientCountry')?.value.trim() || '',
                service: document.getElementById('serviceNeeded')?.value.trim() || '',
                details: document.getElementById('details')?.value.trim() || '',
                status: 'جديد'
            };

            try {
const API_URL = "https://backendd-6gid.onrender.com";

const response = await fetch(`${API_URL}/submit`, {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(customerData)
});

const result = await response.json();

if (!response.ok || !result.success) {
    throw new Error(result.error || "حدث خطأ أثناء الإرسال");
}

if (!response.ok || !result.success) {
    throw new Error(result.error || "حدث خطأ أثناء الإرسال");
}

                orderForm.style.display = 'none';
                successMessage.style.display = 'block';

                setTimeout(() => {
                    orderForm.reset();
                    modal.classList.remove('active');
                    orderForm.style.display = 'block';
                    successMessage.style.display = 'none';
                }, 3000);
            } catch (err) {
                alert('حدث خطأ أثناء الإرسال: ' + err.message);
                console.error('Supabase Error:', err);
            }
        });
    }
} catch (err) {
    console.error('Supabase Initialization Error:', err);
}

// ========== نظام إدارة القوائم المنسدلة (يمنع فتح أكثر من قائمة) ==========
let activeDropdown = null;

function closeAllDropdowns() {
    document.querySelectorAll('.country-dropdown').forEach(drop => {
        drop.classList.remove('active');
    });
    activeDropdown = null;
}

// ========== مكون اختيار الدولة ==========
(function initCountryPicker() {
    if (typeof countries === 'undefined') {
        console.error('قائمة الدول غير موجودة');
        return;
    }

    const countryInput = document.getElementById('countryInput');
    const countryDropdown = document.getElementById('countryDropdown');
    const clientCountry = document.getElementById('clientCountry');
    const phoneInput = document.getElementById('clientPhone');

    if (!countryInput || !countryDropdown || !clientCountry || !phoneInput) return;

    function renderCountries(filter = '') {
        countryDropdown.innerHTML = '';
        const searchTerm = filter.trim().toLowerCase();
        const filtered = countries.filter(c => {
            if (!searchTerm) return true;
            const code = searchTerm.replace(/^\+/, '');
            return (
                c.nameAr.toLowerCase().includes(searchTerm) ||
                c.dialCode.includes(searchTerm) ||
                c.code.toLowerCase().includes(code) ||
                c.dialCode.replace('+', '').includes(code)
            );
        });

        if (!filtered.length) {
            countryDropdown.innerHTML = '<div class="no-results">لا توجد نتائج</div>';
            return;
        }

        filtered.forEach(country => {
            const div = document.createElement('div');
            div.className = 'country-option';
            div.innerHTML = `<span class="flag">${country.flag}</span><span class="name">${country.nameAr}</span><span class="dial-code">${country.dialCode}</span>`;
            div.addEventListener('click', () => {
                countryInput.value = country.nameAr;
                clientCountry.value = country.code;
                phoneInput.value = country.dialCode + ' ';
                closeAllDropdowns();
                phoneInput.focus();
            });
            countryDropdown.appendChild(div);
        });
    }

    countryInput.addEventListener('click', (e) => {
        e.stopPropagation();
        if (countryDropdown.classList.contains('active')) {
            closeAllDropdowns();
        } else {
            closeAllDropdowns();
            renderCountries(countryInput.value);
            countryDropdown.classList.add('active');
            activeDropdown = countryDropdown;
        }
    });

    countryInput.addEventListener('input', (e) => {
        renderCountries(e.target.value);
        if (!countryDropdown.classList.contains('active')) {
            closeAllDropdowns();
            countryDropdown.classList.add('active');
            activeDropdown = countryDropdown;
        }
    });

    renderCountries();
})();

// ========== مكون اختيار الخدمة (بنفس تصميم الدول) ==========
(function initServicePicker() {
    const servicePicker = document.getElementById('servicePicker');
    if (!servicePicker) return;

    const serviceInput = document.getElementById('serviceInput');
    const serviceDropdown = document.getElementById('serviceDropdown');
    const serviceNeeded = document.getElementById('serviceNeeded');

    const services = [
        "متجر إلكتروني",
        "موقع تعريفي",
        "حملة إعلانية",
        "تحسين محركات البحث SEO",
        "أخرى"
    ];

    function renderServices() {
        serviceDropdown.innerHTML = '';
        services.forEach(service => {
            const option = document.createElement('div');
            option.className = 'country-option';
            option.innerHTML = `<span class="name">${service}</span>`;
            option.addEventListener('click', () => {
                serviceInput.value = service;
                serviceNeeded.value = service;
                closeAllDropdowns();
            });
            serviceDropdown.appendChild(option);
        });
    }

    serviceInput.addEventListener('click', (e) => {
        e.stopPropagation();
        if (serviceDropdown.classList.contains('active')) {
            closeAllDropdowns();
        } else {
            closeAllDropdowns();
            renderServices();
            serviceDropdown.classList.add('active');
            activeDropdown = serviceDropdown;
        }
    });

    // إغلاق القوائم عند النقر خارجها
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.country-picker')) {
            closeAllDropdowns();
        }
    });

    renderServices();
})();

// ========== زر التواصل العائم ==========
document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('contactToggle');
    const options = document.getElementById('contactOptions');

    if (!toggle || !options) return;

    toggle.addEventListener('click', () => {
        const isActive = toggle.classList.contains('active');
        if (isActive) {
            // إخفاء الخيارات وإزالة التدوير
            options.classList.remove('show');
            toggle.classList.remove('active');
        } else {
            // إظهار الخيارات وتفعيل التدوير
            options.classList.add('show');
            toggle.classList.add('active');
        }
    });

    // إغلاق القائمة عند النقر خارجها
    document.addEventListener('click', (e) => {
        if (!toggle.contains(e.target) && !options.contains(e.target)) {
            options.classList.remove('show');
            toggle.classList.remove('active');
        }
    });
});
