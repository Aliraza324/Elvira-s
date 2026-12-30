// Every fact on the page lives here. Sources and open questions are in README.md.
export const cafe = {
  phone: '01752 661015',
  phoneHref: 'tel:+441752661015',
  email: 'elvirascafe@gmail.com',
  facebook: 'https://en-gb.facebook.com/ElvirasCafePlymouth/',
  directions:
    'https://www.google.com/maps/dir/?api=1&destination=Elvira%27s+Cafe%2C+7+Admiral%27s+Hard%2C+Plymouth+PL1+3RJ',
  street: '7 Admiral’s Hard',
  area: 'Stonehouse, Plymouth PL1 3RJ',
}

// Minutes from midnight, Sunday first (matches Date#getDay).
export const hours = [
  { day: 'Sunday', open: 510, close: 870 },
  { day: 'Monday', open: 480, close: 870 },
  { day: 'Tuesday', open: 480, close: 870 },
  { day: 'Wednesday', open: 480, close: 870 },
  { day: 'Thursday', open: 480, close: 870 },
  { day: 'Friday', open: 450, close: 870 },
  { day: 'Saturday', open: 480, close: 870 },
]

// The turntable. Order is the order round the table.
export const dishes = [
  {
    id: 'monster',
    name: 'The full English',
    tab: 'Full English',
    text: 'Eggs, bacon, sausages, beans, mushrooms, hash browns and buttered toast. If that sounds modest, ask for the Monster.',
    alt: 'A full English with poached eggs, bacon, sausages, beans, mushrooms, hash browns and toast',
    ground: '#7ce0da',
  },
  {
    id: 'burger',
    name: 'Burger and chips',
    tab: 'Burger',
    text: 'A thick burger under fresh tomato salsa, with chunky chips, salad and a pot of coleslaw.',
    alt: 'A burger topped with tomato salsa, with chips, salad and coleslaw',
    ground: '#ffcf7d',
  },
  {
    id: 'vegetarian',
    name: 'The veggie breakfast',
    tab: 'Veggie',
    text: 'Eggs, beans, crisp hash browns and toast. Nobody leaves hungry for skipping the bacon.',
    alt: 'A plate of eggs, beans, hash browns and toast',
    ground: '#ffb8a0',
  },
  {
    id: 'cake',
    name: 'Warm apple cake',
    tab: 'Apple cake',
    text: 'Baked with big slices of apple and dusted with sugar. Best with a cappuccino on the side.',
    alt: 'A slice of apple cake dusted with sugar, with a cappuccino',
    ground: '#7ce0da',
  },
  {
    id: 'lasagne',
    name: 'Baked lasagne',
    tab: 'Lasagne',
    text: 'Bubbling cheese, crisp corners, garlic bread and a proper heap of salad.',
    alt: 'Lasagne with garlic bread and salad',
    ground: '#ffcf7d',
  },
  {
    id: 'coffee',
    name: 'A proper coffee',
    tab: 'Coffee',
    text: 'Cappuccino, latte or a big cup of the usual. Like it strong? Ask for a double shot.',
    alt: 'A large white cup of coffee on a saucer',
    ground: '#ffb8a0',
  },
]

export const board = {
  Breakfast: ['Monster full English', 'Vegetarian breakfast', 'Poached eggs on toast', 'Avocado and poached eggs'],
  Lunch: ['Chilli and rice', 'Homemade specials'],
  Drinks: ['Coffee', 'Cappuccino', 'Latte', 'Smoothies', 'Milkshakes', 'Iced tea'],
}

export const reviews = {
  lead: { text: 'Full English done with style and grace.', by: 'Kieran Cormack', when: 'July 2025' },
  rest: [
    {
      text: 'Absolutely lovely cafe close to cremyll ferry. Gorgeous coffee and fantastic staff.',
      by: 'D. Roberts',
      when: 'October 2025',
    },
    {
      text: 'It has such a welcoming, homely vibe and the staff are always smiling and happy to see you.',
      by: 'Bridey Borda',
      when: 'July 2025',
    },
    {
      text: 'Great little cafe, clean, great staff and a smashing breakfast.',
      by: 'Duffers1970',
      when: 'Tripadvisor',
    },
  ],
}
