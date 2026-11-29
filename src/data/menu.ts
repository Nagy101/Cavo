import type {
  DietaryTag,
  MenuCategory,
  MenuItem,
} from "@/types/cavo";
import type { Locale } from "@/lib/i18n";

export type {
  DietaryTag,
  MenuCategory,
  MenuCategoryId,
  MenuItem,
} from "@/types/cavo";

export const menuCategories: MenuCategory[] = [
  {
    id: "breakfast",
    label: { en: "Breakfast & Brunch", ar: "الفطار والبرانش" },
    totalItemsInFullMenu: 31,
  },
  {
    id: "soups-salads",
    label: { en: "Soups & Salads", ar: "الشوربة والسلطات" },
    totalItemsInFullMenu: 16,
  },
  {
    id: "appetizers",
    label: { en: "Cold & Hot Appetizers", ar: "المقبلات" },
    totalItemsInFullMenu: 37,
  },
  {
    id: "tajins-mains",
    label: { en: "Tajins & Mains", ar: "الطواجن والأطباق الرئيسية" },
    totalItemsInFullMenu: 35,
  },
  {
    id: "grills",
    label: { en: "Grills", ar: "المشويات" },
    totalItemsInFullMenu: 12,
  },
  {
    id: "pizza-pasta",
    label: { en: "Pizza, Pasta & Sandwiches", ar: "بيتزا وباستا وسندوتشات" },
    totalItemsInFullMenu: 37,
  },
  {
    id: "desserts",
    label: { en: "Desserts & Waffles", ar: "الحلويات والوافل" },
    totalItemsInFullMenu: 25,
  },
  {
    id: "drinks",
    label: { en: "Coffee, Mocktails & Juices", ar: "القهوة والموكتيلات والعصائر" },
    totalItemsInFullMenu: 170,
  },
  {
    id: "shisha",
    label: { en: "Shisha", ar: "الشيشة" },
    totalItemsInFullMenu: 5,
  },
];

export const dietaryLabels: Record<DietaryTag, Record<Locale, string>> = {
  signature: { en: "Signature", ar: "من اختيار الشيف" },
  vegetarian: { en: "Vegetarian", ar: "نباتي" },
  meat: { en: "Meat", ar: "لحوم" },
  chicken: { en: "Chicken", ar: "دجاج" },
  seafood: { en: "Seafood", ar: "مأكولات بحرية" },
};

