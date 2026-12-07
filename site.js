/* Brooklyn Business School — Student LMS (preview build, sample data only) */
(function () {
  'use strict';

  /* ---------- language (EN / AR) ---------- */
  var BBS_AR = {"Brooklyn Business School": "كلية بروكلين لإدارة الأعمال", "Student Learning": "بوابة تعلّم الطلاب", "Learning": "التعلّم", "My Courses": "مقرراتي", "Lecture Player": "مشغّل المحاضرات", "AI Quiz Studio": "استوديو الاختبارات الذكية", "Progress & Certificates": "التقدّم والشهادات", "Study Programs": "البرامج الدراسية", "Account": "الحساب", "Sign out": "تسجيل الخروج", "Nadia Al-Mansoor": "نادية المنصور", "MBA · Cohort 27": "ماجستير إدارة الأعمال · الدفعة 27", "Preview build · sample data": "نسخة معاينة · بيانات تجريبية", "Marketing Management": "إدارة التسويق", "Marketing Management · Brooklyn Business School": "إدارة التسويق · كلية بروكلين لإدارة الأعمال", "My Courses · Brooklyn Business School": "مقرراتي · كلية بروكلين لإدارة الأعمال", "Student sign in · Brooklyn Business School": "تسجيل دخول الطالب · كلية بروكلين لإدارة الأعمال", "Lecture Player · Marketing Management": "مشغّل المحاضرات · إدارة التسويق", "Progress & Certificates · Brooklyn Business School": "التقدّم والشهادات · كلية بروكلين لإدارة الأعمال", "AI Quiz · Marketing Management": "الاختبار الذكي · إدارة التسويق", "Reset password · Brooklyn Business School": "إعادة تعيين كلمة المرور · كلية بروكلين لإدارة الأعمال", "Sample quiz · Strategic Management": "اختبار تجريبي · الإدارة الاستراتيجية", "MKTG-540 · Two teacher tracks · Fall 2026 · 11 lectures, 34 videos": "MKTG-540 · مساران لأعضاء هيئة التدريس · خريف 2026 · 11 محاضرة، 34 فيديو", "Continue Lecture 2": "تابع المحاضرة 2", "Course content": "محتوى المقرر", "62% complete · 13 of 21 videos watched": "اكتمل 62% · تمت مشاهدة 13 من 21 فيديو", "Dr. Amin Makram": "د. أمين مكرم", "6 lectures · 21 videos": "6 محاضرات · 21 فيديو", "Dr. Mohamed Zoelfakeer": "د. محمد ذو الفقار", "5 lectures · 13 videos": "5 محاضرات · 13 فيديو", "Lecture 1 · Foundations of marketing strategy": "المحاضرة 1 · أسس الاستراتيجية التسويقية", "3 parts · completed 12 Nov": "3 أجزاء · اكتملت في 12 نوفمبر", "3 parts · completed 14 Nov": "3 أجزاء · اكتملت في 14 نوفمبر", "Review": "مراجعة", "Lecture 2 · Industry structure and the five forces": "المحاضرة 2 · هيكل الصناعة والقوى الخمس", "3 parts · in progress": "3 أجزاء · قيد المتابعة", "Continue": "متابعة", "Lecture 3 · Segmentation and positioning": "المحاضرة 3 · تجزئة السوق والتموضع", "4 parts · unlocks after Lecture 2": "4 أجزاء · تُفتح بعد المحاضرة 2", "3 parts · unlocks after Lecture 2": "3 أجزاء · تُفتح بعد المحاضرة 2", "Lecture 4 · Pricing and channel economics": "المحاضرة 4 · التسعير واقتصاديات قنوات التوزيع", "5 parts": "5 أجزاء", "4 parts": "4 أجزاء", "3 parts": "3 أجزاء", "2 parts": "جزءان", "Lecture 5 · Brand and communications": "المحاضرة 5 · العلامة التجارية والاتصال", "Lecture 6 · Course wrap-up and assessment": "المحاضرة 6 · ختام المقرر والتقييم", "Lecture 1 · Consumer behaviour": "المحاضرة 1 · سلوك المستهلك", "Lecture 2 · Market research methods": "المحاضرة 2 · أساليب بحوث السوق", "Lecture 3 · Digital marketing": "المحاضرة 3 · التسويق الرقمي", "Lecture 4 · Sales management": "المحاضرة 4 · إدارة المبيعات", "Lecture 5 · Review and case study": "المحاضرة 5 · مراجعة ودراسة حالة", "Your progress": "تقدّمك", "This course": "هذا المقرر", "Videos watched": "الفيديوهات التي شاهدتها", "13 of 21": "13 من 21", "Average quiz score": "متوسط درجات الاختبارات", "Last 4 quizzes": "آخر 4 اختبارات", "Course materials": "مواد المقرر", "Written assistant material": "المادة المكتوبة المساعدة", "PDF · all lectures": "PDF · كل المحاضرات", "Open": "فتح", "Number of lectures and their parts": "عدد المحاضرات وأجزائها", "Document · course outline": "مستند · توصيف المقرر", "Important instructions": "تعليمات مهمة", "PDF · read first": "PDF · اقرأه أولاً", "Take the Lecture 2 quiz": "ابدأ اختبار المحاضرة 2", "Fall 2026": "خريف 2026", "6 enrolled courses": "6 مقررات مسجّلة", "Fall 2026 · MBA Cohort 27 · Dr. Amin Makram and faculty": "خريف 2026 · ماجستير إدارة الأعمال، الدفعة 27 · د. أمين مكرم وأعضاء هيئة التدريس", "View progress": "عرض التقدّم", "In progress": "قيد التقدّم", "MKTG-540 · Dr. Amin Makram · 6 lectures · 21 videos": "MKTG-540 · د. أمين مكرم · 6 محاضرات · 21 فيديو", "Open course": "فتح المقرر", "Strategic Management": "الإدارة الاستراتيجية", "STRAT-601 · Prof. David Brooks · 6 modules · 18 videos": "STRAT-601 · أ.د. ديفيد بروكس · 6 وحدات · 18 فيديو", "Open sample quiz": "فتح اختبار تجريبي", "Financial Accounting": "المحاسبة المالية", "FIN-610 · Dr. Hany Sabry · 5 modules · 14 videos": "FIN-610 · د. هاني صبري · 5 وحدات · 14 فيديو", "Continue module 3": "تابع الوحدة 3", "Just started": "بدأت للتو", "Leadership & Governance": "القيادة والحوكمة", "LEAD-505 · Dr. Ellen Youssef · 4 modules · 12 videos": "LEAD-505 · د. إيلين يوسف · 4 وحدات · 12 فيديو", "Start module 1": "ابدأ الوحدة 1", "Operations & Supply Chain": "العمليات وسلاسل الإمداد", "OPS-520 · Dr. Sameh Ibrahim · 5 modules · 15 videos": "OPS-520 · د. سامح إبراهيم · 5 وحدات · 15 فيديو", "Business Analytics": "تحليلات الأعمال", "ANLY-615 · Dr. Marwa Hafez · 4 modules · 12 videos": "ANLY-615 · د. مروة حافظ · 4 وحدات · 12 فيديو", "Continue module 2": "تابع الوحدة 2", "Students in a Brooklyn Business School lecture hall": "طلاب في قاعة محاضرات بكلية بروكلين لإدارة الأعمال", "Where the coursework, lectures and assessments live.": "كل موادك الدراسية ومحاضراتك وتقييماتك في مكان واحد.", "Sign in with the student number and password issued by the school, or with the Google account registered with the school.": "سجّل الدخول برقم الطالب وكلمة المرور الصادرين من الكلية، أو بحساب جوجل المسجّل لدى الكلية.", "MBA · Executive Education · Cairo": "ماجستير إدارة الأعمال · التعليم التنفيذي · القاهرة", "Student sign in": "تسجيل دخول الطالب", "Continue to your courses, lectures and assessments.": "تابع إلى مقرراتك ومحاضراتك وتقييماتك.", "Student number": "رقم الطالب", "e.g. 21904": "مثال: 21904", "Password": "كلمة المرور", "Your password": "اكتب كلمة المرور", "Sign in": "تسجيل الدخول", "Your student number and password were given to you by Brooklyn Business School.": "حصلت على رقم الطالب وكلمة المرور من كلية بروكلين لإدارة الأعمال.", "or": "أو", "Sign in with Google": "الدخول بحساب جوجل", "Use the Google account registered with the school.": "استخدم حساب جوجل المسجّل لدى الكلية.", "Trouble signing in?": "هل تواجه مشكلة في تسجيل الدخول؟", "Reset your password": "إعادة تعيين كلمة المرور", "or contact the registrar at": "أو تواصل مع شؤون الطلاب على", "Enter your student number. In the real system a reset link is emailed to the address registered with the school.": "اكتب رقم الطالب. في النظام الحقيقي يصلك رابط إعادة التعيين على بريدك المسجّل لدى الكلية.", "e.g. 240117": "مثال: 240117", "Send reset link": "إرسال رابط إعادة التعيين", "Back to sign in": "العودة إلى تسجيل الدخول", "Preview build: no real sign-in. Opening the sample student dashboard...": "نسخة معاينة: لا يوجد تسجيل دخول حقيقي. جارٍ فتح لوحة الطالب التجريبية...", "Preview build: no real Google sign-in. Opening the sample student dashboard...": "نسخة معاينة: لا يوجد دخول حقيقي بحساب جوجل. جارٍ فتح لوحة الطالب التجريبية...", "Preview only: no email is sent. Returning to sign in...": "للمعاينة فقط: لم يُرسل أي بريد. جارٍ العودة إلى تسجيل الدخول...", "Lecture 2": "المحاضرة 2", "Dr. Amin Makram · Part 2 of 3 · 24 min": "د. أمين مكرم · الجزء 2 من 3 · 24 دقيقة", "Take the AI quiz": "ابدأ الاختبار الذكي", "Play lecture": "تشغيل المحاضرة", "Play": "تشغيل", "CC": "ترجمة", "Fullscreen": "ملء الشاشة", "Lecture 2 · Part 2 — Applying the five forces to the Egyptian retail market": "المحاضرة 2 · الجزء 2 — تطبيق القوى الخمس على سوق التجزئة المصري", "Sample preview · video connects to the school Drive in the next build": "معاينة تجريبية · سيرتبط الفيديو بمساحة الكلية على درايف في النسخة القادمة", "Lecture notes": "ملاحظات المحاضرة", "AI study assistant": "مساعد الدراسة الذكي", "Industry attractiveness is a structure question, not a competitor count. Five forces set the ceiling on average profitability.": "جاذبية الصناعة مسألة هيكل وليست عدد منافسين. القوى الخمس تحدد سقف الربحية المتوسطة.", "Buyer power rises when switching costs are low and the purchase is a large share of the buyer's cost base.": "تزداد قوة المشتري عندما تنخفض تكلفة التحويل وتمثّل المشتريات حصة كبيرة من تكاليفه.", "Supplier power in this market is concentrated in two distributors; the lecture works through the pricing consequence.": "قوة الموردين في هذا السوق متركزة في موزعين اثنين، وتشرح المحاضرة أثر ذلك على التسعير.", "Substitutes compete on the job to be done, not on product category. Example: informal credit vs. consumer lending.": "البدائل تنافس على المهمة التي يريدها العميل لا على فئة المنتج. مثال: الائتمان غير الرسمي مقابل التمويل الاستهلاكي.", "Next part: mapping the forces onto a scoring grid and deciding where to compete.": "الجزء التالي: وضع القوى في شبكة تقييم وتحديد أين نتنافس.", "Ask about this lecture. In the real build the assistant answers only from the lecture transcript and slides.": "اسأل عن هذه المحاضرة. في النسخة الحقيقية يجيب المساعد من نص المحاضرة والشرائح فقط.", "e.g. Why do low switching costs raise buyer power?": "مثال: لماذا تزيد تكلفة التحويل المنخفضة من قوة المشتري؟", "Ask": "اسأل", "6 lectures · 21 videos · 62% complete": "6 محاضرات · 21 فيديو · اكتمل 62%", "3 parts · completed": "3 أجزاء · اكتملت", "From Lecture 2, around 14:20: the five forces are used as a structure for industry attractiveness, not as a checklist of competitors.": "من المحاضرة 2 عند الدقيقة 14:20: تُستخدم القوى الخمس كإطار لقياس جاذبية الصناعة، لا كقائمة بأسماء المنافسين.", "The lecture notes summarise this in the Week 2 handout, page 3: substitute pressure rises when switching costs are low.": "تلخّص ملاحظات المحاضرة ذلك في مذكرة الأسبوع 2، صفحة 3: يزداد ضغط البدائل عندما تنخفض تكلفة التحويل.", "In this preview the assistant answers with sample text. The real build answers only from the lecture transcript and slides.": "في هذه المعاينة يجيب المساعد بنص تجريبي. النسخة الحقيقية تجيب من نص المحاضرة والشرائح فقط.", "Playing (sample player, no real video)": "قيد التشغيل (مشغّل تجريبي، لا يوجد فيديو حقيقي)", "Preview only: no real file. In the live system this downloads the PDF.": "للمعاينة فقط: لا يوجد ملف حقيقي. في النظام الفعلي يتم تنزيل ملف PDF.", "Academic standing: honors track": "الوضع الأكاديمي: مسار التفوّق", "Download transcript": "تنزيل كشف الدرجات", "Fall 2026 · 38 of 54 lectures completed · updated today": "خريف 2026 · اكتملت 38 من 54 محاضرة · تم التحديث اليوم", "On track": "في المسار الصحيح", "Course completion": "إتمام المقررات", "38 of 54 lectures completed": "اكتملت 38 من 54 محاضرة", "Top 15% of the cohort": "ضمن أفضل 15% في الدفعة", "Study streak": "أيام المذاكرة المتتالية", "12 days": "12 يومًا", "Longest this term: 19 days": "أطول فترة هذا الفصل: 19 يومًا", "Certificates": "الشهادات", "1 verified · 1 in final review": "شهادة موثّقة · وشهادة في المراجعة النهائية", "Fall 2026 term": "فصل خريف 2026", "MKTG-540 · Dr. Amin Makram": "MKTG-540 · د. أمين مكرم", "STRAT-601 · Prof. David Brooks": "STRAT-601 · أ.د. ديفيد بروكس", "FIN-610 · Dr. Hany Sabry": "FIN-610 · د. هاني صبري", "LEAD-505 · Dr. Ellen Youssef": "LEAD-505 · د. إيلين يوسف", "Recent quiz scores": "درجات الاختبارات الأخيرة", "AI assessments": "التقييمات الذكية", "Porter's Five Forces": "القوى الخمس لبورتر", "STRAT-601 · today": "STRAT-601 · اليوم", "Value chain analysis": "تحليل سلسلة القيمة", "STRAT-601 · 3 days ago": "STRAT-601 · منذ 3 أيام", "WACC and beta modelling": "نمذجة متوسط تكلفة رأس المال وبيتا", "FIN-610 · 6 days ago": "FIN-610 · منذ 6 أيام", "Brand equity and pricing": "قيمة العلامة التجارية والتسعير", "MKTG-540 · Oct 28": "MKTG-540 · 28 أكتوبر", "Academic certificates": "الشهادات الأكاديمية", "Verified by the Brooklyn Business School registrar": "موثّقة من شؤون الطلاب بكلية بروكلين لإدارة الأعمال", "Issued · Oct 30, 2026": "صدرت · 30 أكتوبر 2026", "Strategic Brand & Growth Marketing": "العلامة التجارية الاستراتيجية وتسويق النمو", "Awarded for completing all six modules with a 92% final assessment average. Credential ID BBS-2026-MKTG-8419.": "تُمنح لإتمام الوحدات الست بمتوسط 92% في التقييم النهائي. رقم الشهادة BBS-2026-MKTG-8419.", "Prof. David Brooks": "أ.د. ديفيد بروكس", "Download certificate": "تنزيل الشهادة", "Issued · Sep 18, 2026": "صدرت · 18 سبتمبر 2026", "Quantitative Business Foundations": "أسس الأعمال الكمية", "Awarded for completing the pre-term executive analytics sequence. Credential ID BBS-2026-QBF-3104.": "تُمنح لإتمام مسار التحليلات التنفيذية التمهيدي قبل الفصل الدراسي. رقم الشهادة BBS-2026-QBF-3104.", "Office of Graduate Studies": "مكتب الدراسات العليا", "Sample quiz": "اختبار تجريبي", "Porter's Five Forces · sample quiz": "القوى الخمس لبورتر · اختبار تجريبي", "Five questions from the Strategic Management module. Same format as the graded quizzes.": "خمسة أسئلة من وحدة الإدارة الاستراتيجية، بنفس صيغة الاختبارات المُقيَّمة.", "Sample quiz · not graded": "اختبار تجريبي · غير مُقيَّم", "Next question": "السؤال التالي", "Back to courses": "العودة إلى المقررات", "AI quiz": "الاختبار الذكي", "Generated from Lecture 2": "مُنشأ من المحاضرة 2", "AI quiz · Lecture 2": "الاختبار الذكي · المحاضرة 2", "Five questions generated from this lecture. One at a time, with an explanation after each answer.": "خمسة أسئلة مُنشأة من هذه المحاضرة، سؤال بعد سؤال، مع شرح بعد كل إجابة.", "Sample questions · generated content is placeholder text": "أسئلة تجريبية · المحتوى المُنشأ هنا نص مؤقت", "Generate a new quiz with AI": "إنشاء اختبار جديد بالذكاء الاصطناعي", "Save and view progress": "حفظ وعرض التقدّم", "Quiz results feed the course progress panel. In the real build, questions come from the lecture transcript and answers are stored against your student record.": "تُغذّي نتائج الاختبار لوحة تقدّم المقرر. في النسخة الحقيقية تأتي الأسئلة من نص المحاضرة وتُحفظ الإجابات في سجلك الدراسي.", "Correct": "إجابة صحيحة", "Not quite": "ليست دقيقة تمامًا", "See score": "عرض الدرجة", "Strong pass": "نجاح متميّز", "Pass": "نجاح", "Review the lecture and retry": "راجع المحاضرة وأعد المحاولة", "What does the five forces framework actually measure?": "ماذا يقيس إطار القوى الخمس فعلًا؟", "How many competitors operate in the industry": "عدد المنافسين العاملين في الصناعة", "The structural pressure on industry profitability": "الضغط الهيكلي على ربحية الصناعة", "The market share of the largest player": "الحصة السوقية لأكبر شركة", "How fast the industry is growing": "سرعة نمو الصناعة", "The framework describes the structure that sets the ceiling on average profitability. Competitor count is only one input, and often not the decisive one.": "يصف الإطار الهيكل الذي يحدد سقف الربحية المتوسطة. عدد المنافسين مجرد عنصر واحد، وغالبًا ليس العنصر الحاسم.", "Buyer power is strongest when:": "تكون قوة المشتري في أقصى درجاتها عندما:", "Buyers are numerous and fragmented": "يكون المشترون كثيرين ومتفرقين", "Switching costs are low and the purchase is large relative to buyer cost": "تنخفض تكلفة التحويل وتكون المشتريات كبيرة بالنسبة لتكاليف المشتري", "The product is highly differentiated": "يكون المنتج شديد التميّز", "Suppliers are concentrated": "يكون الموردون متركّزين", "Low switching costs make leaving cheap, and a large spend makes the buyer care enough to negotiate. Together they move value from the industry to the buyer.": "انخفاض تكلفة التحويل يجعل الانتقال رخيصًا، والإنفاق الكبير يدفع المشتري إلى التفاوض. وبذلك تنتقل القيمة من الصناعة إلى المشتري.", "In the retail case discussed, why did two distributors create supplier power?": "في حالة التجزئة التي نوقشت، لماذا منح وجود موزعين اثنين قوةً للموردين؟", "They owned the retail outlets": "لأنهما يملكان منافذ البيع", "They controlled access to the products the market needed": "لأنهما يتحكمان في وصول السوق إلى المنتجات التي يحتاجها", "They advertised more than competitors": "لأنهما يعلنان أكثر من المنافسين", "They offered the lowest prices": "لأنهما يقدمان أقل الأسعار", "Concentration on the supply side gives those distributors leverage over terms, because the market cannot easily route around them.": "تركّز جانب العرض يمنح هذين الموزعين نفوذًا على الشروط، لأن السوق لا يستطيع تجاوزهما بسهولة.", "A substitute is best identified by:": "يُعرَّف البديل بأفضل صورة من خلال:", "The product category it belongs to": "فئة المنتج التي ينتمي إليها", "The price point it sits at": "مستوى السعر الذي يقع عنده", "The job the customer is trying to get done": "المهمة التي يريد العميل إنجازها", "Whether it is sold online": "ما إذا كان يُباع عبر الإنترنت", "Substitutes compete for the same job to be done. That is why informal credit can substitute for consumer lending even though it is not a loan product.": "البدائل تتنافس على المهمة نفسها. لذلك يمكن للائتمان غير الرسمي أن يحلّ محل التمويل الاستهلاكي رغم أنه ليس منتج قرض.", "What is the practical use of scoring the five forces?": "ما الفائدة العملية من تقييم القوى الخمس بالدرجات؟", "To rank industries before choosing where to compete": "ترتيب الصناعات قبل اختيار أين نتنافس", "To set the marketing budget": "تحديد ميزانية التسويق", "To calculate the break-even point": "حساب نقطة التعادل", "To decide the number of sales staff": "تحديد عدد فريق المبيعات", "The scoring grid is a comparison tool: it makes the choice of where to compete explicit instead of intuitive.": "شبكة التقييم أداة مقارنة: تجعل اختيار ساحة المنافسة واضحًا بدلًا من أن يكون بالحدس.", "Threat of new entry is lowest when:": "يكون تهديد دخول منافسين جدد في أدنى مستوياته عندما:", "Capital requirements are low and the market is growing": "تكون متطلبات رأس المال منخفضة والسوق في نمو", "Incumbents have scale, brand and distribution advantages": "تتمتع الشركات القائمة بمزايا الحجم والعلامة التجارية والتوزيع", "Regulation is light": "تكون القوانين المنظّمة خفيفة", "Customers can switch suppliers easily": "يستطيع العملاء تغيير الموردين بسهولة", "Entry barriers are what keep new capacity out. Scale, brand and distribution are the classic durable ones.": "حواجز الدخول هي ما يُبقي الطاقات الجديدة خارج السوق، والحجم والعلامة التجارية والتوزيع من أكثرها استدامة.", "Rivalry between existing competitors tends to intensify when:": "تميل المنافسة بين الشركات القائمة إلى الاشتداد عندما:", "Industry growth is slow and fixed costs are high": "يكون نمو الصناعة بطيئًا وتكون التكاليف الثابتة مرتفعة", "Products are strongly differentiated": "تكون المنتجات شديدة التمايز", "There are few competitors of equal size": "يوجد عدد قليل من المنافسين المتساوين في الحجم", "Switching costs are high": "تكون تكلفة التحويل مرتفعة", "Slow growth pushes firms to take share from each other, and high fixed costs create pressure to fill capacity.": "النمو البطيء يدفع الشركات إلى انتزاع الحصة من بعضها، وارتفاع التكاليف الثابتة يضغط عليها لملء طاقتها.", "Which is a supplier-side force, not a buyer-side one?": "أيٌّ مما يلي قوة من جانب الموردين وليست من جانب المشترين؟", "Price sensitivity of large institutional clients": "حساسية العملاء المؤسسيين الكبار للسعر", "Concentration of input providers relative to the industry": "تركّز مزوّدي المدخلات مقارنةً بالصناعة", "Availability of substitute services": "توفّر الخدمات البديلة", "Customer loyalty programmes": "برامج ولاء العملاء", "Supplier power comes from the structure of the input market: concentration, switching cost for the industry, and the importance of the input.": "تنبع قوة الموردين من هيكل سوق المدخلات: التركّز، وتكلفة التحويل على الصناعة، وأهمية المدخل.", "A firm in a structurally unattractive industry can still earn returns by:": "يمكن لشركة تعمل في صناعة غير جذابة هيكليًا أن تحقق عوائد من خلال:", "Waiting for the industry to improve": "انتظار تحسّن الصناعة", "Choosing a position where the forces are weakest": "اختيار موقع تكون فيه القوى أضعف ما يمكن", "Cutting price below cost": "خفض السعر إلى ما دون التكلفة", "Copying the market leader's full offer": "نسخ عرض رائد السوق بالكامل", "Structure sets the average. Strategy is about finding or creating a position where the pressures are lighter.": "الهيكل يحدد المتوسط، أما الاستراتيجية فهي إيجاد أو صنع موقع تكون فيه الضغوط أخف.", "The most common mistake when applying the framework is:": "أكثر الأخطاء شيوعًا عند تطبيق الإطار هو:", "Treating it as a one-off checklist instead of a dynamic analysis": "التعامل معه كقائمة تحقق لمرة واحدة بدلًا من تحليل متجدد", "Using it for a single business unit": "استخدامه لوحدة أعمال واحدة", "Comparing two industries": "المقارنة بين صناعتين", "Involving the leadership team": "إشراك فريق القيادة", "Forces move as regulation, technology and capacity change. A snapshot taken once stops being true.": "تتحرك القوى مع تغيّر القوانين والتكنولوجيا والطاقة الإنتاجية، واللقطة التي تؤخذ مرة واحدة تفقد صحتها.", "NA": "ن م"};
  var LANG = 'en';
  try { LANG = localStorage.getItem('bbs_lang') === 'ar' ? 'ar' : 'en'; } catch (e) {}
  var DIG = '٠١٢٣٤٥٦٧٨٩';
  function numify(s) {
    if (LANG !== 'ar') return s;
    return String(s).split(/(\s+)/).map(function (tok) {
      if (/[A-Za-z]/.test(tok)) return tok;
      return tok.replace(/\d/g, function (d) { return DIG[+d]; }).replace(/(\d|[٠-٩])\.(?=[٠-٩])/g, '$1٫').replace(/%/g, '٪');
    }).join('');
  }
  function tr(en) {
    if (LANG !== 'ar') return en;
    var a = BBS_AR[en];
    return numify((a === undefined ? en : a).replace(/ · /g, ' – '));
  }
  window.BBS = { t: tr, n: numify, lang: function () { return LANG; } };
  
  function applyLang() {
    var ar = LANG === 'ar';
    document.documentElement.lang = LANG;
    document.documentElement.dir = ar ? 'rtl' : 'ltr';
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var n, list = [];
    while ((n = w.nextNode())) {
      var p = n.parentNode;
      if (!p || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.nodeName) || (p.closest && p.closest('[data-i18n-skip]'))) continue;
      list.push(n);
    }
    list.forEach(function (node) {
      if (node.__en === undefined) node.__en = node.nodeValue;
      var orig = node.__en, norm = orig.replace(/\s+/g, ' ').trim();
      if (!norm) return;
      if (!ar) { node.nodeValue = orig; return; }
      var lead = orig.match(/^\s*/)[0], trail = orig.match(/\s*$/)[0];
      node.nodeValue = lead + tr(norm) + trail;
    if (/^[\d\s.%:\/·\-]+$/.test(norm) && node.parentNode.style) node.parentNode.style.unicodeBidi = 'isolate';
    });
    document.querySelectorAll('[placeholder],[aria-label],[title],[alt]').forEach(function (el) {
      if (el.closest('[data-i18n-skip]')) return;
      ['placeholder', 'aria-label', 'title', 'alt'].forEach(function (a) {
        if (!el.hasAttribute(a)) return;
        el.__enA = el.__enA || {};
        if (el.__enA[a] === undefined) el.__enA[a] = el.getAttribute(a);
        el.setAttribute(a, ar ? tr(el.__enA[a].trim()) : el.__enA[a]);
      });
    });
    if (document.__enTitle === undefined) document.__enTitle = document.title;
    document.title = ar ? tr(document.__enTitle) : document.__enTitle;
    var tg = document.getElementById('langToggle');
    if (tg) { tg.textContent = ar ? 'English' : 'العربية'; tg.setAttribute('aria-label', ar ? 'Switch to English' : 'التبديل إلى العربية'); }
  }
  function setLang(l) {
    LANG = l;
    try { localStorage.setItem('bbs_lang', l); } catch (e) {}
    applyLang();
    paintTheme();
    window.dispatchEvent(new Event('bbslang'));
  }
  function initLang() {
    var tg = document.createElement('button');
    tg.type = 'button'; tg.id = 'langToggle'; tg.className = 'lang-toggle';
    tg.setAttribute('data-i18n-skip', '');
    tg.addEventListener('click', function () { setLang(LANG === 'ar' ? 'en' : 'ar'); });
    var th = document.createElement('button');
    th.type = 'button'; th.id = 'themeToggle'; th.className = 'theme-toggle';
    th.setAttribute('data-i18n-skip', '');
    th.addEventListener('click', function () {
      THEME = THEME === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('bbs_theme', THEME); } catch (e) {}
      paintTheme();
    });
    var bar = document.querySelector('.topbar-actions');
    if (bar) { bar.insertBefore(th, bar.firstChild); bar.insertBefore(tg, bar.firstChild); }
    else { var fl = document.createElement('div'); fl.className = 'floating-tools'; fl.appendChild(tg); fl.appendChild(th); document.body.appendChild(fl); }
    applyLang();
    paintTheme();
  }
  
  

  /* ---------- theme (light / dark) ---------- */
  var THEME = 'light';
  try { THEME = localStorage.getItem('bbs_theme') === 'dark' ? 'dark' : 'light'; } catch (e) {}
  var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  function paintTheme() {
    document.documentElement.setAttribute('data-theme', THEME);
    var b = document.getElementById('themeToggle');
    if (b) {
      b.innerHTML = THEME === 'dark' ? SUN : MOON;
      var ar = document.documentElement.lang === 'ar';
      b.setAttribute('aria-label', THEME === 'dark' ? (ar ? 'الوضع الفاتح' : 'Light mode') : (ar ? 'الوضع الداكن' : 'Dark mode'));
      b.title = b.getAttribute('aria-label');
    }
  }
  paintTheme();

  /* ---------- shared nav highlight ---------- */
  function markActive() {
    var here = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('[data-nav]').forEach(function (a) {
      var targets = (a.getAttribute('data-nav') || '').split(',');
      if (targets.indexOf(here) !== -1) { a.classList.add('active'); a.setAttribute('aria-current','page'); }
    });
  }

  /* ---------- sign-in (preview) ---------- */
  function initLogin() {
    var form = document.getElementById('signin');
    if (!form) return;
    var note = document.getElementById('previewNote');
    var say = function (msg) {
      if (!note) return;
      note.textContent = tr(msg);
      note.classList.add('show');
    };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var num = (document.getElementById('studentNumber') || {}).value || '';
      var pw = (document.getElementById('password') || {}).value || '';
      say('Preview build: no real sign-in. Opening the sample student dashboard...');
      setTimeout(function () { location.href = 'courses.html'; }, 500);
    });
    var g = document.getElementById('googleBtn');
    if (g) g.addEventListener('click', function () {
      say('Preview build: no real Google sign-in. Opening the sample student dashboard...');
      setTimeout(function () { location.href = 'courses.html'; }, 500);
    });
  }

  /* ---------- lecture tabs ---------- */
  function initTabs() {
    var tabs = document.querySelectorAll('[data-tab]');
    if (!tabs.length) return;
    tabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        tabs.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        document.querySelectorAll('[data-panel]').forEach(function (p) {
          p.hidden = p.getAttribute('data-panel') !== btn.getAttribute('data-tab');
        });
      });
    });
  }

  /* ---------- study assistant demo ---------- */
  function initAssistant() {
    var form = document.getElementById('askForm');
    if (!form) return;
    var thread = document.getElementById('thread');
    var input = document.getElementById('askInput');
    var replies = [
      'From Lecture 2, around 14:20: the five forces are used as a structure for industry attractiveness, not as a checklist of competitors.',
      'The lecture notes summarise this in the Week 2 handout, page 3: substitute pressure rises when switching costs are low.',
      'In this preview the assistant answers with sample text. The real build answers only from the lecture transcript and slides.'
    ];
    var i = 0;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = (input.value || '').trim();
      if (!q) return;
      var mine = document.createElement('div');
      mine.className = 'bubble me';
      mine.textContent = q;
      thread.appendChild(mine);
      input.value = '';
      setTimeout(function () {
        var r = document.createElement('div');
        r.className = 'bubble';
        r.textContent = tr(replies[i % replies.length]);
        i += 1;
        thread.appendChild(r);
        thread.scrollTop = thread.scrollHeight;
      }, 420);
    });
  }


  /* ---------- preview-only buttons ---------- */
  function toast(msg) {
    var t = document.getElementById('toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = tr(msg); t.classList.add('show');
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }
  function initPreviewButtons() {
    document.querySelectorAll('.btn[type="button"]').forEach(function (b) {
      if (/Download/.test(b.textContent)) b.addEventListener('click', function () { toast('Preview only: no real file. In the live system this downloads the PDF.'); });
    });
    var play = document.querySelector('.play-btn');
    if (play) {
      var bar = document.getElementById('seekBar'), cur = document.getElementById('curT');
      var mini = document.getElementById('miniPlay'), pct = 34, timer = null, speed = 1;
      var pi = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5l11 7-11 7z"/></svg>';
      var pa = '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/></svg>';
      var stage = document.querySelector('.player .stage');
      function paint() {
        if (bar) bar.style.width = pct + '%';
        var s = Math.round(24 * 60 * pct / 100);
        if (cur) cur.textContent = numify(('0' + Math.floor(s / 60)).slice(-2) + ':' + ('0' + (s % 60)).slice(-2));
      }
      function toggle() {
        if (timer) { clearInterval(timer); timer = null; play.innerHTML = pi; if (mini) mini.innerHTML = pi; if (stage) stage.style.opacity = 1; return; }
        play.innerHTML = pa; if (mini) mini.innerHTML = pa; if (stage) stage.style.opacity = .35;
        timer = setInterval(function () { pct = pct >= 100 ? 0 : pct + 0.4 * speed; paint(); }, 250);
      }
      play.addEventListener('click', toggle);
      if (mini) mini.addEventListener('click', toggle);
      var seek = document.querySelector('.controls .seek');
      if (seek) seek.addEventListener('click', function (e) { var r = seek.getBoundingClientRect(); pct = Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100)); paint(); });
      var sp = document.getElementById('speedBtn');
      if (sp) sp.addEventListener('click', function () { var o = [1, 1.25, 1.5, 2]; speed = o[(o.indexOf(speed) + 1) % o.length]; sp.textContent = speed + 'x'; });
      var cc = document.getElementById('ccBtn');
      if (cc) cc.addEventListener('click', function () { cc.classList.toggle('on'); var c = document.querySelector('.player .caption'); if (c) c.style.display = cc.classList.contains('on') ? 'none' : ''; });
      var fs = document.getElementById('fsBtn');
      if (fs) fs.addEventListener('click', function () { var p = document.querySelector('.player'); if (p.requestFullscreen) p.requestFullscreen(); });
      window.addEventListener('bbslang', paint);
      paint();
    }
  }
  function initTeachers() {
    var tb = document.querySelectorAll('[data-teacher]');
    tb.forEach(function (b) {
      b.addEventListener('click', function () {
        tb.forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        document.querySelectorAll('[data-tpanel]').forEach(function (p) { p.hidden = p.getAttribute('data-tpanel') !== b.getAttribute('data-teacher'); });
      });
    });
  }

  /* ---------- quiz engine ---------- */
  function initQuiz() {
    var root = document.getElementById('quiz');
    if (!root) return;
    var data;
    try { data = JSON.parse(document.getElementById('quizData').textContent); } catch (e) { return; }

    var idx = 0, score = 0, answered = false;
    var qnum = document.getElementById('qnum');
    var dots = document.getElementById('dots');
    var qtext = document.getElementById('qtext');
    var opts = document.getElementById('opts');
    var fb = document.getElementById('feedback');
    var next = document.getElementById('nextBtn');
    var body = document.getElementById('quizBody');
    var result = document.getElementById('quizResult');

    function renderDots() {
      dots.innerHTML = '';
      data.questions.forEach(function (_, i) {
        var d = document.createElement('span');
        d.className = 'dot' + (i < idx ? ' done' : i === idx ? ' now' : '');
        dots.appendChild(d);
      });
    }

    function render() {
      answered = false;
      var q = data.questions[idx];
      qnum.textContent = LANG === 'ar' ? numify('السؤال ' + (idx + 1) + ' من ' + data.questions.length) : 'Question ' + (idx + 1) + ' of ' + data.questions.length;
      qtext.textContent = tr(q.q);
      fb.className = 'feedback';
      fb.hidden = true;
      fb.innerHTML = '';
      next.hidden = true;
      opts.innerHTML = '';
      q.options.forEach(function (text, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'opt';
        b.innerHTML = '<span class="key">' + (LANG === 'ar' ? 'أبجد'[i] : 'ABCD'[i]) + '</span><span>' + tr(text) + '</span>';
        b.addEventListener('click', function () { choose(i, b); });
        opts.appendChild(b);
      });
      renderDots();
    }

    function choose(i, btn) {
      if (answered) return;
      answered = true;
      var q = data.questions[idx];
      var right = i === q.answer;
      if (right) score += 1;
      Array.prototype.forEach.call(opts.children, function (el, n) {
        el.disabled = true;
        if (n === q.answer) el.classList.add('correct');
        else if (n === i) el.classList.add('wrong');
      });
      fb.hidden = false;
      fb.className = 'feedback ' + (right ? 'ok' : 'no');
      fb.innerHTML = '<b>' + tr(right ? 'Correct' : 'Not quite') + '</b>' + tr(q.explain);
      next.hidden = false;
      next.textContent = tr(idx === data.questions.length - 1 ? 'See score' : 'Next question');
    }

    function showScore() {
      var pct = Math.round((score / data.questions.length) * 100);
      document.getElementById('scoreBig').textContent = numify(score + '/' + data.questions.length);
      document.getElementById('scoreSub').textContent = numify(pct + '%') + (LANG === 'ar' ? ' – ' : ' · ') + tr(pct >= 80 ? 'Strong pass' : pct >= 60 ? 'Pass' : 'Review the lecture and retry');
    }
    window.addEventListener('bbslang', function () { if (!result.hidden) showScore(); else render(); });

    next.addEventListener('click', function () {
      if (idx === data.questions.length - 1) {
        body.hidden = true;
        result.hidden = false;
        var pct = Math.round((score / data.questions.length) * 100);
        showScore();
      } else {
        idx += 1;
        render();
      }
    });

    var regen = document.getElementById('regenBtn');
    if (regen) regen.addEventListener('click', function () {
      idx = 0; score = 0;
      body.hidden = false; result.hidden = true;
      render();
    });

    render();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initLang();
    initPreviewButtons();
    initTeachers();
    markActive();
    initLogin();
    initTabs();
    initAssistant();
    initQuiz();
  });
})();

