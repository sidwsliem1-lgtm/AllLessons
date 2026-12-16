const APP_NAME = "جميع الدروس 2ث أزهر";
const STORAGE = { theme: "jami3_theme", history: "jami3_history", progress: "jami3_progress" };

const icons = {
  book: `<svg viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16M8 7h8M8 11h8"/></svg>`,
  moon: `<svg viewBox="0 0 24 24"><path d="M20.5 15.3A8.5 8.5 0 0 1 8.7 3.5 8.5 8.5 0 1 0 20.5 15.3z"/></svg>`,
  sun: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
  chevron: `<svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg>`,
  history: `<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5M12 7v5l3 2"/></svg>`,
  sparkle: `<svg viewBox="0 0 24 24"><path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/></svg>`
};

const subjects = [
  { id: "tawhid", name: "التوحيد", subtitle: "أصول العقيدة ومسائلها", icon: "book", color: "زمردي", points: ["الإيمان بالله تعالى وصفاته", "النبوات والمعجزات", "السمعيات وأحوال الآخرة", "التنزيه وإثبات الصفات", "الفرق في مسائل الاعتقاد", "أدلة وجود الله تعالى", "حقيقة الإيمان والعمل", "الحكمة من بعثة الرسل", "مراتب التوحيد", "أهل السنة والجماعة"] },
  { id: "hadith", name: "الحديث", subtitle: "مختارات الحديث الشريف", icon: "sparkle", color: "نحاسي", points: ["النية وأثرها في العمل", "مراتب الدين", "آداب طلب العلم", "حقوق المسلم", "الصدق والأمانة", "التعاون والتراحم", "ضبط اللسان", "حسن الخلق", "الزهد في الدنيا", "مراقبة الله تعالى"] },
  { id: "shafii", name: "الفقه الشافعي", subtitle: "المختار من الإقناع", icon: "book", color: "أخضر", points: ["أحكام الطهارة", "فرائض الوضوء", "نواقض الوضوء", "أحكام النجاسة", "التيمم", "مواقيت الصلاة", "أركان الصلاة", "سنن الصلاة", "صلاة الجماعة", "صلاة المسافر"] },
  { id: "reading", name: "المطالعة والإنشاء", subtitle: "فهم النص والتعبير", icon: "book", color: "ذهبي", points: ["الفكرة الرئيسة للنص", "المغزى والقيمة", "تحديد الأفكار الفرعية", "معاني المفردات", "مضاد الكلمة", "استخراج الصور", "الترابط بين الفقرات", "عناصر المقال", "المقدمة والخاتمة", "سلامة الأسلوب"] },
  { id: "literature", name: "تاريخ الأدب", subtitle: "العصور واتجاهاتها", icon: "book", color: "قرمزي", points: ["الأدب في العصر الجاهلي", "خصائص الشعر الجاهلي", "النثر الجاهلي", "صدر الإسلام", "الأدب الأموي", "النقائض", "المعلقات", "أعلام الأدب", "تطور أغراض الشعر", "خصائص النثر"] },
  { id: "grammar", name: "النحو", subtitle: "شرح ابن عقيل", icon: "book", color: "أخضر داكن", points: ["المبتدأ والخبر", "كان وأخواتها", "إن وأخواتها", "الفاعل ونائب الفاعل", "المفعول به", "الحال والتمييز", "الاستثناء", "النعت والتوكيد", "العطف والبدل", "إعراب الجمل"] },
  { id: "rhetoric", name: "البلاغة", subtitle: "جمال الأسلوب العربي", icon: "sparkle", color: "وردي", points: ["التشبيه وأركانه", "التشبيه البليغ", "الاستعارة التصريحية", "الاستعارة المكنية", "الكناية", "الخبر والإنشاء", "القصر", "الإيجاز والإطناب", "الطباق والمقابلة", "الجناس والسجع"] },
  { id: "tafsir", name: "تفسير النسفي", subtitle: "فهم آيات الكتاب", icon: "book", color: "أخضر زيتوني", points: ["معاني سورة الحجرات", "آداب التعامل", "التثبت من الأخبار", "الإصلاح بين المؤمنين", "النهي عن السخرية", "اجتناب الظن", "حقوق الأخوة", "التقوى معيار التفاضل", "مقاصد السورة", "دلالات الألفاظ"] },
  { id: "sarf", name: "الصرف الميسر", subtitle: "بنية الكلمة وتحولاتها", icon: "book", color: "أزرق حبر", points: ["الميزان الصرفي", "المجرد والمزيد", "الفعل الصحيح", "الفعل المعتل", "الإعلال بالقلب", "الإعلال بالحذف", "الإبدال", "اسم الفاعل", "اسم المفعول", "صيغ المبالغة"] },
  { id: "firaq", name: "مذكرة الفرق", subtitle: "لمحات في الفرق والعقائد", icon: "sparkle", color: "بنفسجي داكن", points: ["نشأة الفرق", "أهل السنة", "الخوارج", "الشيعة", "المعتزلة", "الأشاعرة", "الماتريدية", "أصول الاختلاف", "موقف العلماء", "أدب الحوار"] },
  { id: "english", name: "اللغة الإنجليزية", subtitle: "A Glimpse of Revelation II", icon: "book", color: "أزرق سماوي", points: ["daily routines and habits", "education and learning", "technology and society", "environment and climate", "travel and culture", "health and wellbeing", "future plans", "grammar in context", "reading comprehension", "writing a short paragraph"] }
];

const typeLabels = { mcq: "اختيار من متعدد" };
const typeIcons = { mcq: "◉" };

