import spring from '../assets/photos/hq/news-spring.webp';
import flushing from '../assets/photos/hq/news-flushing.webp';
import loyalty from '../assets/photos/hq/news-loyalty.webp';
import delivery from '../assets/photos/hq/news-delivery.webp';
import anniversary from '../assets/photos/hq/news-anniversary.webp';
import syrups from '../assets/photos/hq/news-syrups.webp';
import syrupsHero from '../assets/photos/hq/news-syrups.webp';

// Статьи: sections — массив блоков { type: 'h2' | 'h3' | 'p', text }.
export const NEWS = [
  {
    slug: 'spring-drink-specials',
    date: 'Apr 10, 2025',
    title: 'Celebrate the Season with Our New Spring Drink Specials Today',
    excerpt:
      'Fresh flavors, floral notes and bright citrus — our spring menu is here for a limited time.',
    image: spring,
    hero: spring,
    sections: [
      { type: 'h2', text: 'A menu that tastes like spring' },
      {
        type: 'p',
        text: 'From a lavender honey latte to a sparkling yuzu cold brew, our baristas have spent weeks perfecting five new seasonal drinks. Each one is made to order with house-made syrups and locally roasted beans.',
      },
      {
        type: 'p',
        text: 'The spring specials are available at all four Brewhaus cafés until the end of May — hot or iced, in any size, with your choice of milk.',
      },
      { type: 'h3', text: 'Our favorites to try first' },
      {
        type: 'p',
        text: 'Start with the Lavender Honey Latte for something cozy, or the Yuzu Cold Brew if you want a bright, refreshing pick-me-up. Pair either with a warm morning muffin from the bakery case and you have the perfect start to a sunny day.',
      },
    ],
    tags: ['spring', 'seasonaldrinks', 'newmenu', 'brewhaus'],
  },
  {
    slug: 'flushing-location-open',
    date: 'Apr 2, 2025',
    title: 'Our New Brewhaus Flushing Location Is Now Officially Open',
    excerpt:
      'Come say hello at 134-16 36th Road — our fourth café is open daily from 8AM to 6PM.',
    image: flushing,
    hero: flushing,
    sections: [
      { type: 'h2', text: 'Fourth café, same warm welcome' },
      {
        type: 'p',
        text: 'After months of planning, our Flushing café is finally open. The space has the same cozy feel you know from our other locations, with a long window bar, plenty of seating and a full pastry case baked fresh every morning.',
      },
      {
        type: 'p',
        text: 'We hired a local team who know the neighborhood, and we can’t wait for you to meet them. Stop by for your usual or let the baristas surprise you.',
      },
      { type: 'h3', text: 'Opening week treats' },
      {
        type: 'p',
        text: 'Through the end of the month every guest gets a free cookie with any handcrafted drink. No coupon needed — just mention you saw the news.',
      },
    ],
    tags: ['flushing', 'queens', 'newlocation', 'brewhaus'],
  },
  {
    slug: 'loyalty-program',
    date: 'Mar 23, 2025',
    title: 'Introducing Our Exciting New Loyalty Program for Coffee Lovers',
    excerpt:
      'Earn a point for every dollar and enjoy free drinks, early access and birthday treats.',
    image: loyalty,
    hero: loyalty,
    sections: [
      { type: 'h2', text: 'Every cup gets you closer to a free one' },
      {
        type: 'p',
        text: 'Our new Brewhaus Rewards program is simple: earn one point for every dollar you spend, and redeem points for drinks, pastries and exclusive seasonal treats. There’s no fee to join and points never expire.',
      },
      {
        type: 'p',
        text: 'Members also get early access to new menu items and a free drink on their birthday, because everyone deserves a little something extra on their special day.',
      },
      { type: 'h3', text: 'How to join' },
      {
        type: 'p',
        text: 'Just ask any barista at the counter — it takes less than a minute. Give us your email and we’ll set you up on the spot.',
      },
    ],
    tags: ['loyalty', 'rewards', 'coffeelovers', 'brewhaus'],
  },
  {
    slug: 'doordash-uber-eats',
    date: 'Mar 6, 2025',
    title: 'We’re Now Available on DoorDash and Uber Eats for Easy Ordering!',
    excerpt:
      'Your favorite Brewhaus drinks and pastries, delivered to your door across the city.',
    image: delivery,
    hero: delivery,
    sections: [
      { type: 'h2', text: 'Brewhaus, delivered' },
      {
        type: 'p',
        text: 'Can’t make it to the café? We’ve got you covered. You can now order your favorite drinks and pastries on DoorDash, Uber Eats and Grubhub, with delivery from all four of our locations.',
      },
      {
        type: 'p',
        text: 'Cold drinks are packed with extra care to keep them fresh, and our bakery items are boxed warm so they arrive just the way they left the oven.',
      },
      { type: 'h3', text: 'Order your way' },
      {
        type: 'p',
        text: 'Use the “Order Online” buttons at the bottom of any page to jump straight to your favorite delivery app.',
      },
    ],
    tags: ['delivery', 'doordash', 'ubereats', 'brewhaus'],
  },
  {
    slug: 'two-years-brooklyn',
    date: 'Feb 18, 2025',
    title: 'Brewhaus Proudly Celebrates 2 Years Serving Brooklyn',
    excerpt:
      'Two years, one neighborhood and a lot of coffee — thank you for making Brewhaus feel like home.',
    image: anniversary,
    hero: anniversary,
    sections: [
      { type: 'h2', text: 'Thank you, Brooklyn' },
      {
        type: 'p',
        text: 'Two years ago we opened our first café on Bedford Avenue with a small menu and a big idea: coffee should feel personal. Today we’re four locations strong, and it’s all because of you.',
      },
      {
        type: 'p',
        text: 'To celebrate, we’re bringing back a few fan-favorite drinks and baking a limited-edition anniversary cake roll that will be in the pastry case all month.',
      },
      { type: 'h3', text: 'Join the celebration' },
      {
        type: 'p',
        text: 'Visit any Brewhaus this month and ask for the anniversary special — a house latte with a slice of cake roll at a special price.',
      },
    ],
    tags: ['anniversary', 'brooklyn', 'community', 'brewhaus'],
  },
  {
    slug: 'sugar-free-syrups',
    date: 'Feb 1, 2025',
    title: 'Your Favorite Syrups Are Now Available Sugar-Free in All Drinks',
    excerpt:
      'Your favorite flavors, now with zero sugar. All syrups are available sugar-free, letting you enjoy any drink just the way you like it — guilt-free and full of taste.',
    image: syrups,
    hero: syrupsHero,
    sections: [
      { type: 'h2', text: 'All the flavor you love, without the sugar' },
      {
        type: 'p',
        text: 'We know how much our customers enjoy flavored drinks — whether it’s a cozy vanilla latte, a refreshing iced caramel macchiato, or a bold hazelnut cold brew. That’s why we’re excited to offer sugar-free versions of all your favorite syrups. Now you can enjoy the same rich, indulgent flavor with no added sugar — perfect for those cutting back, watching calories, or simply looking for a lighter option.',
      },
      {
        type: 'p',
        text: 'Our new sugar-free syrups are available in all your go-to flavors: vanilla, caramel, hazelnut, and more. Whether you prefer your drink hot or iced, you can customize it your way without sacrificing taste. We’ve worked hard to make sure every sip still delivers the flavor you love — smooth, satisfying, and now guilt-free.',
      },
      { type: 'h3', text: 'Just Ask for Sugar-Free at the Counter' },
      {
        type: 'p',
        text: 'Making the switch is easy. Just let your barista know you’d like your drink made with sugar-free syrup — no extra steps, no extra charge. It’s the same handcrafted quality, made to fit your lifestyle. At Brewhaus, we believe coffee should be as flexible as you are. That’s why we’re proud to offer more options that fit your taste and wellness goals — because great coffee should never mean compromise.',
      },
    ],
    tags: ['sugarfree', 'coffeeyourway', 'customcoffee', 'guiltfreesips', 'brewhaus'],
  },
];

export const getArticle = (slug) => NEWS.find((a) => a.slug === slug);
