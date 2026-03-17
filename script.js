document.addEventListener('DOMContentLoaded', function() {
    
    const bookingForm = document.getElementById('dogForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault(); 
            const name = document.getElementById('ownerName').value;
            const selectedPackage = document.getElementById('packageSelect').value;

            if (name.trim() === "" || selectedPackage === "") {
                alert("⚠️ يرجى إدخال الاسم واختيار الحزمة المناسبة.");
            } else {
                alert("✅ شكراً لك يا " + name + "!\nتم استلام طلبك لحزمة (" + selectedPackage + ") بنجاح.\nسنتواصل معك هاتفياً لتأكيد الموعد.");
                bookingForm.reset(); 
            }
        });
    }

    const finalBookingForm = document.getElementById('finalBookingForm');
    if (finalBookingForm) {
        finalBookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const ownerName = document.getElementById('owner').value;
            const dogName = document.getElementById('dogName').value;
            
            alert("🎉 رائع يا " + ownerName + "!\nلقد استلمنا طلب حجز لـ " + dogName + ".\nسنتواصل معك خلال دقائق لتأكيد الموعد.");
            window.location.href = "index.html"; 
        });
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('cName').value;
            alert("شكراً لتواصلك يا " + name + ".\nلقد تم استلام رسالتك وسيرد عليك الفريق خلال 24 ساعة.");
            contactForm.reset();
        });
    }

    const currentPath = window.location.pathname.split("/").pop();
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.style.color = "#e67e22";  
            link.style.borderBottom = "2px solid #e67e22";
        }
    });

    window.addEventListener('scroll', function() {
        const nav = document.querySelector('nav');
        if (window.scrollY > 50) {
            nav.style.background = "#1a252f";
            nav.style.padding = "10px 0";
        } else {
            nav.style.background = "#2c3e50";
            nav.style.padding = "15px 0";
        }
    });

    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const body = document.body;

    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark-mode');
        if (darkModeToggle) darkModeToggle.innerText = '☀️';
    }

    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            
            if (body.classList.contains('dark-mode')) {
                localStorage.setItem('theme', 'dark');
                darkModeToggle.innerText = '☀️';
            } else {
                localStorage.setItem('theme', 'light');
                darkModeToggle.innerText = '🌙';
            }
        });
    }
});