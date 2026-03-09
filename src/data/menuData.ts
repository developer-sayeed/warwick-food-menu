// Food image imports
import bruschetta from "@/assets/food/bruschetta.jpg";
import lobsterBisque from "@/assets/food/lobster-bisque.jpg";
import tunaTartare from "@/assets/food/tuna-tartare.jpg";
import burrataSalad from "@/assets/food/burrata-salad.jpg";
import filetMignon from "@/assets/food/filet-mignon.jpg";
import salmon from "@/assets/food/salmon.jpg";
import lambRack from "@/assets/food/lamb-rack.jpg";
import risotto from "@/assets/food/risotto.jpg";
import duckConfit from "@/assets/food/duck-confit.jpg";
import seaBass from "@/assets/food/sea-bass.jpg";
import cremeBrulee from "@/assets/food/creme-brulee.jpg";
import chocolateFondant from "@/assets/food/chocolate-fondant.jpg";
import tiramisu from "@/assets/food/tiramisu.jpg";
import pannaCotta from "@/assets/food/panna-cotta.jpg";
import espresso from "@/assets/food/espresso.jpg";
import freshJuice from "@/assets/food/fresh-juice.jpg";
import wine from "@/assets/food/wine.jpg";
import cocktail from "@/assets/food/cocktail.jpg";
import frenchOnionSoup from "@/assets/food/french-onion-soup.jpg";
import tomatoSoup from "@/assets/food/tomato-soup.jpg";
import mushroomSoup from "@/assets/food/mushroom-soup.jpg";
import seafoodChowder from "@/assets/food/seafood-chowder.jpg";
import caesarSalad from "@/assets/food/caesar-salad.jpg";
import greekSalad from "@/assets/food/greek-salad.jpg";
import quinoaSalad from "@/assets/food/quinoa-salad.jpg";
import wagyu from "@/assets/food/wagyu.jpg";
import trufflePasta from "@/assets/food/truffle-pasta.jpg";
import lobster from "@/assets/food/lobster.jpg";

export interface MenuItem {
  name: string;
  descKey: string;
  price: number;
  discount?: number; // percentage e.g. 20 means 20% off
  image: string;
  category: string;
  calories: string;
  cookingTime: string;
  ingredients: string[];
}

export const getDiscountedPrice = (price: number, discount?: number): number => {
  if (!discount) return price;
  return Math.round(price * (1 - discount / 100));
};

export type CategoryKey =
  | "all" | "deals" | "breakfast" | "lunch" | "dinner"
  | "arabic" | "italian" | "asian" | "american"
  | "seafood" | "grills" | "soups" | "salads"
  | "appetizers" | "desserts" | "beverages" | "softdrinks";

export const categoryKeys: CategoryKey[] = [
  "all", "deals", "breakfast", "lunch", "dinner",
  "arabic", "italian", "asian", "american",
  "seafood", "grills", "soups", "salads",
  "appetizers", "desserts", "beverages", "softdrinks",
];

export const categoryLabelKeys: Record<CategoryKey, string> = {
  all: "cat_all",
  deals: "cat_deals",
  breakfast: "cat_breakfast",
  lunch: "cat_lunch",
  dinner: "cat_dinner",
  arabic: "cat_arabic",
  italian: "cat_italian",
  asian: "cat_asian",
  american: "cat_american",
  seafood: "cat_seafood",
  grills: "cat_grills",
  soups: "cat_soups",
  salads: "cat_salads",
  appetizers: "cat_appetizers",
  desserts: "cat_desserts",
  beverages: "cat_beverages",
  softdrinks: "cat_softdrinks",
};

export const formatPrice = (price: number): string => `${price} SAR`;

