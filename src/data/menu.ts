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
  signature: { en: "Most Ordered", ar: "الأكثر طلباً" },
  vegetarian: { en: "Vegetarian", ar: "نباتي" },
  meat: { en: "Meat", ar: "لحوم" },
  chicken: { en: "Chicken", ar: "فراخ" },
  seafood: { en: "Seafood", ar: "سي فود" },
};

export const menuItems: MenuItem[] = [
  // BREAKFAST
  {
    id: "english-breakfast",
    category: "breakfast",
    name: { en: "English Breakfast", ar: "فطار إنجليزي" },
    description: {
      en: "Two beef sausages, two chicken sausages, grilled mushrooms, omelette, and toast with butter, jam, and honey.",
      ar: "2 سوسيس لحم، 2 سوسيس فراخ، مشروم مشوي، أومليت، وتوست مع زبدة ومربى وعسل.",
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
      en: "Warm butter croissant stuffed with smoked salmon slices and capers.",
      ar: "كرواسون زبدة سخن محشي شرائح سلمون مدخن مع كبر.",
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
      en: "Fresh butter croissant filled with cold cuts, sliced cheeses, and crisp greens.",
      ar: "كرواسون بالزبدة محشي لحوم باردة وأجبان وخضار طازج.",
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
      en: "Hot flaky Egyptian feteer baked with baladi ghee, served with honey, black molasses, and clotted cream.",
      ar: "فطير مشلتت سخن ومورّق، بيتقدم مع عسل أبيض وعسل أسود وقشطة بلدي.",
    },
    priceEgp: 550,
    image: "/media/real/nile-breakfast-hd.jpg",
    tags: ["vegetarian", "signature"],
  },
  {
    id: "foul-oil-lemon",
    category: "breakfast",
    name: { en: "Foul with Oil & Lemon", ar: "فول بالزيت والليمون" },
    description: {
      en: "Egyptian fava beans with olive oil and fresh lemon, served with warm baladi bread.",
      ar: "فول مدمس بزيت الزيتون والليمون مع عيش بلدي سخن.",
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
      en: "Hot crispy Egyptian taameya topped with toasted sesame, served with tahina.",
      ar: "طعمية سخنة ومقرمشة بالسمسم مع طحينة.",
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
      en: "Classic hot broth with toasted orzo pasta.",
      ar: "شوربة دافية وخفيفة بلسان العصفور المحمص.",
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
      en: "Slow-simmered Egyptian beef knuckles soup with vegetables and warm spices.",
      ar: "شوربة كوارع مصرية مستوية على نار هادية بالبهارات والخضار.",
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
      en: "Fresh rocca leaves, sautéed mushrooms, and sliced avocado with balsamic and olive oil.",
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
      en: "Chopped tomatoes, cucumber, and herbs with olive oil, lemon, and cumin.",
      ar: "طماطم وخيار وخضار طازج بزيت الزيتون والليمون والكمون.",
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
      en: "Roasted red pepper dip blended with walnuts and pomegranate molasses.",
      ar: "فلفل أحمر مشوي مع عين جمل ودبس رمان.",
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
      en: "Stuffed vine leaves cooked with herb rice, olive oil, and lemon.",
      ar: "ورق عنب محشي أرز وأعشاب مع زيت زيتون وليمون ودبس رمان.",
    },
    priceEgp: 195,
    image: "/media/menu/dishes/vine-leaves.jpg",
    tags: ["vegetarian"],
  },
  {
    id: "chicken-liver-pomegranate",
    category: "appetizers",
    name: { en: "Chicken Liver with Pomegranate Molasses", ar: "كبدة فراخ بدبس الرمان" },
    description: {
      en: "Pan-seared chicken liver with garlic, spices, and pomegranate molasses.",
      ar: "كبدة فراخ متشوحة بالثوم والبهارات مع دبس الرمان.",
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
      en: "Sautéed beef liver with green chili, garlic, cumin, and fresh lime.",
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
      en: "Oven-baked Egyptian rice with baladi ghee, buffalo cream, and tender beef.",
      ar: "أرز معمر في الفرن بالسمن البلدي والقشطة مع قطع لحم طرية.",
    },
    priceEgp: 700,
    image: "/media/menu/dishes/rice-meammar-meat.jpg",
    tags: ["meat", "signature"],
  },
  {
    id: "rice-meammar-chicken",
    category: "tajins-mains",
    name: { en: "Baked Rice Meammar with Chicken", ar: "طاجن أرز معمر بالفراخ" },
    description: {
      en: "Oven-baked Egyptian rice with cream, ghee, and roasted seasoned chicken.",
      ar: "طاجن أرز معمر بالقشطة والسمن البلدي مع قطع فراخ متبلة ومحمرة.",
    },
    priceEgp: 595,
    image: "/media/menu/dishes/rice-meammar-chicken.jpg",
    tags: ["chicken"],
  },
  {
    id: "miso-chicken",
    category: "tajins-mains",
    name: { en: "Miso Glazed Chicken", ar: "فراخ بصوص الميسو" },
    description: {
      en: "Grilled chicken pieces finished with a savory-sweet miso glaze.",
      ar: "قطع فراخ مشوية مع صوص الميسو.",
    },
    priceEgp: 600,
    image: "/media/real/nile-steak-hd.jpg",
    tags: ["chicken"],
  },
  {
    id: "crispy-chicken-mushroom",
    category: "tajins-mains",
    name: { en: "Crispy Chicken Mushroom", ar: "فراخ كريسبي بالمشروم" },
    description: {
      en: "Crispy chicken fillet topped with creamy mushroom sauce and mashed potatoes.",
      ar: "فيليه فراخ مقرمش عليه صوص مشروم كريمي، بيتقدم مع بطاطس بيوريه.",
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
      en: "Charcoal-grilled shish tawook, kofta, kebab, tarab, and lamb chops.",
      ar: "تشكيلة على الفحم: شيش طاووق، كفتة، كباب، طرب، وريش ضاني.",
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
      en: "Charcoal-grilled kofta, kebab, and shish tawook served with grilled vegetables.",
      ar: "كفتة، كباب، وشيش طاووق على الفحم مع خضار مشوي.",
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
      en: "Freshly baked crust with tomato sauce, mozzarella, and smoked beef pepperoni.",
      ar: "عجينة طازجة مع صوص طماطم وموزاريلا وشرائح بيبروني بقري مدخن.",
    },
    priceEgp: 450,
    image: "/media/menu/main-kitchen.jpg",
    tags: ["meat", "signature"],
    featured: true,
  },
  {
    id: "chicken-ranch-pizza",
    category: "pizza-pasta",
    name: { en: "Chicken Ranch Pizza", ar: "بيتزا تشيكن رانش" },
    description: {
      en: "Grilled chicken, melted mozzarella, sweet corn, and ranch dressing.",
      ar: "فراخ مشوية، جبنة موزاريلا، ذرة حلوة، وصوص رانش.",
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
      en: "Penne pasta in garlic parmesan cream sauce with grilled chicken and mushrooms.",
      ar: "مكرونة بيني بصوص ألفريدو كريمي مع فراخ مشوية ومشروم وبارميزان.",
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
      en: "Spaghetti with slow-cooked minced beef tomato sauce, herbs, and parmesan.",
      ar: "سباغيتي بصوص البولونيز باللحم المفروم والأعشاب وجبنة بارميزان.",
    },
    priceEgp: 350,
    image: "/media/menu/dishes/spaghetti-bolognese.jpg",
    tags: ["meat"],
  },
  {
    id: "beef-sandwich",
    category: "pizza-pasta",
    name: { en: "CAVO Beef Sandwich", ar: "سندوتش لحم كافو" },
    description: {
      en: "Grilled beef strips, caramelized onions, and melted cheese on toasted bread with fries.",
      ar: "شرائح لحم مشوية مع بصل مكرمل وجبنة سايحة في عيش محمص، مع بطاطس.",
    },
    priceEgp: 600,
    image: "/media/real/cavo-kofta-hd.jpg",
    tags: ["meat"],
  },
  {
    id: "shish-tawook-sandwich",
    category: "pizza-pasta",
    name: { en: "Shish Tawook Sandwich", ar: "سندوتش شيش طاووق" },
    description: {
      en: "Charcoal-grilled chicken skewers with garlic sauce, pickles, and fries.",
      ar: "شيش طاووق على الفحم مع ثومية ومخلل وبطاطس محمرة.",
    },
    priceEgp: 295,
    image: "/media/menu/dishes/crispy-chicken-mushroom.jpg",
    tags: ["chicken"],
  },

  // DESSERTS & WAFFLES
  {
    id: "tiramisu",
    category: "desserts",
    name: { en: "Classic Tiramisu", ar: "تيراميسو إيطالي" },
    description: {
      en: "Espresso-soaked ladyfingers layered with mascarpone cream and cocoa.",
      ar: "طبقات بسكويت بالإسبريسو مع كريمة ماسكاربوني ورشة كاكاو.",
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
      en: "Soft sponge cake topped at the table with warm melted chocolate sauce.",
      ar: "كيك إسفنجي طري بيتصب عليه صوص شوكولاتة سخن على الطاولة.",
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
      en: "Warm crisp waffle topped with Nutella and fresh fruit.",
      ar: "وافل سخن ومقرمش عليه نوتيلا وفواكه طازجة.",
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
      en: "Double espresso poured over chilled fresh Egyptian orange juice and ice.",
      ar: "دابل إسبريسو فوق عصير برتقال فريش وتلج.",
    },
    priceEgp: 180,
    image: "/media/menu/cavo-coffee-breakfast.jpg",
    tags: ["signature", "vegetarian"],
  },
  {
    id: "matcha-tea",
    category: "drinks",
    name: { en: "Matcha Latte", ar: "ماتشا لاتيه" },
    description: {
      en: "Japanese green tea matcha served hot or iced with milk.",
      ar: "ماتشا ياباني أصلية، سخنة أو ساقعة مع لبن.",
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
      en: "Orange, cranberry, passion fruit, and lemon over crushed ice.",
      ar: "برتقال، توت بري، باشن فروت، وليمون مع تلج مجروش.",
    },
    priceEgp: 180,
    image: "/media/menu/signature-drinks.jpg",
    tags: ["signature", "vegetarian"],
    featured: true,
  },
  {
    id: "cucumber-kiwi",
    category: "drinks",
    name: { en: "Cucumber Kiwi Cooler", ar: "خيار بالكيوي" },
    description: {
      en: "Fresh cucumber, kiwi, and mint served ice-cold.",
      ar: "خيار طازج مع كيوي ونعناع مثلج.",
    },
    priceEgp: 180,
    image: "/media/menu/dishes/cucumber-kiwi.jpg",
    tags: ["vegetarian"],
  },
  {
    id: "classic-mojito",
    category: "drinks",
    name: { en: "Classic Mojito", ar: "موهيتو كلاسيك" },
    description: {
      en: "Fresh mint, lime, brown sugar, and cold soda.",
      ar: "نعناع طازج، ليمون، سكر بني، وصودا ساقعة.",
    },
    priceEgp: 130,
    image: "/media/menu/dishes/classic-mojito.jpg",
    tags: ["vegetarian"],
  },
  {
    id: "fresh-mango",
    category: "drinks",
    name: { en: "Fresh Mango Juice", ar: "عصير مانجو فريش" },
    description: {
      en: "100% fresh Egyptian mango juice served cold.",
      ar: "عصير مانجو مصري طبيعي 100% ساقع.",
    },
    priceEgp: 180,
    image: "/media/menu/signature-drinks.jpg",
    tags: ["vegetarian"],
  },

  // SHISHA
  {
    id: "mr-cavo-shisha",
    category: "shisha",
    name: { en: "Mr. CAVO Shisha", ar: "شيشة مستر كافو" },
    description: {
      en: "Our house mix, with regular coal changes throughout your stay.",
      ar: "خلطة كافو الخاصة الأكثر طلباً، مع متابعة الفحم طول القعدة.",
    },
    priceEgp: 650,
    image: "/media/real/live-night-pergola-hd.jpg",
    tags: ["signature"],
  },
  {
    id: "panda-shisha",
    category: "shisha",
    name: { en: "Flash Smokery Panda Shisha", ar: "شيشة باندا (Flash Smokery)" },
    description: {
      en: "Light, smooth mix made for long evenings on the Boat and in the lounge.",
      ar: "طعم خفيف وسلس، مناسب لقعدة المركب وسهر الليل.",
    },
    priceEgp: 500,
    image: "/media/venues/elite/cavo-sign-glow.jpg",
    tags: ["vegetarian"],
  },
];
