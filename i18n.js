// ShipBee × Aramex: English / Arabic switch. Swaps every matching text node and placeholder,
// flips the page to right-to-left, and keeps watching for text the booking form adds later.
(() => {
  const AR = {
    "From any Aramex pickup point or service point to your doorstep, we've got it!": "من أي نقطة استلام أو نقطة خدمة لأرامكس حتى باب بيتك، نحن نتكفّل بالأمر!",
    "From Aramex warehouses and service points to your home. We've got the last mile covered!": "من مستودعات ونقاط خدمة أرامكس إلى بيتك. الميل الأخير علينا!", "Your favorite international purchases are closer than you think! Shop from anywhere, ship with Aramex Shop & Ship, and let ShipBee collect your packages from any Aramex warehouse or service point and deliver them straight to your doorstep.": "مشترياتك العالمية المفضلة أقرب مما تتخيل! تسوّق من أي مكان، واشحن مع أرامكس تسوّق واشحن، ودع شيب بي يستلم طرودك من أي مستودع أو نقطة خدمة لأرامكس ويوصلها مباشرة إلى باب بيتك.", "ShipBee completes the journey by delivering your shipments from Aramex warehouses and service points directly to your home or preferred delivery address.": "ويكمل شيب بي الرحلة بتوصيل شحناتك من مستودعات ونقاط خدمة أرامكس مباشرة إلى بيتك أو إلى العنوان الذي تختاره.", "Shop internationally and receive your purchases at an Aramex warehouse or service point.": "تسوّق عالمياً واستلم مشترياتك في مستودع أو نقطة خدمة لأرامكس.", "Handoff at Aramex": "التسليم لدى أرامكس", "Get your Aramex shipments delivered conveniently to your doorstep.": "استلم شحنات أرامكس بسهولة على باب بيتك.", "Your Shopping Journey Doesn't End at Aramex.": "رحلة تسوّقك لا تنتهي عند أرامكس.", "From Aramex to Your Doorstep": "من أرامكس إلى باب بيتك", "Select Pickup Point & Destination": "اختر نقطة الاستلام والوجهة", "Choose the municipality, Aramex warehouse or service point, delivery area, date and time.": "اختر البلدية ومستودع أو نقطة خدمة أرامكس ومنطقة التوصيل والتاريخ والوقت.", "Book your ShipBee delivery from any Aramex warehouse or service point in just a few clicks.": "احجز توصيلك مع شيب بي من أي مستودع أو نقطة خدمة لأرامكس بنقرات قليلة.", "Warehouse or service point": "المستودع أو نقطة الخدمة", "13 pickup points": "13 نقطة استلام", "Pickup point": "نقطة الاستلام", "Aramex pickup point": "نقطة استلام أرامكس", "Change pickup point": "تغيير نقطة الاستلام", "Needed to release your shipment from Aramex.": "مطلوبة لاستلام شحنتك من أرامكس.", "Select your Aramex warehouse or service point first so we can look it up": "اختر مستودع أو نقطة خدمة أرامكس أولاً لنتحقق منها", "Choose your Aramex pickup point first.": "اختر نقطة استلام أرامكس أولاً.",
    'About': 'من نحن', 'Shop & Ship': 'تسوّق واشحن', 'Last Mile': 'الميل الأخير', 'How It Works': 'كيف تعمل',
    'Why ShipBee': 'لماذا شيب بي', 'Stores': 'المتاجر', 'Worldwide': 'حول العالم', 'Get My Shipment': 'استلم شحنتي',
    'In Stock': 'متوفر', 'In-transit': 'في الطريق',
    'You Shop the World.': 'تسوّق من العالم.', "We'll Bring It to Your Door!": 'ونحن نوصلها إلى باب بيتك!',
    'Your favorite international purchases are closer than you think! Shop from anywhere, send your packages to your Aramex Shop & Ship warehouse, and let ShipBee deliver them straight to your doorstep.':
      'مشترياتك العالمية المفضلة أقرب مما تتخيل! تسوّق من أي مكان، وأرسل طرودك إلى مستودع أرامكس تسوّق واشحن، ودع شيب بي يوصلها مباشرة إلى باب بيتك.',
    "From the Aramex warehouse to your home. We've got the last mile covered!": 'من مستودع أرامكس إلى بيتك. الميل الأخير علينا!',
    'Book Your Doorstep Delivery': 'احجز التوصيل إلى بابك', 'Tell Us Where Your Shipment Is': 'أين شحنتك الآن؟',
    'Destination country': 'بلد الوجهة', 'Choose country': 'اختر البلد', 'Qatar': 'قطر', 'United Arab Emirates': 'الإمارات العربية المتحدة',
    'Saudi Arabia': 'السعودية', 'Kuwait': 'الكويت', 'Bahrain': 'البحرين', 'Oman': 'عُمان', 'Aramex warehouse': 'مستودع أرامكس',
    'Pick a country first': 'اختر البلد أولاً', 'Where Should We Deliver?': 'إلى أين نوصل؟', 'Delivery country': 'بلد التوصيل',
    'Preferred delivery date & time': 'موعد التوصيل المفضل', 'Date': 'التاريخ', 'Time': 'الوقت', 'Done': 'تم',
    'Your international shipment, delivered locally with ShipBee.': 'شحنتك الدولية، تُوصَل محلياً مع شيب بي.',
    'Find My Delivery': 'ابحث عن توصيلي', 'Over 12 million Package': 'أكثر من 12 مليون طرد', 'More than 60,000 Client': 'أكثر من 60,000 عميل',
    'Safe Packaging': 'تغليف آمن', 'Aramex Gets It Here': 'أرامكس توصلها إلى هنا', 'Shop Worldwide': 'تسوّق من العالم',
    'Aramex Shop & Ship': 'أرامكس تسوّق واشحن', 'Your Global Warehouse': 'مستودعك العالمي', 'ShipBee Gets It to You': 'وشيب بي توصلها إليك',
    'Book in a few taps': 'احجز بلمسات قليلة', 'Track every step': 'تتبّع كل خطوة', 'Delivered to your door': 'حتى باب بيتك',
    'Aramex × ShipBee': 'أرامكس × شيب بي', 'Aramex Gets It Here.': 'أرامكس توصلها إلى هنا.', 'ShipBee Gets It to You.': 'وشيب بي توصلها إليك.',
    'Book Your Delivery': 'احجز توصيلك', 'Global Destinations': 'وجهة عالمية', 'International Stores': 'متجر عالمي',
    'Successful Deliveries': 'توصيل ناجح', 'Active Shoppers': 'متسوّق نشط', 'The Partnership': 'الشراكة',
    'Two Powerful Services. One Seamless Delivery Experience.': 'خدمتان قويتان. تجربة توصيل واحدة سلسة.',
    'Aramex Shop & Ship connects you with international shopping destinations, giving you access to stores around the world.':
      'تربطك أرامكس تسوّق واشحن بوجهات التسوّق العالمية، وتمنحك الوصول إلى متاجر حول العالم.',
    'ShipBee completes the journey by delivering your shipments from the Aramex warehouse directly to your home or preferred delivery address.':
      'ويكمل شيب بي الرحلة بتوصيل شحناتك من مستودع أرامكس مباشرة إلى بيتك أو إلى العنوان الذي تختاره.',
    'Shop internationally and receive your purchases at your warehouse.': 'تسوّق عالمياً واستلم مشترياتك في مستودعك.',
    'Handoff at the warehouse': 'التسليم في المستودع', 'Get your warehouse shipments delivered conveniently to your doorstep.': 'استلم شحنات المستودع بسهولة على باب بيتك.',
    'Together, we make international shopping easier.': 'معاً، نجعل التسوّق العالمي أسهل.', 'Deliver to My Door': 'وصّلها إلى بابي',
    'From Warehouse to Doorstep': 'من المستودع إلى الباب', "Your Shopping Journey Doesn't End at the Warehouse.": 'رحلة تسوّقك لا تنتهي عند المستودع.',
    'Your Aramex package has arrived. ShipBee brings it the rest of the way, straight to your door.': 'وصل طردك إلى أرامكس. وشيب بي يكمل الطريق حتى باب بيتك.',
    'stores, one delivery': 'متجر، توصيل واحد', 'Book My Delivery': 'احجز توصيلي', 'Booking Journey': 'رحلة الحجز',
    'ShipBee Delivery Booking Experience': 'تجربة حجز التوصيل مع شيب بي', 'Select Warehouse & Destination': 'اختر المستودع والوجهة',
    'Choose the country, Aramex warehouse, delivery country, date and time.': 'اختر البلد ومستودع أرامكس وبلد التوصيل والتاريخ والوقت.',
    'Enter Shipment Details': 'أدخل تفاصيل الشحنة', 'Add shipment ID and package information.': 'أضف رقم الشحنة ومعلومات الطرد.',
    'Enter Delivery Address': 'أدخل عنوان التوصيل', 'Provide recipient and complete delivery details.': 'أدخل بيانات المستلم وتفاصيل التوصيل كاملة.',
    'Review & Confirm': 'راجع وأكّد', 'Check booking information and confirm.': 'راجع معلومات الحجز ثم أكّد.',
    'Track Your Delivery': 'تتبّع توصيلك', 'Receive booking confirmation and track your shipment through ShipBee.': 'استلم تأكيد الحجز وتتبّع شحنتك عبر شيب بي.',
    'Get Started': 'ابدأ الآن', 'Step': 'الخطوة', 'of 5': 'من 5', 'Delivery date & time': 'موعد التوصيل', 'Aramex shipment ID': 'رقم شحنة أرامكس',
    'Ready for collection': 'جاهزة للاستلام', 'Continue to address': 'تابع إلى العنوان', 'Continue to schedule': 'تابع إلى الموعد',
    'Warehouse': 'المستودع', 'Shipment ID': 'رقم الشحنة', 'Deliver to': 'التوصيل إلى', 'Date & time': 'الموعد', 'Delivery fee': 'رسوم التوصيل',
    'Confirm Delivery Booking': 'تأكيد حجز التوصيل', 'Booked ✓': 'تم الحجز ✓', 'Booking reference': 'رقم الحجز', 'Booked': 'تم الحجز',
    'Collected from Aramex': 'استُلمت من أرامكس', 'Out for delivery': 'في الطريق إليك', 'Delivered': 'تم التوصيل',
    '3 warehouses': '3 مستودعات', 'Verified ✓': 'تم التحقق ✓', 'No hidden fees': 'بلا رسوم خفية', 'On its way': 'في الطريق', 'Live tracking': 'تتبّع مباشر',
    'Why Deliver with ShipBee?': 'لماذا التوصيل مع شيب بي؟', 'Your Shipment Deserves': 'شحنتك تستحق', 'a': '', 'Better Last Mile.': 'ميلاً أخيراً أفضل.',
    'Doorstep Delivery': 'توصيل حتى الباب', 'Get your Aramex shipments delivered directly to your home.': 'استلم شحنات أرامكس مباشرة في بيتك.',
    'Arriving at your door': 'في الطريق إلى بابك', 'Easy Booking': 'حجز سهل', 'Arrange your delivery in just a few simple steps.': 'رتّب توصيلك بخطوات بسيطة.',
    'Address': 'العنوان', 'Convenience': 'راحة تامة', 'No need to arrange transportation yourself.': 'لا داعي لترتيب النقل بنفسك.',
    'Flexible Delivery': 'توصيل مرن', 'Choose your preferred delivery destination.': 'اختر وجهة التوصيل التي تناسبك.',
    'Shipment Tracking': 'تتبّع الشحنة', 'Stay updated on your delivery progress.': 'ابقَ على اطلاع بحالة توصيلك.',
    'Your order is on the way ·': 'طلبك في الطريق ·', 'track': 'تتبّع', 'Reliable Delivery Network': 'شبكة توصيل موثوقة',
    'Enjoy a convenient last-mile delivery experience powered by ShipBee.': 'استمتع بتجربة توصيل مريحة للميل الأخير مع شيب بي.',
    'Millions of Products, One Journey': 'ملايين المنتجات، رحلة واحدة',
    'Fashion, tech, beauty, home, and so much more—all just a few clicks away.': 'أزياء وتقنية وجمال ومنزل وأكثر بكثير، على بُعد نقرات قليلة.',
    'Fashion & Apparel': 'أزياء وملابس', 'Electronics & Gadgets': 'إلكترونيات وأجهزة', 'Beauty & Personal Care': 'الجمال والعناية الشخصية',
    'Shoes & Accessories': 'أحذية وإكسسوارات', 'Home & Living': 'المنزل والمعيشة', 'Toys & Baby Products': 'ألعاب ومستلزمات أطفال',
    'Gaming & Entertainment': 'ألعاب وترفيه', 'Snacks & Specialty Foods': 'وجبات خفيفة وأطعمة مميزة', 'Health & Wellness': 'الصحة والعافية',
    'Books & Office Supplies': 'كتب ومستلزمات مكتبية', 'Ship It to Me': 'اشحنها لي', 'All over the world': 'في كل أنحاء العالم',
    'Together Always Faster': 'معاً دائماً أسرع', "Your package is waiting. Let's bring it home.": 'طردك ينتظرك. هيا نوصله إلى البيت.',
    'Book your ShipBee delivery from the Aramex warehouse in just a few clicks.': 'احجز توصيلك مع شيب بي من مستودع أرامكس بنقرات قليلة.',
    'Fast, simple, and hassle-free!': 'سريع، بسيط، وبلا عناء!', 'Bring It Home': 'وصّلها إلى البيت',
    '© 2026 ShipBee × Aramex Shop & Ship.': '© 2026 شيب بي × أرامكس تسوّق واشحن.', 'Last-mile delivery, straight to your door.': 'توصيل الميل الأخير حتى باب بيتك.',
    'Doha, Qatar': 'الدوحة، قطر', 'Aramex Shop & Ship · Delivered by ShipBee': 'أرامكس تسوّق واشحن · التوصيل مع شيب بي', 'Close': 'إغلاق',
    'ShipBee Delivery Booking': 'حجز التوصيل مع شيب بي', "Let's Find Your Shipment": 'لنجد شحنتك',
    'Enter your shipment details so we can arrange your delivery.': 'أدخل تفاصيل شحنتك لنرتّب التوصيل.',
    'Shipment': 'الشحنة', 'Schedule': 'الموعد', 'Review': 'المراجعة', 'Back': 'رجوع', 'Shipment details': 'تفاصيل الشحنة',
    'Aramex Shipment ID / Tracking Number': 'رقم شحنة أرامكس / رقم التتبّع', 'Check shipment': 'تحقق من الشحنة',
    'Find it in your Aramex Shop & Ship account or arrival notification.': 'تجده في حسابك على أرامكس تسوّق واشحن أو في إشعار الوصول.',
    'Aramex Reference Number': 'الرقم المرجعي لأرامكس', '(optional)': '(اختياري)', 'Shipment description': 'وصف الشحنة',
    'Recipient': 'المستلم', 'Recipient full name': 'اسم المستلم الكامل', 'Mobile number': 'رقم الجوال', 'Email address': 'البريد الإلكتروني',
    'National ID': 'رقم الهوية', 'Delivery address': 'عنوان التوصيل', 'Country': 'البلد', 'City': 'المدينة', 'Select a country first': 'اختر البلد أولاً',
    'Zone number': 'رقم المنطقة', 'Street number': 'رقم الشارع', 'Building number': 'رقم المبنى', 'Apartment / Floor': 'الشقة / الطابق',
    'Additional address details': 'تفاصيل إضافية للعنوان', 'Preferred delivery date': 'تاريخ التوصيل المفضل', 'Preferred delivery time': 'وقت التوصيل المفضل',
    'Choose your Aramex warehouse country first.': 'اختر بلد مستودع أرامكس أولاً.', 'Pick a date first, then choose any time that suits you.': 'اختر التاريخ أولاً، ثم أي وقت يناسبك.',
    'Booking summary': 'ملخص الحجز', 'Information': 'المعلومة', 'Details': 'التفاصيل',
    'I confirm the details are correct and accept the': 'أؤكد صحة البيانات وأوافق على', 'Terms & Conditions': 'الشروط والأحكام', 'Privacy Policy': 'سياسة الخصوصية',
    'Your ShipBee booking reference': 'رقم حجزك في شيب بي', 'Track My Delivery': 'تتبّع توصيلي', 'Back to home': 'العودة للرئيسية',
    'Your delivery': 'توصيلك', 'Not selected yet': 'لم يُحدَّد بعد', 'Add your location': 'أضف موقعك', 'Choose a date & time': 'اختر التاريخ والوقت',
    'The full fee is shown before you confirm. No hidden charges.': 'تظهر الرسوم كاملة قبل التأكيد. بلا رسوم خفية.',
    'Need a hand? Our team replies on WhatsApp within minutes.': 'تحتاج مساعدة؟ فريقنا يرد على واتساب خلال دقائق.',
    'Search': 'بحث', 'Full name': 'الاسم الكامل', 'ID number': 'رقم الهوية', 'Landmark, gate code, delivery instructions': 'معلم قريب، رمز البوابة، تعليمات التوصيل',
    'Choose warehouse': 'اختر المستودع', 'Choose date & time': 'اختر التاريخ والوقت', 'Choose date': 'اختر التاريخ', 'Choose time': 'اختر الوقت',
    'Continue': 'متابعة', 'Review booking': 'مراجعة الحجز', 'Now choose a time': 'الآن اختر الوقت', 'Choose a date': 'اختر التاريخ',
    'Where Would You Like to Receive Your Shipment?': 'أين تودّ استلام شحنتك؟', 'Add the recipient and the full delivery address.': 'أضف المستلم وعنوان التوصيل كاملاً.',
    'Choose Your Delivery Time': 'اختر موعد التوصيل', 'Pick a date, then any time that works for you.': 'اختر التاريخ ثم الوقت الذي يناسبك.',
    'Everything Looks Good?': 'هل كل شيء صحيح؟', 'Check your booking details, then confirm.': 'راجع تفاصيل حجزك ثم أكّد.',
    'Your Delivery Is Booked': 'تم حجز توصيلك', 'We’ve sent the confirmation to your email.': 'أرسلنا التأكيد إلى بريدك الإلكتروني.',
    'Edit': 'تعديل', 'Aramex Warehouse': 'مستودع أرامكس', 'Destination': 'الوجهة', 'Delivery Address': 'عنوان التوصيل',
    'Delivery Date': 'تاريخ التوصيل', 'Delivery Time': 'وقت التوصيل', 'Delivery Fee': 'رسوم التوصيل', 'Delivery to your door': 'التوصيل إلى بابك',
    'No matches': 'لا نتائج', 'Aramex pickup point': 'نقطة استلام أرامكس', "Municipality": "البلدية", "Delivery municipality": "بلدية التوصيل", "Choose municipality": "اختر البلدية", "Select municipality": "اختر البلدية", "Pick a municipality first": "اختر البلدية أولاً", "Pickup municipality": "بلدية الاستلام", "Aramex Pickup Point": "نقطة استلام أرامكس", "Select the municipality your shipment is in": "اختر البلدية الموجودة فيها شحنتك", "Select an Aramex warehouse or service point": "اختر مستودع أرامكس أو نقطة خدمة", 'Choose warehouse or service point': 'اختر المستودع أو نقطة الخدمة', 'Aramex warehouse': 'مستودع أرامكس', 'ShipBee van': 'سيارة شيب بي', 'Your door': 'باب بيتك', 'Add description': 'إضافة وصف', 'Mirrorless camera body': 'كاميرا بدون مرآة', 'Eau de Parfum 100ml': 'عطر 100 مل', '256GB · Natural Titanium': '256 جيجابايت · تيتانيوم طبيعي', 'e.g. 4410 2398 7651': 'مثال: 4410 2398 7651', 'e.g. SS-2209-881': 'مثال: SS-2209-881', 'e.g. 2 pairs of shoes and a jacket': 'مثال: زوجان من الأحذية وجاكيت', 'e.g. Apt 12, 3rd floor': 'مثال: شقة 12، الطابق الثالث', 'e.g. 66': 'مثال: 66', 'e.g. 850': 'مثال: 850', 'e.g. 12': 'مثال: 12', 'name@email.com': 'name@email.com', 'Kuwait City': 'مدينة الكويت', "Emirate": "الإمارة", "Area / Community": "المنطقة / المجتمع", "Street name": "اسم الشارع", "Building / Villa": "المبنى / الفيلا", "District": "الحي", "Governorate": "المحافظة", "Area": "المنطقة", "Street": "الشارع", "House / Building": "المنزل / المبنى", "Block": "القطعة", "Avenue (Jadda)": "الجادة", "Road number": "رقم الطريق", "Building / House": "المبنى / المنزل", "Wilayat / Area": "الولاية / المنطقة", "Way number": "رقم السكة", "Governorate / City": "المحافظة / المدينة", "Makani number": "رقم مكاني", "National Address short code": "الرمز المختصر للعنوان الوطني", "Qatar ID (QID)": "البطاقة الشخصية القطرية", "Emirates ID": "الهوية الإماراتية", "National ID / Iqama number": "رقم الهوية / الإقامة", "Civil ID": "البطاقة المدنية", "CPR number": "الرقم الشخصي (CPR)", "Civil ID / Resident card number": "البطاقة المدنية / بطاقة الإقامة", "Needed to release your shipment from the Aramex warehouse.": "مطلوبة لاستلام شحنتك من مستودع أرامكس.", "Use the numbers on your blue Qatar address plate.": "استخدم الأرقام الموجودة على لوحة العنوان الزرقاء.", "Add your Makani number if you have one; it pinpoints your entrance.": "أضف رقم مكاني إن وجد؛ فهو يحدد مدخلك بدقة.", "Your National Address short code helps us find you faster.": "الرمز المختصر لعنوانك الوطني يساعدنا في الوصول إليك أسرع.", "Kuwaiti addresses need the block number.": "العناوين في الكويت تحتاج رقم القطعة.", "Bahraini addresses use block and road numbers.": "العناوين في البحرين تستخدم أرقام المجمع والطريق.", "Omani addresses use way and house numbers.": "العناوين في عُمان تستخدم أرقام السكة والمنزل.", "Ready for delivery": "جاهزة للتوصيل", "Delivery slot": "موعد التوصيل", "Packages": "الطرود", "Enter the recipient’s full name": "أدخل اسم المستلم الكامل", "Enter a mobile number": "أدخل رقم الجوال", "Enter an email for your booking confirmation": "أدخل بريداً إلكترونياً لتأكيد الحجز", "Enter a valid email address": "أدخل بريداً إلكترونياً صحيحاً", "Enter your Aramex shipment ID or tracking number": "أدخل رقم شحنة أرامكس أو رقم التتبّع", "Aramex shipment IDs are 10–12 digits. Check your arrival notification.": "رقم شحنة أرامكس من 10 إلى 12 رقماً. راجع إشعار الوصول.", "Select the country your shipment is in": "اختر البلد الموجودة فيه شحنتك", "Select your Aramex warehouse": "اختر مستودع أرامكس", "Select where we deliver": "اختر مكان التوصيل", "Choose a delivery date and time": "اختر تاريخ ووقت التوصيل", "Choose a delivery time": "اختر وقت التوصيل", "Select the delivery country": "اختر بلد التوصيل", "Select a city": "اختر المدينة", "Pick a delivery date": "اختر تاريخ التوصيل", "Pick a delivery time": "اختر وقت التوصيل", "Pick a date first, then a time": "اختر التاريخ أولاً ثم الوقت", "Please confirm the details to book": "يرجى تأكيد البيانات لإتمام الحجز", "Select your Aramex warehouse first so we can look it up": "اختر مستودع أرامكس أولاً لنتحقق منها", "Choose a date first": "اختر التاريخ أولاً", "Delivery to your door": "التوصيل إلى بابك", 'Number of packages': 'عدد الطرود', 'Arrived at Aramex Doha Hub': 'وصلت إلى مركز أرامكس الدوحة', '2 packages': 'طردان', '📍 Pinned': '📍 تم التحديد', 'Tomorrow': 'غداً', 'Checking with Aramex…': 'جارٍ التحقق مع أرامكس…',
  };
  const STORY_AR = 'تجربة تسوّقك العالمية لا يجب أن تتوقف عند أرامكس. أرامكس تسوّق واشحن تربطك بمتاجر حول العالم، وشيب بي يربط شحنتك في أي مستودع أو نقطة خدمة لأرامكس بباب بيتك. معاً، نجعل الجزء الأخير من رحلة تسوّقك أسهل وأبسط وأكثر راحة.';

  const orig = new WeakMap(); // text node -> English text
  let lang = 'en';
  const swapNode = (n) => {
    const raw = n.nodeValue; const key = raw.replace(/\s+/g, ' ').trim(); if (!key) return;
    if (lang === 'ar') {
      if (!(key in AR)) return;
      if (!orig.has(n)) orig.set(n, raw);
      const lead = raw.match(/^\s*/)[0], tail = raw.match(/\s*$/)[0];
      n.nodeValue = lead + AR[key] + tail;
    } else if (orig.has(n)) { n.nodeValue = orig.get(n); orig.delete(n); }
  };
  const skip = (el) => el && el.closest && el.closest('script,style,svg,[data-reveal-words]');
  const walk = (root) => {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) if (!skip(n.parentElement)) swapNode(n);
    (root.querySelectorAll ? root.querySelectorAll('[placeholder]') : []).forEach((el) => {
      if (lang === 'ar') { const k = el.placeholder; if (k in AR) { el.dataset.phEn = k; el.placeholder = AR[k]; } }
      else if (el.dataset.phEn) { el.placeholder = el.dataset.phEn; delete el.dataset.phEn; }
    });
  };
  // text the booking form writes later gets translated too
  let busy = false;
  const mo = new MutationObserver((list) => {
    if (lang !== 'ar' || busy) return; busy = true;
    list.forEach((m) => { if (m.type === 'characterData') { if (!skip(m.target.parentElement)) swapNode(m.target); } else m.addedNodes.forEach((a) => { if (a.nodeType === 3) { if (!skip(a.parentElement)) swapNode(a); } else if (a.nodeType === 1 && !skip(a)) walk(a); }); });
    busy = false;
  });

  const setLang = (l) => {
    lang = l;
    const html = document.documentElement;
    html.lang = l; html.dir = l === 'ar' ? 'rtl' : 'ltr';
    walk(document.body);
    const st = document.querySelector('[data-reveal-words]');
    if (st && window.ShipBeeStory) window.ShipBeeStory.set(l === 'ar' ? STORY_AR : null);
    document.querySelectorAll('.nav__lang, .nav__extra button[lang]').forEach((b) => {
      const lab = l === 'ar' ? 'English' : 'عربي';
      const img = b.querySelector('img'); if (img) img.src = l === 'ar' ? 'assets/flag-uk.svg' : 'assets/flag-qatar.svg';
      [...b.childNodes].filter((c) => c.nodeType === 3 && c.nodeValue.trim()).forEach((c) => { c.nodeValue = lab; });
      b.setAttribute('lang', l === 'ar' ? 'en' : 'ar');
    });
    try { localStorage.setItem('sb-lang', l); } catch (e) { /* storage unavailable */ }
    if (window.ShipBeeBooking && window.ShipBeeBooking.refresh) window.ShipBeeBooking.refresh();
    window.dispatchEvent(new Event('resize'));
  };
  document.querySelectorAll('.nav__lang, .nav__extra button[lang]').forEach((b) => b.addEventListener('click', () => setLang(lang === 'ar' ? 'en' : 'ar')));
  mo.observe(document.body, { childList: true, subtree: true, characterData: true });
  let saved = 'en'; try { saved = localStorage.getItem('sb-lang') || 'en'; } catch (e) { /* ignore */ }
  if (saved === 'ar') setLang('ar');
  window.ShipBeeLang = { set: setLang };
})();