export const menuItems: MenuItem[] = [
  // ── Breakfast ──
  { name: "Eggs Benedict", category: "breakfast", descKey: "desc_eggs_benedict", price: 48, image: bruschetta, calories: "480 kcal", cookingTime: "15 min", ingredients: ["Poached eggs", "English muffin", "Hollandaise", "Smoked ham", "Chives"] },
  { name: "Shakshuka", category: "breakfast", descKey: "desc_shakshuka", price: 42, image: tomatoSoup, calories: "320 kcal", cookingTime: "20 min", ingredients: ["Eggs", "Tomato sauce", "Bell peppers", "Cumin", "Feta cheese", "Bread"] },
  { name: "Buttermilk Pancakes", category: "breakfast", descKey: "desc_pancakes", price: 38, discount: 15, image: pannaCotta, calories: "520 kcal", cookingTime: "12 min", ingredients: ["Buttermilk", "Flour", "Maple syrup", "Fresh berries", "Butter", "Whipped cream"] },
  { name: "Avocado Toast", category: "breakfast", descKey: "desc_avocado_toast", price: 45, image: burrataSalad, calories: "380 kcal", cookingTime: "8 min", ingredients: ["Sourdough bread", "Avocado", "Cherry tomatoes", "Poached egg", "Microgreens", "Chili flakes"] },
  { name: "Full English Breakfast", category: "breakfast", descKey: "desc_full_english", price: 62, image: filetMignon, calories: "750 kcal", cookingTime: "20 min", ingredients: ["Eggs", "Bacon", "Sausage", "Beans", "Toast", "Mushrooms", "Tomatoes"] },
  { name: "French Toast", category: "breakfast", descKey: "desc_french_toast", price: 40, image: chocolateFondant, calories: "450 kcal", cookingTime: "10 min", ingredients: ["Brioche", "Eggs", "Cinnamon", "Vanilla", "Maple syrup", "Fresh fruits"] },

  // ── Lunch ──
  { name: "Club Sandwich", category: "lunch", descKey: "desc_club_sandwich", price: 55, image: bruschetta, calories: "580 kcal", cookingTime: "15 min", ingredients: ["Chicken breast", "Bacon", "Lettuce", "Tomato", "Egg", "Toast", "Fries"] },
  { name: "Beef Burger Deluxe", category: "lunch", descKey: "desc_burger", price: 68, discount: 20, image: wagyu, calories: "720 kcal", cookingTime: "18 min", ingredients: ["Angus beef", "Brioche bun", "Cheddar", "Pickles", "Caramelized onions", "Truffle fries"] },
  { name: "Grilled Chicken Wrap", category: "lunch", descKey: "desc_chicken_wrap", price: 52, image: caesarSalad, calories: "480 kcal", cookingTime: "12 min", ingredients: ["Grilled chicken", "Tortilla", "Hummus", "Lettuce", "Tomato", "Tahini"] },
  { name: "Salmon Poke Bowl", category: "lunch", descKey: "desc_poke_bowl", price: 72, image: salmon, calories: "420 kcal", cookingTime: "10 min", ingredients: ["Fresh salmon", "Sushi rice", "Avocado", "Edamame", "Seaweed", "Ponzu"] },
  { name: "Lobster Roll", category: "lunch", descKey: "desc_lobster_roll", price: 95, image: lobster, calories: "510 kcal", cookingTime: "15 min", ingredients: ["Lobster meat", "Brioche roll", "Lemon butter", "Celery", "Chives", "Coleslaw"] },
  { name: "Steak Salad", category: "lunch", descKey: "desc_steak_salad", price: 78, image: greekSalad, calories: "450 kcal", cookingTime: "18 min", ingredients: ["Grilled steak", "Mixed greens", "Cherry tomatoes", "Blue cheese", "Walnuts", "Balsamic"] },

  // ── Dinner ──
  { name: "Wagyu A5 Steak", category: "dinner", descKey: "desc_wagyu", price: 319, image: wagyu, calories: "720 kcal", cookingTime: "20 min", ingredients: ["A5 Wagyu beef", "Bone marrow", "Butter", "Sea salt", "Black pepper", "Seasonal vegetables"] },
  { name: "Filet Mignon", category: "dinner", descKey: "desc_filet", price: 158, image: filetMignon, calories: "620 kcal", cookingTime: "30 min", ingredients: ["Prime beef filet", "Truffle", "Potatoes", "Asparagus", "Red wine", "Butter"] },
  { name: "Whole Grilled Lobster", category: "dinner", descKey: "desc_lobster", price: 244, image: lobster, calories: "580 kcal", cookingTime: "30 min", ingredients: ["Maine lobster", "Butter", "Lemon", "Fresh herbs", "Corn", "Garlic"] },
  { name: "Duck Confit", category: "dinner", descKey: "desc_duck", price: 135, discount: 25, image: duckConfit, calories: "550 kcal", cookingTime: "3 hrs", ingredients: ["Duck leg", "Cherries", "Potatoes", "Duck fat", "Garlic", "Thyme"] },
  { name: "Lamb Rack", category: "dinner", descKey: "desc_lamb", price: 143, image: lambRack, calories: "580 kcal", cookingTime: "35 min", ingredients: ["Lamb rack", "Rosemary", "Thyme", "Potatoes", "Zucchini", "Bell peppers"] },
  { name: "Black Truffle Tagliatelle", category: "dinner", descKey: "desc_truffle_pasta", price: 180, image: trufflePasta, calories: "520 kcal", cookingTime: "25 min", ingredients: ["Fresh egg pasta", "Périgord truffle", "Parmesan", "Butter", "Cream", "Egg yolk"] },

  // ── Arabic Food ──
  { name: "Lamb Mandi", category: "arabic", descKey: "desc_lamb_mandi", price: 120, image: lambRack, calories: "680 kcal", cookingTime: "2 hrs", ingredients: ["Lamb", "Basmati rice", "Saffron", "Cardamom", "Dried limes", "Ghee"] },
  { name: "Chicken Kabsa", category: "arabic", descKey: "desc_kabsa", price: 85, discount: 20, image: duckConfit, calories: "620 kcal", cookingTime: "90 min", ingredients: ["Whole chicken", "Basmati rice", "Tomatoes", "Baharat spices", "Raisins", "Almonds"] },
  { name: "Mixed Grill Platter", category: "arabic", descKey: "desc_mixed_grill", price: 145, image: filetMignon, calories: "750 kcal", cookingTime: "30 min", ingredients: ["Lamb kofta", "Chicken shish", "Beef kebab", "Grilled vegetables", "Rice", "Hummus"] },
  { name: "Lamb Ouzi", category: "arabic", descKey: "desc_ouzi", price: 110, image: risotto, calories: "590 kcal", cookingTime: "2 hrs", ingredients: ["Lamb", "Rice", "Peas", "Carrots", "Mixed nuts", "Cinnamon"] },
  { name: "Hummus & Moutabal Platter", category: "arabic", descKey: "desc_hummus_platter", price: 55, image: greekSalad, calories: "380 kcal", cookingTime: "15 min", ingredients: ["Chickpeas", "Tahini", "Eggplant", "Olive oil", "Lemon", "Warm bread"] },
  { name: "Shawarma Royale", category: "arabic", descKey: "desc_shawarma", price: 75, image: bruschetta, calories: "520 kcal", cookingTime: "20 min", ingredients: ["Marinated lamb", "Pickles", "Garlic sauce", "Tahini", "Tomato", "Arabic bread"] },

  // ── Italian Food ──
  { name: "Truffle Risotto", category: "italian", descKey: "desc_risotto", price: 98, image: risotto, calories: "450 kcal", cookingTime: "40 min", ingredients: ["Arborio rice", "Porcini mushrooms", "Truffle oil", "Parmesan", "White wine", "Shallots"] },
  { name: "Osso Buco", category: "italian", descKey: "desc_osso_buco", price: 140, image: lambRack, calories: "580 kcal", cookingTime: "3 hrs", ingredients: ["Veal shank", "Gremolata", "White wine", "Tomatoes", "Mirepoix", "Saffron risotto"] },
  { name: "Lobster Linguine", category: "italian", descKey: "desc_lobster_linguine", price: 155, image: trufflePasta, calories: "520 kcal", cookingTime: "25 min", ingredients: ["Fresh linguine", "Lobster", "Cherry tomatoes", "White wine", "Garlic", "Basil"] },
  { name: "Margherita Pizza", category: "italian", descKey: "desc_margherita", price: 62, discount: 30, image: bruschetta, calories: "680 kcal", cookingTime: "12 min", ingredients: ["San Marzano tomatoes", "Buffalo mozzarella", "Fresh basil", "Olive oil", "Neapolitan dough"] },
  { name: "Vitello Tonnato", category: "italian", descKey: "desc_vitello", price: 88, image: tunaTartare, calories: "380 kcal", cookingTime: "2 hrs", ingredients: ["Veal", "Tuna sauce", "Capers", "Anchovies", "Lemon", "Arugula"] },
  { name: "Tiramisu", category: "italian", descKey: "desc_tiramisu", price: 49, image: tiramisu, calories: "420 kcal", cookingTime: "6 hrs", ingredients: ["Ladyfingers", "Mascarpone", "Espresso", "Cocoa", "Eggs", "Marsala wine"] },

  // ── Asian Food ──
  { name: "Wagyu Sushi Platter", category: "asian", descKey: "desc_wagyu_sushi", price: 185, image: tunaTartare, calories: "480 kcal", cookingTime: "25 min", ingredients: ["Wagyu beef", "Sushi rice", "Nori", "Wasabi", "Pickled ginger", "Soy sauce"] },
  { name: "Peking Duck", category: "asian", descKey: "desc_peking_duck", price: 165, image: duckConfit, calories: "620 kcal", cookingTime: "4 hrs", ingredients: ["Whole duck", "Pancakes", "Hoisin sauce", "Scallions", "Cucumber", "Plum sauce"] },
  { name: "Thai Green Curry", category: "asian", descKey: "desc_thai_curry", price: 78, image: mushroomSoup, calories: "450 kcal", cookingTime: "30 min", ingredients: ["Coconut milk", "Chicken", "Thai basil", "Bamboo shoots", "Green chili", "Jasmine rice"] },
  { name: "Pad Thai", category: "asian", descKey: "desc_pad_thai", price: 72, discount: 15, image: trufflePasta, calories: "520 kcal", cookingTime: "15 min", ingredients: ["Rice noodles", "Shrimp", "Peanuts", "Bean sprouts", "Tamarind", "Lime"] },
  { name: "Dim Sum Selection", category: "asian", descKey: "desc_dim_sum", price: 95, image: lobsterBisque, calories: "380 kcal", cookingTime: "20 min", ingredients: ["Har gow", "Siu mai", "Spring rolls", "BBQ pork buns", "Sesame balls", "Dipping sauces"] },
  { name: "Teriyaki Salmon", category: "asian", descKey: "desc_teriyaki_salmon", price: 110, image: salmon, calories: "480 kcal", cookingTime: "18 min", ingredients: ["Salmon fillet", "Teriyaki glaze", "Steamed rice", "Bok choy", "Sesame", "Ginger"] },

  // ── American Food ──
  { name: "Prime Rib", category: "american", descKey: "desc_prime_rib", price: 175, image: wagyu, calories: "820 kcal", cookingTime: "4 hrs", ingredients: ["Prime rib roast", "Au jus", "Horseradish cream", "Baked potato", "Creamed spinach"] },
  { name: "BBQ Baby Back Ribs", category: "american", descKey: "desc_bbq_ribs", price: 125, image: lambRack, calories: "750 kcal", cookingTime: "3 hrs", ingredients: ["Pork ribs", "BBQ sauce", "Coleslaw", "Cornbread", "Pickles", "Fries"] },
  { name: "New England Clam Chowder", category: "american", descKey: "desc_clam_chowder", price: 52, image: seafoodChowder, calories: "420 kcal", cookingTime: "45 min", ingredients: ["Clams", "Potatoes", "Heavy cream", "Bacon", "Celery", "Sourdough bowl"] },
  { name: "Cobb Salad", category: "american", descKey: "desc_cobb", price: 58, image: caesarSalad, calories: "480 kcal", cookingTime: "12 min", ingredients: ["Grilled chicken", "Bacon", "Avocado", "Blue cheese", "Eggs", "Ranch dressing"] },
  { name: "Grilled T-Bone Steak", category: "american", descKey: "desc_tbone", price: 165, image: filetMignon, calories: "780 kcal", cookingTime: "25 min", ingredients: ["T-bone steak", "Garlic butter", "Asparagus", "Mashed potatoes", "Peppercorn sauce"] },
  { name: "Key Lime Pie", category: "american", descKey: "desc_key_lime", price: 42, image: cremeBrulee, calories: "380 kcal", cookingTime: "4 hrs", ingredients: ["Key limes", "Graham cracker crust", "Condensed milk", "Whipped cream", "Lime zest"] },

  // ── Seafood ──
  { name: "Pan-Seared Salmon", category: "seafood", descKey: "desc_salmon", price: 128, discount: 20, image: salmon, calories: "480 kcal", cookingTime: "25 min", ingredients: ["Atlantic salmon", "Spinach", "Fingerling potatoes", "Lemon", "Butter", "White wine"] },
  { name: "Grilled Sea Bass", category: "seafood", descKey: "desc_seabass", price: 120, image: seaBass, calories: "380 kcal", cookingTime: "20 min", ingredients: ["Sea bass", "Olives", "Fennel", "Capers", "Lemon", "Olive oil"] },
  { name: "Lobster Thermidor", category: "seafood", descKey: "desc_lobster_thermidor", price: 220, image: lobster, calories: "550 kcal", cookingTime: "35 min", ingredients: ["Whole lobster", "Brandy cream", "Gruyère", "Mushrooms", "Mustard", "Parsley"] },
  { name: "Seafood Chowder", category: "seafood", descKey: "desc_chowder", price: 60, image: seafoodChowder, calories: "420 kcal", cookingTime: "50 min", ingredients: ["Clams", "Shrimp", "Potatoes", "Smoked bacon", "Heavy cream", "Celery"] },
  { name: "Tuna Tartare", category: "seafood", descKey: "desc_tuna", price: 68, image: tunaTartare, calories: "220 kcal", cookingTime: "15 min", ingredients: ["Yellowfin tuna", "Avocado", "Sesame seeds", "Ponzu", "Ginger", "Scallions"] },
  { name: "Lobster Bisque", category: "seafood", descKey: "desc_lobster_bisque", price: 60, image: lobsterBisque, calories: "350 kcal", cookingTime: "55 min", ingredients: ["Lobster", "Brandy", "Crème fraîche", "Chives", "Tomato paste", "Heavy cream"] },

  // ── Grills & Steaks ──
  { name: "Wagyu A5 Steak", category: "grills", descKey: "desc_wagyu", price: 319, image: wagyu, calories: "720 kcal", cookingTime: "20 min", ingredients: ["A5 Wagyu beef", "Bone marrow", "Butter", "Sea salt", "Black pepper", "Seasonal vegetables"] },
  { name: "Filet Mignon", category: "grills", descKey: "desc_filet", price: 158, image: filetMignon, calories: "620 kcal", cookingTime: "30 min", ingredients: ["Prime beef filet", "Truffle", "Potatoes", "Asparagus", "Red wine", "Butter"] },
  { name: "Lamb Rack", category: "grills", descKey: "desc_lamb", price: 143, image: lambRack, calories: "580 kcal", cookingTime: "35 min", ingredients: ["Lamb rack", "Rosemary", "Thyme", "Potatoes", "Zucchini", "Bell peppers"] },
  { name: "Tomahawk Steak", category: "grills", descKey: "desc_tomahawk", price: 280, discount: 10, image: wagyu, calories: "950 kcal", cookingTime: "35 min", ingredients: ["Tomahawk ribeye", "Garlic butter", "Roasted vegetables", "Truffle fries", "Béarnaise sauce"] },
  { name: "Grilled Lamb Chops", category: "grills", descKey: "desc_lamb_chops", price: 135, image: lambRack, calories: "520 kcal", cookingTime: "20 min", ingredients: ["Lamb chops", "Mint chimichurri", "Grilled vegetables", "Roasted potatoes", "Sea salt"] },

  // ── Soups ──
  { name: "French Onion Soup", category: "soups", descKey: "desc_french_onion", price: 52, image: frenchOnionSoup, calories: "320 kcal", cookingTime: "45 min", ingredients: ["Onions", "Beef broth", "Gruyère cheese", "Baguette", "Butter", "Thyme"] },
  { name: "Roasted Tomato Basil", category: "soups", descKey: "desc_tomato_basil", price: 41, image: tomatoSoup, calories: "210 kcal", cookingTime: "35 min", ingredients: ["Vine tomatoes", "Fresh basil", "Heavy cream", "Garlic", "Olive oil", "Croutons"] },
  { name: "Wild Mushroom Velouté", category: "soups", descKey: "desc_mushroom", price: 49, image: mushroomSoup, calories: "280 kcal", cookingTime: "40 min", ingredients: ["Porcini mushrooms", "Chanterelles", "Truffle oil", "Cream", "Shallots", "Thyme"] },
  { name: "Seafood Chowder", category: "soups", descKey: "desc_chowder_soup", price: 60, image: seafoodChowder, calories: "420 kcal", cookingTime: "50 min", ingredients: ["Clams", "Shrimp", "Potatoes", "Smoked bacon", "Heavy cream", "Celery"] },
  { name: "Lentil Soup", category: "soups", descKey: "desc_lentil", price: 38, image: mushroomSoup, calories: "260 kcal", cookingTime: "40 min", ingredients: ["Red lentils", "Carrots", "Cumin", "Lemon", "Olive oil", "Bread"] },

  // ── Salads ──
  { name: "Classic Caesar", category: "salads", descKey: "desc_caesar", price: 49, image: caesarSalad, calories: "280 kcal", cookingTime: "10 min", ingredients: ["Romaine lettuce", "Parmesan", "Croutons", "Anchovy", "Lemon", "Garlic"] },
  { name: "Mediterranean Greek", category: "salads", descKey: "desc_greek", price: 52, image: greekSalad, calories: "310 kcal", cookingTime: "10 min", ingredients: ["Cucumber", "Tomatoes", "Kalamata olives", "Feta cheese", "Red onion", "Oregano"] },
  { name: "Quinoa Power Bowl", category: "salads", descKey: "desc_quinoa", price: 56, image: quinoaSalad, calories: "380 kcal", cookingTime: "15 min", ingredients: ["Quinoa", "Goat cheese", "Almonds", "Roasted vegetables", "Lemon", "Fresh herbs"] },
  { name: "Burrata & Heirloom", category: "salads", descKey: "desc_burrata", price: 60, image: burrataSalad, calories: "340 kcal", cookingTime: "10 min", ingredients: ["Burrata", "Heirloom tomatoes", "Arugula", "Basil oil", "Balsamic", "Sea salt"] },
  { name: "Fattoush", category: "salads", descKey: "desc_fattoush", price: 45, image: greekSalad, calories: "250 kcal", cookingTime: "10 min", ingredients: ["Mixed greens", "Radish", "Sumac", "Pita chips", "Pomegranate", "Lemon dressing"] },

  // ── Appetizers ──
  { name: "Bruschetta Classica", category: "appetizers", descKey: "desc_bruschetta", price: 45, image: bruschetta, calories: "240 kcal", cookingTime: "12 min", ingredients: ["Ciabatta", "Vine tomatoes", "Fresh basil", "Aged balsamic", "Garlic", "Extra virgin olive oil"] },
  { name: "Lobster Bisque", category: "appetizers", descKey: "desc_lobster_bisque", price: 60, image: lobsterBisque, calories: "350 kcal", cookingTime: "55 min", ingredients: ["Lobster", "Brandy", "Crème fraîche", "Chives", "Tomato paste", "Heavy cream"] },
  { name: "Tuna Tartare", category: "appetizers", descKey: "desc_tuna", price: 68, image: tunaTartare, calories: "220 kcal", cookingTime: "15 min", ingredients: ["Yellowfin tuna", "Avocado", "Sesame seeds", "Ponzu", "Ginger", "Scallions"] },
  { name: "Foie Gras Terrine", category: "appetizers", descKey: "desc_foie_gras", price: 95, image: duckConfit, calories: "420 kcal", cookingTime: "24 hrs", ingredients: ["Foie gras", "Brioche toast", "Fig jam", "Sea salt", "Black pepper", "Micro greens"] },
  { name: "Beef Carpaccio", category: "appetizers", descKey: "desc_carpaccio", price: 72, image: filetMignon, calories: "280 kcal", cookingTime: "10 min", ingredients: ["Raw beef tenderloin", "Arugula", "Parmesan", "Truffle oil", "Capers", "Lemon"] },

  // ── Desserts ──
  { name: "Crème Brûlée", category: "desserts", descKey: "desc_creme_brulee", price: 45, image: cremeBrulee, calories: "380 kcal", cookingTime: "4 hrs", ingredients: ["Cream", "Tahitian vanilla", "Egg yolks", "Sugar", "Fresh berries"] },
  { name: "Chocolate Fondant", category: "desserts", descKey: "desc_chocolate", price: 52, discount: 25, image: chocolateFondant, calories: "450 kcal", cookingTime: "20 min", ingredients: ["Dark chocolate", "Butter", "Eggs", "Flour", "Vanilla ice cream", "Cocoa powder"] },
  { name: "Tiramisu", category: "desserts", descKey: "desc_tiramisu_dessert", price: 49, image: tiramisu, calories: "420 kcal", cookingTime: "6 hrs", ingredients: ["Ladyfingers", "Mascarpone", "Espresso", "Cocoa", "Eggs", "Marsala wine"] },
  { name: "Panna Cotta", category: "desserts", descKey: "desc_panna_cotta", price: 41, image: pannaCotta, calories: "320 kcal", cookingTime: "4 hrs", ingredients: ["Cream", "Vanilla", "Gelatin", "Sugar", "Mixed berries", "Mint"] },
  { name: "Baklava Selection", category: "desserts", descKey: "desc_baklava", price: 38, image: cremeBrulee, calories: "350 kcal", cookingTime: "2 hrs", ingredients: ["Phyllo pastry", "Pistachios", "Walnuts", "Honey syrup", "Rose water", "Butter"] },

  // ── Beverages ──
  { name: "Espresso", category: "beverages", descKey: "desc_espresso", price: 15, image: espresso, calories: "5 kcal", cookingTime: "2 min", ingredients: ["Premium Arabica beans"] },
  { name: "Fresh Juice", category: "beverages", descKey: "desc_juice", price: 23, image: freshJuice, calories: "120 kcal", cookingTime: "3 min", ingredients: ["Seasonal fresh fruits"] },
  { name: "House Wine", category: "beverages", descKey: "desc_wine", price: 45, image: wine, calories: "150 kcal", cookingTime: "–", ingredients: ["Selected wine grapes"] },
  { name: "Signature Cocktail", category: "beverages", descKey: "desc_cocktail", price: 60, image: cocktail, calories: "180 kcal", cookingTime: "5 min", ingredients: ["Premium spirits", "Fresh fruits", "House-made syrups"] },
  { name: "Arabic Coffee", category: "beverages", descKey: "desc_arabic_coffee", price: 20, image: espresso, calories: "10 kcal", cookingTime: "5 min", ingredients: ["Arabica beans", "Cardamom", "Saffron", "Rose water"] },
  { name: "Moroccan Mint Tea", category: "beverages", descKey: "desc_mint_tea", price: 18, image: freshJuice, calories: "30 kcal", cookingTime: "5 min", ingredients: ["Green tea", "Fresh mint", "Sugar", "Orange blossom water"] },

  // ── Soft Drinks ──
  { name: "Coca-Cola", category: "softdrinks", descKey: "desc_coca_cola", price: 12, image: freshJuice, calories: "140 kcal", cookingTime: "–", ingredients: ["Carbonated water", "Sugar", "Natural flavors"] },
  { name: "Pepsi", category: "softdrinks", descKey: "desc_pepsi", price: 12, image: freshJuice, calories: "150 kcal", cookingTime: "–", ingredients: ["Carbonated water", "Sugar", "Natural flavors"] },
  { name: "7UP", category: "softdrinks", descKey: "desc_7up", price: 12, image: freshJuice, calories: "140 kcal", cookingTime: "–", ingredients: ["Carbonated water", "Sugar", "Lemon-lime flavor"] },
  { name: "Miranda Orange", category: "softdrinks", descKey: "desc_miranda_orange", price: 12, image: freshJuice, calories: "160 kcal", cookingTime: "–", ingredients: ["Carbonated water", "Sugar", "Orange flavor"] },
  { name: "Miranda Citrus", category: "softdrinks", descKey: "desc_miranda_citrus", price: 12, image: freshJuice, calories: "150 kcal", cookingTime: "–", ingredients: ["Carbonated water", "Sugar", "Citrus flavor"] },
  { name: "Sprite", category: "softdrinks", descKey: "desc_sprite", price: 12, image: freshJuice, calories: "140 kcal", cookingTime: "–", ingredients: ["Carbonated water", "Sugar", "Lemon-lime flavor"] },
  { name: "Fanta Orange", category: "softdrinks", descKey: "desc_fanta", price: 12, image: freshJuice, calories: "160 kcal", cookingTime: "–", ingredients: ["Carbonated water", "Sugar", "Orange flavor"] },
  { name: "Mountain Dew", category: "softdrinks", descKey: "desc_mountain_dew", price: 12, image: freshJuice, calories: "170 kcal", cookingTime: "–", ingredients: ["Carbonated water", "Sugar", "Citrus flavor", "Caffeine"] },
  { name: "Shani", category: "softdrinks", descKey: "desc_shani", price: 10, image: freshJuice, calories: "150 kcal", cookingTime: "–", ingredients: ["Carbonated water", "Sugar", "Mixed fruit flavor"] },
  { name: "Sun Top", category: "softdrinks", descKey: "desc_suntop", price: 8, image: freshJuice, calories: "110 kcal", cookingTime: "–", ingredients: ["Water", "Sugar", "Fruit concentrate"] },
  { name: "Sun Cola", category: "softdrinks", descKey: "desc_sun_cola", price: 10, image: freshJuice, calories: "140 kcal", cookingTime: "–", ingredients: ["Carbonated water", "Sugar", "Cola flavor"] },
  { name: "Barbican Malt", category: "softdrinks", descKey: "desc_barbican", price: 14, image: freshJuice, calories: "100 kcal", cookingTime: "–", ingredients: ["Water", "Barley malt", "Sugar", "Natural flavors"] },
  { name: "Moussy Malt", category: "softdrinks", descKey: "desc_moussy", price: 14, image: freshJuice, calories: "95 kcal", cookingTime: "–", ingredients: ["Water", "Barley malt", "Sugar", "Natural flavors"] },
  { name: "Vimto", category: "softdrinks", descKey: "desc_vimto", price: 12, image: freshJuice, calories: "130 kcal", cookingTime: "–", ingredients: ["Water", "Sugar", "Grape juice", "Mixed fruit flavors"] },
  { name: "Mineral Water (Small)", category: "softdrinks", descKey: "desc_water_small", price: 5, image: freshJuice, calories: "0 kcal", cookingTime: "–", ingredients: ["Pure mineral water"] },
  { name: "Mineral Water (Large)", category: "softdrinks", descKey: "desc_water_large", price: 10, image: freshJuice, calories: "0 kcal", cookingTime: "–", ingredients: ["Pure mineral water"] },
  { name: "Sparkling Water", category: "softdrinks", descKey: "desc_sparkling", price: 15, image: freshJuice, calories: "0 kcal", cookingTime: "–", ingredients: ["Carbonated mineral water"] },
];