export const menuItems: MenuItem[] = [
  // BREAKFAST
  {
    id: "english-breakfast",
    category: "breakfast",
    name: { en: "English Breakfast", ar: "فطار إنجليزي" },
    description: {
      en: "A complete breakfast, the CAVO Island way: 2 beef sausages, 2 chicken sausages, grilled mushrooms, omelette, and toast with butter, jam, and honey.",
      ar: "فطار متكامل على طريقة كافو: 2 سوسيس لحم، 2 سوسيس دجاج، مشروم مشوي، أومليت، وتوست مع زبدة ومربى وعسل.",
    },
    priceEgp: 750,
    image: "/media/menu/breakfast-spread.jpg",
    tags: ["signature", "meat"],
    featured: true,
  },
  {
    id: "smoked-salmon-croissant",
    category: "breakfast",
    name: { en: "Smoked Salmon Croissant", ar: "كرواسون سلمون مدخن" },
    description: {
      en: "Flaky, buttery French croissant filled with premium smoked salmon slices and refreshing capers.",
      ar: "كرواسون فرنسي بالزبدة محشو بشرائح السلمون المدخن مع الكبر.",
    },
    priceEgp: 375,
    image: "/media/menu/dishes/salmon-croissant.jpg",
    tags: ["seafood", "signature"],
    featured: true,
  },
  {
    id: "cold-cut-croissant",
    category: "breakfast",
    name: { en: "Cold Cut Croissant", ar: "كرواسون لحوم باردة وأجبان" },
    description: {
      en: "Butter-rich French croissant filled with curated cold cuts, specialty cheeses, and fresh crisp greens.",
      ar: "كرواسون بالزبدة محشو بتشكيلة لحوم باردة وأجبان وخضار طازج.",
    },
    priceEgp: 315,
    image: "/media/menu/dishes/coldcut-croissant.jpg",
    tags: ["meat"],
  },
  {
    id: "feteer-meshaltet",
    category: "breakfast",
    name: { en: "Feteer Meshaltet", ar: "فطير مشلتت بالسمن البلدي" },
    description: {
      en: "Traditional golden flaky Egyptian layered pastry served hot with honey, black molasses, and clotted cream.",
      ar: "فطير مشلتت سخن ومورّق يُقدم مع عسل أبيض وعسل أسود وقشطة فلاحي.",
    },
    priceEgp: 550,
    image: "/media/hero/main-terrace.jpg",
    tags: ["vegetarian", "signature"],
  },
  {
    id: "foul-oil-lemon",
    category: "breakfast",
    name: { en: "Foul with Oil & Lemon", ar: "فول بالزيت والليمون" },
    description: {
      en: "Slow-simmered Egyptian fava beans finished with extra-virgin olive oil, fresh lemon, and warm baladi bread.",
      ar: "فول مدمس بالخلطة المصرية مع زيت الزيتون والليمون وعيش بلدي سخن.",
    },
    priceEgp: 100,
    image: "/media/hero/main-terrace.jpg",
    tags: ["vegetarian"],
  },
  {
    id: "falafel-sesame",
    category: "breakfast",
    name: { en: "Sesame Falafel (4 pcs)", ar: "طعمية بالسمسم (4 قطع)" },
    description: {
      en: "Golden herb-packed Egyptian taameya crusted with toasted sesame seeds and tahina dip.",
      ar: "طعمية مصرية ساخنة ومقرمشة بالسمسم المحمص مع سلطة طحينة.",
    },
    priceEgp: 100,
    image: "/media/menu/breakfast-spread.jpg",
    tags: ["vegetarian"],
  },

  // SOUPS & SALADS
  {
    id: "orzo-soup",
    category: "soups-salads",
    name: { en: "Orzo Soup", ar: "شوربة لسان عصفور" },
    description: {
      en: "A warm, comforting soup made with rich seasoned broth and toasted golden orzo pasta.",
      ar: "شوربة دافئة وخفيفة بمرق غني ولسان عصفور محمص.",
    },
    priceEgp: 150,
    image: "/media/menu/dishes/orzo-soup.jpg",
    tags: ["vegetarian"],
  },
  {
    id: "knuckles-soup",
    category: "soups-salads",
    name: { en: "Knuckles Soup", ar: "شوربة كوارع" },
    description: {
      en: "Slow-braised traditional Egyptian beef knuckles broth infused with aromatic spices and vegetables.",
      ar: "شوربة كوارع مصرية مطهية على نار هادئة بالتوابل والخضار.",
    },
    priceEgp: 550,
    image: "/media/menu/dishes/knuckles-soup.jpg",
    tags: ["meat"],
  },
  {
    id: "rocca-mushroom-avocado",
    category: "soups-salads",
    name: { en: "Rocca, Mushroom & Avocado Salad", ar: "سلطة جرجير بالمشروم والأفوكادو" },
    description: {
      en: "Fresh baby rocca leaves tossed with sautéed mushrooms, creamy avocado, aged balsamic, and olive oil.",
      ar: "جرجير طازج مع مشروم سوتيه وشرائح أفوكادو بصوص البلسميك وزيت الزيتون.",
    },
    priceEgp: 450,
    image: "/media/menu/dishes/rocca-avocado.jpg",
    tags: ["vegetarian", "signature"],
  },
  {
    id: "oriental-salad",
    category: "soups-salads",
    name: { en: "Oriental Salad", ar: "سلطة بلدي" },
    description: {
      en: "Crisp chopped garden vegetables dressed in cold-pressed olive oil, lemon juice, and cumin.",
      ar: "خضروات طازجة مقطعة مع زيت الزيتون والليمون والكمون.",
    },
    priceEgp: 150,
    image: "/media/menu/dishes/oriental-salad.jpg",
    tags: ["vegetarian"],
  },

  // APPETIZERS
  {
    id: "muhammara",
    category: "appetizers",
    name: { en: "Muhammara", ar: "محمرة" },
    description: {
      en: "Rich Levantine roasted red pepper spread blended with crushed walnuts and tangy pomegranate molasses.",
      ar: "محمرة بالفلفل الأحمر المشوي وعين الجمل ودبس الرمان.",
    },
    priceEgp: 245,
    image: "/media/menu/dishes/muhammara.jpg",
    tags: ["vegetarian"],
  },
  {
    id: "vine-leaves",
    category: "appetizers",
    name: { en: "Cold Stuffed Vine Leaves", ar: "ورق عنب بارد" },
    description: {
      en: "Hand-rolled tender grape leaves stuffed with herb-infused rice, olive oil, and lemon.",
      ar: "ورق عنب محشو بالأرز والأعشاب مع زيت الزيتون والليمون ودبس الرمان.",
    },
    priceEgp: 195,
    image: "/media/menu/dishes/vine-leaves.jpg",
    tags: ["vegetarian"],
  },
  {
    id: "chicken-liver-pomegranate",
    category: "appetizers",
    name: { en: "Chicken Liver with Pomegranate Molasses", ar: "كبدة دجاج بدبس الرمان" },
    description: {
      en: "Pan-seared chicken liver glazed in rich pomegranate molasses with garlic and oriental spices.",
      ar: "كبدة دجاج مشوحة بالثوم والبهارات مع صوص دبس الرمان.",
    },
    priceEgp: 275,
    image: "/media/menu/dishes/chicken-liver.jpg",
    tags: ["chicken", "signature"],
  },
  {
    id: "alexandrian-liver",
    category: "appetizers",
    name: { en: "Alexandrian Liver", ar: "كبدة إسكندراني" },
    description: {
      en: "Classic street-style sautéed beef liver with green chilies, crushed garlic, cumin, and fresh lime.",
      ar: "كبدة إسكندراني بالفلفل الأخضر والثوم والكمون والليمون.",
    },
    priceEgp: 275,
    image: "/media/menu/dishes/chicken-liver.jpg",
    tags: ["meat"],
  },

  // TAJINS & MAINS
  {
    id: "rice-meammar-meat",
    category: "tajins-mains",
    name: { en: "Baked Rice Meammar with Meat", ar: "طاجن أرز معمر باللحم" },
    description: {
      en: "Creamy slow-baked Egyptian rice casserole enriched with farm ghee, buffalo cream, and tender braised beef.",
      ar: "أرز معمر في الفرن بالسمن البلدي والقشطة مع قطع لحم طرية.",
    },
    priceEgp: 700,
    image: "/media/menu/dishes/rice-meammar-meat.jpg",
    tags: ["meat", "signature"],
  },
  {
    id: "rice-meammar-chicken",
    category: "tajins-mains",
    name: { en: "Baked Rice Meammar with Chicken", ar: "طاجن أرز معمر بالدجاج" },
    description: {
      en: "Oven-bubbled creamy Egyptian rice baked with roasted seasoned chicken cuts.",
      ar: "طاجن أرز معمر بالقشطة والسمن البلدي مع قطع دجاج متبلة ومحمرة.",
    },
    priceEgp: 595,
    image: "/media/menu/dishes/rice-meammar-chicken.jpg",
    tags: ["chicken"],
  },
  {
    id: "miso-chicken",
    category: "tajins-mains",
    name: { en: "Miso Glazed Chicken", ar: "دجاج بصوص الميسو" },
    description: {
      en: "Tender grilled chicken cuts finished in a silky, umami-balanced miso glaze.",
      ar: "قطع دجاج مشوية طرية بصوص الميسو الغني والمتوازن.",
    },
    priceEgp: 600,
    image: "/media/venues/elite/elite-night-dinner.jpg",
    tags: ["chicken"],
  },
  {
    id: "crispy-chicken-mushroom",
    category: "tajins-mains",
    name: { en: "Crispy Chicken Mushroom", ar: "دجاج كريسبي بالمشروم" },
    description: {
      en: "Golden crusted chicken fillet topped with creamy sautéed mushroom sauce and mashed potatoes.",
      ar: "فيليه دجاج مقرمش مغطى بصوص المشروم الكريمي ويُقدم مع بطاطس.",
    },
    priceEgp: 425,
    image: "/media/menu/dishes/crispy-chicken-mushroom.jpg",
    tags: ["chicken"],
  },

  // GRILLS
  {
    id: "cavo-special-grills",
    category: "grills",
    name: { en: "CAVO Special Mixed Grills", ar: "مشويات كافو الخاصة" },
    description: {
      en: "Shish tawook, kofta, kebab, tarab, and tender lamb chops marinated in CAVO's house blend and charcoal-grilled.",
      ar: "تشكيلة على الفحم من شيش طاووق، كفتة، كباب، طرب، وريش ضأن بتتبيلة كافو الخاصة.",
    },
    priceEgp: 1100,
    image: "/media/menu/dishes/cavo-mixed-grills.jpg",
    tags: ["signature", "meat"],
    featured: true,
  },
  {
    id: "mixed-grills",
    category: "grills",
    name: { en: "Classic Mixed Grills", ar: "ميكس جريل كلاسيك" },
    description: {
      en: "Charcoal-grilled assortment of beef kofta, kebab, and marinated shish tawook served with grilled vegetables.",
      ar: "تشكيلة مشويات على الفحم من الكفتة والكباب والشيش طاووق مع خضار مشوي.",
    },
    priceEgp: 700,
    image: "/media/menu/dishes/mixed-grills.jpg",
    tags: ["meat"],
  },

  // PIZZA, PASTA & SANDWICHES
  {
    id: "pepperoni-pizza",
    category: "pizza-pasta",
    name: { en: "Pepperoni Pizza", ar: "بيتزا بيبروني" },
    description: {
      en: "Smoked beef pepperoni, Italian mozzarella, and slow-cooked San Marzano tomato sauce on a blistered crust.",
      ar: "عجينة مخبوزة طازجة مع صوص طماطم إيطالي، جبن موزاريلا، وشرائح بيبروني بقري مدخن.",
    },
    priceEgp: 450,
    image: "/media/venues/private-yacht/yacht-dining-table.jpg",
    tags: ["meat", "signature"],
    featured: true,
  },
  {
    id: "chicken-ranch-pizza",
    category: "pizza-pasta",
    name: { en: "Chicken Ranch Pizza", ar: "بيتزا تشيكن رانش" },
    description: {
      en: "Wood-fired crust topped with grilled chicken, melted mozzarella, sweet corn, and smoky ranch drizzle.",
      ar: "بيتزا طازجة بقطع الدجاج المشوي وجبن الموزاريلا وذرة حلوة مع صوص الرانش.",
    },
    priceEgp: 350,
    image: "/media/menu/main-kitchen.jpg",
    tags: ["chicken"],
  },
  {
    id: "penne-alfredo",
    category: "pizza-pasta",
    name: { en: "Penne Alfredo", ar: "بيني ألفريدو" },
    description: {
      en: "Al dente penne pasta tossed in velvety garlic parmesan cream with grilled chicken strips and mushrooms.",
      ar: "مكرونة بيني بصوص الألفريدو الكريمي بالبارميزان وشرائح الدجاج المشوي والمشروم.",
    },
    priceEgp: 495,
    image: "/media/menu/dishes/penne-alfredo.jpg",
    tags: ["chicken"],
  },
  {
    id: "spaghetti-bolognese",
    category: "pizza-pasta",
    name: { en: "Spaghetti Bolognese", ar: "سباغيتي بولونيز" },
    description: {
      en: "Classic Italian ragu simmered with minced beef, aromatic herbs, rich tomato reduction, and parmesan.",
      ar: "مكرونة سباغيتي بصوص البولونيز الإيطالي باللحم المفروم والأعشاب وجبن البارميزان.",
    },
    priceEgp: 350,
    image: "/media/menu/dishes/spaghetti-bolognese.jpg",
    tags: ["meat"],
  },
  {
    id: "beef-sandwich",
    category: "pizza-pasta",
    name: { en: "Signature Beef Sandwich", ar: "سندوتش لحم كافو" },
    description: {
      en: "Tender seared beef strips, caramelized onions, and melted cheese in artisan toasted bread with fries.",
      ar: "شرائح لحم مشوية مع بصل مكرمل وجبن ذائب في خبز محمص ويُقدم مع بطاطس مقلية.",
    },
    priceEgp: 600,
    image: "/media/venues/elite/elite-window-feast.jpg",
    tags: ["meat"],
  },
  {
    id: "shish-tawook-sandwich",
    category: "pizza-pasta",
    name: { en: "Shish Tawook Sandwich", ar: "سندوتش شيش طاووق" },
    description: {
      en: "Charcoal-grilled marinated chicken skewers wrapped with garlic toum, pickles, and crisp fries.",
      ar: "شيش طاووق مشوي على الفحم مع صوص الثومية والمخلل وبطاطس مقرمشة.",
    },
    priceEgp: 295,
    image: "/media/menu/dishes/crispy-chicken-mushroom.jpg",
    tags: ["chicken"],
  },

  // DESSERTS & WAFFLES
  {
    id: "tiramisu",
    category: "desserts",
    name: { en: "Classic Italian Tiramisu", ar: "تيراميسو إيطالي" },
    description: {
      en: "Whipped Italian mascarpone cream layered with espresso-soaked ladyfingers and rich Belgian cocoa.",
      ar: "طبقات بسكويت بالإسبريسو مع كريمة ماسكاربوني إيطالية ورشة كاكاو فاخر.",
    },
    priceEgp: 300,
    image: "/media/menu/dishes/tiramisu.png",
    tags: ["signature", "vegetarian"],
    featured: true,
  },
  {
    id: "tsunami-cake",
    category: "desserts",
    name: { en: "Tsunami Cake", ar: "تسونامي كيك" },
    description: {
      en: "Soft sponge dessert drenched at the table in a cascading warm chocolate ganache pour.",
      ar: "كيك إسفنجي طري يُقدم على الطاولة مع صوص الشوكولاتة الدافئ.",
    },
    priceEgp: 300,
    image: "/media/menu/dishes/tsunami-cake.jpg",
    tags: ["vegetarian"],
  },
  {
    id: "nutella-waffle",
    category: "desserts",
    name: { en: "Nutella Waffle", ar: "وافل نوتيلا" },
    description: {
      en: "Crisp golden Belgian waffle generously topped with warm Nutella hazelnut spread and seasonal fruits.",
      ar: "وافل بلجيكي مقرمش مغطى بالنوتيلا الدافئة وفواكه طازجة.",
    },
    priceEgp: 280,
    image: "/media/menu/dishes/nutella-waffle.jpg",
    tags: ["vegetarian"],
  },

  // DRINKS & MOCKTAILS
  {
    id: "iced-orange-americano",
    category: "drinks",
    name: { en: "Iced Orange Americano", ar: "أمريكانو برتقال مثلج" },
    description: {
      en: "Double-shot specialty espresso poured over fresh-pressed chilled Egyptian orange juice and ice.",
      ar: "دابل شوت إسبريسو فوق عصير برتقال مصري طازج مع الثلج.",
    },
    priceEgp: 180,
    image: "/media/menu/cavo-coffee-breakfast.jpg",
    tags: ["signature", "vegetarian"],
  },
  {
    id: "matcha-tea",
    category: "drinks",
    name: { en: "Ceremonial Matcha Latte", ar: "ماتشا لاتيه" },
    description: {
      en: "Whisked ceremonial Japanese matcha green tea served hot or iced with silky textured milk.",
      ar: "ماتشا يابانية أصلية تُقدم ساخنة أو مثلجة مع حليب كريمي.",
    },
    priceEgp: 180,
    image: "/media/menu/signature-drinks.jpg",
    tags: ["vegetarian"],
  },
  {
    id: "love-story-mocktail",
    category: "drinks",
    name: { en: "Love Story Mocktail", ar: "موكتيل لاف ستوري" },
    description: {
      en: "Signature Nile-sunset mocktail blending orange, cranberry, passion fruit, and zesty lemon over crushed ice.",
      ar: "موكتيل منعش من البرتقال والتوت البري والباشن فروت والليمون مع الثلج المجروش.",
    },
    priceEgp: 180,
    image: "/media/menu/signature-drinks.jpg",
    tags: ["signature", "vegetarian"],
    featured: true,
  },
  {
    id: "cucumber-kiwi",
    category: "drinks",
    name: { en: "Cucumber Kiwi Cooler", ar: "كولر خيار بالكيوي" },
    description: {
      en: "Refreshing garden blend of crisp cucumber, sweet kiwi puree, mint, and sparkling chill.",
      ar: "مشروب منعش يجمع بين الخيار الطازج والكيوي والنعناع المثلج.",
    },
    priceEgp: 180,
    image: "/media/menu/dishes/cucumber-kiwi.jpg",
    tags: ["vegetarian"],
  },
  {
    id: "classic-mojito",
    category: "drinks",
    name: { en: "Classic Nile Mojito", ar: "موهيتو كلاسيك" },
    description: {
      en: "Fresh muddled mint leaves, lime wedges, brown cane sugar, and crisp sparkling soda.",
      ar: "أوراق نعناع طازج مع شرائح الليمون والسكر البني والصودا المثلجة.",
    },
    priceEgp: 130,
    image: "/media/menu/dishes/classic-mojito.jpg",
    tags: ["vegetarian"],
  },
  {
    id: "fresh-mango",
    category: "drinks",
    name: { en: "Fresh Egyptian Mango Juice", ar: "عصير مانجو فريش" },
    description: {
      en: "Thick, naturally sweet pureed Egyptian mango served ice-cold.",
      ar: "عصير مانجو مصري طبيعي 100% يُقدم مثلجاً.",
    },
    priceEgp: 180,
    image: "/media/menu/signature-drinks.jpg",
    tags: ["vegetarian"],
  },

  // SHISHA
  {
    id: "mr-cavo-shisha",
    category: "shisha",
    name: { en: "Mr. CAVO Signature Shisha", ar: "شيشة مستر كافو" },
    description: {
      en: "Our flagship signature riverside blend prepared with precision and dedicated coal service.",
      ar: "خلطة كافو الخاصة الأكثر طلباً مع متابعة مستمرة للفحم.",
    },
    priceEgp: 650,
    image: "/media/venues/boat/nile-deck-night.jpg",
    tags: ["signature"],
  },
  {
    id: "panda-shisha",
    category: "shisha",
    name: { en: "Flash Smokery Panda Shisha", ar: "شيشة باندا (Flash Smokery)" },
    description: {
      en: "Smooth contemporary shisha session crafted for late-night boat and lounge tables.",
      ar: "نكهة خفيفة وسلسة تناسب سهرات المركب واللاونج الليلي.",
    },
    priceEgp: 500,
    image: "/media/venues/elite/cavo-sign-glow.jpg",
    tags: ["vegetarian"],
  },
];
