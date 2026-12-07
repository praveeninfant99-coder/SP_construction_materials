export const site = {
  name: 'ST Construction Materials',
  shortName: 'SP',
  tagline: 'Formwork & machines on rent',
  description:
    'ST Construction Materials rents column boxes, earth beams, centering sheets, jackies and spans, plus welding, cutting, drilling, breaking, tile cutting, vibrator, ladder, tree cutting and tile polishing machines.',
  /**
   * Contact details shown in the header, enquiry section and footer.
   * Leave a value empty to hide it. Phone numbers should include the
   * country code (e.g. +91 98765 43210) so the call link works on mobiles.
   */
  contact: {
    name: 'Sagayaraj',
    phone: '+91 95007 99683',
    secondaryContact: {
      name: 'Palani',
      phone: '+91 82482 34739',
      whatsapp: '+9182482 34739',

    },
    whatsapp: '+919500799683',
    email: '',
    address: 'Kallal Main Road, Near By Pattavar Kovil, Managiri',
    hours: 'Mon – Sun, 6:00 am – 8:00 pm',
  },
}

export const enquiryForm = {
  name: 'rental-enquiry',
  endpoint: '/__forms.html',
}

export const rentalDurations = [
  'A few days',
  'About 1 week',
  '2 – 3 weeks',
  'About 1 month',
  'More than 1 month',
  'Not sure yet',
] as const
