import type { Story } from './data';
import walliamsImage from './sun-assets/david-walliams.webp';
import anmerHallImage from './sun-assets/anmer-hall.webp';
import broadcastingHouseImage from './sun-assets/bbc-broadcasting-house.webp';

export const sunStories: Story[] = [
  {
    id: 'sun-walliams-king-bert',
    tag: 'SHOWBIZ',
    title: 'David Walliams’s TV stake could fetch £1.1m',
    subtitle: 'Accounts put a figure on his share of King Bert Productions. A payout would depend on a sale.',
    body: 'David Walliams could receive around £1.1 million if his stake in King Bert Productions were bought out, The Sun reported, citing the television company’s 2025 accounts.',
    expandedBody: 'The estimate is based on his reported 47% shareholding and roughly £2.4 million in company cash. A payout would depend on a sale.\n\nThe report follows HarperCollins ending its relationship with Walliams and Alton Towers closing the attraction based on his books.',
    takeaway: '',
    date: '2026-12-01',
    source: { name: 'The Sun', url: 'https://www.thesun.co.uk/news/40993113/david-walliams-business-empire-collapses/' },
    image: walliamsImage,
    imageAlt: 'David Walliams speaking into a microphone at the Jaipur Literature Festival',
    imageCredit: {
      title: 'David Walliams at the 2025 Jaipur Literature Festival',
      author: 'Sriya Sarkar',
      url: 'https://commons.wikimedia.org/wiki/File:David_Walliams_at_the_2025_Jaipur_Literature_Festival.jpg',
      licence: 'CC BY 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/4.0/',
    },
  },
  {
    id: 'sun-anmer-hall-burglary',
    tag: 'ROYALS',
    title: 'Two men admit breaking into William and Kate’s country home',
    subtitle: 'The couple were away when a clock and six pairs of cufflinks were taken from Anmer Hall, prosecutors said.',
    body: 'Two men pleaded guilty at Norwich Magistrates’ Court after a break-in at the royal couple’s country home on the Sandringham estate, the Associated Press reported.',
    expandedBody: 'Prosecutors said the burglary happened on 23 November. A clock and six pairs of cufflinks were taken from the house.\n\nPolice arrested the two men nearby. The court heard that a third suspect had yet to be caught.',
    takeaway: '',
    date: '2026-11-30',
    source: {
      name: 'Associated Press',
      url: 'https://apnews.com/article/prince-william-kate-middleton-break-burglary-sandringham-5064b65ced4e2b68090ce2b49134f3e2',
    },
    image: anmerHallImage,
    imageAlt: 'Anmer Hall, a red-brick country house in Norfolk',
    imageCredit: {
      title: 'Anmer Hall in Norfolk',
      author: 'Richard Humphrey',
      url: 'https://commons.wikimedia.org/wiki/File:Anmer_Hall_in_Norfolk_(geograph_3535627).jpg',
      licence: 'CC BY-SA 2.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    },
  },
  {
    id: 'sun-bbc-licence-streaming',
    tag: 'MEDIA',
    title: 'Could Netflix viewers face TV licence checks?',
    subtitle: 'The BBC has suggested checks on streaming services if ministers decide to widen the licence.',
    body: 'The Sun reported that the BBC has suggested using licence checks on streaming services if their programmes come under an expanded TV licence.',
    expandedBody: 'The options range from on-screen reminders to checks that could prevent an unlicensed household from watching covered programmes.\n\nMinisters are considering future funding as part of the BBC charter review. Any change would depend on what the government decides.',
    takeaway: '',
    date: '2026-12-01',
    source: { name: 'The Sun', url: 'https://www.thesun.co.uk/news/41215800/netflix-block-bbc-fee-dodgers/' },
    image: broadcastingHouseImage,
    imageAlt: 'The main entrance to BBC Broadcasting House in London',
    imageCredit: {
      title: 'Main entrance to BBC broadcasting house, June 2021',
      author: 'Ed6767',
      url: 'https://commons.wikimedia.org/wiki/File:Main_entrance_to_BBC_broadcasting_house,_June_2021.jpg',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    },
  },
];
