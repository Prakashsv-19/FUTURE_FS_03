import heroCoffeeImg from '../assets/images/hero-coffee.webp'
import aboutAmbienceImg from '../assets/images/about-ambience.webp'
import menuCoffeeImg from '../assets/images/menu-coffee.webp'
import drinksIcedImg from '../assets/images/drinks-iced.webp'
import menuSnacksImg from '../assets/images/menu-snacks.webp'
import menuDessertsImg from '../assets/images/menu-desserts.webp'
import galleryEspressoImg from '../assets/images/gallery-espresso.webp'
import galleryCornerImg from '../assets/images/gallery-corner.webp'

export const CAFE_INFO = {
  name: 'SAGO CAFE',
  tagline: 'Good Coffee. Good Moments.',
  city: 'Tiruchirappalli, Tamil Nadu',
  publicAddress:
    'Marshing Pettai, Sangillyandapuram, Tiruchirappalli, Tamil Nadu – 620001',
  addressNote:
    'Publicly listed Trichy location — exact landmark and branch preferences to be confirmed with the café.',
  phoneDisplay: '+91 98940 28080',
  phoneHref: 'tel:+919894028080',
  whatsappHref:
    'https://wa.me/919894028080?text=Hello%20SAGO%20CAFE%2C%20I%20would%20like%20to%20enquire%20about%20your%20caf%C3%A9%20and%20location%20in%20Trichy.',
  instagramHandle: '@sago_cafe_india',
  instagramHref: 'https://www.instagram.com/sago_cafe_india/',
  mapsDirectionsHref:
    'https://www.google.com/maps/search/?api=1&query=Sago+Cafe+Marshing+Pettai+Sangillyandapuram+Tiruchirappalli+Tamil+Nadu+620001',
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Menu', href: '#menu', id: 'menu' },
  { label: 'Gallery', href: '#gallery', id: 'gallery' },
  { label: 'Contact', href: '#contact', id: 'contact' },
]

export const HERO_MEDIA = {
  image: heroCoffeeImg,
  alt: 'Ceramic cappuccino cup with latte art and espresso glass on a warm stone and oak café counter',
}

export const ABOUT_MEDIA = {
  image: aboutAmbienceImg,
  alt: 'Minimalist café interior with warm oak tables, natural morning sunlight, indoor greenery, and a ceramic coffee cup',
}