// حقائق الدرس — كل حقيقة تنتج 20 صيغة اختيار من متعدد
const coreFacts = {
  tawhid: [
    ["ما الحكم العقلي لوجود الله تعالى؟", "واجب", "مستحيل", "جائز", "ممتنع عادة", "وجود الله تعالى واجب عقلًا."],
    ["ما المقصود بالصفة النفسية؟", "الوجود", "العلم", "القدرة", "الإرادة", "الصفة النفسية هي الوجود فقط."],
    ["ما حكم اتصاف الله تعالى بصفات الكمال؟", "واجب", "مستحيل", "جائز", "مباح فقط", "صفات الكمال واجبة لله تعالى."],
    ["ما الفارق الأساسي بين المعجزة والكرامة؟", "المعجزة تكون للنبي والكرامة للولي", "المعجزة تكون للكافر فقط", "الكرامة مقرونة بالتحدي", "لا فرق بينهما", "المعجزة مقرونة بالتحدي وتظهر على يد النبي، والكرامة للولي."],
    ["ما المقصود بالمعجزة؟", "أمر خارق للعادة يظهر على يد نبي مع التحدي", "خبر عادي يتكرر", "تجربة علمية", "رؤيا منامية فقط", "المعجزة أمر خارق للعادة مقرون بالتحدي."],
    ["أي مما يأتي من الصفات المعنوية؟", "العلم", "الوجود", "القدم", "البقاء", "العلم والقدرة والإرادة من الصفات المعنوية."],
    ["ما حكم إرسال الرسل من جهة العقل؟", "جائز", "واجب", "مستحيل", "ممتنع شرعًا", "إرسال الرسل جائز عقلًا، ووقع فضلًا من الله تعالى."],
    ["ما المراد بالسمعيات؟", "ما يتوقف العلم به على خبر الصادق", "ما يدرك بالحواس فقط", "ما يثبت بالتجربة", "ما يثبت بالعادة", "السمعيات من أمور الغيب التي تعرف بخبر الوحي."],
    ["ما حقيقة الإيمان عند أهل السنة؟", "تصديق بالقلب وإقرار باللسان وعمل بالجوارح", "معرفة عقلية فقط", "قول اللسان دون القلب", "عمل الجوارح بلا تصديق", "الإيمان يجمع التصديق والإقرار والعمل على تفصيل المقرر."],
    ["ما موقف أهل السنة من تشبيه الله تعالى بخلقه؟", "ينزهون الله عن مشابهة الحوادث", "يثبتون المماثلة", "يتوقفون في أصل التوحيد", "ينفون وجود الصفات", "التنزيه عن مشابهة الحوادث أصل مقرر في باب التوحيد."]
  ],
  hadith: [
    ["ما أول مرتبة في حديث جبريل؟", "الإسلام", "الإيمان", "الإحسان", "القيامة", "بدأ الحديث بالسؤال عن الإسلام ثم الإيمان ثم الإحسان."],
    ["ما المقصود بالإحسان في حديث جبريل؟", "أن تعبد الله كأنك تراه فإن لم تكن تراه فإنه يراك", "كثرة المال", "ترك العمل", "حفظ الأنساب", "الإحسان مقام المراقبة والإتقان في العبادة."],
    ["على ماذا تدل قاعدة الأعمال بالنيات؟", "اعتبار قصد المكلف في عمله", "إلغاء العمل الظاهر", "أن النية تغني عن كل شرط", "أن النية لا أثر لها", "النية تميز المقاصد وتؤثر في قبول العمل."],
    ["أي خلق يقابل الأمانة؟", "الخيانة", "الصدق", "الرحمة", "الحلم", "الخيانة ضد الأمانة."],
    ["ما أثر الصدق في سلوك المسلم؟", "يهدي إلى البر", "يؤدي إلى الرياء", "يمنع التوبة", "يسقط الحقوق", "الصدق خلق يورث البر ويبعد عن الفجور."],
    ["ما حكم الغيبة في الحديث النبوي؟", "محرمة", "واجبة", "مندوبة", "مباحة مطلقًا", "الغيبة منهي عنها لأنها ذكر أخيك بما يكره."],
    ["أي عمل يدل على صلة الرحم؟", "زيارة الأقارب والإحسان إليهم", "هجر الأقارب", "إفشاء أسرارهم", "منع حقوقهم", "صلة الرحم تكون بالزيارة والإحسان ودفع القطيعة."],
    ["ما المقصود بطلب العلم في الآداب النبوية؟", "تحصيل العلم النافع مع العمل به", "جمع المعلومات بلا عمل", "طلب الشهرة", "ترك السؤال", "العلم النافع يقترن بالأدب والعمل."],
    ["ما موقف المسلم من جاره؟", "الإحسان إليه وكف الأذى عنه", "إيذاؤه", "هجره دائمًا", "منع حقه", "حق الجار يتضمن الإحسان وكف الأذى."],
    ["ما ثمرة الرحمة بين الناس؟", "التراحم والتعاون", "القطيعة", "التنازع", "الظلم", "الرحمة سبب للتعاون والتآلف."]
  ],
  shafii: [
    ["ما أول فرائض الوضوء عند الشافعية؟", "النية", "غسل الرجلين", "مسح بعض الرأس", "الترتيب", "النية أول فرائض الوضوء عند الشافعية."],
    ["ما القدر المجزئ في مسح الرأس؟", "مسح بعض الرأس", "غسل الرأس كله فقط", "مسح الرقبة", "مسح الوجه", "يكفي مسح بعض الرأس عند الشافعية."],
    ["ما حكم الترتيب في الوضوء الشافعي؟", "فرض", "سنة فقط", "مكروه", "لا يشرع", "الترتيب فرض من فرائض الوضوء."],
    ["ما أول وقت الصلاة؟", "دخول وقتها المعلوم شرعًا", "بعد خروج الوقت", "قبل الطهارة", "بعد النوم فقط", "لا تصح الصلاة قبل دخول الوقت."],
    ["أي مما يأتي من أركان الصلاة؟", "القيام مع القدرة", "ترك الفاتحة", "الأكل", "الكلام العمد", "القيام مع القدرة ركن للقادر في الفرض."],
    ["ما حكم قراءة الفاتحة في الصلاة؟", "ركن", "مكروه", "مباح فقط", "لا تشرع", "قراءة الفاتحة ركن في الصلاة عند الشافعية."],
    ["ما المقصود بالنجاسة العينية؟", "عين قائمة لها جرم أو وصف", "مجرد حدث", "نية الصلاة", "وقت العبادة", "النجاسة العينية ذات حقيقة قائمة تحتاج إزالة."],
    ["متى يشرع التيمم؟", "عند فقد الماء أو تعذر استعماله", "مع القدرة على الماء بلا عذر", "بعد كل وضوء", "في النافلة فقط", "التيمم بدل عند العجز أو الفقد."],
    ["ما حكم صلاة الجماعة في المذهب الشافعي؟", "فرض كفاية", "محرمة", "باطلة دائمًا", "لا تشرع", "الجماعة فرض كفاية في المعتمد."],
    ["ما الذي يوجب سجود السهو؟", "ترك بعض السنن الأبعاض أو الشك في موضعه", "الأكل خارج الصلاة", "دخول الوقت", "الوضوء", "سجود السهو لجبر خلل مخصوص في الصلاة."]
  ],
  reading: [
    ["ما الفكرة الرئيسة للنص؟", "المعنى العام الذي تدور حوله فقراته", "كلمة غريبة فقط", "عنوان جانبي", "علامة الترقيم", "الفكرة الرئيسة تجمع مضمون النص العام."],
    ["ما المقصود بالسياق؟", "الكلام المحيط باللفظ ويعين معناه", "وزن الكلمة", "عدد الحروف", "نوع الخط", "السياق يحدد الدلالة المقصودة من اللفظ."],
    ["أي عنصر يربط بين فقرات المقال؟", "الترابط الفكري وأدوات الربط", "تكرار العنوان فقط", "حذف الفواصل", "إطالة الجمل بلا معنى", "الترابط يجعل النص متماسكًا."],
    ["ما وظيفة المقدمة في المقال؟", "التمهيد للموضوع وجذب القارئ", "إنهاء الموضوع", "عرض النتائج فقط", "حذف الفكرة", "المقدمة تهيئ القارئ لموضوع المقال."],
    ["ما وظيفة الخاتمة؟", "تلخيص الفكرة أو تقديم نتيجة", "بدء موضوع جديد", "تكرار العنوان بلا معنى", "حذف الرأي", "الخاتمة تغلق المعنى بنتيجة أو تلخيص."],
    ["ما المقصود بالقرينة؟", "ما يدل على المعنى المراد", "حرف الجر فقط", "عدد الأسطر", "اسم الكاتب", "القرينة تساعد على فهم الدلالة."],
    ["أي مما يأتي من خصائص الأسلوب الجيد؟", "وضوح الفكرة وسلامة اللغة", "الغموض المتعمد دائمًا", "تكرار الألفاظ بلا حاجة", "إهمال علامات الترقيم", "وضوح الفكرة وسلامة اللغة من خصائص الأسلوب الجيد."],
    ["ما الفرق بين الرأي والحقيقة؟", "الحقيقة قابلة للإثبات والرأي وجهة نظر", "لا فرق", "الرأي دائمًا مثبت", "الحقيقة شعور شخصي", "التمييز بينهما أساس فهم النص."],
    ["ما المقصود بالتلخيص؟", "اختصار النص مع حفظ فكرته الأساسية", "نسخ النص كاملًا", "تغيير الموضوع", "إضافة أفكار خارجية", "التلخيص يحافظ على جوهر النص باختصار."],
    ["ما الذي يحقق وحدة الموضوع؟", "دوران الأفكار حول فكرة مركزية", "تنوع الموضوعات بلا رابط", "حذف الفقرات", "تكرار الجملة نفسها", "وحدة الموضوع تعني اجتماع الأفكار حول محور واحد."]
  ],
  literature: [
    ["بم اشتهر الشعر الجاهلي؟", "قوة الألفاظ وصدق التصوير", "الاعتماد على المصطلحات العلمية", "قلة الخيال", "الاقتصار على النثر", "يمتاز الشعر الجاهلي بجزالة اللفظ وقوة التصوير."],
    ["ما أبرز أغراض الشعر الجاهلي؟", "الفخر والمدح والهجاء والرثاء", "المسرح العلمي", "الرواية الطويلة فقط", "المقال الصحفي", "تعددت أغراض الشعر الجاهلي المعروفة."],
    ["ما أثر الإسلام في الأدب؟", "هذب المعاني ووجهها إلى القيم", "ألغى اللغة", "منع الشعر مطلقًا", "أوقف الخطابة", "وجه الإسلام الأدب نحو القيم والمعاني السامية."],
    ["ما المقصود بالنقائض؟", "قصائد يرد بها شاعر على شاعر محافظًا على الوزن والقافية", "قصائد في الحكمة فقط", "نثر مترجم", "مقامة قصيرة", "النقائض فن شعري قائم على الرد بالمثل."],
    ["ما سمة من سمات الأدب الأموي؟", "ازدهار الشعر السياسي والنقائض", "اختفاء الشعر", "اقتصاره على العلوم", "ظهور الرواية الحديثة", "ازدهرت النقائض والشعر السياسي في العصر الأموي."],
    ["ما مظهر من مظاهر تطور الأدب في صدر الإسلام؟", "ازدهار الخطابة والجدال", "انحسار الشعر تمامًا", "اختفاء النثر", "الاعتماد على الترجمة فقط", "ازدهرت الخطابة في صدر الإسلام للدعوة والدفاع."],
    ["ما المقصود بالمعلقات؟", "قصائد طويلة مختارة من الشعر الجاهلي", "قصائد قصيرة جدًا", "نثر فني", "خطب دينية", "المعلقات قصائد طويلة مختارة من الشعر الجاهلي."],
    ["ما وظيفة الأدب في المجتمع؟", "التعبير عن التجربة والتأثير في الوجدان", "حفظ الأرقام فقط", "إلغاء اللغة", "منع التفكير", "الأدب يعبر عن التجربة ويؤثر في الوجدان."],
    ["ما الفرق بين الشعر والنثر؟", "الشعر يلتزم وزنًا وقافية غالبًا والنثر لا يلتزم بهما", "لا فرق", "النثر موزون دائمًا", "الشعر بلا إيقاع", "الوزن والقافية من أبرز الفوارق الفنية."],
    ["ما المقصود بالخطابة؟", "فن مخاطبة الجمهور للإقناع والتأثير", "قصيدة غنائية", "حوار مسرحي فقط", "تعريف لغوي", "الخطابة تقوم على مخاطبة الجمهور للتأثير."]
  ],
  grammar: [
    ["ما نوع الخبر في جملة: العلمُ نافعٌ؟", "مفرد", "جملة اسمية", "جملة فعلية", "شبه جملة", "الخبر المفرد ما ليس جملة ولا شبه جملة."],
    ["ماذا تفعل كان وأخواتها؟", "ترفع الاسم وتنصب الخبر", "تنصب الاسم وترفع الخبر", "تجزم الفعلين", "تجر الاسم", "كان وأخواتها أفعال ناقصة ترفع الاسم وتنصب الخبر."],
    ["ماذا تفعل إن وأخواتها؟", "تنصب الاسم وترفع الخبر", "ترفع الاسم وتنصب الخبر", "تجزم المضارع", "تجر الخبر", "إن وأخواتها حروف ناسخة تنصب الاسم وترفع الخبر."],
    ["ما الفاعل في: قرأَ الطالبُ الدرسَ؟", "الطالبُ", "الدرسَ", "قرأَ", "لا فاعل", "الفاعل اسم مرفوع أسند إليه الفعل، وهو الطالبُ."],
    ["ما نائب الفاعل في: قُرِئَ الدرسُ؟", "الدرسُ", "قُرِئَ", "ضمير مستتر", "لا نائب فاعل", "نائب الفاعل اسم مرفوع حل محل الفاعل بعد حذفه."],
    ["ما المفعول به في: كتبَ محمدٌ الدرسَ؟", "الدرسَ", "محمدٌ", "كتبَ", "لا مفعول به", "المفعول به اسم منصوب وقع عليه فعل الفاعل."],
    ["ما الحال في: جاءَ زيدٌ راكبًا؟", "راكبًا", "زيدٌ", "جاءَ", "لا حال", "الحال اسم نكرة منصوب يبين هيئة صاحبه."],
    ["ما التمييز في: طابَ محمدٌ نفسًا؟", "نفسًا", "محمدٌ", "طابَ", "لا تمييز", "التمييز اسم نكرة يفسر إبهامًا قبله."],
    ["ما النعت في: جاءَ الرجلُ الكريمُ؟", "الكريمُ", "الرجلُ", "جاءَ", "لا نعت", "النعت تابع يبين صفة في متبوعه ويتبعه في الإعراب."],
    ["ما البدل في: جاءَ أخوك محمدٌ؟", "محمدٌ", "أخوك", "جاءَ", "لا بدل", "البدل تابع مقصود بالحكم بلا واسطة."]
  ],
  rhetoric: [
    ["ما أركان التشبيه؟", "المشبه والمشبه به وأداة التشبيه ووجه الشبه", "المبتدأ والخبر", "اللفظ والمعنى فقط", "القافية والروي", "التشبيه يقوم على أربعة أركان أصلية."],
    ["ما التشبيه البليغ؟", "ما حذفت منه الأداة ووجه الشبه", "ما حذفت منه الأركان كلها", "ما زادت فيه الأداة", "ما خلا من المشبه", "التشبيه البليغ يقتصر غالبًا على المشبه والمشبه به."],
    ["ما الاستعارة التصريحية؟", "ما صرح فيها بالمشبه به وحذف المشبه", "ما صرح بالمشبه وحذف المشبه به", "تشبيه تام", "كناية عن صفة", "التصريحية تصرح بالمشبه به."],
    ["ما الاستعارة المكنية؟", "ما حذف فيها المشبه به ورمز إليه بلازم", "ما حذف فيها المشبه", "تشبيه بأداة", "خبر مؤكد", "المكنية تحذف المشبه به وتبقي لازمًا من لوازمه."],
    ["ما الكناية؟", "تعبير يقصد به معنى ملازم مع جواز إرادة المعنى الأصلي", "لفظ لا معنى له", "تشبيه صريح", "سجع فقط", "الكناية تعتمد على المعنى الملازم."],
    ["ما الخبر؟", "كلام يحتمل الصدق والكذب لذاته", "كلام لا يحتمل شيئًا", "أمر فقط", "استفهام فقط", "الخبر يحتمل الصدق والكذب من حيث ذاته."],
    ["ما الإنشاء؟", "كلام لا يحتمل الصدق والكذب لذاته", "قضية صادقة دائمًا", "تعريف لغوي", "خبر مؤكد", "الإنشاء لا يوصف بصدق أو كذب لذاته."],
    ["ما القصر؟", "تخصيص أمر بآخر بطريق مخصوص", "إطالة الكلام", "حذف المبتدأ", "تكرار القافية", "القصر يفيد تخصيص المقصور بالمقصور عليه."],
    ["ما الطباق؟", "الجمع بين المتضادين", "الجمع بين المترادفين فقط", "حذف المعنى", "تكرار الجملة", "الطباق جمع بين لفظين متضادين."],
    ["ما الجناس؟", "تشابه اللفظين واختلاف المعنى", "تطابق المعنى واللفظ", "تضاد اللفظين", "حذف القافية", "الجناس تشابه في اللفظ مع اختلاف في المعنى."]
  ],
  tafsir: [
    ["ما التوجيه القرآني عند ورود خبر من فاسق؟", "التثبت والتبين", "نشره فورًا", "ترك الصلاة", "قبوله بلا نظر", "تأمر الآية بالتثبت حتى لا يصاب قوم بجهالة."],
    ["ما الإصلاح بين المؤمنين؟", "إزالة أسباب النزاع وإعادة الحق", "زيادة الخصومة", "نشر الخبر", "الانحياز للظالم", "الإصلاح يعيد الأخوة ويمنع استمرار البغي."],
    ["ما النهي الوارد عن السخرية؟", "ألا يسخر قوم من قوم", "السخرية واجبة", "السخرية في العبادة فقط", "السخرية من الغائب مباحة", "نهت السورة عن السخرية والتنابز."],
    ["ما المقصود بالتنابز بالألقاب؟", "دعوة الناس بألقاب يكرهونها", "ذكر الاسم الحسن", "النصيحة", "التعارف", "التنابز أذى باللقب المكروه."],
    ["ما حكم كثير من الظن في الآية؟", "اجتنابه لأن بعضه إثم", "وجوبه كله", "استحبابه دائمًا", "أنه عبادة", "نهت الآية عن كثير من الظن."],
    ["ما النهي المتعلق بالتجسس؟", "عدم تتبع عورات الناس", "طلب العلم", "التثبت من الخبر", "الإصلاح", "التجسس منهي عنه لأنه يفسد الأخوة."],
    ["بم شبهت الغيبة في السورة؟", "بأكل لحم الأخ ميتًا", "بالبناء", "بالزراعة", "بالسفر", "شبهت الغيبة بأكل لحم الأخ الميت تنفيرًا منها."],
    ["ما معيار التفاضل بين الناس؟", "التقوى", "المال", "النسب وحده", "اللون", "التقوى هي معيار الكرامة عند الله."],
    ["ما أصل الناس كما في ختام السورة؟", "شعوب وقبائل للتعارف", "طبقات لا تتعارف", "قبائل للحرب دائمًا", "أجناس بلا صلة", "الاختلاف للتعارف لا للتفاخر."],
    ["ما دلالة ختم الآيات بعلم الله؟", "إحاطة الله بالظاهر والباطن", "غفلة الله", "نفي الحساب", "إلغاء العمل", "ختم الآيات يقرر علم الله وخبرته."]
  ],
  sarf: [
    ["ما وزن كلمة (مُعَلِّم)؟", "مُفَعِّل", "فاعل", "مفعول", "مفعال", "مُعَلِّم على وزن مُفَعِّل لأن أصله عَلَّمَ."],
    ["ما وزن كلمة (استغفر)؟", "استفعل", "أفعل", "تفعّل", "انفعل", "استغفر على وزن استفعل."],
    ["أي مما يأتي فعل مجرد؟", "كتب", "أكرم", "علّم", "استخرج", "الفعل المجرد ما كانت جميع حروفه أصلية."],
    ["أي مما يأتي فعل مزيد؟", "أكرم", "كتب", "جلس", "ذهب", "المزيد ما زيد على حروفه الأصلية حرف أو أكثر."],
    ["أي مما يأتي فعل صحيح سالم؟", "كتب", "قال", "باع", "وعد", "الصحيح السالم ما خلت حروفه الأصلية من العلة والتضعيف."],
    ["أي مما يأتي فعل معتل؟", "قال", "كتب", "جلس", "مدّ", "المعتل ما كان في أصوله حرف علة."],
    ["ما أصل كلمة (قال)؟", "قَوَلَ", "قَالَ", "قَيَلَ", "قُولَ", "أصل قال: قَوَلَ، قُلبت الواو ألفًا لتحركها وانفتاح ما قبلها."],
    ["ما وزن كلمة (كاتب)؟", "فاعل", "فعّال", "مفعال", "فعول", "كاتب اسم فاعل من الثلاثي على وزن فاعل."],
    ["ما وزن كلمة (مكتوب)؟", "مفعول", "فاعل", "مفعال", "فعيل", "مكتوب اسم مفعول من الثلاثي على وزن مفعول."],
    ["أي مما يأتي من صيغ المبالغة؟", "فعّال", "فاعل", "مفعول", "فَعْل", "من صيغ المبالغة فعّال وفعول ومفعال وفعيل وفعل."]
  ],
  firaq: [
    ["ما المقصود بالفرقة في اصطلاح المقرر؟", "جماعة تميزت بآراء عقدية أو فكرية", "قبيلة فقط", "مذهب لغوي", "جماعة رياضية", "الفرقة تطلق على جماعة لها آراء مميزة."],
    ["ما الأصل الذي يجمع أهل السنة؟", "اتباع الكتاب والسنة بفهم السلف", "رفض النصوص", "تقديم الهوى", "إنكار العقيدة", "منهج أهل السنة قائم على الوحي وفهم السلف."],
    ["بم اشتهرت الخوارج؟", "الغلو وتكفير المسلمين بالذنوب", "تعظيم العقل فقط", "إنكار العمل", "ترك العبادة", "من سمات الخوارج الغلو والتكفير."],
    ["ما الموقف من الصحابة عند أهل السنة؟", "محبتهم والترضي عنهم", "سبهم جميعًا", "تكفيرهم", "ترك أخبارهم", "أهل السنة يحبون الصحابة ويترضون عنهم."],
    ["ما أصل الخلاف مع المعتزلة؟", "تقديم العقل على ظاهر النص في مسائل", "إنكار اللغة", "ترك التوحيد", "عبادة الأصنام", "اشتهر المعتزلة بتأويلات عقلية في مسائل الاعتقاد."],
    ["ما وظيفة علم العقيدة؟", "حراسة أصول الإيمان وبيان الأدلة", "جمع الأموال", "تعلم العروض", "تاريخ المدن", "العقيدة تضبط أصول الإيمان وتدفع الشبهات."],
    ["ما المنهج الصحيح في الحوار؟", "العلم والعدل وحسن الأدب", "السخرية والاتهام", "رفع الصوت", "إخفاء الدليل", "الحوار العلمي يقوم على العدل والدليل والأدب."],
    ["ما المقصود بالتكفير؟", "الحكم بخروج المسلم من الإسلام بضوابطه", "وصف كل مخطئ بالكفر", "النصيحة", "الاجتهاد الفقهي", "التكفير حكم خطير له ضوابط ولا يكون بالهوى."],
    ["ما موقف العلماء من الاختلاف السائغ؟", "احترام المخالف مع بيان الراجح بالدليل", "التباغض دائمًا", "إلغاء العلم", "تكفير كل مخالف", "الاختلاف يعالج بالعلم والعدل."],
    ["ما أثر الغلو في الفرق؟", "إفساد الفهم وإشعال الخصومة", "زيادة الوحدة دائمًا", "تحقيق الوسطية", "إلغاء الخلاف", "الغلو يفسد الاعتقاد والسلوك."]
  ],
  english: [
    ["Choose the correct meaning of 'environment'.", "the natural world around us", "a school subject only", "a kind of journey", "a daily meal", "Environment means the natural world around us."],
    ["Which tense is used for a regular habit?", "present simple", "past perfect", "future continuous", "past continuous", "The present simple describes regular habits."],
    ["What is the opposite of 'healthy'?", "unhealthy", "helpful", "wealthy", "active", "Unhealthy is the opposite of healthy."],
    ["Which word is a modal for advice?", "should", "was", "has", "did", "Should is used to give advice."],
    ["What does 'achievement' mean?", "something successfully completed", "a place to live", "a type of weather", "a short question", "Achievement means a successful result."],
    ["Which connector shows contrast?", "however", "because", "therefore", "and", "However introduces contrast."],
    ["What is the comparative form of 'good'?", "better", "gooder", "best", "more good", "The comparative of good is better."],
    ["Which sentence is in the passive voice?", "The letter was written by Ali.", "Ali writes a letter.", "Ali is writing.", "Ali will write.", "Was written is a passive structure."],
    ["What does 'volunteer' mean?", "a person who offers help willingly", "a paid manager", "a tourist", "a machine", "A volunteer helps willingly."],
    ["Which word completes: If I study, I ___ succeed.", "will", "would have", "was", "had", "The first conditional uses will in the result clause."]
  ]
};

