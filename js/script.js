// ===== ЖДЁМ ЗАГРУЗКИ СТРАНИЦЫ =====
document.addEventListener('DOMContentLoaded', function() {
    
    // ===== 1. ФУНКЦИЯ ДЛЯ РАБОТЫ ВКЛАДОК (ТАБОВ) =====
    function initTabs(tabsContainer) {
        const tabButtons = tabsContainer.querySelectorAll('.tab-btn');
        const tabContents = tabsContainer.querySelectorAll('.tab-content');
        
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
               
                tabButtons.forEach(btn => btn.classList.remove('active'));
               
                tabContents.forEach(content => content.classList.remove('active'));
                
                this.classList.add('active');
                
                const tabId = this.getAttribute('data-tab');
                const activeContent = document.getElementById(tabId);
                if (activeContent) {
                    activeContent.classList.add('active');
                }
            });
        });
    }
    
    // Запускаем вкладки для направлений
    const directionsTabs = document.querySelector('.tabs-container');
    if (directionsTabs) {
        initTabs(directionsTabs);
    }
    
    // Запускаем вкладки для преподавателей
    const teachersTabs = document.querySelector('#teachers .tabs-container');
    if (teachersTabs) {
        initTabs(teachersTabs);
    }
    
    // Запускаем вкладки для расписания
    const scheduleTabs = document.querySelector('#schedule .tabs-container');
    if (scheduleTabs) {
        initTabs(scheduleTabs);
    }
    
    // ===== 2. ПЛАВНАЯ ПРОКРУТКА ПРИ КЛИКЕ НА МЕНЮ =====
    const navLinks = document.querySelectorAll('.nav-link, .btn[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Проверяем, что это якорная ссылка
            if (href && href.startsWith('#')) {
                e.preventDefault();
                
                const targetId = href;
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetSection.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // ===== 3. ПОДСВЕТКА АКТИВНОГО РАЗДЕЛА ПРИ ПРОКРУТКЕ =====
    const sections = document.querySelectorAll('section[id]');
    const headerHeight = document.querySelector('.header').offsetHeight;
    
    function highlightNavigation() {
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - headerHeight - 100;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
                currentSection = section.getAttribute('id');
            }
        });
        
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active-link');
            const href = link.getAttribute('href').substring(1);
            if (href === currentSection) {
                link.classList.add('active-link');
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavigation);
    highlightNavigation(); // Вызываем сразу для начальной подсветки
    
    // ===== 4. ОБРАБОТКА ФОРМЫ ЗАПИСИ =====
    const form = document.getElementById('trialForm');
    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    const directionSelect = document.getElementById('direction');
    const messageDiv = document.getElementById('formMessage');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault(); 
          
            const name = nameInput.value.trim();
            const phone = phoneInput.value.trim();
            const direction = directionSelect.value;
            
            messageDiv.className = 'form-message';
            
            if (name === '') {
                messageDiv.textContent = 'Пожалуйста, введите ваше имя';
                messageDiv.classList.add('error');
                nameInput.focus();
                return;
            }
            
            if (name.length < 2) {
                messageDiv.textContent = 'Имя должно содержать минимум 2 буквы';
                messageDiv.classList.add('error');
                nameInput.focus();
                return;
            }
           
            if (phone === '') {
                messageDiv.textContent = 'Пожалуйста, введите номер телефона';
                messageDiv.classList.add('error');
                phoneInput.focus();
                return;
            }
            
            const phoneDigits = phone.replace(/\D/g, '');
            if (phoneDigits.length < 10) {
                messageDiv.textContent = 'Введите корректный номер телефона (минимум 10 цифр)';
                messageDiv.classList.add('error');
                phoneInput.focus();
                return;
            }
            
            if (direction === '') {
                messageDiv.textContent = 'Пожалуйста, выберите направление';
                messageDiv.classList.add('error');
                directionSelect.focus();
                return;
            }
            
            messageDiv.textContent = '✨ Спасибо! Ваша заявка принята. Мы свяжемся с вами в ближайшее время.';
            messageDiv.classList.add('success');
            
            nameInput.value = '';
            phoneInput.value = '';
            directionSelect.value = '';
        });
    }
    
    // ===== 5. МАСКА ДЛЯ ТЕЛЕФОНА =====
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = this.value.replace(/\D/g, ''); // Оставляем только цифры
            
            if (value.length > 0) {
                // Форматируем под российский номер
                if (value.length <= 1) {
                    this.value = '+7 (' + value;
                } else if (value.length <= 4) {
                    this.value = '+7 (' + value.substring(1, 4) + ') ' + value.substring(4);
                } else if (value.length <= 7) {
                    this.value = '+7 (' + value.substring(1, 4) + ') ' + value.substring(4, 7) + '-' + value.substring(7);
                } else if (value.length <= 9) {
                    this.value = '+7 (' + value.substring(1, 4) + ') ' + value.substring(4, 7) + '-' + value.substring(7, 9) + '-' + value.substring(9);
                } else {
                    this.value = '+7 (' + value.substring(1, 4) + ') ' + value.substring(4, 7) + '-' + value.substring(7, 9) + '-' + value.substring(9, 11);
                }
            }
        });
        
        // При потере фокуса проверяем
        phoneInput.addEventListener('blur', function() {
            const value = this.value.replace(/\D/g, '');
            if (value === '7') {
                this.value = '';
            }
        });
        
        // При фокусе, если поле пустое, ставим +7
        phoneInput.addEventListener('focus', function() {
            if (this.value === '') {
                this.value = '+7 (';
            }
        });
    }
    
    // ===== 6. АНИМАЦИЯ ПОЯВЛЕНИЯ ЭЛЕМЕНТОВ ПРИ ПРОКРУТКЕ =====
    const animateElements = document.querySelectorAll('.direction-detail, .teacher-detail, .schedule-wrapper, .signup-form, .signup-contacts');
    
    function checkVisibility() {
        animateElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }
    
    // Устанавливаем начальные стили для анимации
    animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    window.addEventListener('scroll', checkVisibility);
    setTimeout(checkVisibility, 100); // Проверяем после загрузки
    
    // ===== 7. КНОПКА "ЗАПИСАТЬСЯ" В КАРТОЧКАХ НАПРАВЛЕНИЙ =====
    const directionLinks = document.querySelectorAll('.direction-link');
    directionLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const signupSection = document.getElementById('signup');
            if (signupSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = signupSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Автоматически выбираем направление в форме
                const directionName = this.closest('.direction-info')?.querySelector('h3')?.textContent;
                if (directionName && directionSelect) {
                    const options = directionSelect.options;
                    for (let i = 0; i < options.length; i++) {
                        if (options[i].text.includes(directionName)) {
                            directionSelect.selectedIndex = i;
                            break;
                        }
                    }
                }
            }
        });
    });
    
});