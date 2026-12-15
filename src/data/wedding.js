/**
 * SINGLE SOURCE OF TRUTH — Edit any wedding details, timings, venue copy,
 * family names, or gallery photos here.
 */
export const weddingConfig = {
  couple: {
    groom: 'Hitesh',
    groomParents: 'Jaya & Magan',
    groomParentsFormal: 'Mr. Magan & Mrs. Jaya',
    bride: 'Anjali',
    brideParents: 'Anju & Ajay',
    brideParentsFormal: 'Mr. Ajay & Mrs. Anju',
    monogram: 'AH',
    hashtagPrefix: '#',
    hashtagDevanagari: 'हित',
    hashtagLatin: 'Anjali',
    fullHashtag: '#हितAnjali',
  },

  meta: {
    title: 'Hitesh & Anjali | #हितAnjali — Royal Wedding Invitation',
    datesDisplay: '17–18 January 2027',
    familySignature: 'The Waghela Family',
    tagline: 'Two Days. Endless Celebrations. One Beautiful Beginning.',
    invitationMessage:
      'With hearts full of love and families coming together, we invite you to be part of our two days of grand wedding celebrations. Get ready for two days filled with traditions, colours, music, laughter, dance and unforgettable memories!',
    monogramLine:
      'Your gracious presence and blessings will make our celebrations even more special as we begin this beautiful journey together.',
  },

  countdown: {
    // 17 January 2027, 10:00 AM IST (UTC+05:30)
    startIso: '2027-01-17T10:00:00+05:30',
    // Celebrations conclude after Phere (Hastmilaap) on night of 18 Jan / early 19 Jan
    endIso: '2027-01-19T03:00:00+05:30',
    startedHeading: 'The celebrations have begun! 🎉',
    startedSubtext:
      'Welcome to Mist Paradise, Karjat, Mumbai — let the #हितAnjali festivities unfold!',
    endedHeading: 'Thank you for celebrating with us!',
    endedSubtext:
      'Our hearts are overflowing with gratitude for your love, laughter, and blessings as Hitesh & Anjali begin their forever.',
  },

  venue: {
    sectionTitle: 'Join Us at Mist Paradise',
    name: 'Mist Paradise, Karjat, Mumbai',
    shortName: 'Mist Paradise, Karjat, Mumbai',
    note: 'Travel and stay details will be shared on WhatsApp.',
    whatsappNotice: 'In case of any changes, updated details will be shared on WhatsApp.',
    mapEmbedUrl: 'https://www.google.com/maps?q=Mist+Paradise+Resort+Karjat&output=embed',
    mapFallbackUrl: 'https://www.google.com/maps/search/?api=1&query=Mist+Paradise+Resort+Karjat',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Mist+Paradise+Resort+Karjat',
  },

  // Full 2-day calendar entry
  fullWeddingCalendar: {
    title: 'Wedding Celebrations — Hitesh & Anjali (#हितAnjali)',
    description:
      'Two Days. Endless Celebrations. One Beautiful Beginning. Join The Waghela Family for the royal wedding festivities of Hitesh & Anjali at Mist Paradise, Karjat, Mumbai.',
    startIso: '2027-01-17T10:00:00+05:30',
    endIso: '2027-01-19T01:30:00+05:30',
    location: 'Mist Paradise, Karjat, Mumbai',
  },

  days: [
    {
      id: 'day-1',
      dayLabel: 'DAY 1 — 17 JANUARY 2027',
      weekday: 'Sunday',
      subtitle: 'A Royal Prelude to Forever',
      events: [
        {
          id: 'lagan-lekhan',
          time: '10:00 AM',
          title: 'Lagan Lekhan',
          icon: 'lagan',
          theme: 'traditional',
          description:
            'An auspicious sacred beginning writing the wedding scroll with blessings, traditions, and heartfelt family celebrations.',
          styleInspiration: 'Ethnic elegance — timeless traditional charm.',
          swatch: { label: 'Royal Vermilion & Gold', color: '#B8294A' },
          startIso: '2027-01-17T10:00:00+05:30',
          endIso: '2027-01-17T11:00:00+05:30',
        },
        {
          id: 'engagement',
          time: '11:00 AM',
          title: 'Engagement',
          icon: 'engagement',
          theme: 'traditional',
          description:
            'A joyful exchange of rings and blessings celebrating two families uniting in love and promise.',
          styleInspiration: 'Graceful festive ethnic elegance.',
          swatch: { label: 'Royal Gold & Rose', color: '#C9A24B' },
          startIso: '2027-01-17T11:00:00+05:30',
          endIso: '2027-01-17T13:00:00+05:30',
        },
        {
          id: 'haldi-carnival',
          time: '2:00 PM',
          title: 'Haldi Carnival',
          icon: 'haldi',
          theme: 'haldi-yellow',
          description:
            'A vibrant yellow-themed celebration bursting with marigold blooms, sunshine, laughter, and joyful Haldi traditions!',
          styleInspiration: 'Think yellow, marigold & festive sunshine!',
          swatch: { label: 'Marigold Sunshine', color: '#E39B1D' },
          startIso: '2027-01-17T14:00:00+05:30',
          endIso: '2027-01-17T16:30:00+05:30',
        },
        {
          id: 'thambhli',
          time: '5:00 PM',
          title: 'Thambhli',
          icon: 'thambhli',
          theme: 'traditional',
          description:
            'A cherished traditional ceremony welcoming auspicious beginnings, sacred blessings, and togetherness.',
          styleInspiration: 'Classic Indian traditional attire.',
          swatch: { label: 'Auspicious Saffron & Gold', color: '#D96B27' },
          startIso: '2027-01-17T17:00:00+05:30',
          endIso: '2027-01-17T18:30:00+05:30',
        },
        {
          id: 'traditional-haldi-pithi',
          time: '7:00 PM',
          title: 'Traditional Haldi (Pithi)',
          icon: 'pithi',
          theme: 'pithi-pink',
          description:
            'A festive and elegant pink-hued evening of sacred pithi blessings, warmth, and cherished family traditions.',
          styleInspiration: 'Shades of royal pink & festive grace!',
          swatch: { label: 'Royal Rose Pink', color: '#D24767' },
          startIso: '2027-01-17T19:00:00+05:30',
          endIso: '2027-01-17T20:00:00+05:30',
        },
        {
          id: 'sangeet-night',
          time: '8:00 PM',
          title: 'Sangeet Night',
          icon: 'dhol',
          theme: 'sangeet-royal',
          description: 'Lights, royal rhythms, dance and a dazzling evening to remember!',
          styleInspiration: 'Bring on the royal evening sparkle!',
          swatch: { label: 'Midnight Shimmer', color: '#4E1232' },
          startIso: '2027-01-17T20:00:00+05:30',
          endIso: '2027-01-17T23:30:00+05:30',
        },
      ],
    },
    {
      id: 'day-2',
      dayLabel: 'DAY 2 — 18 JANUARY 2027',
      weekday: 'Monday',
      subtitle: 'The Grand Celebration',
      events: [
        {
          id: 'wedding-rituals',
          time: '3:00 PM',
          title: 'Wedding Rituals',
          icon: 'rituals',
          theme: 'traditional',
          description:
            'Where traditions weave togetherness in the most beautiful way.',
          styleInspiration: 'Wear what makes you feel special.',
          swatch: { label: 'Rose Silk', color: '#C44569' },
          startIso: '2027-01-18T15:00:00+05:30',
          endIso: '2027-01-18T17:00:00+05:30',
        },
        {
          id: 'baraat',
          time: '5:00 PM',
          title: 'Baraat',
          icon: 'baraat',
          theme: 'baraat-royal',
          description:
            'A grand royal groom’s procession with dhol beats, festive fanfare, and joyous dancing!',
          styleInspiration: 'Royal safas, ethnic splendour & dancing shoes!',
          swatch: { label: 'Royal Safa & Gold', color: '#9E1F44' },
          startIso: '2027-01-18T17:00:00+05:30',
          endIso: '2027-01-18T18:00:00+05:30',
        },
        {
          id: 'wedding-ceremony',
          time: '6:00 PM',
          title: 'The Wedding Ceremony',
          icon: 'mandap',
          theme: 'royal-burgundy',
          description: 'The most awaited moment, where two souls become one.',
          styleInspiration: 'Dress to dazzle!',
          swatch: { label: 'Royal Burgundy', color: '#7A1230' },
          startIso: '2027-01-18T18:00:00+05:30',
          endIso: '2027-01-18T19:30:00+05:30',
        },
        {
          id: 'reception',
          time: '7:00 PM onwards',
          title: 'Reception',
          icon: 'reception',
          theme: 'sangeet-royal',
          description:
            'An evening of celebration, love and dance under the stars.',
          styleInspiration: 'Dress to dazzle!',
          swatch: { label: 'Starlit Velvet', color: '#53091E' },
          startIso: '2027-01-18T19:00:00+05:30',
          endIso: '2027-01-18T22:30:00+05:30',
        },
        {
          id: 'phere-hastmilaap',
          time: '11:00 PM',
          title: 'Phere (Hastmilaap)',
          icon: 'phere',
          theme: 'phere-sacred',
          description:
            'Sacred vows around the holy fire under the royal mandap — a timeless promise for forever.',
          styleInspiration: 'Wear something comfortable and festive.',
          swatch: { label: 'Sacred Amber & Emerald', color: '#B4641B' },
          startIso: '2027-01-18T23:00:00+05:30',
          endIso: '2027-01-19T01:30:00+05:30',
        },
      ],
    },
  ],

  styleSecret: {
    heading: 'A Little Style Secret',
    body: 'Our colour and outfit suggestions are simply little inspirations to add a touch of magic to the celebrations — never a rule or a requirement. Come dressed in your comfort, bring your brightest smiles and your dancing shoes. Your presence is our greatest gift, and your happiness is our favourite dress code!',
    swatches: [
      { event: 'Lagan & Thambhli', tone: 'Royal Gold & Crimson', hex: '#C9A24B' },
      { event: 'Haldi Carnival', tone: 'Marigold Yellow', hex: '#E39B1D' },
      { event: 'Traditional Haldi (Pithi)', tone: 'Royal Rose Pink', hex: '#D24767' },
      { event: 'Sangeet Night', tone: 'Jewel Shimmer', hex: '#4E1232' },
      { event: 'Baraat & Wedding', tone: 'Royal Burgundy & Gold', hex: '#7A1230' },
      { event: 'Reception & Phere', tone: 'Emerald & Sacred Amber', hex: '#14452F' },
    ],
  },

  family: {
    invocations: [
      '|| श्री गणेशाय नमः ||',
      '|| श्री चामुण्डायै माता नमः ||',
    ],
    formalIntro:
      'With the blessings of our beloved families, we cordially invite you to celebrate the wedding festivities of',
    formalWeddingSolicit:
      'solicit your esteemed presence at the Wedding Ceremony of their beloved son',
    gratefulNote:
      'We are truly grateful for your presence and blessings, which mean the world to us.',
    complimentsHeading: 'With Best Compliments From',
    complimentsList: ['The Waghela Family'],
  },

  footer: {
    headlinePrefix: 'LET THE ',
    headlineSuffix: ' CELEBRATIONS BEGIN!',
    signoffPrefix: 'With love,',
    familyName: 'The Waghela Family',
    warmClosing:
      'We cannot wait to welcome you to Mist Paradise, Karjat, Mumbai and celebrate every cherished moment together.',
  },

  share: {
    whatsappText:
      'You are cordially invited to the royal wedding celebrations of Hitesh & Anjali (#हितAnjali) on 17–18 January 2027 at Mist Paradise, Karjat, Mumbai! View the invitation here:',
  },

  audio: {
    // Place an optional royalty-free instrumental MP3/OGG in public/audio/ and set path here.
    // When null or unavailable, the built-in Web Audio API Tanpura/Sitar ambient drone plays softly.
    customTrackUrl: null,
    label: 'Royal Sitar & Tanpura Ambience',
  },

  // Optional photo gallery: remains hidden until real photo objects ({ src, alt, caption }) are added.
  gallery: {
    heading: 'Cherished Moments',
    images: [],
  },
};