function getTheme() { return localStorage.getItem(STORAGE.theme) || "light"; }
function getHistory() { try { const activeIds = new Set(subjects.map(subject => subject.id)); return JSON.parse(localStorage.getItem(STORAGE.history) || "[]").filter(item => activeIds.has(item.subjectId)); } catch { return []; } }
function saveHistory(items) { localStorage.setItem(STORAGE.history, JSON.stringify(items.slice(0, 80))); }
function getProgress() { try { return JSON.parse(localStorage.getItem(STORAGE.progress) || "{}"); } catch { return {}; } }
function saveProgress(data) { localStorage.setItem(STORAGE.progress, JSON.stringify(data)); }
function escapeHtml(value = "") { return String(value).replace(/[&<>'"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;","\"":"&quot;"}[c])); }
function normalize(value = "") { return String(value).toLowerCase().replace(/[ًٌٍَُِّْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim(); }
function shuffle(items) { const copy = [...items]; for (let i = copy.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [copy[i], copy[j]] = [copy[j], copy[i]]; } return copy; }
function formatDate(iso) { return new Intl.DateTimeFormat("ar-EG", { dateStyle: "medium", timeStyle: "short" }).format(new Date(iso)); }
function subjectById(id) { return subjects.find(s => s.id === id) || subjects[0]; }
function iconFor(subject) { return icons[subject.icon] || icons.book; }

function makeQuestion(subject, factIndex, variant) {
  const [basePrompt, answer, ...rest] = coreFacts[subject.id][factIndex % coreFacts[subject.id].length];
  const explanation = rest.pop();
  const distractors = rest;
  const stems = [
    "اختر الإجابة الصحيحة:", "في ضوء الدرس، ما الإجابة الصحيحة؟", "حدد الاختيار الدقيق:",
    "أي مما يأتي يوافق ما ورد في الدرس؟", "ما العبارة الصحيحة فيما يأتي؟", "اختر من البدائل الآتية:",
    "أي الاختيارات الآتية هو الصواب؟", "بالرجوع إلى المقرر، اختر:", "ما الإجابة المعتمدة؟", "حدد البديل الصحيح:"
  ];
  const options = shuffle([answer, ...distractors]);
  return {
    id: `${subject.id}-mcq-${factIndex}-${variant}`,
    type: "mcq",
    topic: subject.points[factIndex % subject.points.length],
    prompt: `${stems[variant % stems.length]} من درس «${subject.points[factIndex % subject.points.length]}»: ${basePrompt}`,
    options,
    answer,
    explanation
  };
}

function buildQuestionBank(subject) {
  const facts = coreFacts[subject.id] || [];
  return facts.flatMap((_, factIndex) => Array.from({ length: 20 }, (_, variant) => makeQuestion(subject, factIndex, variant)));
}

function appShell(content) {
  const dark = getTheme() === "dark";
  return `<div class="app-shell" data-theme="${dark ? "dark" : "light"}">
    <header class="site-header"><div class="header-inner">
      <a class="brand" href="#/"><span class="brand-mark">٢ث</span><span class="brand-copy"><span class="brand-name">${APP_NAME}</span><span class="brand-sub">مذاكرة أزهرية على مهل</span></span></a>
      <div class="header-actions"><a class="ghost-btn" href="#/history">${icons.history} سجل المحاولات</a><button class="icon-btn" id="themeToggle" title="تبديل المظهر">${dark ? icons.sun : icons.moon}</button></div>
    </div></header>
    <main>${content}</main>
    <footer class="site-footer"><span>${APP_NAME}</span><span>محتوى تدريبي للمراجعة — بلا مؤقت</span></footer>
    <div class="toast" id="toast"></div>
  </div>`;
}

function homePage() {
  const history = getHistory();
  return appShell(`<section class="hero fade-in"><div><span class="eyebrow">الصف الثاني الثانوي الأزهري · علمي</span><h1>راجع على مهل،<br><em>واختبر فهمك بوضوح.</em></h1><p class="hero-lead">كل مواد الترم الأول في مكان واحد. اختر المادة وعدد الأسئلة، ثم اترك لنفسك مساحة حقيقية للتفكير — 200 سؤال اختيار من متعدد لكل مادة، ومن دون مؤقت أو ضغط.</p><div class="hero-note"><span class="note-chip">${subjects.length} مادة</span><span class="note-chip">200 سؤال اختيار لكل مادة</span><span class="note-chip">تقدم محفوظ تلقائيًا</span></div></div><div class="hero-art"><div class="paper-stack"><div class="paper-card"><span class="paper-seal">٢ث</span><strong class="paper-title">دفتر المراجعة</strong><span class="paper-footer"><span>محاولة جديدة</span><span>01 / ${String(subjects.length).padStart(2, "0")}</span></span></div></div></div></section>
    <section class="section-head"><div><p class="section-kicker">اختر باب المذاكرة</p><h2>مواد الترم الأول</h2></div><span class="section-count">${String(subjects.length).padStart(2, "0")} مادة</span></section>
    <section class="subject-grid">${subjects.map((subject, i) => `<a class="subject-card fade-in" style="animation-delay:${i * 25}ms" href="#/subject/${subject.id}"><div class="subject-top"><span class="subject-icon">${iconFor(subject)}</span><span class="subject-index">${String(i + 1).padStart(2, "0")}</span></div><div><h3>${subject.name}</h3><p>${subject.subtitle}</p></div><div class="card-bottom"><span class="card-meta">200 سؤال اختيار</span><span class="card-cta">ابدأ الاختبار ${icons.arrow}</span></div></a>`).join("")}</section>
    ${history.length ? `<section class="section-head"><div><p class="section-kicker">آخر ما أنجزته</p><h2>تقدمك الأخير</h2></div><a class="card-cta" href="#/history">عرض السجل ${icons.arrow}</a></section><section class="panel" style="padding:4px">${history.slice(0, 3).map(renderHistoryRow).join("")}</section>` : ""}`);
}

function setupPage(subject) {
  const progress = getProgress()[subject.id];
  const previous = progress?.settings || { count: 15, types: ["mcq"] };
  const resume = progress?.questions?.length ? `<button class="secondary-btn block" id="resumeQuiz">متابعة المحاولة المحفوظة · السؤال ${progress.current + 1}</button>` : "";
  return appShell(`<section class="setup-page fade-in"><a class="back-link" href="#/">${icons.chevron} كل المواد</a><div class="page-title"><span class="subject-icon">${iconFor(subject)}</span><div><h1>${subject.name}</h1><p>${subject.subtitle} · 200 سؤال اختيار من متعدد من صلب المقرر</p></div></div><div class="setup-layout"><section class="panel setup-card"><h2>جهّز محاولتك</h2><div class="setting-group"><div class="setting-label"><span>عدد الأسئلة</span><span class="value-pill" id="countValue">${previous.count} سؤال</span></div><input id="questionCount" type="range" min="5" max="50" step="5" value="${previous.count}" /><div class="range-scale"><span>5</span><span>25</span><span>50 سؤال</span></div></div><div class="setting-group single-type"><div class="setting-label"><span>نوع الأسئلة</span><span class="value-pill">اختيار من متعدد فقط</span></div><div class="selected-type"><span class="type-symbol">◉</span><div><strong>اختيار من متعدد</strong><small>كل سؤال مرتبط بمعلومة أو قاعدة أساسية في الدرس</small></div></div></div><button class="primary-btn block" id="startQuiz">ابدأ اختبارًا جديدًا ${icons.arrow}</button>${resume}</section><aside class="panel summary-card"><h3>ماذا ستجد هنا؟</h3><div class="summary-list"><div class="summary-row"><span>بنك الأسئلة</span><strong>200 سؤال</strong></div><div class="summary-row"><span>نوع الأسئلة</span><strong>اختيار فقط</strong></div><div class="summary-row"><span>الاختيارات</span><strong>عشوائية</strong></div><div class="summary-row"><span>الوقت</span><strong>بلا مؤقت</strong></div></div><p class="info-note">الأسئلة مبنية على حقائق وقواعد ومصطلحات أساسية من محتوى المادة، وليست أسئلة عامة عن نواتج التعلم.</p></aside></div></section>`);
}

function getSetup(subject) {
  const count = Number(document.querySelector("#questionCount")?.value || 15);
  return { count, types: ["mcq"] };
}

function quizPage(subject, quiz) {
  const q = quiz.questions[quiz.current];
  const savedAnswer = quiz.answers[q.id] ?? "";
  const typeName = typeLabels[q.type];
  const body = `<div class="choice-list">${q.options.map((option, i) => `<button class="choice ${savedAnswer === option ? "selected" : ""}" data-answer="${escapeHtml(option)}"><span class="choice-letter">${String.fromCharCode(1575 + i)}</span><span>${escapeHtml(option)}</span></button>`).join("")}</div>`;
  return appShell(`<section class="quiz-page fade-in"><div class="quiz-top"><div class="progress-wrap"><div class="progress-text"><span>${subject.name}</span><span>${quiz.current + 1} من ${quiz.questions.length}</span></div><div class="progress-bar"><span style="width:${((quiz.current + 1) / quiz.questions.length) * 100}%"></span></div></div><span class="quiz-number">${String(quiz.current + 1).padStart(2, "0")}</span></div><section class="panel question-card"><div class="question-tag">${typeIcons[q.type]} &nbsp; ${typeName} · ${q.topic}</div><h1 class="question-text">${escapeHtml(q.prompt)}</h1>${body}</section><div class="quiz-nav"><span class="history-muted">تُحفظ إجابتك تلقائيًا</span><div class="nav-actions"><button class="secondary-btn" id="prevQuestion" ${quiz.current === 0 ? "disabled" : ""}>السابق</button>${quiz.current === quiz.questions.length - 1 ? `<button class="primary-btn" id="finishQuiz">تسليم الاختبار</button>` : `<button class="primary-btn" id="nextQuestion">التالي ${icons.arrow}</button>`}</div></div></section>`);
}

function evaluate(question, answer) {
  const clean = normalize(answer);
  if (!clean) return { correct: false, score: 0, status: "لم تُجب" };
  if (question.type === "mcq" || question.type === "boolean") return { correct: clean === normalize(question.answer), score: clean === normalize(question.answer) ? 1 : 0, status: clean === normalize(question.answer) ? "صحيحة" : "خاطئة" };
  const keys = (question.keywords || [question.answer]).map(normalize).filter(Boolean);
  const hits = keys.filter(k => clean.includes(k)).length;
  const correct = hits >= Math.max(1, Math.ceil(keys.length * .5));
  return { correct, score: correct ? 1 : 0, status: correct ? "مقبولة تقريبياً" : "تحتاج مراجعة", hits, totalKeys: keys.length };
}

function loadQuiz(subject) { try { const isMcqQuiz = quiz => quiz?.questions?.length && quiz.questions.every(question => question.type === "mcq"); const sessionQuiz = JSON.parse(sessionStorage.getItem(`quiz_${subject.id}`) || "null"); if (isMcqQuiz(sessionQuiz)) return sessionQuiz; const saved = getProgress()[subject.id]; return isMcqQuiz(saved) ? saved : null; } catch { return null; } }
function storeQuiz(subject, quiz) { sessionStorage.setItem(`quiz_${subject.id}`, JSON.stringify(quiz)); const progress = getProgress(); progress[subject.id] = { settings: quiz.settings, quizId: quiz.id, subjectId: quiz.subjectId, current: quiz.current, answers: quiz.answers, questions: quiz.questions, startedAt: quiz.startedAt, updatedAt: Date.now() }; saveProgress(progress); }
function startQuiz(subject, settings) { const bank = buildQuestionBank(subject).filter(q => settings.types.includes(q.type)); const questions = shuffle(bank).slice(0, settings.count); const quiz = { id: `${subject.id}-${Date.now()}`, subjectId: subject.id, settings, questions, answers: {}, current: 0, startedAt: Date.now() }; storeQuiz(subject, quiz); return quiz; }

function resultPage(subject, result) {
  const percent = Math.round((result.score / result.total) * 100);
  const wrong = result.details.filter(d => !d.evaluation.correct);
  return appShell(`<section class="result-page fade-in"><a class="back-link" href="#/subject/${subject.id}">${icons.chevron} اختبار جديد في ${subject.name}</a><section class="panel result-hero"><div class="score-ring" style="--score:${percent}%"><div class="score-ring-content"><strong>${percent}%</strong><small>النتيجة</small></div></div><div><h1>${percent >= 80 ? "مراجعة موفقة" : percent >= 50 ? "خطوة جيدة" : "البداية من هنا"}</h1><p>أنهيت اختبار ${subject.name}. راجع الأسئلة بالأسفل، ثم أعد المحاولة متى شئت لترى تقدمك.</p></div><div class="result-actions"><button class="primary-btn" id="retryQuiz">إعادة الاختبار</button><a class="secondary-btn" href="#/history">سجل المحاولات</a></div></section><section class="result-stats"><div class="panel stat-card"><span>الدرجة</span><strong>${result.score} / ${result.total}</strong></div><div class="panel stat-card"><span>الإجابات الصحيحة</span><strong>${result.correct}</strong></div><div class="panel stat-card"><span>تحتاج مراجعة</span><strong>${result.total - result.correct}</strong></div><div class="panel stat-card"><span>النسبة</span><strong>${percent}%</strong></div></section><div class="section-head"><div><p class="section-kicker">مراجعة إجاباتك</p><h2>التفاصيل</h2></div><span class="section-count">${wrong.length ? `${wrong.length} تحتاج مراجعة` : "كل الإجابات صحيحة"}</span></div><section class="review-list">${result.details.map((d, i) => `<article class="panel review-card ${d.evaluation.correct ? "correct" : ""}"><div class="review-head"><h3>${i + 1}. ${escapeHtml(d.question.prompt)}</h3><span class="status-badge ${d.evaluation.correct ? "good" : "bad"}">${d.evaluation.status}</span></div><div class="review-details"><div><strong>إجابتك:</strong> ${escapeHtml(d.answer || "لم تُجب")}</div><div><strong>الإجابة النموذجية:</strong> ${escapeHtml(d.question.answer)}</div><div><strong>ملاحظة:</strong> ${escapeHtml(d.question.explanation)}</div></div></article>`).join("")}</section></section>`);
}

function renderHistoryRow(item) {
  return `<div class="history-row"><span class="history-subject">${escapeHtml(item.subjectName)}</span><span class="history-muted">${item.score}/${item.total}</span><span class="history-muted">${Math.round(item.score / item.total * 100)}%</span><span class="history-muted">${formatDate(item.finishedAt)}</span><a class="card-cta" href="#/result/${item.id}">التفاصيل</a></div>`;
}
function historyPage() {
  const history = getHistory();
  return appShell(`<section class="history-page fade-in"><div class="history-header"><div><p class="section-kicker">ذاكرة المذاكرة</p><h1>سجل المحاولات</h1><p>تُحفظ النتائج على هذا الجهاز فقط، ويمكنك مسحها في أي وقت.</p></div>${history.length ? `<button class="secondary-btn" id="clearHistory">مسح السجل</button>` : ""}</div><section class="panel history-table">${history.length ? `<div class="history-row header"><span>المادة</span><span>الدرجة</span><span>النسبة</span><span>التاريخ</span><span></span></div>${history.map(renderHistoryRow).join("")}` : `<div class="empty-state"><strong>لم تبدأ أي محاولة بعد</strong><span>اختر مادة من الصفحة الرئيسية وستظهر نتائجك هنا.</span></div>`}</section></section>`);
}

function render() {
  const hash = location.hash.replace(/^#/, "") || "/";
  const parts = hash.split("/").filter(Boolean);
  let content;
  if (parts[0] === "subject") content = setupPage(subjectById(parts[1]));
  else if (parts[0] === "quiz") { const subject = subjectById(parts[1]); const quiz = loadQuiz(subject); content = quiz ? quizPage(subject, quiz) : setupPage(subject); }
  else if (parts[0] === "result") { const result = getHistory().find(h => h.id === parts[1]); content = result ? resultPage(subjectById(result.subjectId), result) : homePage(); }
  else if (parts[0] === "history") content = historyPage();
  else content = homePage();
  document.querySelector("#app").innerHTML = content;
  bindGlobal();
  bindRoute(parts);
}

function bindGlobal() {
  document.querySelector("#themeToggle")?.addEventListener("click", () => { const next = getTheme() === "dark" ? "light" : "dark"; localStorage.setItem(STORAGE.theme, next); render(); });
  document.querySelectorAll(".card-cta svg, .ghost-btn svg").forEach(svg => { svg.style.width = "14px"; svg.style.height = "14px"; svg.style.verticalAlign = "-3px"; });
}
function bindRoute(parts) {
  if (parts[0] === "subject") bindSetup(subjectById(parts[1]));
  if (parts[0] === "quiz") bindQuiz(subjectById(parts[1]));
  if (parts[0] === "result") {
    document.querySelector("#retryQuiz")?.addEventListener("click", () => { const subject = subjectById(parts[1].split("-")[0]); location.hash = `/subject/${subject.id}`; });
    animateScoreCounter();
  }
  if (parts[0] === "history") document.querySelector("#clearHistory")?.addEventListener("click", () => { if (confirm("هل تريد مسح سجل المحاولات؟")) { saveHistory([]); render(); } });
}
function animateScoreCounter() {
  const el = document.querySelector(".score-ring strong");
  if (!el) return;
  const target = parseInt(el.textContent, 10);
  if (isNaN(target)) return;
  let current = 0;
  const step = Math.max(1, Math.ceil(target / 20));
  el.textContent = "0%";
  const timer = setInterval(() => {
    current = Math.min(target, current + step);
    el.textContent = `${current}%`;
    if (current >= target) clearInterval(timer);
  }, 30);
}
function bindSetup(subject) {
  const range = document.querySelector("#questionCount");
  const update = () => { document.querySelector("#countValue").textContent = `${range.value} سؤال`; };
  range?.addEventListener("input", update);
  document.querySelector("#startQuiz")?.addEventListener("click", () => { const settings = getSetup(subject); startQuiz(subject, settings); location.hash = `/quiz/${subject.id}`; });
  document.querySelector("#resumeQuiz")?.addEventListener("click", () => { location.hash = `/quiz/${subject.id}`; });
}
function bindQuiz(subject) {
  const quiz = loadQuiz(subject); if (!quiz) return;
  const q = quiz.questions[quiz.current];
  document.querySelectorAll(".choice").forEach(button => button.addEventListener("click", () => {
    quiz.answers[q.id] = button.dataset.answer;
    storeQuiz(subject, quiz);
    render();
  }));
  document.querySelector("#prevQuestion")?.addEventListener("click", () => { quiz.current -= 1; storeQuiz(subject, quiz); render(); });
  document.querySelector("#nextQuestion")?.addEventListener("click", () => { quiz.current += 1; storeQuiz(subject, quiz); render(); });
  document.querySelector("#finishQuiz")?.addEventListener("click", () => finishQuiz(subject, quiz));
}
function finishQuiz(subject, quiz) {
  const details = quiz.questions.map(question => ({ question, answer: quiz.answers[question.id] || "", evaluation: evaluate(question, quiz.answers[question.id] || "") }));
  const correct = details.filter(d => d.evaluation.correct).length;
  const result = { id: `${subject.id}-${Date.now()}`, subjectId: subject.id, subjectName: subject.name, score: correct, correct, total: details.length, details, finishedAt: new Date().toISOString() };
  saveHistory([result, ...getHistory()]); sessionStorage.removeItem(`quiz_${subject.id}`); const progress = getProgress(); delete progress[subject.id]; saveProgress(progress); location.hash = `/result/${result.id}`;
}

window.addEventListener("hashchange", render);
window.addEventListener("DOMContentLoaded", render);