export interface MenuItem {
  id: string;
  name: {
    en: string;
    fa: string;
    ps: string;
  };
  description: {
    en: string;
    fa: string;
    ps: string;
  };
  price: number;
  category: string;
  image: string;
  isPopular?: boolean;
  isSpicy?: boolean;
  isVegetarian?: boolean;
}

export const menuItems: MenuItem[] = [
  // Kabab
  {
    id: 'chapli-kabab',
    name: { en: 'Chapli Kabab', fa: 'کباب چپلی', ps: 'چپلي کباب' },
    description: { 
      en: 'Traditional Afghan minced meat patty with aromatic spices, served with naan', 
      fa: 'کتلت گوشت چرخ شده سنتی افغان با ادویه معطر، همراه با نان',
      ps: 'دودیز افغاني غوښې کتلت د خوشبویه مصالحو سره، د نان سره ورکول کیږي'
    },
    price: 18,
    category: 'kabab',
    image: '/menu-img/chapli-kabab1.jpg',
    isPopular: true,
    isSpicy: true,
  },
  {
    id: 'seekh-kabab',
    name: { en: 'Seekh Kabab', fa: 'کباب سیخی', ps: 'سیخ کباب' },
    description: { 
      en: 'Succulent minced lamb skewers grilled to perfection over charcoal', 
      fa: 'سیخ گوشت بره چرخ شده آبدار، کباب شده روی زغال',
      ps: 'د زغالو په سر کباب شوي خوږ غوښې سیخونه'
    },
    price: 22,
    category: 'kabab',
    image: '/menu-img/seekh-kabab.jpg',
    isPopular: true,
  },
  {
    id: 'tikka-kabab',
    name: { en: 'Tikka Kabab', fa: 'کباب تکه', ps: 'ټکه کباب' },
    description: { 
      en: 'Tender chunks of marinated lamb, charcoal grilled with Afghan spices', 
      fa: 'تکه‌های نرم گوشت بره مرینه شده، کباب زغالی با ادویه افغانی',
      ps: 'نرم مرینه شوي غوښې ټوټې، د افغاني مصالحو سره زغالي کباب'
    },
    price: 24,
    category: 'kabab', 
    image: '/menu-img/tikka-kabab.jpg',
    isPopular: true,
  },
  {
    id: 'shami-kabab',
    name: { en: 'Shami Kabab', fa: 'کباب شامی', ps: 'شامي کباب' },
    description: { 
      en: 'Crispy fried patties made with lentils and minced meat, delicately spiced', 
      fa: 'کتلت سرخ شده ترد از عدس و گوشت چرخ شده با ادویه ملایم',
      ps: 'د نخودو او چرخ شوي غوښو څخه جوړ شوي کریسپي کتلتونه'
    },
    price: 16,
    category: 'kabab',
    image: '/menu-img/shami-kabab1.jpg',
  },
  // BBQ
  {
    id: 'lamb-chops',
    name: { en: 'Grilled Lamb Chops', fa: 'چاپ بره کبابی', ps: 'کبابي پسه چاپس' },
    description: { 
      en: 'Premium lamb chops marinated in Afghan herbs, grilled to your liking', 
      fa: 'چاپ بره ممتاز مرینه شده در گیاهان افغانی',
      ps: 'د افغاني بوټو کې مرینه شوي عالي پسه چاپس'
    },
    price: 32,
    category: 'bbq',
    image: '/menu-img/lamb-chops.jpg',
    isPopular: true,
  },
  {
    id: 'chicken-tikka',
    name: { en: 'Chicken Tikka', fa: 'تکه مرغ', ps: 'چرګ ټکه' },
    description: { 
      en: 'Juicy chicken pieces marinated in yogurt and spices, grilled on skewers', 
      fa: 'تکه‌های آبدار مرغ مرینه شده در ماست و ادویه',
      ps: 'په ماستو او مصالحو کې مرینه شوي خوږ چرګ ټوټې'
    },
    price: 20,
    category: 'bbq',
    image: '/menu-img/chicken-tikka1.jpg',
  },
  {
    id: 'mixed-grill',
    name: { en: 'Afghan Mixed Grill', fa: 'گریل مخلوط افغانی', ps: 'افغاني مخلوط ګریل' },
    description: { 
      en: 'A feast of lamb chops, seekh kabab, tikka, and chicken, served with rice', 
      fa: 'ضیافتی از چاپ بره، کباب سیخی، تکه و مرغ با برنج',
      ps: 'د پسه چاپس، سیخ کباب، ټکه، او چرګ یوه ضیافت د وریجو سره'
    },
    price: 45,
    category: 'bbq',
    image: '/menu-img/mixed-grill.jpg',
    isPopular: true,
  },
  // Afghan Rice
  {
    id: 'kabuli-pulao',
    name: { en: 'Kabuli Pulao', fa: 'پلو کابلی', ps: 'کابلي پلو' },
    description: { 
      en: 'Afghanistan\'s national dish - fragrant rice with tender lamb, raisins, and carrots', 
      fa: 'غذای ملی افغانستان - برنج معطر با گوشت بره، کشمش و هویج',
      ps: 'د افغانستان ملي خواړه - خوشبویه وریجې د نرمې پسې، کشمش، او ګازرو سره'
    },
    price: 26,
    category: 'rice',
    image: '/menu-img/kabuli-pulao.jpg',
    isPopular: true,
  },
  {
    id: 'qabili-palau',
    name: { en: 'Qabili Palau with Lamb Shank', fa: 'قابلی پلو با ماهیچه', ps: 'قابلي پلو د پسه پنډۍ سره' },
    description: { 
      en: 'Premium version with a whole lamb shank slow-cooked in aromatic spices', 
      fa: 'نسخه ممتاز با یک ماهیچه کامل پخته شده در ادویه‌های معطر',
      ps: 'د بشپړ پسه پنډۍ سره عالي نسخه چې په خوشبویه مصالحو کې ورو پخیږي'
    },
    price: 34,
    category: 'rice',
    image: '/menu-img/qabili-palau.jpg',
    isPopular: true,
  },
  {
    id: 'shorwa-rice',
    name: { en: 'Shorwa with Rice', fa: 'شوروا با برنج', ps: 'شوروا د وریجو سره' },
    description: { 
      en: 'Traditional lamb stew served over fluffy Afghan rice', 
      fa: 'خورش سنتی گوشت بره سرو شده روی برنج نرم افغانی',
      ps: 'دودیز پسه خورش د نرمو افغاني وریجو سره'
    },
    price: 22,
    category: 'rice',
    image: '/menu-img/shorwa1.jpg',
  },
  // Pizza
  {
    id: 'afghan-special-pizza',
    name: { en: 'Afghan Special Pizza', fa: 'پیتزا مخصوص افغانی', ps: 'افغاني مخصوص پیتزا' },
    description: { 
      en: 'Fusion pizza topped with spiced lamb, peppers, and Afghan cheese', 
      fa: 'پیتزای فیوژن با گوشت بره ادویه‌دار، فلفل و پنیر افغانی',
      ps: 'فیوژن پیتزا د مصالحه دار پسه غوښې، مرچ، او افغاني پنیر سره'
    },
    price: 20,
    category: 'pizza',
    image: '/menu-img/afghan-special-pizza1.jpg',
    isSpicy: true,
  },
  {
    id: 'vegetable-pizza',
    name: { en: 'Garden Vegetable Pizza', fa: 'پیتزا سبزیجات باغچه', ps: 'د باغ سبزیجاتو پیتزا' },
    description: { 
      en: 'Fresh garden vegetables with herbs and melted cheese', 
      fa: 'سبزیجات تازه باغچه با گیاهان و پنیر ذوب شده',
      ps: 'تازه باغ سبزیجات د بوټو او ویلي پنیر سره'
    },
    price: 16,
    category: 'pizza',
    image: '/menu-img/vegetabel-pizza1.jpg',
    isVegetarian: true,
  },
  // Drinks
  {
    id: 'doogh',
    name: { en: 'Doogh', fa: 'دوغ', ps: 'دوغ' },
    description: { 
      en: 'Traditional yogurt drink with mint and cucumber', 
      fa: 'نوشیدنی سنتی ماست با نعناع و خیار',
      ps: 'دودیز ماستو څښاک د نعناع او بادرنګ سره'
    },
    price: 5,
    category: 'drinks',
    image: '/menu-img/doogh1.jpg',
    isVegetarian: true,
  },
  {
    id: 'afghan-tea',
    name: { en: 'Afghan Green Tea', fa: 'چای سبز افغانی', ps: 'افغاني شین چای' },
    description: { 
      en: 'Fragrant green tea with cardamom, served in traditional style', 
      fa: 'چای سبز معطر با هل، سرو شده به سبک سنتی',
      ps: 'خوشبویه شین چای د هیل سره، په دودیز ډول ورکول کیږي'
    },
    price: 4,
    category: 'drinks',
    image: '/menu-img/green-tea1.jpg',
    isVegetarian: true,
  },
  {
    id: 'sharbat',
    name: { en: 'Rose Sharbat', fa: 'شربت گلاب', ps: 'ګلاب شربت' },
    description: { 
      en: 'Sweet rose water drink with a hint of cardamom', 
      fa: 'نوشیدنی شیرین گلاب با کمی هل',
      ps: 'خوږ ګلاب اوبه څښاک د هیل سره'
    },
    price: 5,
    category: 'drinks',
    image: '/menu-img/rose-sharbat1.jpg',
    isVegetarian: true,
  },
  // Desserts
  {
    id: 'firni',
    name: { en: 'Firni', fa: 'فرنی', ps: 'فرني' },
    description: { 
      en: 'Creamy milk pudding flavored with rose water and topped with pistachios', 
      fa: 'پودینگ شیر خامه‌ای با طعم گلاب و تزیین پسته',
      ps: 'کریمي شیدې پوډینګ د ګلاب اوبو خوند سره او پسته په سر'
    },
    price: 8,
    category: 'desserts',
    image: '/menu-img/firni.jpg',
    isVegetarian: true,
    isPopular: true,
  },
  {
    id: 'jalebi',
    name: { en: 'Jalebi', fa: 'جلبی', ps: 'جلبي' },
    description: { 
      en: 'Crispy sweet spirals soaked in saffron syrup', 
      fa: 'مارپیچ‌های شیرین ترد آغشته در شربت زعفرانی',
      ps: 'کریسپي خوږ سپیرالونه چې په زعفراني شربت کې لمبیدلي'
    },
    price: 6,
    category: 'desserts',
    image: '/menu-img/jalebi1.jpg',
    isVegetarian: true,
  },
  {
    id: 'baklava',
    name: { en: 'Afghan Baklava', fa: 'باقلوای افغانی', ps: 'افغاني بقلاوه' },
    description: { 
      en: 'Layers of crispy phyllo with honey, pistachios, and cardamom', 
      fa: 'لایه‌های فیلو ترد با عسل، پسته و هل',
      ps: 'کریسپي فیلو طبقې د شاتو، پسته، او هیل سره'
    },
    price: 10,
    category: 'desserts',
    image: '/menu-img/baklava1.jpg',
    isVegetarian: true,
  },
  // Traditional
  {
    id: 'mantu',
    name: { en: 'Mantu', fa: 'منتو', ps: 'منتو' },
    description: { 
      en: 'Steamed dumplings filled with spiced lamb, topped with yogurt and lentils', 
      fa: 'دامپلینگ‌های بخارپز پر شده با گوشت بره ادویه‌دار، با ماست و عدس',
      ps: 'بخار پخې دمپلینګز چې د مصالحه دار پسه غوښو څخه ډکې وي، د ماستو او نخودو سره'
    },
    price: 18,
    category: 'traditional',
    image: '/menu-img/mantu1.jpg',
    isPopular: true,
  },
  {
    id: 'ashak',
    name: { en: 'Ashak', fa: 'آشک', ps: 'آشک' },
    description: { 
      en: 'Leek-filled dumplings topped with meat sauce and yogurt', 
      fa: 'دامپلینگ پر شده با تره، با سس گوشت و ماست',
      ps: 'د ګندنا ډکې دمپلینګز د غوښو ساس او ماستو سره'
    },
    price: 16,
    category: 'traditional',
    image: '/menu-img/ashak1.jpg',
    isVegetarian: false,
  },
  {
    id: 'bolani',
    name: { en: 'Bolani', fa: 'بولانی', ps: 'بولاني' },
    description: { 
      en: 'Crispy flatbread stuffed with potatoes, leeks, or pumpkin', 
      fa: 'نان مسطح ترد پر شده با سیب‌زمینی، تره یا کدو',
      ps: 'کریسپي نان چې د کچالو، ګندنا، یا کدو څخه ډک وي'
    },
    price: 12,
    category: 'traditional',
    image: '/menu-img/bolani1.jpg',
    isVegetarian: true,
    isPopular: true,
  },
  {
    id: 'aushak',
    name: { en: 'Kaddo Bowrani', fa: 'کدو بورانی', ps: 'کدو بوراني' },
    description: { 
      en: 'Sweet pumpkin with savory meat sauce and garlic yogurt', 
      fa: 'کدوی شیرین با سس گوشت و ماست سیر',
      ps: 'خوږ کدو د غوښو ساس او اوږه ماستو سره'
    },
    price: 14,
    category: 'traditional',
    image: '/menu-img/kaddo-bowrani1.jpg',
  },
];

export const categories = [
  { id: 'all', label: 'all' },
  { id: 'kabab', label: 'kabab' },
  { id: 'bbq', label: 'bbq' },
  { id: 'rice', label: 'rice' },
  { id: 'pizza', label: 'pizza' },
  { id: 'drinks', label: 'drinks' },
  { id: 'desserts', label: 'desserts' },
  { id: 'traditional', label: 'traditional' },
];
