import women from '../assets/figma/news-women.jpg';
import barista from '../assets/figma/news-barista.jpg';
import moka from '../assets/figma/news-moka.jpg';
import man from '../assets/figma/news-man.jpg';
import waitress from '../assets/figma/news-waitress.jpg';
import matcha from '../assets/figma/news-matcha.jpg';

export const news = [
  { slug: 'spring-drink-specials', date: 'Apr 10, 2025', title: 'Celebrate the Season with Our New Spring Drink Specials Today', image: women,
    intro: 'Meet the seasonal menu: bright, floral and made to be shared.',
    sections: [
      { h: 'Spring, in a cup', p: ['Our baristas spent weeks testing flavours that taste like the first warm days of the year — think lavender oat latte, honey cold brew and a strawberry-basil iced tea.', 'Every drink is made to order with the same care as our classics, and each one is available hot or iced.'] },
      { h: 'Available now', p: ['The spring specials are on the menu at every Brewhaus until the end of May. Bring a friend — you will want to try more than one.'] },
    ], tags: ['spring', 'seasonal', 'brewhaus'] },
  { slug: 'new-location-open', date: 'Apr 2, 2025', title: 'Our New Brewhaus Flushing Location Is Now Officially Open', image: barista,
    intro: 'Our newest café is open — come say hello.',
    sections: [
      { h: 'A new neighbourhood home', p: ['After months of planning, our newest café has opened its doors. Expect the same handcrafted drinks, fresh pastries and friendly faces behind the counter.', 'To celebrate, every guest this week gets a free pastry with their first drink.'] },
    ], tags: ['newcafe', 'opening', 'brewhaus'] },
  { slug: 'loyalty-program', date: 'Mar 23, 2025', title: 'Introducing Our Exciting New Loyalty Program for Coffee Lovers', image: moka,
    intro: 'Collect stamps, earn drinks — it is that simple.',
    sections: [
      { h: 'How it works', p: ['Every drink earns a stamp. Collect ten and your next coffee is on us. No app to download and no sign-up fees — just ask for a card at the counter.', 'Members also get early access to new seasonal drinks and special tastings.'] },
    ], tags: ['loyalty', 'rewards', 'brewhaus'] },
  { slug: 'delivery-partners', date: 'Mar 6, 2025', title: "We're Now Available on DoorDash and Uber Eats for Easy Ordering!", image: man,
    intro: 'Your favourite Brewhaus drinks, delivered.',
    sections: [
      { h: 'Order from anywhere', p: ['You can now get Brewhaus delivered through DoorDash and Uber Eats. Fresh, hot and packed with care — right to your door.', 'Tip: ask for your drink with extra ice on warm days.'] },
    ], tags: ['delivery', 'doordash', 'ubereats'] },
  { slug: 'two-years', date: 'Feb 18, 2025', title: 'Brewhaus Proudly Celebrates 2 Years Serving Brooklyn', image: waitress,
    intro: 'Two years, thousands of cups, one very happy team.',
    sections: [
      { h: 'Thank you', p: ['Two years ago we opened our first café with a simple idea: great coffee should feel like home. Thank you for making it true, one cup at a time.', 'Join us all month for anniversary treats and special prices.'] },
    ], tags: ['anniversary', 'community', 'brewhaus'] },
  { slug: 'sugar-free-syrups', date: 'Feb 3, 2025', title: 'Your Favorite Syrups Are Now Available Sugar-Free in All Drinks', image: matcha,
    intro: 'Your favorite flavors, now with zero sugar. All syrups are available sugar-free, letting you enjoy any drink just the way you like it — guilt-free and full of taste.',
    sections: [
      { h: 'All the flavor you love, without the sugar', p: [
        "We know how much our customers enjoy flavored drinks — whether it's a cozy vanilla latte, a refreshing iced caramel macchiato, or a bold hazelnut cold brew. That's why we're excited to offer sugar-free versions of all your favorite syrups. Now you can enjoy the same rich, indulgent flavor with no added sugar — perfect for those cutting back, watching calories, or simply looking for a lighter option.",
        "Our new sugar-free syrups are available in all your go-to flavors: vanilla, caramel, hazelnut, and more. Whether you prefer your drink hot or iced, you can customize it your way without sacrificing taste. We've worked hard to make sure every sip still delivers the flavor you love — smooth, satisfying, and now guilt-free."] },
      { h: 'Just Ask for Sugar-Free at the Counter', sub: true, p: [
        "Making the switch is easy. Just let your barista know you'd like your drink made with sugar-free syrup — no extra steps, no extra charge. It's the same handcrafted quality, made to fit your lifestyle. At Brewhaus, we believe coffee should be as flexible as you are. That's why we're proud to offer more options that fit your taste and wellness goals — because great coffee should never mean compromise."] },
    ], tags: ['sugarfree', 'coffeeyourway', 'customcoffee', 'guiltfreesips', 'brewhaus'] },
];