export const MENU_CATEGORIES = [
  {
    id: 'coffee-tea',
    label: 'Coffee & Tea',
    image: menuCoffeeImg,
    imageAlt:
      'Handcrafted ceramic mug with espresso latte art beside a glass teapot on a cream linen table',
    caption: 'Warm espresso pours & brewed teas',
    items: [
      {
        name: 'Classic Cappuccino',
        description:
          'Rich espresso balanced with steamed milk and a velvet microfoam finish.',
        price: '₹140*',
      },
      {
        name: 'Café Latte',
        description:
          'Smooth espresso gently folded into warm milk for an easy, mellow cup.',
        price: '₹150*',
      },
      {
        name: 'Double Espresso',
        description:
          'Full-bodied double shot brewed for a crisp, aromatic coffee finish.',
        price: '₹110*',
      },
      {
        name: 'Spiced Masala Chai',
        description:
          'Fragrant brewed tea infused with cardamom, ginger, and warm milk.',
        price: '₹80*',
      },
      {
        name: 'Classic Lemon & Honey Tea',
        description:
          'Lightly brewed black tea brightened with fresh lemon and a touch of honey.',
        price: '₹90*',
      },
    ],
  },
  {
    id: 'refreshing-drinks',
    label: 'Refreshing Drinks',
    image: drinksIcedImg,
    imageAlt:
      'Ribbed glasses of layered iced latte and sparkling citrus mint cooler on an oak café table',
    caption: 'Chilled coffees, coolers & shakes',
    items: [
      {
        name: 'Iced Café Latte',
        description:
          'Chilled milk poured over ice and finished with a smooth shot of espresso.',
        price: '₹160*',
      },
      {
        name: 'Cold Coffee Classic',
        description:
          'Creamy blended cold coffee served chilled for warm Trichy afternoons.',
        price: '₹150*',
      },
      {
        name: 'Citrus Mint Cooler',
        description:
          'Sparkling lime and fresh mint over crushed ice for a crisp, bright lift.',
        price: '₹120*',
      },
      {
        name: 'Belgian Chocolate Shake',
        description:
          'Thick, smooth cocoa milkshake blended to a rich café-style finish.',
        price: '₹170*',
      },
      {
        name: 'Peach Iced Tea',
        description:
          'Chilled brewed tea layered with subtle orchard peach notes and ice.',
        price: '₹130*',
      },
    ],
  },
  {
    id: 'snacks',
    label: 'Snacks',
    image: menuSnacksImg,
    imageAlt:
      'Toasted sourdough sandwich and crisp golden café bites arranged on stoneware plates',
    caption: 'Warm toasties & light café bites',
    items: [
      {
        name: 'Grilled Herb & Cheese Toastie',
        description:
          'Golden toasted bread layered with melted cheese and mild Italian herbs.',
        price: '₹150*',
      },
      {
        name: 'Roasted Veg Club Sandwich',
        description:
          'Crisp vegetables, house spread, and seasoned paneer or cheese on toasted bread.',
        price: '₹170*',
      },
      {
        name: 'Peri-Peri Café Fries',
        description:
          'Crisp golden potato fries tossed in warm spices with a creamy dip.',
        price: '₹130*',
      },
      {
        name: 'Garlic Butter Bread',
        description:
          'Warm, oven-toasted slices brushed with herbed garlic butter.',
        price: '₹110*',
      },
      {
        name: 'Steamed Veg Café Momos',
        description:
          'Soft steamed dumplings served warm with a tangy house dipping sauce.',
        price: '₹140*',
      },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    image: menuDessertsImg,
    imageAlt:
      'Flaky golden butter croissant and dark chocolate tart slice on matte ceramic plates',
    caption: 'Pastries, bakes & sweet pairings',
    items: [
      {
        name: 'Butter Croissant',
        description:
          'Flaky, golden laminated pastry served warm to pair with coffee or tea.',
        price: '₹120*',
      },
      {
        name: 'Warm Chocolate Brownie',
        description:
          'Fudgy dark chocolate square with a crisp top and rich cocoa centre.',
        price: '₹140*',
      },
      {
        name: 'Dark Chocolate Tart',
        description:
          'Crisp shortcrust pastry filled with silky dark chocolate ganache.',
        price: '₹160*',
      },
      {
        name: 'Classic Vanilla Cheesecake',
        description:
          'Smooth, lightly baked cream cheese slice on a buttery biscuit base.',
        price: '₹180*',
      },
    ],
  },
]

export const WHY_VISIT_ITEMS = [
  {
    number: '01',
    icon: 'coffee',
    title: 'Relax and Refresh',
    description:
      'Step away from the rush outside and settle into a calm, welcoming space made for unhurried sips and easy conversation.',
  },
  {
    number: '02',
    icon: 'utensils',
    title: 'Delicious Everyday Treats',
    description:
      'From warm cups of coffee and chilled coolers to simple, satisfying bites and bakes, enjoy comforts crafted for any time of day.',
  },
  {
    number: '03',
    icon: 'sparkles',
    title: 'Moments Worth Sharing',
    description:
      'Whether catching up with friends, taking a quiet break, or marking small everyday occasions, every visit feels effortlessly memorable.',
  },
]

export const GALLERY_ITEMS = [
  {
    id: 'coffee-craft',
    title: 'Morning Latte Pour',
    category: 'Coffee',
    image: menuCoffeeImg,
    alt: 'Ceramic mug with latte art alongside a glass teapot on cream linen',
  },
  {
    id: 'espresso-extraction',
    title: 'Espresso Extraction',
    category: 'Espresso',
    image: galleryEspressoImg,
    alt: 'Rich espresso crema pouring into a warm ceramic demitasse cup',
  },
  {
    id: 'iced-coolers',
    title: 'Chilled Glasses',
    category: 'Cold Beverages',
    image: drinksIcedImg,
    alt: 'Iced latte and sparkling citrus cooler with condensation on an oak table',
  },
  {
    id: 'cafe-corner',
    title: 'Sunlit Seating Corner',
    category: 'Café Ambience',
    image: galleryCornerImg,
    alt: 'Quiet café corner with minimalist wooden chairs, natural light, and a coffee cup',
  },
  {
    id: 'savory-bites',
    title: 'Toasted Café Plates',
    category: 'Snacks',
    image: menuSnacksImg,
    alt: 'Grilled sourdough sandwich and golden café snacks served on stoneware',
  },
  {
    id: 'sweet-pairings',
    title: 'Bakery & Pastry Table',
    category: 'Desserts',
    image: menuDessertsImg,
    alt: 'Flaky butter croissant and dark chocolate tart served with an espresso cup',
  },
]
