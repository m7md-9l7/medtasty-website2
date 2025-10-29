// Global state - using JavaScript variables instead of localStorage
let currentLanguage = 'ar';
let chatHistory = [];

// FAQ Data
const faqData = [
    {
        question_ar: 'من نحن؟',
        question_en: 'Who are we?',
        answer_ar: 'نحن زملاء لكل طالب طب أو طالب في المجال الصحي. مررنا بنفس المراحل التي تمر بها، مررنا بفترة ضياع تمنينا فيها لو أن هناك من مد يد العون لنا كي يسهل علينا فكرة البحث عن مصدر لتلقي المعلومة وتسهيل ذلك علينا. ولهذا نشأت فكرة منصتنا Medtasty كي نكون أداة تسهل حفظ وفهم المعلومة في المجال الصحي. نؤمن أن التعليم الطبي مش لازم يكون جاف وصعب، رؤيتنا هي جعل العلوم الصحية أسهل وأمتع وألذ، بحيث تصل للطالب بطريقة تشبه مذاق شيء يحبه، فيستمتع به ويفهمه ويحتفظ به.',
        answer_en: 'We are companions for every medical student or student in the health field. We went through the same stages you are going through. We went through a period of confusion where we wished someone would lend us a helping hand to make it easier for us to search for a source to receive information. That\'s why our platform Medtasty was created to be a tool that makes it easier to memorize and understand information in the health field. We believe that medical education doesn\'t have to be dry and difficult. Our vision is to make health sciences easier, more enjoyable, and more delicious.',
        keywords_ar: ['من نحن', 'منكم', 'من انتم', 'عنكم', 'معلومات', 'تعريف'],
        keywords_en: ['who are you', 'about you', 'who', 'about', 'information']
    },
    {
        question_ar: 'ما هي الدورات التي نقدمها؟',
        question_en: 'What courses do we offer?',
        answer_ar: 'دوراتنا مقدمة لجميع الطلاب في المجال الصحي (طب، طب أسنان، صيدلة، تمريض، علاج فيزيائي وغيرها...). يمكنك التأكد عما إذا كان الكورس مناسب لك على حسب التخصص والجامعة والدولة التي تدرس بها. نحرص على توفير محتوى تعليمي من مصادر موثوقة بأسلوب مبسط يجمع بين المصداقية في التعليم الطبي وسهولة الحصول على العلم وفهمه.',
        answer_en: 'Our courses are offered to all students in the health field (medicine, dentistry, pharmacy, nursing, physical therapy, and others...). You can check whether the course is suitable for you based on your specialty, university, and country where you study. We ensure to provide educational content from reliable sources in a simplified manner that combines credibility in medical education with ease of obtaining and understanding knowledge.',
        keywords_ar: ['دورات', 'كورسات', 'الدورات', 'الكورسات', 'تقدمون', 'تعليم', 'محاضرات', 'تخصص'],
        keywords_en: ['courses', 'what courses', 'available courses', 'offerings', 'programs', 'classes']
    },
    {
        question_ar: 'ما هي طرق التواصل المتاحة لديكم؟',
        question_en: 'What contact methods are available?',
        answer_ar: 'يمكنك التواصل معنا عبر واتساب وتيليجرام وانستقرام',
        answer_en: 'You can contact us via WhatsApp, Telegram, and Instagram',
        keywords_ar: ['تواصل', 'التواصل', 'اتصال', 'واتساب', 'تيليجرام', 'انستقرام', 'طرق', 'كيف اتواصل'],
        keywords_en: ['contact', 'reach', 'communicate', 'whatsapp', 'telegram', 'instagram', 'how to contact']
    },
    {
        question_ar: 'هل يوجد فيديوهات ومحاضرات مجانية للتجربة؟',
        question_en: 'Are there free videos and lectures for trial?',
        answer_ar: 'نعم يوجد! لدينا فيديوهات مجانية مسجلة على قناة اليوتيوب الخاصة بنا 🥰 يمكنك مشاهدتها للتعرف على أسلوبنا في التدريس وجودة المحتوى قبل الاشتراك.',
        answer_en: 'Yes, there are! We have free videos recorded on our YouTube channel 🥰 You can watch them to get to know our teaching style and content quality before subscribing.',
        keywords_ar: ['مجاني', 'فيديوهات', 'محاضرات', 'تجربة', 'يوتيوب', 'مجانا', 'بدون اشتراك'],
        keywords_en: ['free', 'videos', 'trial', 'youtube', 'sample', 'demo']
    },
    {
        question_ar: 'ما هي طرق الدفع والاشتراك المتاحة؟',
        question_en: 'What payment and subscription methods are available?',
        answer_ar: 'نوفر طرق دفع متعددة حسب موقعك - من داخل مصر طرق دفع محلية متاحة - من داخل السعودية طرق دفع محلية متاحة - من باقي دول العالم طرق دفع دولية متاحة. للمزيد من التفاصيل حول طرق الدفع المتاحة في بلدك، يرجى التواصل معنا.',
        answer_en: 'We provide multiple payment methods depending on your location - From Egypt local payment methods available - From Saudi Arabia local payment methods available - From other countries international payment methods available. For more details about payment methods available in your country, please contact us.',
        keywords_ar: ['دفع', 'الدفع', 'اشتراك', 'سعر', 'تكلفة', 'طريقة الدفع', 'كيف ادفع'],
        keywords_en: ['payment', 'pay', 'subscription', 'price', 'cost', 'how to pay']
    },
    {
        question_ar: 'كيف يمكنني متابعة الكورسات؟',
        question_en: 'How can I follow the courses?',
        answer_ar: 'ستكون متابعة الكورسات عن طريق تطبيق Medtasty الخاص بنا المتاح على جميع المنصات المختلفة - Android و iOS و Huawei و Microsoft. يمكنك تحميل التطبيق والوصول إلى جميع دوراتك بسهولة من أي جهاز.',
        answer_en: 'Courses will be followed through our Medtasty application available on all different platforms - Android, iOS, Huawei, and Microsoft. You can download the app and access all your courses easily from any device.',
        keywords_ar: ['متابعة', 'كيف اتابع', 'التطبيق', 'تطبيق', 'منصة', 'android', 'ios'],
        keywords_en: ['follow', 'how to follow', 'app', 'application', 'platform', 'android', 'ios']
    }
];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initLanguage();
    initNavigation();
    initFAQ();
    initChatbot();
    initScrollAnimations();
});

