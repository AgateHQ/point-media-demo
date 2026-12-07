import type { Story } from './data';
import meghanImage from './good-housekeeping-assets/meghan-sxsw.webp';
import breakfastImage from './good-housekeeping-assets/granola-and-yoghurt.webp';
import catherineImage from './good-housekeeping-assets/catherine-buckingham-palace.webp';

export const goodHousekeepingStories: Story[] = [
  {
    id: 'good-housekeeping-meghan-cardigan',
    tag: 'STYLE',
    title: 'The cashmere cardigan Meghan Markle wore on her Netflix show',
    subtitle: 'Good Housekeeping found a similar knit from the same label.',
    body: 'Meghan wore Jenni Kayne’s Cashmere Spencer Cardigan in the second season of With Love, Meghan. Good Housekeeping points to the brand’s Cashmere Cocoon Cardigan as a similar option.',
    expandedBody: 'The Cocoon has a relaxed shape, dropped shoulders and a V-neck. The magazine suggests sizing down for a closer fit.\n\nIt pairs the longer cut with a T-shirt and leggings for a casual look or with wide-leg trousers for a more polished outfit.',
    takeaway: '',
    date: '2026-11-12',
    source: {
      name: 'Good Housekeeping',
      url: 'https://www.goodhousekeeping.com/what-to-buy/clothing/a74415480/meghan-markle-jenni-kayne/',
    },
    image: meghanImage,
    imageAlt: 'Archive photo of Meghan, Duchess of Sussex, at South by Southwest in 2024',
    imageCredit: {
      title: 'Meghan, Duchess of Sussex, at South by Southwest in 2024',
      author: 'Fuzheado',
      url: 'https://commons.wikimedia.org/wiki/File:SXSW-2024-OB7A0018-alih-Meghan,_Duchess_of_Sussex-crop.jpg',
      licence: 'CC BY 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/4.0/',
    },
  },
  {
    id: 'good-housekeeping-egg-free-breakfasts',
    tag: 'FOOD',
    title: 'Six protein-rich breakfasts you can make without eggs',
    subtitle: 'Make-ahead oats, savoury peppers and other ways to change up breakfast.',
    body: 'Good Housekeeping rounds up six egg-free breakfast recipes. The ideas include overnight oats with strawberries and cottage cheese, and almond-buckwheat granola served with yoghurt and berries.',
    expandedBody: 'For a savoury breakfast, the roundup includes peppers stuffed with black beans. It also suggests topping a baked sweet potato with Greek yoghurt, almond butter and pumpkin seed granola.\n\nChilled chia pudding and a berry smoothie round out the list.',
    takeaway: '',
    date: '2026-10-26',
    source: {
      name: 'Good Housekeeping',
      url: 'https://www.goodhousekeeping.com/food-recipes/healthy/a74196649/egg-free-high-protein-breakfasts/',
    },
    image: breakfastImage,
    imageAlt: 'Illustrative photo of a bowl of yoghurt, fruit and granola',
    imageCredit: {
      title: 'Yogurt, fruit, granola bowl',
      author: 'T.Tseng',
      url: 'https://commons.wikimedia.org/wiki/File:Yogurt,_fruit,_granola_bowl_(34999358091).jpg',
      licence: 'CC BY 2.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/2.0/',
    },
  },
  {
    id: 'good-housekeeping-princess-heal',
    tag: 'LIFESTYLE',
    title: 'How a cancer support group came to meet the Princess of Wales',
    subtitle: 'Shine members look back on the meeting featured in Heal.',
    body: 'Heal follows Catherine on the National Three Peaks Challenge and shows her joining a session run by Shine Cancer Support. Good Housekeeping asked members how the meeting came together.',
    expandedBody: 'Shine received an unexpected invitation from the Princess’s team. The participants found out about an hour before the session that Catherine would be there.\n\nMembers said one of the film’s most moving moments came during the trek, when Catherine watched messages from her children.',
    takeaway: '',
    date: '2026-11-27',
    source: {
      name: 'Good Housekeeping',
      url: 'https://www.goodhousekeeping.com/uk/lifestyle/a74543508/princess-wales-heal-shine/',
    },
    image: catherineImage,
    imageAlt: 'Archive photo of Catherine, Princess of Wales, at a Buckingham Palace reception in 2023',
    imageCredit: {
      title: 'Princess of Wales at Buckingham Palace in 2023',
      author: 'Ian Jones',
      url: 'https://commons.wikimedia.org/wiki/File:Princess_of_Wales_in_2023_(cropped)02.JPG',
      licence: 'CC BY 2.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/2.0/',
    },
  },
];
