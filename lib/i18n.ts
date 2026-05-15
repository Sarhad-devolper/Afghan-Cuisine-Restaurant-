export type Language = 'en' | 'fa' | 'ps';

export const languages: { code: Language; name: string; nativeName: string; dir: 'ltr' | 'rtl' }[] = [
  { code: 'en', name: 'English', nativeName: 'English', dir: 'ltr' },
  { code: 'fa', name: 'Persian', nativeName: 'فارسی', dir: 'rtl' },
  { code: 'ps', name: 'Pashto', nativeName: 'پښتو', dir: 'rtl' },
];

export const translations = {
  en: {
    // Navigation
    nav: {
      home: 'Home',
      about: 'About',
      menu: 'Menu',
      reservations: 'Reservations',
      gallery: 'Gallery',
      delivery: 'Delivery',
      contact: 'Contact',
      reviews: 'Reviews',
      orderNow: 'Order Now',
      reserveTable: 'Reserve a Table',
    },
    // Hero Section
    hero: {
      slide1: {
        title: 'Experience Authentic Afghan Cuisine',
        subtitle: 'Where tradition meets luxury dining',
        cta: 'Explore Our Menu',
      },
      slide2: {
        title: 'Traditional Afghan Hospitality',
        subtitle: 'Feel the warmth of our heritage',
        cta: 'Reserve Your Table',
      },
      slide3: {
        title: 'Premium Culinary Excellence',
        subtitle: 'Handcrafted dishes by master chefs',
        cta: 'Order Online',
      },
    },
    // About Section
    about: {
      title: 'Our Story',
      subtitle: 'A Legacy of Flavor',
      description: 'Afghan Cuisine brings the rich culinary heritage of Afghanistan to your table. Our recipes have been passed down through generations, combining traditional techniques with the finest ingredients to create an unforgettable dining experience.',
      experience: 'Years of Experience',
      dishes: 'Signature Dishes',
      customers: 'Happy Customers',
      chefs: 'Master Chefs',
    },
    // Menu Categories
    menuCategories: {
      all: 'All',
      kabab: 'Kabab',
      bbq: 'BBQ',
      rice: 'Afghan Rice',
      pizza: 'Pizza',
      drinks: 'Drinks',
      desserts: 'Desserts',
      traditional: 'Traditional',
    },
    // Menu Section
    menu: {
      title: 'Our Menu',
      subtitle: 'Discover Our Culinary Treasures',
      viewAll: 'View Full Menu',
      addToOrder: 'Add to Order',
      popular: 'Popular',
      spicy: 'Spicy',
      vegetarian: 'Vegetarian',
    },
    // Featured Section
    featured: {
      title: 'Featured Dishes',
      subtitle: 'Chef\'s Recommendations',
    },
    // Reviews Section
    reviews: {
      title: 'What Our Guests Say',
      subtitle: 'Testimonials from our valued customers',
    },
    // Reservations
    reservations: {
      title: 'Make a Reservation',
      subtitle: 'Book your table for a memorable experience',
      name: 'Full Name',
      email: 'Email Address',
      phone: 'Phone Number',
      date: 'Date',
      time: 'Time',
      guests: 'Number of Guests',
      specialRequests: 'Special Requests',
      submit: 'Reserve Table',
      success: 'Reservation confirmed! We look forward to serving you.',
    },
    // Contact
    contact: {
      title: 'Contact Us',
      subtitle: 'We\'d love to hear from you',
      address: 'Address',
      phone: 'Phone',
      email: 'Email',
      hours: 'Opening Hours',
      weekdays: 'Monday - Friday',
      weekends: 'Saturday - Sunday',
      sendMessage: 'Send Message',
      yourName: 'Your Name',
      yourEmail: 'Your Email',
      subject: 'Subject',
      message: 'Message',
    },
    // Gallery
    gallery: {
      title: 'Our Gallery',
      subtitle: 'Glimpses of our culinary artistry',
    },
    // Delivery
    delivery: {
      title: 'Delivery & Takeaway',
      subtitle: 'Enjoy Afghan Cuisine at home',
      orderVia: 'Order via WhatsApp',
      deliveryTime: 'Delivery Time',
      minutes: 'minutes',
      minimumOrder: 'Minimum Order',
      deliveryFee: 'Delivery Fee',
      freeDelivery: 'Free delivery on orders over',
    },
    // Footer
    footer: {
      description: 'Bringing the authentic taste of Afghanistan to your table with love and tradition.',
      quickLinks: 'Quick Links',
      openingHours: 'Opening Hours',
      followUs: 'Follow Us',
      newsletter: 'Newsletter',
      subscribeText: 'Subscribe for updates and special offers',
      subscribe: 'Subscribe',
      allRightsReserved: 'All rights reserved',
      privacyPolicy: 'Privacy Policy',
      termsOfService: 'Terms of Service',
    },
    // Common
    common: {
      whatsappOrder: 'Order via WhatsApp',
      callUs: 'Call Us',
      viewMore: 'View More',
      loading: 'Loading...',
      error: 'Something went wrong',
      close: 'Close',
      openMenu: 'Open Menu',
    },
  },
  fa: {
    // Navigation
    nav: {
      home: 'خانه',
      about: 'درباره ما',
      menu: 'منو',
      reservations: 'رزرو',
      gallery: 'گالری',
      delivery: 'ارسال',
      contact: 'تماس',
      reviews: 'نظرات',
      orderNow: 'سفارش دهید',
      reserveTable: 'رزرو میز',
    },
    // Hero Section
    hero: {
      slide1: {
        title: 'تجربه غذای اصیل افغانی',
        subtitle: 'جایی که سنت با تجمل همراه می‌شود',
        cta: 'مشاهده منو',
      },
      slide2: {
        title: 'مهمان‌نوازی سنتی افغان',
        subtitle: 'گرمای فرهنگ ما را احساس کنید',
        cta: 'رزرو میز',
      },
      slide3: {
        title: 'برتری آشپزی ممتاز',
        subtitle: 'غذاهای دست‌ساز توسط سرآشپزان حرفه‌ای',
        cta: 'سفارش آنلاین',
      },
    },
    // About Section
    about: {
      title: 'داستان ما',
      subtitle: 'میراث طعم',
      description: 'رستوران افغان میراث غنی آشپزی افغانستان را به سفره شما می‌آورد. دستورالعمل‌های ما از نسل‌ها به ارث رسیده، که تکنیک‌های سنتی را با بهترین مواد اولیه ترکیب می‌کند.',
      experience: 'سال تجربه',
      dishes: 'غذای امضا',
      customers: 'مشتری راضی',
      chefs: 'سرآشپز حرفه‌ای',
    },
    // Menu Categories
    menuCategories: {
      all: 'همه',
      kabab: 'کباب',
      bbq: 'باربیکیو',
      rice: 'پلو افغانی',
      pizza: 'پیتزا',
      drinks: 'نوشیدنی',
      desserts: 'دسر',
      traditional: 'سنتی',
    },
    // Menu Section
    menu: {
      title: 'منوی ما',
      subtitle: 'گنجینه‌های آشپزی ما را کشف کنید',
      viewAll: 'مشاهده منوی کامل',
      addToOrder: 'افزودن به سفارش',
      popular: 'محبوب',
      spicy: 'تند',
      vegetarian: 'گیاهی',
    },
    // Featured Section
    featured: {
      title: 'غذاهای ویژه',
      subtitle: 'پیشنهادات سرآشپز',
    },
    // Reviews Section
    reviews: {
      title: 'نظر مهمانان ما',
      subtitle: 'از مشتریان عزیز ما',
    },
    // Reservations
    reservations: {
      title: 'رزرو میز',
      subtitle: 'میز خود را برای یک تجربه به یاد ماندنی رزرو کنید',
      name: 'نام کامل',
      email: 'آدرس ایمیل',
      phone: 'شماره تلفن',
      date: 'تاریخ',
      time: 'ساعت',
      guests: 'تعداد مهمان',
      specialRequests: 'درخواست‌های ویژه',
      submit: 'رزرو میز',
      success: 'رزرو تایید شد! مشتاق پذیرایی از شما هستیم.',
    },
    // Contact
    contact: {
      title: 'تماس با ما',
      subtitle: 'خوشحال می‌شویم از شما بشنویم',
      address: 'آدرس',
      phone: 'تلفن',
      email: 'ایمیل',
      hours: 'ساعات کاری',
      weekdays: 'دوشنبه - جمعه',
      weekends: 'شنبه - یکشنبه',
      sendMessage: 'ارسال پیام',
      yourName: 'نام شما',
      yourEmail: 'ایمیل شما',
      subject: 'موضوع',
      message: 'پیام',
    },
    // Gallery
    gallery: {
      title: 'گالری ما',
      subtitle: 'نگاهی به هنر آشپزی ما',
    },
    // Delivery
    delivery: {
      title: 'ارسال و بیرون‌بر',
      subtitle: 'از غذای افغانی در خانه لذت ببرید',
      orderVia: 'سفارش از طریق واتساپ',
      deliveryTime: 'زمان تحویل',
      minutes: 'دقیقه',
      minimumOrder: 'حداقل سفارش',
      deliveryFee: 'هزینه ارسال',
      freeDelivery: 'ارسال رایگان برای سفارش‌های بالای',
    },
    // Footer
    footer: {
      description: 'طعم اصیل افغانستان را با عشق و سنت به سفره شما می‌آوریم.',
      quickLinks: 'لینک‌های سریع',
      openingHours: 'ساعات کاری',
      followUs: 'ما را دنبال کنید',
      newsletter: 'خبرنامه',
      subscribeText: 'برای اخبار و پیشنهادات ویژه عضو شوید',
      subscribe: 'عضویت',
      allRightsReserved: 'تمام حقوق محفوظ است',
      privacyPolicy: 'سیاست حفظ حریم خصوصی',
      termsOfService: 'شرایط خدمات',
    },
    // Common
    common: {
      whatsappOrder: 'سفارش از واتساپ',
      callUs: 'تماس با ما',
      viewMore: 'مشاهده بیشتر',
      loading: 'در حال بارگذاری...',
      error: 'مشکلی پیش آمد',
      close: 'بستن',
      openMenu: 'باز کردن منو',
    },
  },
  ps: {
    // Navigation
    nav: {
      home: 'کور',
      about: 'زموږ په اړه',
      menu: 'مینو',
      reservations: 'رزرو',
      gallery: 'ګالري',
      delivery: 'لېږدول',
      contact: 'اړیکه',
      reviews: 'نظرونه',
      orderNow: 'اوس غوښتنه وکړئ',
      reserveTable: 'میز رزرو کړئ',
    },
    // Hero Section
    hero: {
      slide1: {
        title: 'اصلي افغاني خواړه تجربه کړئ',
        subtitle: 'چیرته چې دود د عیش سره یوځای کیږي',
        cta: 'زموږ مینو وګورئ',
      },
      slide2: {
        title: 'دودیز افغاني میلمه پالنه',
        subtitle: 'زموږ د میراث تودوخه احساس کړئ',
        cta: 'خپل میز رزرو کړئ',
      },
      slide3: {
        title: 'د پخلي غوره مهارت',
        subtitle: 'د ماهرو آشپزانو لخوا لاسي خواړه',
        cta: 'آنلاین غوښتنه',
      },
    },
    // About Section
    about: {
      title: 'زموږ کیسه',
      subtitle: 'د خوند میراث',
      description: 'افغاني رستورانت د افغانستان بډایه پخلي میراث ستاسو میز ته راوړي. زموږ ترکیبونه د نسلونو راهیسې راغلي، چې دودیز تخنیکونه د غوره موادو سره یوځای کوي.',
      experience: 'کلونه تجربه',
      dishes: 'ځانګړي خواړه',
      customers: 'خوشحاله پیرودونکي',
      chefs: 'ماهر آشپزان',
    },
    // Menu Categories
    menuCategories: {
      all: 'ټول',
      kabab: 'کباب',
      bbq: 'باربیکیو',
      rice: 'افغاني پلو',
      pizza: 'پیتزا',
      drinks: 'څښاک',
      desserts: 'خواږه',
      traditional: 'دودیز',
    },
    // Menu Section
    menu: {
      title: 'زموږ مینو',
      subtitle: 'زموږ پخلي خزانې ومومئ',
      viewAll: 'بشپړ مینو وګورئ',
      addToOrder: 'غوښتنې ته اضافه کړئ',
      popular: 'مشهور',
      spicy: 'تریخ',
      vegetarian: 'سبزیجات',
    },
    // Featured Section
    featured: {
      title: 'ځانګړي خواړه',
      subtitle: 'د آشپز وړاندیزونه',
    },
    // Reviews Section
    reviews: {
      title: 'زموږ میلمانه څه وایي',
      subtitle: 'زموږ د قدرمنو پیرودونکو نظرونه',
    },
    // Reservations
    reservations: {
      title: 'رزرو جوړ کړئ',
      subtitle: 'د یوې یادګارې تجربې لپاره خپل میز رزرو کړئ',
      name: 'بشپړ نوم',
      email: 'بریښنالیک پته',
      phone: 'د تلیفون شمیره',
      date: 'نیټه',
      time: 'وخت',
      guests: 'د میلمنو شمیر',
      specialRequests: 'ځانګړې غوښتنې',
      submit: 'میز رزرو کړئ',
      success: 'رزرو تایید شو! موږ ستاسو خدمت ته لیواله یو.',
    },
    // Contact
    contact: {
      title: 'موږ سره اړیکه ونیسئ',
      subtitle: 'موږ به خوشحاله شو له تاسو واورو',
      address: 'پته',
      phone: 'تلیفون',
      email: 'بریښنالیک',
      hours: 'د کار ساعتونه',
      weekdays: 'دوشنبه - جمعه',
      weekends: 'شنبه - یکشنبه',
      sendMessage: 'پیغام ولیږئ',
      yourName: 'ستاسو نوم',
      yourEmail: 'ستاسو بریښنالیک',
      subject: 'موضوع',
      message: 'پیغام',
    },
    // Gallery
    gallery: {
      title: 'زموږ ګالري',
      subtitle: 'زموږ د پخلي هنر لیدنې',
    },
    // Delivery
    delivery: {
      title: 'لېږدول او ځان سره وړل',
      subtitle: 'کور کې د افغاني خواړو خوند واخلئ',
      orderVia: 'د واټساپ له لارې غوښتنه',
      deliveryTime: 'د لېږدولو وخت',
      minutes: 'دقیقې',
      minimumOrder: 'لږترلږه غوښتنه',
      deliveryFee: 'د لېږدولو فیس',
      freeDelivery: 'وړیا لېږدول د غوښتنو لپاره له',
    },
    // Footer
    footer: {
      description: 'د افغانستان اصلي خوند ستاسو میز ته د مینې او دود سره راوړو.',
      quickLinks: 'ګړندي لینکونه',
      openingHours: 'د کار ساعتونه',
      followUs: 'موږ تعقیب کړئ',
      newsletter: 'خبرپاڼه',
      subscribeText: 'د تازه معلوماتو او ځانګړو وړاندیزونو لپاره ګډون وکړئ',
      subscribe: 'ګډون',
      allRightsReserved: 'ټول حقونه خوندي دي',
      privacyPolicy: 'د محرمیت پالیسي',
      termsOfService: 'د خدماتو شرایط',
    },
    // Common
    common: {
      whatsappOrder: 'له واټساپ غوښتنه',
      callUs: 'موږ ته زنګ وکړئ',
      viewMore: 'نور وګورئ',
      loading: 'بارول...',
      error: 'یوه ستونزه رامنځته شوه',
      close: 'بند کړئ',
      openMenu: 'مینو پرانیزئ',
    },
  },
};

export type Translations = typeof translations.en;