// Language Toggle
function initLanguage() {
    const langToggle = document.getElementById('langToggle');
    langToggle.addEventListener('click', toggleLanguage);
}

function toggleLanguage() {
    currentLanguage = currentLanguage === 'ar' ? 'en' : 'ar';
    const html = document.documentElement;
    
    if (currentLanguage === 'en') {
        html.setAttribute('lang', 'en');
        html.setAttribute('dir', 'ltr');
    } else {
        html.setAttribute('lang', 'ar');
        html.setAttribute('dir', 'rtl');
    }
    
    updateContent();
}

function updateContent() {
    const elements = document.querySelectorAll('[data-ar][data-en]');
    elements.forEach(el => {
        const content = currentLanguage === 'ar' ? el.getAttribute('data-ar') : el.getAttribute('data-en');
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
            el.placeholder = content;
        } else {
            el.textContent = content;
        }
    });
    
    // Update input placeholder
    const chatInput = document.getElementById('chatbotInput');
    const placeholder = currentLanguage === 'ar' 
        ? chatInput.getAttribute('data-ar-placeholder') 
        : chatInput.getAttribute('data-en-placeholder');
    chatInput.placeholder = placeholder;
}

// Navigation
function initNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navList = document.getElementById('navList');
    const navLinks = document.querySelectorAll('.nav-link');
    
    navToggle.addEventListener('click', () => {
        navList.classList.toggle('active');
    });
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('href');
            const section = document.querySelector(target);
            if (section) {
                section.scrollIntoView({ behavior: 'smooth' });
                navList.classList.remove('active');
            }
        });
    });
    
    // Smooth scroll for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// FAQ Accordion
function initFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            const isActive = faqItem.classList.contains('active');
            
            // Close all FAQ items
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                faqItem.classList.add('active');
            }
        });
    });
}

// Chatbot
function initChatbot() {
    const chatbotButton = document.getElementById('chatbotButton');
    const chatbotModal = document.getElementById('chatbotModal');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotSend = document.getElementById('chatbotSend');
    const chatbotInput = document.getElementById('chatbotInput');
    const newConversation = document.getElementById('newConversation');
    const quickQuestions = document.querySelectorAll('.quick-question');
    
    chatbotButton.addEventListener('click', () => {
        chatbotModal.classList.add('active');
        chatbotInput.focus();
    });
    
    chatbotClose.addEventListener('click', () => {
        chatbotModal.classList.remove('active');
    });
    
    chatbotSend.addEventListener('click', sendMessage);
    
    chatbotInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    newConversation.addEventListener('click', () => {
        chatHistory = [];
        const messagesContainer = document.getElementById('chatbotMessages');
        messagesContainer.innerHTML = `
            <div class="bot-message">
                <div class="message-content" data-ar="مرحباً! كيف يمكنني مساعدتك؟ 😊" data-en="Hello! How can I help you? 😊">
                    ${currentLanguage === 'ar' ? 'مرحباً! كيف يمكنني مساعدتك؟ 😊' : 'Hello! How can I help you? 😊'}
                </div>
            </div>
        `;
    });
    
    quickQuestions.forEach(btn => {
        btn.addEventListener('click', () => {
            const question = btn.getAttribute('data-question');
            const questionText = currentLanguage === 'ar' ? btn.getAttribute('data-ar') : btn.getAttribute('data-en');
            chatbotInput.value = questionText;
            sendMessage();
        });
    });
}

function sendMessage() {
    const input = document.getElementById('chatbotInput');
    const message = input.value.trim();
    
    if (message === '') return;
    
    // Add user message
    addMessage(message, 'user');
    input.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    // Process message and respond
    setTimeout(() => {
        removeTypingIndicator();
        const response = findAnswer(message);
        addMessage(response, 'bot');
    }, 1000);
}

function addMessage(content, sender) {
    const messagesContainer = document.getElementById('chatbotMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = sender === 'user' ? 'user-message' : 'bot-message';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = content;
    
    messageDiv.appendChild(contentDiv);
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    chatHistory.push({ content, sender });
}

function showTypingIndicator() {
    const messagesContainer = document.getElementById('chatbotMessages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'bot-message typing-indicator-container';
    typingDiv.innerHTML = `
        <div class="typing-indicator">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;
    messagesContainer.appendChild(typingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function removeTypingIndicator() {
    const indicator = document.querySelector('.typing-indicator-container');
    if (indicator) {
        indicator.remove();
    }
}

function findAnswer(question) {
    const normalizedQuestion = question.toLowerCase().trim();
    
    // Check each FAQ for keyword matches
    for (const faq of faqData) {
        const keywords = currentLanguage === 'ar' ? faq.keywords_ar : faq.keywords_en;
        
        // Check if any keyword matches
        const hasMatch = keywords.some(keyword => 
            normalizedQuestion.includes(keyword.toLowerCase())
        );
        
        if (hasMatch) {
            return currentLanguage === 'ar' ? faq.answer_ar : faq.answer_en;
        }
    }
    
    // No match found - suggest contact
    if (currentLanguage === 'ar') {
        return 'عذراً، لم أتمكن من إيجاد إجابة دقيقة لسؤالك. يمكنك التواصل معنا مباشرة عبر:\n\n💬 واتساب\n✈️ تيليجرام\n📸 انستقرام\n\nأو يمكنك طرح سؤال آخر من الأسئلة الشائعة.';
    } else {
        return 'Sorry, I couldn\'t find a specific answer to your question. You can contact us directly via:\n\n💬 WhatsApp\n✈️ Telegram\n📸 Instagram\n\nOr you can ask another question from our FAQs.';
    }
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe animated elements
    document.querySelectorAll('.feature-card, .course-card, .faq-item, .contact-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});