// 1. قاموس الترجمة (أضف هنا كل نصوص موقعك باللغتين)
const translations = {
    ar: {
        // product page -----------------------
        nav_home: "الرئيسية",
        nav_guide: "الدليل السياحي",
        nav_store: "المنتجات",
        nav_programs: "البرامج",
        nav_services: "الخدمات",
        nav_contact: "التواصل",
        welcome_store: "أهلاً بكم في متجرنا",
        hero_title: "اقتنِ ما يميزك",
        home: "الرئيسية",
        store: "المتجر",
        guide: "الدليل السياحي",
        secondary_title: "خذ معك ذكرياتك الجميلة من عندنا",
        details: "لدينا متجر يضم كافة المستلزمات التي تكمل تجربتك عند زيارتك لسوريا. منتجاتنا مصنوعة يدويًا بصناعة محلية عالية الجودة، وتحمل رسومات عصرية مميزة ومتنوعة. تجدونها في متجرنا الواقع في منطقة باب شرقي.",
        click_location: "انقر هنا لعرض موقع المحل.",
        Heartpiece: "قطعة في القلب",
        Heartpiece_title: "خذ قطعة من سوريا معك, تذكاراً لرحلة لا تنسى.",
        BuildStory: "ابني قصة",
        BuildStory_title: "منتجاتنا ليست تذكاراً فقط, بل قصة تحملها معك.",
        products_title: "المنتجات",
        filter_all: "الكل",
        filter_bags: "الحقائب",
        filter_sweaters: "كنزات",
        filter_prints: "مطبوعات",
        footer_mobile: "قريبا تطبيق الموبايل الأول في سوريا",
        footer_mobile_detailes: "دليلك السياحي الكامل سيصبح بين يديك، مصممًا ليكون أسهل وأكثر متعة وأسرع، ليمنحك تجربة سياحية غنية تجمع بين المعلومات الدقيقة والاكتشاف الممتع في كل خطوة.",
        news_text: "كان مطعمًا أو فندقًا أو مكانًا ترفيهيًا، ليكون معنا في الدليل السياحي المجاني أو البرامج الخاصة، وذلك تحت شروط معينة أيضًا. يمكنك معرفة المزيد عبر التواصل معنا",
        Trip: "كانت رحلة لا تُنسى وأريد المزيد منها...",
        footer_visitSyria_details: "كان مطعمًا أو فندقًا أو مكانًا ترفيهيًا، ليكون معنا في الدليل السياحي المجاني أو البرامج الخاصة، وذلك تحت شروط معينة أيضًا. يمكنك معرفة المزيد عبر التواصل معنا.",
        footer_quick_link: "روابط سريعة",
        footer_home: "الرئيسية",
        footer_store: "المنتجات",
        footer_services: "الخدمات",
        footer_guide: "الدليل السياحي",
        footer_programs: "البرامج",
        footer_contact: "التواصل",
        footer_aleppo: "حلب",
        footer_damascus: "دمشق",
        footer_daraa: "درعا",
        footer_deirEzzor: "دير الزور",
        footer_hama: "حماه",
        footer_hasaka: "الحسكة",
        footer_homs: "حمص",
        footer_idleb: "إدلب",
        footer_latakia: "اللاذقية",
        footer_quneitra: "القنيطرة",
        footer_raqqa: "الرقة",
        footer_sweida: "السويداء",
        footer_tartus: "طرطوس",
        footer_email: "الإيميل:",
        footer_phoneNumber: "رقم الموبايل:",
        footer_whatsApp: "رابط الواتس اب:",
        footer_copyRight: "حقوق النشر 2026 - جميع الحقوق محفوظة",
        footer_spotcode: "مدعوم بواسطة spotcode",
        product_bags: "حقيبة",
        product_prints: "مطبوعات",
        product_sweaters: "كنزة",


        // home page -------------------
        welcome_home: "مرحبا بكم في سوريا",
        home_heroTitle: "بلد الحضارات والتجارب الأصلية",
        home_heroDes: "لنبدأ رحلة ممتعة ونكتشف المخفي في سوريا، أرض التاريخ العريق والتنوع والجمال الذي ينتظر من يكتشفه.",
        home_btnServices: "الخدمات",
        home_btnGuide: "الدليل السياحي",
        home_stateDescription: "نريد أن نصل إلى العالم كله ونعرفه بسوريا الحقيقية، وأن نترك أثراً جميلاً في قلب كل زائر. نطمح إلى تغيير الصورة النمطية، وإلهام الناس، ودعم المجتمعات المحلية، وجعل سوريا حاضراً على خريطة السياحة العالمية.",
        home_saveMony: "توفير مالي",
        home_featuredRestaurants: "مطاعم مذكورة",
        home_landMark: "معالم مميزة",
        home_customer: "عملاء سعيدون",
        home_whoUs: "من نحن ؟؟",
        home_whoUsDes: "التأثير والوصول",
        home_whocontentTitle: "نقوم من خلال تجارب ذات معنى واكتشاف ثقافي وتواصل إنساني. ونسعى إلى:",
        home_whoGoalsTitle: "الأهداف",
        home_wholead: "نقوم ببناء هوية سياحية معاصرة لسوريا تعيد ربطها بالعالم من خلال تجارب ذات معنى واكتشاف ثقافي وتواصل إنساني. ونسعى إلى:",
        home_opt1: "تعريف العالم بسوريا كمقصد غني بالتنوع والعمق، حيث يبقى التاريخ حيًا عبر الناس والأماكن والتقاليد والثقافة.",
        home_opt2: "جعل اكتشاف سوريا أسهل وأكثر إلهامًا ومعنى.",
        home_opt3: "ربط الزوار بتجارب أصيلة.",
        home_opt4: "الاحتفاء بالثقافة السورية، تقديم التراث بطريقة معاصرة.",
        home_whousRectangle: "الرؤية هي بناء هوية سياحية معاصرة لسوريا تعيد ربطها بالعالم من خلال تجارب ذات معنى، قائمة على الاكتشاف الثقافي والتواصل الإنساني، وتقديم سوريا كمقصد غني بالعمق والتنوع، وإبقاء التاريخ حيًا عبر أهله وأماكنه وتقاليده وثقافته.",
        home_whocontentTitle: "نقوم من خلال تجارب ذات معنى واكتشاف ثقافي وتواصل إنساني. ونسعى إلى:",
        home_whoGoalsTitle: "الوعد",
        home_whoLead: 'تعد "زوروا سوريا" بتجربة تتجاوز مجرد مشاهدة المعالم، فوعدها أن تخلق كل نقطة تواصل فضولًا واكتشافًا ذا معنى، وتترك انطباعًا دائمًا لدى كل زائر، وتجعل سوريا تبدو في متناول الجميع، أصيلة، غير متوقعة، ونابضة بالحياة.',
        home_whoGoalsTitle: "المهمة",
        home_whousOptions1: "هوية واحدة تجمع المقاصد والتجارب والثقافة والقصص.",
        home_whousOptions2: "تنوع سوري أصيل يربط الزوار بالتجارب.",
        home_whousOptions3: "تراث سوري بروح معاصرة.",
        home_whousOptions4: "اكتشاف يرافق الزائر قبل الرحلة وأثناءها وبعدها.",
        home_whyUs: "لماذا نحن؟",
        home_whypargraph: "نحن لا نكتفي بإظهار ما لا يمكنك رؤيته في سوريا، بل سنساعدك من خلال برامجنا وخططنا على",
        home_places: "الكثير من الأماكن و المعالم",
        home_placesDet: "اكتشف معالم سوريا وأماكنها الترفيهية، من مطاعم وكافيهات مميزة، بشكل سريع ومع كافة التفاصيل، عبر الدليل السياحي الذي سنقدمه لك.",
        home_programGuide: "برامج و دليل السياحي",
        home_programGuideDet: "قم بتنظيم سياحتك في سوريا من خلال اختيار برنامج مدفوع مع مرشد سياحي يساعدك على اكتشاف الرحلة.",
        home_timeMony: "الوقت و المال الأفضل لكل تجربة",
        home_timeMonyDet: "وفّر وقتك ومالك باختيار أفضل البرامج أو الدليل السياحي المناسب لك من خلال برامجنا أو دليلنا السياحي الخاص.",
        home_mapTitle: "المحافظات — اختر أو انقر على المحافظة لعرض الدليل السياحي.",
        home_SyrianGovernorates: "المحافظات السورية",
        slide_Aleppo: "حلب",
        slide_AleppoDes: "أقدم مدينة مأهولة في العالم، وفيها الجامع الأموي وقلعة دمشق.",
        slide_Damascus: "دمشق",
        slide_DamascusDes: "أقدم مدينة مأهولة في العالم، وفيها الجامع الأموي وقلعة دمشق.",
        slide_Homs: "حمص",
        slide_HomsDes: "أقدم مدينة مأهولة في العالم، وفيها الجامع الأموي وقلعة دمشق.",
        slide_Hama: "حماه",
        slide_HamaDes: "أقدم مدينة مأهولة في العالم، وفيها الجامع الأموي وقلعة دمشق.",
        slide_Latakia: "اللاذقية",
        slide_LatakiaDes: "أقدم مدينة مأهولة في العالم، وفيها الجامع الأموي وقلعة دمشق.",
        slide_Tartus: "طرطوس",
        slide_TartusDes: "أقدم مدينة مأهولة في العالم، وفيها الجامع الأموي وقلعة دمشق.",
        slide_Idleb: "إدلب",
        slide_IdlebDes: "أقدم مدينة مأهولة في العالم، وفيها الجامع الأموي وقلعة دمشق.",
        slide_DerEzzor: "دير الزور",
        slide_DerEzzorDes: "أقدم مدينة مأهولة في العالم، وفيها الجامع الأموي وقلعة دمشق.",
        slide_Raqa: "الرقة",
        slide_RaqaDes: "أقدم مدينة مأهولة في العالم، وفيها الجامع الأموي وقلعة دمشق.",
        slide_Hasaka: "الحسكة",
        slide_HasakaDes: "أقدم مدينة مأهولة في العالم، وفيها الجامع الأموي وقلعة دمشق.",
        slide_Daraa: "درعا",
        slide_DaraaDes: "أقدم مدينة مأهولة في العالم، وفيها الجامع الأموي وقلعة دمشق.",
        slide_Swida: "السويداء",
        slide_SwidaDes: "أقدم مدينة مأهولة في العالم، وفيها الجامع الأموي وقلعة دمشق.",
        slide_Qunitra: "القنيطرة",
        slide_QunitraDes: "أقدم مدينة مأهولة في العالم، وفيها الجامع الأموي وقلعة دمشق.",
        slide_Palmyra: "تدمر",
        slide_PalmyraDes: "أقدم مدينة مأهولة في العالم، وفيها الجامع الأموي وقلعة دمشق.",
        slide_Coffe: "الكافيهات: 9",
        slide_Hotel: "الفنادق: 12",
        slide_Resturant: "المطاعم: 8",
        slide_Landmark: "المعالم: 6",
        slide_club: "نايت كلوب: 10",
        modal_link: "فتح الدليل",
        modal_Damascus: "دمشق",
        modal_Qunitera: "القنيطرة",
        modal_Swidaa: "السويداء",
        modal_Daraa: "درعا",
        modal_Hasaka: "الحسكة",
        modal_Raqaa: "الرقة",
        modal_DerEzzor: "دير الزور",
        modal_Idleb: "إدلب",
        modal_Tartus: "طرطوس",
        modal_Latakia: "اللاذقية",
        modal_Palmyra: "تدمر",
        modal_Hama: "حماه",
        modal_Homs: "حمص",
        modal_Aleppo: "حلب",
        home_product: "المنتجات",
        home_productDet: "اصنع رحلة كاملة واشترِ أجمل المنتجات بأسعار رائعة.",
        home_bag: "حقيبة",
        home_bagDet: "الحب من سوريا",
        home_services: "الخدمات",
        home_TourPrograms: "البرامج السياحية",
        home_TourProgramsDet: "كل سائح يحب أن يعرف وجهته، وكم ستكلفه الرحلة، وكم تستغرق من الوقت، ومدى توفّر المكان، ليتمكن من الحجز والتحضير للذهاب والاستمتاع من دون أي مشاكل. ولهذا سنقدم خدمة الدليل السياحي المجاني أو البرامج المدفوعة. وما يميز هذه الخدمة:",
        home_ComfortableJourney: "رحلة مريحة",
        home_ComfortableJourneyDet: "برنامج متكامل للحجوزات، مع مرشد خاص، وإمكانية اختيار برنامجك ومرشدك.",
        home_descovery: "اكتشاف أكبر",
        home_descoveryDes: "شاهد أبرز المطاعم والمعالم في كل محافظة، مع التقييم والآراء والأسعار والعنوان، والمزيد",
        home_MoreProfitable: "مربح أكثر",
        home_MoreProfitableDes: "معرفة الميزانية المطلوبة للرحلة والوقت اللازم، حتى تستفيد من وقتك وتسيح بشكل مريح وكامل",
        home_FasterSearch: "بحث أسرع",
        home_FasterSearchDes: "تجربة أسرع وأفضل عبر مشاهدة جميع الأماكن المميزة في سوريا وإضافتها إلى قائمتك السياحية",
        home_FreeGuide: "الدليل السياحي المجاني",
        home_customProgram: "وفي حال اختيارك لبرنامج مخصص أو مقترح منّا، يمكنك اختيار أفضل المرشدين السياحيين لدينا لعيش جولة ممتعة وتجربة لا تُنسى.",
        home_allProgram: "شاهد جميع البرامج أو الدليل السياحي المجاني من هنا، أو تواصل معنا لبدء الخدمة التي تريدها أو للاستفسار.",
        home_contact: "التواصل",
        home_guide: "الدليل السياحي",
        home_FreeGuideDes: "احصل على نظرة عامة وشاملة لكل الأماكن في المحافظة التي تختارها، وتعرّف على أبرز المعالم والمطاعم والأماكن الترفيهية، مع تفاصيل تساعدك على التخطيط لرحلتك بكل سهولة.",
        home_TouristAttractions: "المعالم السياحية",
        home_Resturant: "المطاعم",
        home_hotel: "الفنادق",
        home_Overview: "احصل على نظرة عامة وشاملة لكل الأماكن في المحافظة التي تختارها، وتعرّف على أبرز المعالم والمطاعم والأماكن الترفيهية، مع تفاصيل تساعدك على التخطيط لرحلتك بكل سهولة.",
        home_placeGuide: "مكان ومعلم سياحي",
        home_JoinUs: "الاشتراك معنا",
        home_JoinUsDes: "وإذا لم تكن سائحًا داخليًا أو خارجيًا، يمكنك الاستفادة من العمل معنا وأن تكون المرشد السياحي القادم الخاص بنا،وذلك ضمن شروط ومعايير معينة. بالإضافة إلى ذلك، يمكنك أيضًا إضافة مكانك الخاص، سواء كان مطعمًا أو فندقًا أو مكانًا ترفيهيًا، ليكون معنا في الدليل السياحي المجاني أو البرامج الخاصة، وذلك تحت شروط معينة أيضًا. يمكنك معرفة المزيد عبر التواصل معنا.",
        home_YourPlace: "أضف مكانك الخاص إلى الدليل السياحي والبرامج.",
        home_YourPlaceDes: "احصل على نظرة عامة وشاملة لكل الأماكن في المحافظة التي تختارها، وتعرّف على أبرز المعالم والمطاعم والأماكن الترفيهية، مع تفاصيل تساعدك على التخطيط لرحلتك بكل سهولة.",
        home_JoinTourGuide: "انضم إلينا كمرشد سياحي.",
        home_JoinTourGuideDes: "نضع المعايير الاحترافية في أولوياتنا، ونساعدك لتكون مرشدنا القادم بأفضل صورة.",
        home_Testimonials: "الشهادات",
        home_BestReviews: "ما قاله الآخرون عنا — أفضل المراجعات",
        home_testimonialtext: "كان مطعمًا أو فندقًا أو مكانًا ترفيهيًا، ليكون معنا في الدليل السياحي المجاني أو البرامج الخاصة، وذلك تحت شروط معينة أيضًا. يمكنك معرفة المزيد عبر التواصل معنا.",
        home_testimonialrole: "زيارة من الداخل",
        home_testimonialout: "زيارة من الخارج",

        // ----------------- Guide Page --------------------------------
        guide_welcome: "أهلا بكم في الدليل السياحي",
        guide_BeautyCountry: "اكتشف جمال بلادنا",
        guide_governoratespirit: "لكل محافظة روحها الخاصة التي تميزها.",
        guide_guideDetails: "من المفيد أن تعرف ما يوجد في بلدنا من مطاعم وأماكن ترفيهية، ولهذا سنقدم لكم خدمة الدليل السياحي ليكون نقطة الانطلاق لكم، سواء كنت سائحًا من الخارج أو كنت من البلد وتريد اكتشاف الجديد والرائج بشكل أسرع وأجمل.",
        guide_guideDetails1: "دليلنا السياحي سيقدم تفاصيل لكل محافظة تختارها، وستشاهد أبرز المطاعم والكافيهات والمعالم والنايت كلوب والفنادق، في حال كنت تريد الإقامة لفترة معينة.",
        guide_guideDetails2: "تفاصيلنا ستكون كافية وغزيرة، ويمكنكم معرفة المزيد باختياركم المحافظة.",
        guide_choosgovernorate: "اختر المحافظة",
        guide_commingSoon: "قريباً !!",
        guide_newApp: "نقوم بإطلاق تطبيقنا الجديد في سوريا، ليتمتع بميزات لم تكن موجودة من قبل، ونمنحكم تجربة لن تنسوها.",
        guide_information: "لمعلومات التي تصلنا هي معلومات دقيقة وحديثة، وسنعمل على تحديث قاعدة البيانات باستمرار حتى لا تشعروا بأي اختلاف أثناء بدء التجربة.",
        guide_InformationAccuracy: "دقة المعلومات",
        guide_CoveredPlaces: "الأماكن التي تم تغطيتها",
        guide_CoveredPlaces1: "تم اختيار الأماكن بناءً على التقييم المحلي، واختيارنا للمعالم سيكون بهدف رسم الصورة الثقافية السورية الرائعة في عقولنا. أما المطاعم والكافيهات والنايت كلوب، فقد تم اختيار الأشهر منها والتي تقدم أجمل التجارب، مع العلم أنه سيتم إضافة وتجديد القوائم بشكل مستمر.",
        guide_CoveredPlaces2: "في حال كنت لا تعرف من أين تبدأ وتجد صعوبة في اكتشاف البلد، وقد يكون ذلك صعبًا قليلًا كسائح أجنبي، يمكنك التواصل معنا، ونقدم لكم أفضل البرامج السياحية التي تناسب ميزانيتك ووقتك.",
        guide_SyrianGovernorates: "المحافظات السورية",


























    },
    en: {
        // product page -----------------------------
        nav_home: "Home",
        nav_guide: "Guide",
        nav_store: "Store",
        nav_programs: "Programs",
        nav_services: "Services",
        nav_contact: "Contact",
        welcome_store: "Welcome to our Store",
        hero_title: "Own What Makes You Unique",
        home: "Home",
        store: "Store",
        guide: "Guide",
        secondary_title: "Take unforgettable memories home with you",
        details: "We have a store featuring everything you need to complete your experience when visiting Syria. Our products are locally handcrafted with high quality, showcasing unique and diverse modern designs. Find them at our shop located in the Bab Sharqi area",
        click_location: "Click here to view store location",
        Heartpiece: "A Piece in the Heart",
        Heartpiece_title: "Take a piece of Syria with you, a souvenir of an unforgettable journey.",
        BuildStory: "Build a Story",
        BuildStory_title: "Not just a keepsake, but a story to take along with you.",
        products_title: "Products",
        filter_all: "All",
        filter_bags: "Handbags",
        filter_sweaters: "Sweaters",
        filter_prints: "Prints",
        footer_mobile: "Coming Soon: The First Mobile App in Syria.",
        footer_mobile_detailes: "Your complete travel guide is soon to be at your fingertips—designed to be easier, faster, and more enjoyable, giving you a rich tourism experience that blends accurate information with fun discovery at every step.",
        news_text: "Whether it’s a restaurant, hotel, or entertainment venue, join our free travel guide or special programs, subject to specific terms and conditions. Find out more by contacting us.",
        Trip: "It was an unforgettable journey, and I want more of it...",
        footer_visitSyria_details: "Whether it’s a restaurant, hotel, or entertainment venue, join our free travel guide or special programs, subject to specific terms and conditions. Find out more by contacting us.",
        footer_quick_link: "Quick Links",
        footer_home: "Home",
        footer_store: "Store",
        footer_services: "Services",
        footer_guide: "Guide",
        footer_programs: "Programs",
        footer_contact: "Contact",
        footer_aleppo: "Aleppo",
        footer_damascus: "Damascus",
        footer_daraa: "Daraa",
        footer_deirEzzor: "Deir Ezzor",
        footer_hama: "Hama",
        footer_hasaka: "Hasaks",
        footer_homs: "Homs",
        footer_idleb: "Idleb",
        footer_latakia: "Latakia",
        footer_quneitra: "Quneitra",
        footer_raqqa: "Raqqa",
        footer_sweida: "Sweida",
        footer_tartus: "tartus",
        footer_email: "Email:",
        footer_phoneNumber: "Phone Number:",
        footer_whatsApp: "WhatsApp Link:",
        footer_copyRight: "Copyright © 2026 - All Rights Reserved",
        footer_spotcode: "Powered by spotcode",
        product_bags: "bag",
        product_prints: "prints",
        product_sweaters: "sweater",
        product_title: "sweater",

        // home page--------------------------
        welcome_home: "Welcome to Syria",
        home_heroTitle: "The Land of Civilizations and Authentic Experiences",
        home_heroDes: "Let’s embark on an enjoyable journey to uncover the hidden gems of Syria—a land of ancient history, diversity, and beauty waiting to be explored.",
        home_btnServices: "Services",
        home_btnGuide: "Guide",
        home_stateDescription: "We want to reach the entire world and introduce them to the real Syria, leaving a lasting positive impact on every visitor's heart. We aspire to reshape stereotypes, inspire people, support local communities, and place Syria firmly on the global tourism map.",
        home_saveMony: "Cost Savings",
        home_featuredRestaurants: "Featured Restaurants",
        home_landMark: "Featured Landmarks",
        home_customer: "Happy Clients",
        home_whoUs: "Who Us ??",
        home_whoUsDes: "Impact & Reach",
        home_whocontentTitle: "Through meaningful experiences, cultural discovery, and human connection, we strive to:",
        home_whoGoalsTitle: "Goals",
        home_wholead: "We are building a contemporary tourism identity for Syria that reconnects it with the world through meaningful experiences, cultural discovery, and human connection. We strive to:",
        home_opt1: "Introducing the world to Syria as a destination rich in diversity and depth, where history remains alive through its people, places, traditions, and culture.",
        home_opt2: "Make discovering Syria easier, more inspiring, and more meaningful.",
        home_opt3: "Connect visitors with authentic experiences.",
        home_opt4: "Celebrate Syrian culture and present its heritage in a contemporary way.",
        home_whousRectangle: "Our vision is to build a contemporary tourism identity for Syria that reconnects it with the world through meaningful experiences rooted in cultural discovery and human connection—presenting Syria as a destination rich in depth and diversity, while keeping its history alive through its people, places, traditions, and culture.",
        home_whocontentTitle: "We do so through meaningful experiences, cultural discovery, and human connection, striving to:",
        home_whoGoalsTitle: "Promise",
        home_whoLead: "Visit Syria promises an experience that goes beyond mere sightseeing. Its promise is for every touchpoint to spark curiosity and meaningful discovery, leave a lasting impression on every visitor, and make Syria feel accessible, authentic, unexpected, and alive.",
        home_whoGoalsTitle: "Mission",
        home_whousOptions1: "One identity bringing together destinations, experiences, culture, and stories.",
        home_whousOptions2: "Authentic Syrian diversity connecting visitors with experiences.",
        home_whousOptions3: "Syrian Heritage with a Contemporary Spirit",
        home_whousOptions4: "Discovery that accompanies the visitor before, during, and after the journey.",
        home_whyUs: "Why Us?",
        home_whypargraph: "We don’t just show you what you haven’t seen in Syria; through our programs and plans, we help you...",
        home_places: "Many places and landmarks",
        home_placesDet: "Discover Syria’s landmarks and entertainment venues—from standout restaurants and cafés—quickly and with full details, through the travel guide we provide for you.",
        home_programGuide: "Programs & Travel Guide",
        home_programGuideDet: "Organize your trip to Syria by choosing a paid program with a tour guide who helps you discover the journey.",
        home_timeMony: "The Best Time and Value for Every Experience",
        home_timeMonyDet: "Save time and money by choosing the best program or travel guide tailored for you through our exclusive programs and travel guide.",
        home_mapTitle: "Governorates — Select or click on a governorate to view the travel guide.",
        home_SyrianGovernorates: "Syrian Governorates",
        slide_Aleppo: "Aleppo",
        slide_AleppoDes: "The oldest continuously inhabited city in the world, home to the Umayyad Mosque and the Citadel of Damascus.",
        slide_Damascus: "Damascus",
        slide_DamascusDes: "The oldest continuously inhabited city in the world, home to the Umayyad Mosque and the Citadel of Damascus.",
        slide_Homs: "Homs",
        slide_HomsDes: "The oldest continuously inhabited city in the world, home to the Umayyad Mosque and the Citadel of Damascus.",
        slide_Hama: "Hama",
        slide_HamaDes: "The oldest continuously inhabited city in the world, home to the Umayyad Mosque and the Citadel of Damascus.",
        slide_Latakia: "Latakia",
        slide_LatakiaDes: "The oldest continuously inhabited city in the world, home to the Umayyad Mosque and the Citadel of Damascus.",
        slide_Tartus: "Tartus",
        slide_TartusDes: "The oldest continuously inhabited city in the world, home to the Umayyad Mosque and the Citadel of Damascus.",
        slide_Idleb: "Idleb",
        slide_IdlebDes: "The oldest continuously inhabited city in the world, home to the Umayyad Mosque and the Citadel of Damascus.",
        slide_DerEzzor: "DerEzzor",
        slide_DerEzzorDes: "The oldest continuously inhabited city in the world, home to the Umayyad Mosque and the Citadel of Damascus.",
        slide_Raqa: "Raqa",
        slide_RaqaDes: "The oldest continuously inhabited city in the world, home to the Umayyad Mosque and the Citadel of Damascus.",
        slide_Hasaka: "Hasaka",
        slide_HasakaDes: "The oldest continuously inhabited city in the world, home to the Umayyad Mosque and the Citadel of Damascus.",
        slide_Daraa: "Daraa",
        slide_DaraaDes: "The oldest continuously inhabited city in the world, home to the Umayyad Mosque and the Citadel of Damascus.",
        slide_Swida: "swida",
        slide_SwidaDes: "The oldest continuously inhabited city in the world, home to the Umayyad Mosque and the Citadel of Damascus.",
        slide_Qunitra: "Qunitra",
        slide_QunitraDes: "The oldest continuously inhabited city in the world, home to the Umayyad Mosque and the Citadel of Damascus.",
        slide_Palmyra: "Palmyra",
        slide_PalmyraDes: "The oldest continuously inhabited city in the world, home to the Umayyad Mosque and the Citadel of Damascus.",
        slide_Coffe: "Cafés: 9",
        slide_Hotel: "Hotels: 12",
        slide_Resturant: "Restaurants: 8",
        slide_Landmark: "Landmarks: 6",
        slide_club: "Nightclubs: 10",
        modal_link: "Open Guide",
        modal_Damascus: "Damascus",
        modal_Qunitera: "Qunitera",
        modal_Swidaa: "Swidaa",
        modal_Daraa: "Daraa",
        modal_Hasaka: "Hasaka",
        modal_Raqaa: "Raqaa",
        modal_DerEzzor: "DerEzzor",
        modal_Idleb: "Idleb",
        modal_Tartus: "Tartus",
        modal_Latakia: "Latakia",
        modal_Palmyra: "Palmyra",
        modal_Hama: "Hama",
        modal_Homs: "Homs",
        modal_Aleppo: "Aleppo",
        home_product: "Products",
        home_productDet: "Craft a complete trip and shop the finest products at great prices.",
        home_bag: "bag",
        home_bagDet: "Love from Syria",
        home_services: "Services",
        home_TourPrograms: "Tour Programs",
        home_TourProgramsDet: "Every tourist loves to know their destination, how much the trip will cost, how long it will take, and the availability of the place—so they can book, prepare, and enjoy their journey without any hassle. That’s why we offer a free travel guide as well as paid programs. What sets this service apart:",
        home_ComfortableJourney: "Comfortable Journey",
        home_ComfortableJourneyDet: "A comprehensive booking program with a private tour guide, giving you the flexibility to choose your own program and guide.",
        home_descovery: "Greater Discovery",
        home_descoveryDes: "Explore the top restaurants and landmarks in every governorate, complete with ratings, reviews, prices, addresses, and more.",
        home_MoreProfitable: "More Profitable",
        home_MoreProfitableDes: "Know the required budget and time needed for your trip, so you can make the most of your schedule and travel comfortably and completely.",
        home_FasterSearch: "Faster Search",
        home_FasterSearchDes: "A faster and better experience by browsing all the standout places in Syria and adding them to your travel list.",
        home_FreeGuide: "Free Travel Guide",
        home_customProgram: "And if you choose a custom or suggested program from us, you can select from our top tour guides to enjoy a fun tour and an unforgettable experience.",
        home_allProgram: "View all programs or our free travel guide here, or contact us to get started with the service you need or for any inquiries.",
        home_contact: "Contact",
        home_guide: "Guide",
        home_FreeGuideDes: "Get a comprehensive overview of all the places in your chosen governorate, and explore the top landmarks, restaurants, and entertainment venues—with details that help you plan your trip with ease.",
        home_TouristAttractions: "Tourist Attractions",
        home_Resturant: "Resturant",
        home_hotel: "Hotel",
        home_Overview: "Get a comprehensive overview of all the places in your chosen governorate, and explore the top landmarks, restaurants, and entertainment venues—with details that help you plan your trip with ease.",
        home_placeGuide: "Place & Tourist Attractions",
        home_JoinUs: "Join Us",
        home_JoinUsDes: "And if you’re neither a local nor an international tourist, you can still benefit from working with us and become our next tour guide, subject to specific terms and criteria. In addition, you can also list your own venue—whether it’s a restaurant, hotel, or entertainment spot—to be featured in our free travel guide or special programs, also under certain conditions. You can learn more by contacting us.",
        home_YourPlace: "Add Your Venue to Our Travel Guide & Programs",
        home_YourPlaceDes: "Syria is beautiful in its diversity and the creativity of its places—and by adding your venue, you will present a wonderful image of Syria to every visitor.",
        home_JoinTourGuide: "Join Us as a Tour Guide",
        home_JoinTourGuideDes: "We prioritize professional standards and help you become our next tour guide at your very best.",
        home_Testimonials: "Testimonials",
        home_BestReviews: "What Others Say About Us — Top Reviews",
        home_testimonialtext: "Whether it’s a restaurant, hotel, or entertainment venue, join our free travel guide or special programs, subject to specific terms as well. You can find out more by contacting us.",
        home_testimonialrole: "Inside Tour",
        home_testimonialout: "International Visit",

        // ----------------- Guide Page --------------------------------
        guide_welcome: "Welcome to the Travel Guide",
        guide_BeautyCountry: "Discover the Beauty of Our Country",
        guide_governoratespirit: "Every governorate has its own unique spirit that sets it apart.",
        guide_guideDetails: "It is always helpful to know the restaurants and entertainment venues our country has to offer. That is why we provide our travel guide service to be your starting point—whether you are a tourist visiting from abroad or a local looking to discover what’s new and trending faster and in a more enjoyable way.",
        guide_guideDetails1: "Our travel guide provides full details for every governorate you select, showcasing top restaurants, cafés, landmarks, nightclubs, and hotels in case you plan to stay for a while.",
        guide_guideDetails2: "Our details will be comprehensive and rich, and you can discover more simply by selecting a governorate.",
        guide_choosgovernorate: "Choose a Governorate",
        guide_commingSoon: "Coming Soon !!",
        guide_newApp: "We are launching our new app in Syria, packed with never-before-seen features to give you an experience you will never forget.",
        guide_information: "The information we receive is accurate and up-to-date, and we will continuously update our database so you never notice any discrepancies when starting your experience.",
        guide_InformationAccuracy: "Information Accuracy",
        guide_CoveredPlaces: "Covered Places",
        guide_CoveredPlaces1: "Places are selected based on local ratings, and our choice of landmarks is aimed at painting a wonderful picture of Syrian culture in our minds. As for restaurants, cafés, and nightclubs, we have selected the most popular ones that offer the finest experiences, noting that our lists will be continuously updated and expanded.",
        guide_CoveredPlaces2: "If you don’t know where to start and find it difficult to explore the country—which can be a bit challenging as a foreign tourist—you can reach out to us, and we will offer you the best tourism programs tailored to your budget and schedule.",
        guide_SyrianGovernorates: "Syrian Governorates",

















    }
};

document.addEventListener("DOMContentLoaded", () => {
    const langButtons = document.querySelectorAll(".language-btn");
    const bootstrapLink = document.getElementById("bootstrap-css");

    function applyLanguage(lang) {
        localStorage.setItem("site_lang", lang);

        document.documentElement.lang = lang;
        document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";


        initCitiesSwiper();

        if (bootstrapLink) {
            bootstrapLink.href = lang === "ar"
                ? "https://jsdelivr.net"
                : "https://jsdelivr.net";
        }

        langButtons.forEach(btn => {
            const btnLang = btn.getAttribute("data-lang");
            btn.disabled = (btnLang === lang);
        });

        document.querySelectorAll("[data-i18n]").forEach(el => {
            const key = el.getAttribute("data-i18n");
            if (translations[lang] && translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });
    }

    const savedLang = localStorage.getItem("site_lang") || "ar";
    applyLanguage(savedLang);

    langButtons.forEach(button => {
        button.addEventListener("click", () => {
            const selectedLang = button.getAttribute("data-lang");
            applyLanguage(selectedLang);
        });
    });
});





