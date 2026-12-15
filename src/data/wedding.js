/**
 * SINGLE SOURCE OF TRUTH — Edit any wedding details, timings, venue copy,
 * family names, or gallery photos here.
 */
export const weddingConfig = {
  couple: {
    bride: 'Anjali',
    brideParents: 'Anju & Ajay',
    brideParentsFormal: 'Mr. Ajay & Mrs. Anju',
    groom: 'Hitesh',
    groomParents: 'Jaya & Magan',
    groomParentsFormal: 'Mr. Magan & Mrs. Jaya',
    monogram: 'AH',
    hashtagPrefix: '#',
    hashtagDevanagari: 'हित',
    hashtagLatin: 'Anjali',
    fullHashtag: '#हितAnjali',
  },

  meta: {
    title: 'Anjali & Hitesh | #हितAnjali — Royal Wedding Invitation',
    datesDisplay: '17–18 January 2027',
    familySignature: 'The Sinha Family',
    tagline: 'Two Days. Endless Celebrations. One Beautiful Beginning.',
    invitationMessage:
      'With hearts full of love and families coming together, we invite you to be part of our two days of grand wedding celebrations. Get ready for two days filled with traditions, colours, music, laughter, dance and unforgettable memories!',
    monogramLine:
      'Your gracious presence and blessings will make our celebrations even more special as we begin this beautiful journey together.',
  },

  countdown: {
    // 17 January 2027, 10:30 AM IST (UTC+05:30)
    startIso: '2027-01-17T10:30:00+05:30',
    // Celebrations conclude after Phere on night of 18 Jan / early 19 Jan
    endIso: '2027-01-19T03:00:00+05:30',
    startedHeading: 'The celebrations have begun! 🎉',
    startedSubtext:
      'Welcome to Mist Paradise Resort, Karjat — let the #हितAnjali festivities unfold!',
    endedHeading: 'Thank you for celebrating with us!',
    endedSubtext:
      'Our hearts are overflowing with gratitude for your love, laughter, and blessings as Anjali & Hitesh begin their forever.',
  },

  venue: {
    sectionTitle: 'Join Us at Mist Paradise',
    name: 'Mist Paradise Resort, Karjat, Maharashtra',
    shortName: 'Mist Paradise Resort, Karjat',
    note: 'Exact address and travel/stay details will be shared on WhatsApp.',
    mapEmbedUrl: 'https://www.google.com/maps?q=Mist+Paradise+Resort+Karjat&output=embed',
    mapFallbackUrl: 'https://www.google.com/maps/search/?api=1&query=Mist+Paradise+Resort+Karjat',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Mist+Paradise+Resort+Karjat',
  },

  // Full 2-day calendar entry
  fullWeddingCalendar: {
    title: 'Wedding Celebrations — Anjali & Hitesh (#हितAnjali)',
    description:
      'Two Days. Endless Celebrations. One Beautiful Beginning. Join The Sinha Family for the royal wedding festivities of Anjali & Hitesh at Mist Paradise Resort, Karjat.',
    startIso: '2027-01-17T10:30:00+05:30',
    endIso: '2027-01-19T01:30:00+05:30',
    location: 'Mist Paradise Resort, Karjat, Maharashtra',
  },

  days: [
    {
      id: 'day-1',
      dayLabel: 'DAY 1 — 17 JANUARY 2027',
      weekday: 'Sunday',
      subtitle: 'A Royal Prelude to Forever',
      events: [
        {
          id: 'tilak-shagun',
          time: '10:30 AM',
          title: 'Tilak & Shagun',
          icon: 'tilak',
          description:
            'A beautiful beginning with blessings, traditions and heartfelt celebrations.',
          styleInspiration: 'Ethnic elegance — timeless traditional charm.',
          swatch: { label: 'Royal Vermilion & Gold', color: '#B8294A' },
          startIso: '2027-01-17T10:30:00+05:30',
          endIso: '2027-01-17T11:00:00+05:30',
        },
        {
          id: 'engagement',
          time: '11:00 AM',
          title: 'Engagement',
          icon: 'rings',
          description: 'Two hearts, one promise and a lifetime of togetherness.',
          styleInspiration: 'Your finest ethnic royal look.',
          swatch: { label: 'Champagne Gold', color: '#C9A24B' },
          startIso: '2027-01-17T11:00:00+05:30',
          endIso: '2027-01-17T13:30:00+05:30',
        },
        {
          id: 'haldi-carnival',
          time: '2:00 PM',
          title: 'Haldi Carnival',
          icon: 'haldi',
          description: 'A splash of sunshine, laughter and all things bright!',
          styleInspiration: 'Think yellow, think festive!',
          swatch: { label: 'Marigold Sunshine', color: '#E39B1D' },
          startIso: '2027-01-17T14:00:00+05:30',
          endIso: '2027-01-17T16:30:00+05:30',
        },
        {
          id: 'mehendi',
          time: '5:00 PM',
          title: 'Mehendi',
          icon: 'mehendi',
          description: 'Intricate patterns, happy hearts and beautiful beginnings.',
          styleInspiration: 'A little garden magic.',
          swatch: { label: 'Mehendi Emerald', color: '#14452F' },
          startIso: '2027-01-17T17:00:00+05:30',
          endIso: '2027-01-17T19:00:00+05:30',
        },
        {
          id: 'pooja-matkor',
          time: '7:00 PM',
          title: 'Pooja & Matkor',
          icon: 'kalash',
          description:
            'An evening of sacred traditions, blessings and auspicious beginnings.',
          styleInspiration: 'Any colour that feels festive!',
          swatch: { label: 'Auspicious Saffron', color: '#D96B27' },
          startIso: '2027-01-17T19:00:00+05:30',
          endIso: '2027-01-17T20:00:00+05:30',
        },
        {
          id: 'sangeet-night',
          time: '8:00 PM',
          title: 'Sangeet Night',
          icon: 'dhol',
          description: 'Lights, music, dance and a night to remember!',
          styleInspiration: 'Bring on the sparkle!',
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
          id: 'pool-foam-party',
          time: '10:30 AM',
          title: 'Pool & Foam Party',
          icon: 'pool',
          description: "Let's make a splash before the celebrations!",
          styleInspiration: 'Poolside chic.',
          swatch: { label: 'Peacock Aqua', color: '#15616D' },
          startIso: '2027-01-18T10:30:00+05:30',
          endIso: '2027-01-18T13:30:00+05:30',
        },
        {
          id: 'pooja-day2',
          time: '2:00 PM',
          title: 'Pooja',
          icon: 'pooja',
          description: 'Seek blessings for a new journey together.',
          styleInspiration: 'Traditional grace.',
          swatch: { label: 'Ivory & Kumkum', color: '#9E1F44' },
          startIso: '2027-01-18T14:00:00+05:30',
          endIso: '2027-01-18T15:00:00+05:30',
        },
        {
          id: 'wedding-rituals',
          time: '3:00 PM',
          title: 'Wedding Rituals',
          icon: 'rituals',
          description:
            'Where traditions weave togetherness in the most beautiful way.',
          styleInspiration: 'Wear what makes you feel special.',
          swatch: { label: 'Rose Silk', color: '#C44569' },
          startIso: '2027-01-18T15:00:00+05:30',
          endIso: '2027-01-18T17:30:00+05:30',
        },
        {
          id: 'wedding-ceremony',
          time: '6:00 PM',
          title: 'The Wedding Ceremony',
          icon: 'mandap',
          description: 'The most awaited moment, where two souls become one.',
          styleInspiration: 'Dress to dazzle!',
          swatch: { label: 'Royal Burgundy', color: '#7A1230' },
          startIso: '2027-01-18T18:00:00+05:30',
          endIso: '2027-01-18T19:30:00+05:30',
        },
        {
          id: 'reception',
          time: '7:00 PM Onwards',
          title: 'The Reception',
          icon: 'reception',
          description:
            'An evening of celebration, love and dance under the stars.',
          styleInspiration: 'Dress to dazzle!',
          swatch: { label: 'Starlit Velvet', color: '#53091E' },
          startIso: '2027-01-18T19:00:00+05:30',
          endIso: '2027-01-18T22:30:00+05:30',
        },
        {
          id: 'phere',
          time: '11:00 PM Onwards',
          title: 'Phere',
          icon: 'phere',
          description: 'The sacred vows, a promise for forever.',
          styleInspiration: 'Wear something comfortable and festive.',
          swatch: { label: 'Sacred Amber', color: '#B4641B' },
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
      { event: 'Tilak & Engagement', tone: 'Royal Gold & Crimson', hex: '#C9A24B' },
      { event: 'Haldi Carnival', tone: 'Marigold Yellow', hex: '#E39B1D' },
      { event: 'Mehendi', tone: 'Emerald & Sage', hex: '#14452F' },
      { event: 'Sangeet Night', tone: 'Jewel Sparkle', hex: '#7A1230' },
      { event: 'Pool & Foam', tone: 'Peacock Aqua', hex: '#15616D' },
      { event: 'Wedding & Reception', tone: 'Festive Splendour', hex: '#981B38' },
    ],
  },

  family: {
    invocations: [
      '|| श्री गणेशाय नमः ||',
      '|| जय गुरुदेव ||',
      '|| जय माँ तारा ||',
    ],
    formalIntro:
      'With the blessings of our beloved families, we cordially invite you to celebrate the wedding festivities of',
    formalWeddingSolicit:
      'solicit your esteemed presence at the Wedding Ceremony of their beloved daughter',
    gratefulNote:
      'We are truly grateful for your presence and blessings, which mean the world to us.',
    complimentsHeading: 'With Best Compliments From',
    complimentsList: [
      'Aryan & Dr. Ankita',
      'Vikas Anand',
      'Shikha Anand',
      'Shaurya Sinha',
      'Shreya Sinha',
      'and our little Sankalp',
    ],
    honouringHeading: 'For honouring the guests',
    honouringList: ['Sanjay Kumar Sinha', 'Vijay Kumar Sinha'],
  },

  footer: {
    headlinePrefix: 'LET THE ',
    headlineSuffix: ' CELEBRATIONS BEGIN!',
    signoffPrefix: 'With love,',
    familyName: 'The Sinha Family',
    warmClosing:
      'We cannot wait to welcome you to Mist Paradise Resort, Karjat and celebrate every cherished moment together.',
  },

  share: {
    whatsappText:
      'You are cordially invited to the royal wedding celebrations of Anjali & Hitesh (#हितAnjali) on 17–18 January 2027 at Mist Paradise Resort, Karjat! View the invitation here:',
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
