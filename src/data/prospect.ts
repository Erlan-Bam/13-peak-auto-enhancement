export type Industry = 'detailing' | 'pest' | 'cleaning';

export type Service = {
  title: string;
  description: string;
  confirmationRequired?: boolean;
};

export type Source = {
  label: string;
  url: string;
  supports: string;
};

export type PublicReview = {
  reviewerName: string;
  rating: number;
  excerpt?: string;
  relativeDate: string;
};

export type Prospect = {
  slug: string;
  businessName: string;
  shortName: string;
  monogram: string;
  industry: Industry;
  city: string;
  state: string;
  phone: string;
  phoneHref: string;
  email?: string;
  address?: string;
  accent: string;
  accentSoft: string;
  ink: string;
  surface: string;
  visualVariant: string;
  heroKicker: string;
  heroTitle: string;
  heroDescription: string;
  primaryCta: string;
  review: {
    heading: string;
    rating: number;
    count: number;
    status: 'verified-directory' | 'research-snapshot';
    sourceLabel: string;
    sourceUrl: string;
    reviews: PublicReview[];
  };
  services: Service[];
  process: Array<{ title: string; description: string }>;
  highlights: Array<{ label: string; value: string }>;
  serviceAreas: string[];
  faq: Array<{ question: string; answer: string; confirmationRequired?: boolean }>;
  websiteSituation: string;
  sources: Source[];
  ownerConfirmations: string[];
};

export const prospect: Prospect = {
  "slug": "peak-auto-enhancement",
  "businessName": "Peak Auto Enhancement",
  "shortName": "Peak",
  "monogram": "PA",
  "industry": "detailing",
  "city": "Amarillo",
  "state": "TX",
  "phone": "(806) 676-9215",
  "phoneHref": "+18066769215",
  "email": "peakae23@yahoo.com",
  "address": "5208 S Western St #300, Amarillo, TX 79109",
  "accent": "#ff6b35",
  "accentSoft": "#361d17",
  "ink": "#fffaf7",
  "surface": "#151515",
  "visualVariant": "peak",
  "heroKicker": "Finish-enhancement concept · Amarillo",
  "heroTitle": "Make the paint transformation the headline.",
  "heroDescription": "A precision-led concept for detailing, paint-correction, and ceramic-coating enquiries—with every high-value service ready for owner confirmation.",
  "primaryCta": "Request a consultation",
  "review": {
    "heading": "What Amarillo drivers say about Peak.",
    "rating": 4.8,
    "count": 37,
    "status": "verified-directory",
    "sourceLabel": "Google Maps",
    "sourceUrl": "https://www.google.com/maps/search/?api=1&query=Peak%20Auto%20Enhancement%20Amarillo%20TX%20806%20676%209215",
    "reviews": [
      {
        "reviewerName": "Christy Cirone",
        "rating": 5,
        "excerpt": "it looks awesome!!",
        "relativeDate": "3 years ago"
      },
      {
        "reviewerName": "Wade",
        "rating": 5,
        "excerpt": "They did an outstanding job.",
        "relativeDate": "2 years ago"
      },
      {
        "reviewerName": "Jihan Badwilan",
        "rating": 5,
        "excerpt": "They were on time, friendly, great customer service.",
        "relativeDate": "2 years ago"
      }
    ]
  },
  "services": [
    {
      "title": "Vehicle detailing",
      "description": "Verified public detailing category with a focused consultation path."
    },
    {
      "title": "Paint correction",
      "description": "Listed in the supplied public research; final package language needs approval.",
      "confirmationRequired": true
    },
    {
      "title": "Ceramic coating",
      "description": "Listed in the supplied public research; products, warranty, and preparation steps need approval.",
      "confirmationRequired": true
    }
  ],
  "process": [
    {
      "title": "Describe the finish",
      "description": "Share the vehicle and the visible paint concerns."
    },
    {
      "title": "Review the condition",
      "description": "The owner confirms which service is appropriate after inspection."
    },
    {
      "title": "Approve the plan",
      "description": "Timing, preparation, and price are confirmed directly before work begins."
    }
  ],
  "highlights": [
    {
      "label": "Public address",
      "value": "S Western St"
    },
    {
      "label": "Verified contact",
      "value": "Phone + email"
    },
    {
      "label": "Concept focus",
      "value": "Paint transformation"
    }
  ],
  "serviceAreas": [
    "Amarillo",
    "At-shop service — confirm"
  ],
  "faq": [
    {
      "question": "Where is Peak located?",
      "answer": "Peak serves customers at 5208 S Western St #300 in Amarillo."
    },
    {
      "question": "What can I request?",
      "answer": "The public service mix includes detailing, paint correction, and ceramic coating."
    },
    {
      "question": "How do I get a price?",
      "answer": "Call or send vehicle photos and the finish you want; Peak confirms the scope before scheduling."
    }
  ],
  "websiteSituation": "The official contact page was reachable during the July 17 research pass, despite an earlier broken-site report.",
  "sources": [
    {
      "label": "Official contact page",
      "url": "https://www.peakaen.com/contact",
      "supports": "Business name, phone, email, and Amarillo location."
    },
    {
      "label": "Public detailing directory",
      "url": "https://www.self-servicecarwash.com/detailer/peak-auto-enhancement",
      "supports": "Address, detailing category, rating snapshot, hours snapshot, and website link."
    }
  ],
  "ownerConfirmations": [
    "Paint-correction and coating package details",
    "Products and warranty language",
    "Current rating and review count",
    "Current hours",
    "Booking/deposit policy",
    "Permission to use transformation photos"
  ]
};
