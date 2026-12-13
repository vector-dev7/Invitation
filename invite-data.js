/* Edit the invitation here. No build tools or server are required.
   Default: Dham. The second version is available at index.html?invite=wedding.
   Times use India's UTC+05:30 offset. Wedding times have not been supplied. */
window.INVITE_DATA = {
  dham: {
    title: 'Programme of Dham', date: '2027-01-24', start: '2027-01-24T13:00:00+05:30',
    time: '1:00 p.m.', venue: 'Bhalei Mandir Temple', address: 'Bhalei Mandir Temple, Distt. Chamba, Himachal Pradesh',
    region: 'Chamba, Himachal Pradesh', mapsQuery: 'Bhalei Mata Temple Chamba Himachal Pradesh',
    card: 'assets/invitation-dham.jpg', note: 'Join us for Dham, in the company of family and loved ones.',
    events: [{ title: 'Programme of Dham', date: '2027-01-24', time: '1:00 p.m.', venue: 'Bhalei Mandir Temple', description: 'A traditional feast. A gathering of loved ones. Your blessings make it complete.', motif: '❧' }]
  },
  wedding: {
    title: 'The Wedding Celebration', date: '2027-02-02', start: null,
    time: 'Time to be confirmed', venue: 'Sanjog Palace', address: 'Sanjog Palace, Vill. Khola, 1 km Suliali, 2 km Sadwan, 10 km Nurpur',
    region: 'Khola, near Nurpur', mapsQuery: 'Sanjog Palace Khola Suliali Nurpur',
    card: 'assets/invitation-wedding.jpg', note: 'Two days of love, laughter and a beautiful beginning.',
    events: [
      { title: 'Mehndi', date: '2027-02-01', time: 'Time to be confirmed', venue: 'Sanjog Palace', description: 'A little colour, a little laughter, and so much love.', motif: '❧' },
      { title: 'Viah', date: '2027-02-02', time: 'Time to be confirmed', venue: 'Sanjog Palace', description: 'Together with our families, we begin a lifetime of togetherness.', motif: '✧' }
    ]
  },
  contacts: ['8219798045', '9805003000', '7807052965']
};
