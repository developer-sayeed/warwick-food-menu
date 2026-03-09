import { createContext, useContext, useState, type ReactNode } from "react";

type Lang = "en" | "ar";

interface LangContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
  dir: "ltr" | "rtl";
}

const translations: Record<string, Record<Lang, string>> = {
  // Menu intro
  menu_title: { en: "Our Menu", ar: "قائمتنا" },
  menu_subtitle: {
    en: "Discover our delicious selection of dishes, freshly prepared with premium ingredients.",
    ar: "اكتشف مجموعة من الأطباق اللذيذة المُحضّرة طازجة باستخدام أفضل المكونات.",
  },

  // Marquee
  marquee_text: {
    en: "📞 For food orders, please call our landline: 1555 ",
    ar: "📞 لطلب الطعام يرجى الاتصال على الهاتف الأرضي: 1555 ",
  },

  // Categories
  cat_all: { en: "All", ar: "الكل" },
  cat_deals: { en: "🔥 Deals", ar: "🔥 العروض" },
  cat_breakfast: { en: "Breakfast", ar: "الفطور" },
  cat_lunch: { en: "Lunch", ar: "الغداء" },
  cat_dinner: { en: "Dinner", ar: "العشاء" },
  cat_arabic: { en: "Arabic Food", ar: "الأكل العربي" },
  cat_italian: { en: "Italian Food", ar: "الأكل الإيطالي" },
  cat_asian: { en: "Asian Food", ar: "الأكل الآسيوي" },
  cat_american: { en: "American Food", ar: "الأكل الأمريكي" },
  cat_seafood: { en: "Seafood", ar: "المأكولات البحرية" },
  cat_grills: { en: "Grills & Steaks", ar: "المشويات والستيك" },
  cat_soups: { en: "Soups", ar: "الشوربات" },
  cat_salads: { en: "Salads", ar: "السلطات" },
  cat_appetizers: { en: "Appetizers", ar: "المقبلات" },
  cat_desserts: { en: "Desserts", ar: "الحلويات" },
  cat_beverages: { en: "Beverages", ar: "المشروبات" },
  cat_softdrinks: { en: "Soft Drinks", ar: "المشروبات الغازية" },

  // Soft drinks descriptions
  desc_coca_cola: {
    en: "Classic Coca-Cola served chilled",
    ar: "كوكا كولا كلاسيكية مثلجة",
  },
  desc_pepsi: {
    en: "Refreshing Pepsi served ice cold",
    ar: "بيبسي منعشة مثلجة",
  },
  desc_7up: { en: "Crisp lemon-lime 7UP", ar: "سفن أب بنكهة الليمون المنعشة" },
  desc_miranda_orange: {
    en: "Sweet and tangy Miranda Orange",
    ar: "ميرندا برتقال حلوة ومنعشة",
  },
  desc_miranda_citrus: {
    en: "Zesty Miranda Citrus blend",
    ar: "ميرندا حمضيات منعشة",
  },
  desc_sprite: { en: "Cool and refreshing Sprite", ar: "سبرايت منعشة وباردة" },
  desc_fanta: { en: "Bubbly Fanta Orange", ar: "فانتا برتقال فوّارة" },
  desc_mountain_dew: {
    en: "Bold and energizing Mountain Dew",
    ar: "ماونتن ديو بنكهة قوية ومنعشة",
  },
  desc_shani: {
    en: "Popular mixed fruit carbonated drink",
    ar: "شاني مشروب غازي بالفواكه المشكلة",
  },
  desc_suntop: {
    en: "Classic Sun Top fruit juice drink",
    ar: "صن توب عصير فواكه كلاسيكي",
  },
  desc_sun_cola: {
    en: "Locally loved Sun Cola",
    ar: "صن كولا المحبوبة محلياً",
  },
  desc_barbican: {
    en: "Premium non-alcoholic Barbican malt beverage",
    ar: "مشروب شعير باربيكان الفاخر",
  },
  desc_moussy: {
    en: "Refreshing Moussy malt drink",
    ar: "مشروب شعير موسي المنعش",
  },
  desc_vimto: {
    en: "Classic Vimto grape and berry drink",
    ar: "فيمتو كلاسيكي بالعنب والتوت",
  },
  desc_water_small: {
    en: "Pure mineral water 330ml",
    ar: "مياه معدنية نقية 330 مل",
  },
  desc_water_large: {
    en: "Pure mineral water 1.5L",
    ar: "مياه معدنية نقية 1.5 لتر",
  },
  desc_sparkling: {
    en: "Refreshing sparkling mineral water",
    ar: "مياه معدنية فوّارة منعشة",
  },

  // Dialog labels
  price: { en: "Price", ar: "السعر" },
  calories: { en: "Calories", ar: "السعرات" },
  cook_time: { en: "Cook Time", ar: "وقت التحضير" },
  description: { en: "Description", ar: "الوصف" },
  ingredients: { en: "Ingredients", ar: "المكونات" },

  // Footer
  footer_name: { en: "Warwick Restaurant", ar: "مطعم وارويك" },
  address: {
    en: "123 Gourmet Avenue, Culinary District",
    ar: "١٢٣ شارع الذواقة، حي الطهي",
  },
  hours: {
    en: "Open Daily: 11:00 AM – 11:00 PM",
    ar: "مفتوح يومياً: ١١:٠٠ ص – ١١:٠٠ م",
  },

  show_more: { en: "Show More", ar: "عرض المزيد" },
  deals_expires: { en: "Offers end in", ar: "تنتهي العروض خلال" },
  days: { en: "days", ar: "سا" },
  hrs: { en: "hrs", ar: "سا" },
  min: { en: "min", ar: "دق" },
  sec: { en: "sec", ar: "ثا" },
  whatsapp_order: { en: "Order via WhatsApp", ar: "اطلب عبر واتساب" },

  // Welcome Popup
  popup_title: { en: "Eid Mubarak! 🌙", ar: "عيد مبارك! 🌙" },
  popup_subtitle: {
    en: "Celebrate this blessed season with us",
    ar: "احتفل بهذا الموسم المبارك معنا",
  },
  popup_discount: { en: "Upto 20% OFF", ar: "خصم 20%" },
  popup_code: { en: "Eid Special Offer", ar: "Eid Special Offer" },
  popup_message: {
    en: "Enjoy our special Eid feast menu with family & friends. Valid on all dine-in and takeaway orders this festive season!",
    ar: "استمتع بقائمة عيد الأضحى الخاصة مع العائلة والأصدقاء. صالح على جميع الطلبات داخل المطعم والتوصيل في هذا الموسم!",
  },
  popup_cta: { en: "Explore Menu", ar: "تصفح القائمة" },

  // Food Names
  "Eggs Benedict": { en: "Eggs Benedict", ar: "إيجز بينيديكت" },
  Shakshuka: { en: "Shakshuka", ar: "شكشوكة" },
  "Buttermilk Pancakes": { en: "Buttermilk Pancakes", ar: "بان كيك بالزبدة" },
  "Avocado Toast": { en: "Avocado Toast", ar: "توست الأفوكادو" },
  "Full English Breakfast": {
    en: "Full English Breakfast",
    ar: "فطور إنجليزي كامل",
  },
  "French Toast": { en: "French Toast", ar: "توست فرنسي" },
  "Club Sandwich": { en: "Club Sandwich", ar: "كلوب ساندويتش" },
  "Beef Burger Deluxe": { en: "Beef Burger Deluxe", ar: "برجر لحم ديلوكس" },
  "Grilled Chicken Wrap": {
    en: "Grilled Chicken Wrap",
    ar: "راب الدجاج المشوي",
  },
  "Salmon Poke Bowl": { en: "Salmon Poke Bowl", ar: "بوكي بول سلمون" },
  "Lobster Roll": { en: "Lobster Roll", ar: "لوبستر رول" },
  "Steak Salad": { en: "Steak Salad", ar: "سلطة الستيك" },
  "Wagyu A5 Steak": { en: "Wagyu A5 Steak", ar: "ستيك واغيو A5" },
  "Filet Mignon": { en: "Filet Mignon", ar: "فيليه مينيون" },
  "Whole Grilled Lobster": {
    en: "Whole Grilled Lobster",
    ar: "كركند مشوي كامل",
  },
  "Duck Confit": { en: "Duck Confit", ar: "كونفي البط" },
  "Lamb Rack": { en: "Lamb Rack", ar: "ريش الضأن" },
  "Black Truffle Tagliatelle": {
    en: "Black Truffle Tagliatelle",
    ar: "تالياتيلي بالكمأ الأسود",
  },
  "Lamb Mandi": { en: "Lamb Mandi", ar: "مندي لحم" },
  "Chicken Kabsa": { en: "Chicken Kabsa", ar: "كبسة دجاج" },
  "Mixed Grill Platter": { en: "Mixed Grill Platter", ar: "مشاوي مشكلة" },
  "Lamb Ouzi": { en: "Lamb Ouzi", ar: "أوزي لحم" },
  "Hummus & Moutabal Platter": {
    en: "Hummus & Moutabal Platter",
    ar: "طبق حمص ومتبل",
  },
  "Shawarma Royale": { en: "Shawarma Royale", ar: "شاورما رويال" },
  "Truffle Risotto": { en: "Truffle Risotto", ar: "ريزوتو الكمأ" },
  "Osso Buco": { en: "Osso Buco", ar: "أوسو بوكو" },
  "Lobster Linguine": { en: "Lobster Linguine", ar: "لينغويني بالكركند" },
  "Margherita Pizza": { en: "Margherita Pizza", ar: "بيتزا مارغريتا" },
  "Vitello Tonnato": { en: "Vitello Tonnato", ar: "فيتيلو تونّاتو" },
  Tiramisu: { en: "Tiramisu", ar: "تيراميسو" },
  "Wagyu Sushi Platter": { en: "Wagyu Sushi Platter", ar: "طبق سوشي واغيو" },
  "Peking Duck": { en: "Peking Duck", ar: "بط بكين" },
  "Thai Green Curry": { en: "Thai Green Curry", ar: "كاري أخضر تايلندي" },
  "Pad Thai": { en: "Pad Thai", ar: "باد تاي" },
  "Dim Sum Selection": { en: "Dim Sum Selection", ar: "تشكيلة ديم سم" },
  "Teriyaki Salmon": { en: "Teriyaki Salmon", ar: "سلمون ترياكي" },
  "Prime Rib": { en: "Prime Rib", ar: "بريم ريب" },
  "BBQ Baby Back Ribs": { en: "BBQ Baby Back Ribs", ar: "ريش باربكيو" },
  "New England Clam Chowder": {
    en: "New England Clam Chowder",
    ar: "شوربة كلام تشاودر",
  },
  "Cobb Salad": { en: "Cobb Salad", ar: "سلطة كوب" },
  "Grilled T-Bone Steak": {
    en: "Grilled T-Bone Steak",
    ar: "ستيك تي بون مشوي",
  },
  "Key Lime Pie": { en: "Key Lime Pie", ar: "فطيرة الليمون" },
  "Pan-Seared Salmon": { en: "Pan-Seared Salmon", ar: "سلمون مقلي" },
  "Grilled Sea Bass": { en: "Grilled Sea Bass", ar: "سمك القاروص المشوي" },
  "Lobster Thermidor": { en: "Lobster Thermidor", ar: "لوبستر ثيرميدور" },
  "Seafood Chowder": { en: "Seafood Chowder", ar: "شوربة المأكولات البحرية" },
  "Tuna Tartare": { en: "Tuna Tartare", ar: "تارتار التونة" },
  "Lobster Bisque": { en: "Lobster Bisque", ar: "بيسك الكركند" },
  "Tomahawk Steak": { en: "Tomahawk Steak", ar: "ستيك توماهوك" },
  "Grilled Lamb Chops": { en: "Grilled Lamb Chops", ar: "ريش غنم مشوية" },
  "French Onion Soup": { en: "French Onion Soup", ar: "شوربة البصل الفرنسية" },
  "Roasted Tomato Basil": {
    en: "Roasted Tomato Basil",
    ar: "شوربة الطماطم المحمصة بالريحان",
  },
  "Wild Mushroom Velouté": {
    en: "Wild Mushroom Velouté",
    ar: "شوربة الفطر البري",
  },
  "Lentil Soup": { en: "Lentil Soup", ar: "شوربة عدس" },
  "Classic Caesar": { en: "Classic Caesar", ar: "سلطة سيزر الكلاسيكية" },
  "Mediterranean Greek": { en: "Mediterranean Greek", ar: "السلطة اليونانية" },
  "Quinoa Power Bowl": { en: "Quinoa Power Bowl", ar: "طبق الكينوا المغذي" },
  "Burrata & Heirloom": {
    en: "Burrata & Heirloom",
    ar: "بوراتا وطماطم موروثة",
  },
  Fattoush: { en: "Fattoush", ar: "فتوش" },
  "Bruschetta Classica": { en: "Bruschetta Classica", ar: "بروشيتا كلاسيكية" },
  "Foie Gras Terrine": { en: "Foie Gras Terrine", ar: "تيرين فوا غرا" },
  "Beef Carpaccio": { en: "Beef Carpaccio", ar: "كارباتشو لحم" },
  "Crème Brûlée": { en: "Crème Brûlée", ar: "كريم بروليه" },
  "Chocolate Fondant": { en: "Chocolate Fondant", ar: "فوندان الشوكولاتة" },
  "Panna Cotta": { en: "Panna Cotta", ar: "بانا كوتا" },
  "Baklava Selection": { en: "Baklava Selection", ar: "تشكيلة بقلاوة" },
  Espresso: { en: "Espresso", ar: "إسبريسو" },
  "Fresh Juice": { en: "Fresh Juice", ar: "عصير طازج" },
  "House Wine": { en: "House Wine", ar: "نبيذ المنزل" },
  "Signature Cocktail": { en: "Signature Cocktail", ar: "كوكتيل مميز" },
  "Arabic Coffee": { en: "Arabic Coffee", ar: "قهوة عربية" },
  "Moroccan Mint Tea": { en: "Moroccan Mint Tea", ar: "شاي مغربي بالنعناع" },

  // Food Descriptions
  desc_eggs_benedict: {
    en: "Poached eggs on toasted English muffin with smoked ham and velvety hollandaise sauce.",
    ar: "بيض مسلوق على خبز إنجليزي محمص مع لحم مدخن وصلصة هولنديز.",
  },
  desc_shakshuka: {
    en: "Eggs poached in spiced tomato and pepper sauce, served with warm bread.",
    ar: "بيض مطبوخ في صلصة طماطم متبلة وفلفل، يقدم مع خبز دافئ.",
  },
  desc_pancakes: {
    en: "Fluffy buttermilk pancakes with maple syrup, fresh berries, and whipped cream.",
    ar: "بان كيك هش بشراب القيقب والتوت الطازج والكريمة المخفوقة.",
  },
  desc_avocado_toast: {
    en: "Smashed avocado on artisan sourdough with poached egg and microgreens.",
    ar: "أفوكادو مهروس على خبز عجين مخمر مع بيض مسلوق وخضار صغيرة.",
  },
  desc_full_english: {
    en: "Classic English breakfast with eggs, bacon, sausage, beans, toast, mushrooms and tomatoes.",
    ar: "فطور إنجليزي كلاسيكي مع بيض وبيكون وسجق وفاصوليا وتوست وفطر وطماطم.",
  },
  desc_french_toast: {
    en: "Brioche French toast with cinnamon, vanilla, maple syrup, and seasonal fruits.",
    ar: "توست فرنسي بريوش مع القرفة والفانيليا وشراب القيقب وفواكه موسمية.",
  },
  desc_club_sandwich: {
    en: "Triple-decker with grilled chicken, bacon, lettuce, tomato, and egg with fries.",
    ar: "ساندويتش ثلاثي الطبقات مع دجاج مشوي وبيكون وخس وطماطم وبيض مع بطاطس مقلية.",
  },
  desc_burger: {
    en: "Premium Angus beef patty with cheddar, caramelized onions, pickles, and truffle fries.",
    ar: "برجر لحم أنغوس فاخر مع شيدر وبصل مكرمل ومخلل وبطاطس بالكمأ.",
  },
  desc_chicken_wrap: {
    en: "Grilled chicken in warm tortilla with hummus, fresh vegetables, and tahini sauce.",
    ar: "دجاج مشوي في تورتيلا دافئة مع حمص وخضروات طازجة وصلصة طحينة.",
  },
  desc_poke_bowl: {
    en: "Fresh salmon cubes over sushi rice with avocado, edamame, and ponzu dressing.",
    ar: "مكعبات سلمون طازجة فوق أرز السوشي مع أفوكادو وإدامامي وصلصة البونزو.",
  },
  desc_lobster_roll: {
    en: "Buttery lobster meat in a toasted brioche roll with lemon, celery, and coleslaw.",
    ar: "لحم كركند بالزبدة في خبز بريوش محمص مع ليمون وكرفس وسلطة ملفوف.",
  },
  desc_steak_salad: {
    en: "Sliced grilled steak over mixed greens with blue cheese, walnuts, and balsamic.",
    ar: "شرائح ستيك مشوي فوق خضروات مشكلة مع جبنة زرقاء وجوز وبلسميك.",
  },
  desc_wagyu: {
    en: "Authentic Japanese A5 Wagyu seared with bone marrow butter and seasonal garnish.",
    ar: "واغيو ياباني أصلي A5 مع زبدة نخاع العظم وتزيين موسمي.",
  },
  desc_filet: {
    en: "8oz prime beef filet with truffle mashed potatoes, roasted asparagus, and red wine jus.",
    ar: "فيليه لحم بقري فاخر مع بطاطس بالكمأ وهليون محمص وصلصة النبيذ الأحمر.",
  },
  desc_lobster: {
    en: "Whole Maine lobster grilled with drawn butter, lemon, fresh herbs, and roasted corn.",
    ar: "كركند ماين كامل مشوي بالزبدة مع ليمون وأعشاب طازجة وذرة محمصة.",
  },
  desc_duck: {
    en: "Slow-cooked duck leg with crispy skin, cherry gastrique and pommes sarladaises.",
    ar: "ساق بط مطبوخة ببطء بقشرة مقرمشة مع صلصة الكرز وبطاطس سارلاديز.",
  },
  desc_lamb: {
    en: "Herb-crusted New Zealand lamb rack with Provençal ratatouille and rosemary potatoes.",
    ar: "ريش ضأن نيوزيلندي بالأعشاب مع راتاتوي بروفنسال وبطاطس بإكليل الجبل.",
  },
  desc_truffle_pasta: {
    en: "Hand-made fresh egg pasta with Périgord black truffle shavings and parmesan foam.",
    ar: "باستا بيض طازجة يدوية الصنع مع شرائح كمأ أسود بيريغور ورغوة بارميزان.",
  },
  desc_lamb_mandi: {
    en: "Tender lamb slow-cooked in a tandoor oven with saffron-spiced basmati rice.",
    ar: "لحم طري مطبوخ ببطء في فرن التنور مع أرز بسمتي بالزعفران.",
  },
  desc_kabsa: {
    en: "Traditional Saudi rice dish with whole chicken, aromatic baharat spices, raisins and almonds.",
    ar: "طبق أرز سعودي تقليدي مع دجاج كامل وبهارات عطرية وزبيب ولوز.",
  },
  desc_mixed_grill: {
    en: "Assorted grilled meats: lamb kofta, chicken shish, and beef kebab with rice and hummus.",
    ar: "تشكيلة لحوم مشوية: كفتة لحم وشيش دجاج وكباب لحم مع أرز وحمص.",
  },
  desc_ouzi: {
    en: "Lamb cooked with rice, peas, carrots, and mixed nuts, wrapped in golden pastry.",
    ar: "لحم مطبوخ مع أرز وبازلاء وجزر ومكسرات مشكلة ملفوف بعجينة ذهبية.",
  },
  desc_hummus_platter: {
    en: "Creamy hummus and smoky moutabal with warm bread and premium olive oil.",
    ar: "حمص كريمي ومتبل مدخن مع خبز دافئ وزيت زيتون فاخر.",
  },
  desc_shawarma: {
    en: "Slow-roasted marinated lamb with pickles, garlic sauce, tahini, and Arabic bread.",
    ar: "لحم متبل مشوي ببطء مع مخلل وصلصة ثوم وطحينة وخبز عربي.",
  },
  desc_risotto: {
    en: "Creamy Arborio rice with porcini mushrooms, truffle oil, and aged parmesan.",
    ar: "أرز أربوريو كريمي مع فطر بورتشيني وزيت الكمأ وبارميزان معتق.",
  },
  desc_osso_buco: {
    en: "Braised veal shank with gremolata, served with saffron risotto.",
    ar: "ساق عجل مطهوة ببطء مع غريمولاتا وريزوتو الزعفران.",
  },
  desc_lobster_linguine: {
    en: "Fresh linguine pasta with lobster, cherry tomatoes, white wine, and basil.",
    ar: "لينغويني طازجة مع كركند وطماطم كرزية ونبيذ أبيض وريحان.",
  },
  desc_margherita: {
    en: "Authentic Neapolitan pizza with San Marzano tomatoes, buffalo mozzarella, and fresh basil.",
    ar: "بيتزا نابولية أصلية مع طماطم سان مارزانو وموزاريلا الجاموس وريحان طازج.",
  },
  desc_vitello: {
    en: "Chilled veal slices with creamy tuna sauce, capers, and fresh arugula.",
    ar: "شرائح عجل باردة مع صلصة تونة كريمية وكبر وجرجير طازج.",
  },
  desc_tiramisu: {
    en: "Espresso-soaked ladyfingers with mascarpone cream and premium cocoa.",
    ar: "بسكويت منقوع بالإسبريسو مع كريمة الماسكاربوني ومسحوق الكاكاو الفاخر.",
  },
  desc_wagyu_sushi: {
    en: "Premium wagyu beef sushi platter with wasabi, pickled ginger, and soy sauce.",
    ar: "طبق سوشي واغيو فاخر مع واسابي وزنجبيل مخلل وصلصة صويا.",
  },
  desc_peking_duck: {
    en: "Whole roasted duck with thin pancakes, hoisin sauce, scallions, and plum sauce.",
    ar: "بط مشوي كامل مع فطائر رقيقة وصلصة هويسين وبصل أخضر وصلصة البرقوق.",
  },
  desc_thai_curry: {
    en: "Fragrant green curry with chicken, coconut milk, Thai basil, and jasmine rice.",
    ar: "كاري أخضر عطري مع دجاج وحليب جوز الهند وريحان تايلندي وأرز ياسمين.",
  },
  desc_pad_thai: {
    en: "Stir-fried rice noodles with shrimp, peanuts, bean sprouts, and tamarind.",
    ar: "نودلز أرز مقلية مع روبيان وفول سوداني وبراعم فاصوليا وتمر هندي.",
  },
  desc_dim_sum: {
    en: "Assorted dim sum: har gow, siu mai, spring rolls, BBQ pork buns, and sesame balls.",
    ar: "تشكيلة ديم سم: هار غاو وسيو ماي وسبرنغ رول وباو لحم وكرات السمسم.",
  },
  desc_teriyaki_salmon: {
    en: "Glazed salmon fillet with teriyaki sauce, steamed rice, and bok choy.",
    ar: "فيليه سلمون بصلصة ترياكي مع أرز مطبوخ على البخار وبوك تشوي.",
  },
  desc_prime_rib: {
    en: "Slow-roasted prime rib with au jus, horseradish cream, baked potato, and creamed spinach.",
    ar: "بريم ريب محمص ببطء مع صلصة اللحم وكريمة الفجل الحار وبطاطس مشوية وسبانخ بالكريمة.",
  },
  desc_bbq_ribs: {
    en: "Fall-off-the-bone baby back ribs with smoky BBQ sauce, coleslaw, and cornbread.",
    ar: "ريش باربكيو طرية مع صلصة باربكيو مدخنة وسلطة ملفوف وخبز ذرة.",
  },
  desc_clam_chowder: {
    en: "Creamy New England clam chowder with potatoes and bacon in a sourdough bread bowl.",
    ar: "شوربة كلام تشاودر كريمية مع بطاطس وبيكون في طبق خبز مخمر.",
  },
  desc_cobb: {
    en: "Grilled chicken with bacon, avocado, blue cheese, eggs, and ranch dressing.",
    ar: "دجاج مشوي مع بيكون وأفوكادو وجبنة زرقاء وبيض وصلصة رانش.",
  },
  desc_tbone: {
    en: "Chargrilled T-bone steak with garlic butter, asparagus, and peppercorn sauce.",
    ar: "ستيك تي بون مشوي مع زبدة الثوم وهليون وصلصة الفلفل الأسود.",
  },
  desc_key_lime: {
    en: "Classic key lime pie with graham cracker crust and whipped cream.",
    ar: "فطيرة ليمون كلاسيكية مع قشرة بسكويت غراهام وكريمة مخفوقة.",
  },
  desc_salmon: {
    en: "Atlantic salmon with crispy skin over wilted spinach and fingerling potatoes.",
    ar: "سلمون أطلسي بقشرة مقرمشة مع سبانخ وبطاطس وصلصة الليمون بالزبدة.",
  },
  desc_seabass: {
    en: "Mediterranean sea bass grilled over charcoal with olive tapenade and roasted fennel.",
    ar: "قاروص البحر المتوسط مشوي على الفحم مع تابيناد الزيتون وشمر محمص.",
  },
  desc_lobster_thermidor: {
    en: "Whole lobster with brandy cream sauce, gruyère, mushrooms, and fresh herbs.",
    ar: "كركند كامل مع صلصة كريمة البراندي وجبنة غرويير وفطر وأعشاب طازجة.",
  },
  desc_chowder: {
    en: "New England-style chowder with clams, shrimp, and tender potatoes in cream broth.",
    ar: "شوربة بحرية بالمحار والروبيان والبطاطس في مرق كريمي.",
  },
  desc_tuna: {
    en: "Sashimi-grade yellowfin tuna with citrus ponzu, avocado, and sesame.",
    ar: "تونة صفراء طازجة متبلة بصلصة البونزو مع أفوكادو وسمسم محمص.",
  },
  desc_lobster_bisque: {
    en: "Luxuriously creamy lobster soup enriched with brandy and crème fraîche.",
    ar: "شوربة كركند كريمية فاخرة بالبراندي مع كريم فريش والثوم المعمر.",
  },
  desc_tomahawk: {
    en: "Impressive tomahawk ribeye with garlic butter, roasted vegetables, and truffle fries.",
    ar: "ستيك توماهوك رائع مع زبدة الثوم وخضروات محمصة وبطاطس بالكمأ.",
  },
  desc_lamb_chops: {
    en: "Tender grilled lamb chops with mint chimichurri, grilled vegetables, and potatoes.",
    ar: "ريش غنم مشوية طرية مع صلصة تشيميتشوري بالنعناع وخضروات مشوية وبطاطس.",
  },
  desc_french_onion: {
    en: "Caramelized onions in rich beef broth with toasted crouton and melted gruyère.",
    ar: "بصل مكرمل مطبوخ ببطء في مرق لحم غني، مع خبز محمص وجبنة غرويير ذائبة.",
  },
  desc_tomato_basil: {
    en: "Vine-ripened tomatoes roasted and blended with fresh basil and cream.",
    ar: "طماطم ناضجة محمصة ممزوجة بالريحان الطازج مع كريمة وخبز محمص.",
  },
  desc_mushroom: {
    en: "Velvety blend of forest mushrooms with truffle oil and micro herbs.",
    ar: "مزيج مخملي من فطر الغابة بزيت الكمأ وأعشاب صغيرة.",
  },
  desc_chowder_soup: {
    en: "Rich seafood chowder with clams, shrimp, and potatoes in a cream broth.",
    ar: "شوربة بحرية غنية بالمحار والروبيان والبطاطس في مرق كريمي.",
  },
  desc_lentil: {
    en: "Hearty red lentil soup with cumin, lemon, and warm bread.",
    ar: "شوربة عدس أحمر شهية مع كمون وليمون وخبز دافئ.",
  },
  desc_caesar: {
    en: "Crisp romaine with Caesar dressing, garlic croutons, and parmesan.",
    ar: "خس روماني مقرمش مع صلصة سيزر وخبز محمص بالثوم وجبنة بارميزان.",
  },
  desc_greek: {
    en: "Fresh cucumber, tomatoes, kalamata olives, red onion, and feta cheese.",
    ar: "خيار طازج وطماطم وزيتون كالاماتا وبصل أحمر وجبنة فيتا.",
  },
  desc_quinoa: {
    en: "Roasted vegetables with goat cheese and almonds over quinoa.",
    ar: "خضروات محمصة مع جبنة الماعز ولوز محمص فوق الكينوا.",
  },
  desc_burrata: {
    en: "Creamy burrata over heirloom tomatoes and arugula with basil oil.",
    ar: "جبنة بوراتا كريمية فوق طماطم موروثة وجرجير بزيت الريحان.",
  },
  desc_fattoush: {
    en: "Mixed greens with radish, sumac, crispy pita chips, and pomegranate dressing.",
    ar: "خضروات مشكلة مع فجل وسماق ورقائق خبز مقرمشة وصلصة الرمان.",
  },
  desc_bruschetta: {
    en: "Toasted ciabatta with diced tomatoes, fresh basil, and aged balsamic.",
    ar: "خبز شياباتا محمص مع طماطم مقطعة وريحان طازج وبلسميك معتق.",
  },
  desc_foie_gras: {
    en: "Silky foie gras terrine with brioche toast, fig jam, and micro greens.",
    ar: "تيرين فوا غرا حريري مع توست بريوش ومربى التين وخضار صغيرة.",
  },
  desc_carpaccio: {
    en: "Paper-thin raw beef tenderloin with arugula, parmesan, truffle oil, and capers.",
    ar: "شرائح لحم بقري رقيقة نيئة مع جرجير وبارميزان وزيت الكمأ وكبر.",
  },
  desc_creme_brulee: {
    en: "Classic Tahitian vanilla custard with caramelized sugar crust and berries.",
    ar: "كاسترد الفانيليا التاهيتية مع قشرة سكر مكرملة وتوت طازج.",
  },
  desc_chocolate: {
    en: "Rich dark chocolate cake with molten center, vanilla ice cream and cocoa.",
    ar: "كيك شوكولاتة داكنة بقلب سائل مع آيس كريم الفانيليا ومسحوق الكاكاو.",
  },
  desc_tiramisu_dessert: {
    en: "Espresso-soaked ladyfingers with mascarpone cream and cocoa.",
    ar: "بسكويت منقوع بالإسبريسو مع كريمة الماسكاربوني ومسحوق الكاكاو الفاخر.",
  },
  desc_panna_cotta: {
    en: "Silky vanilla cream with fresh berry compote and mint garnish.",
    ar: "كريمة فانيليا إيطالية حريرية مع كومبوت التوت الطازج والنعناع.",
  },
  desc_baklava: {
    en: "Assorted baklava with pistachios, walnuts, honey syrup, and rose water.",
    ar: "تشكيلة بقلاوة بالفستق والجوز وشراب العسل وماء الورد.",
  },
  desc_espresso: {
    en: "Freshly ground premium Arabica beans, rich and aromatic.",
    ar: "حبوب أرابيكا فاخرة مطحونة طازجاً، غنية وعطرية.",
  },
  desc_juice: {
    en: "Freshly squeezed orange, apple, or seasonal fruit blend.",
    ar: "عصير طازج من البرتقال أو التفاح أو فواكه موسمية.",
  },
  desc_wine: {
    en: "Curated red or white wine by the glass from premier vineyards.",
    ar: "تشكيلة نبيذ أحمر أو أبيض مختارة بالكأس من أفضل مزارع الكروم.",
  },
  desc_cocktail: {
    en: "Handcrafted cocktail creation by our mixologist.",
    ar: "كوكتيل مُحضر يدوياً من خبير المشروبات.",
  },
  desc_arabic_coffee: {
    en: "Traditional Arabic coffee with cardamom and saffron, served with dates.",
    ar: "قهوة عربية تقليدية بالهيل والزعفران، تقدم مع التمر.",
  },
  desc_mint_tea: {
    en: "Moroccan green tea with fresh mint and orange blossom water.",
    ar: "شاي أخضر مغربي بالنعناع الطازج وماء زهر البرتقال.",
  },
};

const LangContext = createContext<LangContextType | undefined>(undefined);

export const LangProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>("en");

  const t = (key: string): string => {
    return translations[key]?.[lang] ?? key;
  };

  const dir = lang === "ar" ? "rtl" : "ltr";

  return (
    <LangContext.Provider value={{ lang, setLang, t, dir }}>
      {children}
    </LangContext.Provider>
  );
};

export const useLang = () => {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
};
