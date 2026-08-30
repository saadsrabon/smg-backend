import type { SectionContent } from '../db/schema.js';
import type { ImpactSectionContent } from '../types/cmsSections.js';
import { founderModalContent } from './founderModalContent.js';

const heroImages = [
  { key: 'slide-0', url: '', alt: 'Education', sortOrder: 0 },
  { key: 'slide-1', url: '', alt: 'Community', sortOrder: 1 },
  { key: 'slide-2', url: '', alt: 'Engagement', sortOrder: 2 },
  { key: 'slide-3', url: '', alt: 'Economic', sortOrder: 3 },
];

export const seedCmsSections: Array<{
  sectionKey: string;
  contentEn: SectionContent;
  contentBn: SectionContent;
}> = [
  {
    sectionKey: 'hero',
    contentEn: {
      title: 'Building Smart Communities',
      subtitle: 'Empowering communities through education, health, social engagement, and economic empowerment',
      description: 'Shomajgori Foundation (2022) is dedicated to creating sustainable, smart communities that thrive through collective action and shared responsibility.',
      ctaText: 'Learn More',
      ctaLink: '#about',
      donateText: 'Support Us',
      donateLink: '#contact',
      stats: [
        { value: '500+', label: 'Families' },
        { value: '50+', label: 'Programs' },
        { value: '1000+', label: 'Lives touched' },
      ],
      slideLabels: ['Education', 'Community', 'Engagement', 'Economic'],
      images: heroImages,
    },
    contentBn: {
      title: 'স্মার্ট কমিউনিটি গড়ে তোলা',
      subtitle: 'শিক্ষা, স্বাস্থ্য , সামাজিক এবং আর্থিক  সম্পৃক্ততার মাধ্যমে কমিউনিটিকে শক্তিশালী করা',
      description: 'সমাজ গড়ি ফাউন্ডেশন (২০২২) সমষ্টিগত কর্মকাণ্ড এবং ভাগ করা দায়িত্বের মাধ্যমে টেকসই, স্মার্ট কমিউনিটি তৈরি করতে প্রতিশ্রুতিবদ্ধ।',
      ctaText: 'আরও জানুন',
      ctaLink: '#about',
      donateText: 'আমাদের সহায়তা করুন',
      donateLink: '#contact',
      stats: [
        { value: '500+', label: 'পরিবার' },
        { value: '50+', label: 'কার্যক্রম' },
        { value: '1000+', label: 'প্রভাব' },
      ],
      slideLabels: ['শিক্ষা', 'কমিউনিটি', 'সম্পৃক্ততা', 'অর্থনৈতিক'],
      images: heroImages,
    },
  },
  {
    sectionKey: 'about',
    contentEn: {
      title: 'About Us',
      eyebrow: 'Who we are',
      statement: 'SHOMAJGORI FOUNDATION is a U.S.-registered nonprofit organization recognized under IRS Section 501(c)(3).',
      purpose: 'This website, shomajgori.org, is the official website and primary online presence of SHOMAJGORI FOUNDATION.',
      legalNameLabel: 'Legal Name:',
      legalName: 'SHOMAJGORI FOUNDATION',
      domainLabel: 'Official Domain:',
      domain: 'shomajgori.org',
      emailLabel: 'Official Email:',
      email: 'shomajgorifoundationvcc@gmail.com',
      videoUrl: 'https://www.youtube.com/embed/ToLHHAl9KVk?autoplay=1&rel=0&modestbranding=1',
      images: [{ key: 'video-preview', url: '/about-video-preview.png', alt: 'Our Story', sortOrder: 0 }],
    },
    contentBn: {
      title: 'আমাদের সম্পর্কে',
      eyebrow: 'আমাদের পরিচয়',
      statement: 'SHOMAJGORI FOUNDATION (সমাজ গড়ি ফাউন্ডেশন) একটি যুক্তরাষ্ট্রে নিবন্ধিত অলাভজনক সংস্থা, যা IRS Section 501(c)(3)-এর অধীনে স্বীকৃত।',
      purpose: 'এই ওয়েবসাইট, shomajgori.org, হলো SHOMAJGORI FOUNDATION-এর অফিসিয়াল ওয়েবসাইট এবং প্রাথমিক অনলাইন উপস্থিতি।',
      legalNameLabel: 'আইনগত নাম:',
      legalName: 'SHOMAJGORI FOUNDATION',
      domainLabel: 'অফিসিয়াল ডোমেইন:',
      domain: 'shomajgori.org',
      emailLabel: 'অফিসিয়াল ইমেইল:',
      email: 'shomajgorifoundationvcc@gmail.com',
      videoUrl: 'https://www.youtube.com/embed/DWB6Bzk9IuQ?autoplay=1&rel=0&modestbranding=1',
      images: [{ key: 'video-preview', url: '/about-video-preview.png', alt: 'আমাদের গল্প', sortOrder: 0 }],
    },
  },
  {
    sectionKey: 'programs',
    contentEn: {
      title: 'Our Programs',
      subtitle: 'Comprehensive initiatives designed to build smart, sustainable communities',
      eyebrow: 'What we do',
      tagline: 'Four pillars of community transformation',
      programs: [
        { key: 'education', title: 'Education & Digital Literacy', description: 'Empowering communities with knowledge and digital skills for the modern world.', features: ['Digital literacy training programs for all ages', 'Computer and internet access in community centers'], link: '#programs' },
        { key: 'health', title: 'Health & Wellness', description: 'Promoting physical and mental well-being through comprehensive health programs.', features: ['Health awareness campaigns and workshops', 'Mental health support and counseling services'], link: '#programs' },
        { key: 'social', title: 'Social Engagement', description: 'Building strong community bonds through social activities and civic participation.', features: ['Community events and cultural festivals', 'Civic engagement and leadership programs'], link: '#programs' },
        { key: 'economic', title: 'Economic Opportunity', description: 'Creating pathways to economic empowerment and sustainable livelihoods.', features: ['Entrepreneurship training and business development', 'Microfinance and small business support'], link: '#programs' },
      ],
      images: [
        { key: 'education', url: '', sortOrder: 0 },
        { key: 'health', url: '', sortOrder: 1 },
        { key: 'social', url: '', sortOrder: 2 },
        { key: 'economic', url: '', sortOrder: 3 },
      ],
    },
    contentBn: {
      title: 'আমাদের প্রোগ্রাম',
      subtitle: 'স্মার্ট, টেকসই কমিউনিটি গড়ে তোলার জন্য পরিকল্পিত ব্যাপক উদ্যোগ',
      eyebrow: 'আমরা যা করি',
      tagline: 'কমিউনিটি রূপান্তরের চারটি স্তম্ভ',
      programs: [
        { key: 'education', title: 'শিক্ষা ও ডিজিটাল সাক্ষরতা', description: 'আধুনিক বিশ্বের জন্য জ্ঞান এবং ডিজিটাল দক্ষতা দিয়ে কমিউনিটিকে ক্ষমতায়িত করা।', features: ['সব বয়সের জন্য ডিজিটাল সাক্ষরতা প্রশিক্ষণ প্রোগ্রাম'], link: '#programs' },
        { key: 'health', title: 'স্বাস্থ্য ও সুস্থতা', description: 'ব্যাপক স্বাস্থ্য প্রোগ্রামের মাধ্যমে শারীরিক এবং মানসিক সুস্থতা প্রচার।', features: ['স্বাস্থ্য সচেতনতা প্রচার এবং কর্মশালা'], link: '#programs' },
        { key: 'social', title: 'সামাজিক সম্পৃক্ততা', description: 'সামাজিক কার্যক্রম এবং নাগরিক অংশগ্রহণের মাধ্যমে শক্তিশালী কমিউনিটি বন্ধন গড়ে তোলা।', features: ['কমিউনিটি ইভেন্ট এবং সাংস্কৃতিক উৎসব'], link: '#programs' },
        { key: 'economic', title: 'অর্থনৈতিক সুযোগ', description: 'অর্থনৈতিক ক্ষমতায়ন এবং টেকসই জীবিকার পথ সৃষ্টি।', features: ['উদ্যোগ প্রশিক্ষণ এবং ব্যবসা উন্নয়ন'], link: '#programs' },
      ],
      images: [
        { key: 'education', url: '', sortOrder: 0 },
        { key: 'health', url: '', sortOrder: 1 },
        { key: 'social', url: '', sortOrder: 2 },
        { key: 'economic', url: '', sortOrder: 3 },
      ],
    },
  },
  {
    sectionKey: 'impact',
    contentEn: {
      eyebrow: 'Impact',
      title: 'Impact Stories',
      subtitle: 'Real stories of transformation and community empowerment',
      storyTitle: 'Vogdaburi Community Center',
      storyDescription: 'A beacon of hope and transformation in the heart of our community',
      storyBody:
        "The Vogdaburi Community Center stands as a testament to what's possible when a community comes together. Through our comprehensive programs, we've created a space where families can access education, healthcare, and social support all under one roof.",
      achievementsHeading: 'Key achievements',
      achievements: [
        'Established a fully functional community center',
        'Provided digital literacy training to 200+ residents',
        'Created a safe space for children and families',
        'Facilitated community-led initiatives and programs',
      ],
      testimonials: [
        {
          quote:
            'This center has transformed our village. Our children have access to education and our community has a place to gather and grow together.',
          author: 'Community Member, Vogdaburi',
          role: 'Community voice',
        },
        {
          quote:
            'Through Shomajgori Foundation, our community has truly transformed. Now our children are getting quality education and we are all working together.',
          author: 'Vogdaburi Community Member',
          role: 'Success story',
        },
        {
          quote:
            'The programs here gave our youth confidence and new skills. We see hope in every family that walks through these doors.',
          author: 'Local Program Volunteer',
          role: 'Community partner',
        },
      ],
      images: [{ key: 'featured-story', url: '', sortOrder: 0 }],
    } satisfies ImpactSectionContent,
    contentBn: {
      eyebrow: 'প্রভাব',
      title: 'প্রভাবের গল্প',
      subtitle: 'রূপান্তর এবং কমিউনিটি ক্ষমতায়নের বাস্তব গল্প',
      storyTitle: 'ভগদাবুরি কমিউনিটি সেন্টার',
      storyDescription: 'আমাদের কমিউনিটির হৃদয়ে আশা এবং রূপান্তরের আলোকবর্তিকা',
      storyBody:
        'ভগদাবুরি কমিউনিটি সেন্টার একটি প্রমাণ যে যখন একটি কমিউনিটি একসাথে আসে তখন কী সম্ভব। আমাদের ব্যাপক প্রোগ্রামের মাধ্যমে, আমরা এমন একটি স্থান তৈরি করেছি যেখানে পরিবারগুলি একটি ছাদের নিচে শিক্ষা, স্বাস্থ্যসেবা এবং সামাজিক সহায়তা পেতে পারে।',
      achievementsHeading: 'প্রধান অর্জন',
      achievements: [
        'একটি সম্পূর্ণ কার্যকর কমিউনিটি সেন্টার প্রতিষ্ঠা',
        '২০০+ বাসিন্দাকে ডিজিটাল সাক্ষরতা প্রশিক্ষণ প্রদান',
        'শিশু এবং পরিবারের জন্য একটি নিরাপদ স্থান তৈরি',
        'কমিউনিটি-নেতৃত্বাধীন উদ্যোগ এবং প্রোগ্রাম সহায়তা',
      ],
      testimonials: [
        {
          quote: 'এই সেন্টার আমাদের গ্রামকে রূপান্তরিত করেছে।',
          author: 'কমিউনিটি সদস্য, ভোগদাবুরি',
          role: 'সফলতার গল্প',
        },
        {
          quote:
            'সমাজ গড়ি ফাউন্ডেশনের মাধ্যমে আমাদের কমিউনিটি সত্যিই পরিবর্তিত হয়েছে। এখন আমাদের সন্তানরা ভালো শিক্ষা পাচ্ছে এবং আমরা সবাই একসাথে কাজ করছি।',
          author: 'ভগদাবুরি কমিউনিটি সদস্য',
          role: 'কমিউনিটির কণ্ঠ',
        },
        {
          quote: 'এখানের কার্যক্রম আমাদের যুব সমাজকে আত্মবিশ্বাসী করেছে। প্রতিটি পরিবারে আশার আলো দেখছি।',
          author: 'স্থানীয় স্বেচ্ছাসেবক',
          role: 'সমর্থক',
        },
      ],
      images: [{ key: 'featured-story', url: '', sortOrder: 0 }],
    } satisfies ImpactSectionContent,
  },
  {
    sectionKey: 'photos',
    contentEn: {
      eyebrow: 'In the field',
      title: 'Our Programs in Pictures',
      subtitle: 'Glimpses of our community development programs in Vogdaburi',
      viewGalleryText: 'View Full Gallery',
      viewGalleryLink: '/gallery',
      items: [
        { title: 'Education Program', category: 'Education' },
        { title: 'Economic Empowerment', category: 'Social' },
        { title: 'Social Activities', category: 'Social' },
        { title: 'Skills Development', category: 'Economic' },
      ],
      images: [
        { key: 'photo-0', url: '', alt: 'Education Program', sortOrder: 0 },
        { key: 'photo-1', url: '', alt: 'Economic Empowerment', sortOrder: 1 },
        { key: 'photo-2', url: '', alt: 'Social Activities', sortOrder: 2 },
        { key: 'photo-3', url: '', alt: 'Skills Development', sortOrder: 3 },
      ],
    },
    contentBn: {
      eyebrow: 'গ্যালারি',
      title: 'আমাদের কার্যক্রমের ছবি',
      subtitle: 'ভোগডাবুরিতে আমাদের কমিউনিটি উন্নয়ন কার্যক্রমের কিছু মুহূর্ত',
      viewGalleryText: 'সম্পূর্ণ গ্যালারি দেখুন',
      viewGalleryLink: '/gallery',
      items: [
        { title: 'শিক্ষা কার্যক্রম', category: 'শিক্ষা' },
        { title: 'অর্থনৈতিক ক্ষমতায়ন', category: 'সামাজিক' },
        { title: 'সামাজিক কার্যক্রম', category: 'সামাজিক' },
        { title: 'দক্ষতা উন্নয়ন', category: 'অর্থনৈতিক' },
      ],
      images: [
        { key: 'photo-0', url: '', alt: 'শিক্ষা কার্যক্রম', sortOrder: 0 },
        { key: 'photo-1', url: '', alt: 'অর্থনৈতিক ক্ষমতায়ন', sortOrder: 1 },
        { key: 'photo-2', url: '', alt: 'সামাজিক কার্যক্রম', sortOrder: 2 },
        { key: 'photo-3', url: '', alt: 'দক্ষতা উন্নয়ন', sortOrder: 3 },
      ],
    },
  },
  {
    sectionKey: 'activities',
    contentEn: {
      eyebrow: 'Running now',
      title: 'Ongoing Activities',
      subtitle: 'Community development programs currently running in Vogdaburi',
      activities: [
        { title: 'Preschool Education Program', description: '73 children receive quality early education daily', schedule: 'Sunday - Wednesday, 8:00 AM - 10:00 AM', location: 'Vogdaburi Community Center', participants: 73, category: 'Education', link: '#activities' },
        { title: 'Tutoring Program', description: 'Specialized academic support for student improvement', schedule: 'Saturday - Wednesday, 4:00 PM - 6:00 PM', location: 'Vogdaburi Community Center', participants: 57, category: 'Education', link: '#activities' },
        { title: 'Digital Literacy Training', description: 'Computer and internet skills training for youth', schedule: 'Saturday - Thursday, 10:00 AM - 5:00 PM', location: 'Computer Lab, Vogdaburi', participants: 25, category: 'Digital', link: '#activities' },
        { title: 'Community Health Camp', description: 'Monthly health checkups and awareness programs', schedule: 'Every 2nd, 3rd, and 4th Sunday of each month, 9:00 AM – 12:30 PM', location: 'Vogdaburi Community Center', participants: 150, category: 'Health', link: '#activities' },
      ],
      images: [
        { key: 'activity-0', url: '', sortOrder: 0 },
        { key: 'activity-1', url: '', sortOrder: 1 },
        { key: 'activity-2', url: '', sortOrder: 2 },
        { key: 'activity-3', url: '', sortOrder: 3 },
      ],
    },
    contentBn: {
      eyebrow: 'এখন চলছে',
      title: 'চলমান কার্যক্রম',
      subtitle: 'ভোগডাবুরিতে বর্তমানে চলমান কমিউনিটি উন্নয়ন কার্যক্রম',
      activities: [
        { title: 'প্রিস্কুল শিক্ষা কার্যক্রম', description: 'প্রতিদিন ৭৩ জন শিশুকে মানসম্মত প্রাথমিক শিক্ষা প্রদান করা হচ্ছে', schedule: 'রবিবার - বৃহঃস্পতিবার, সকাল ৮টা - সকাল ১০টা', location: 'ভোগডাবুরি কমিউনিটি সেন্টার', participants: 73, category: 'শিক্ষা', link: '#activities' },
        { title: 'টিউটরিং প্রোগ্রাম', description: 'শিক্ষার্থীদের একাডেমিক উন্নতির জন্য বিশেষ সহায়তা প্রদান', schedule: 'শনিবার - বৃহঃস্পতিবার, বিকাল ৪টা - সন্ধ্যা ৬টা', location: 'ভোগডাবুরি কমিউনিটি সেন্টার', participants: 57, category: 'শিক্ষা', link: '#activities' },
        { title: 'ডিজিটাল সাক্ষরতা প্রশিক্ষণ', description: 'যুবকদের জন্য কম্পিউটার এবং ইন্টারনেট ব্যবহার প্রশিক্ষণ', schedule: 'শনি - বৃহস্পতিবার, সকাল ১০টা - বিকাল ৫টা', location: 'কম্পিউটার ল্যাব, ভোগডাবুরি', participants: 25, category: 'ডিজিটাল', link: '#activities' },
        { title: 'কমিউনিটি স্বাস্থ্য ক্যাম্প', description: 'মাসিক স্বাস্থ্য পরীক্ষা এবং সচেতনতা কার্যক্রম', schedule: 'প্রতিমাসের ২য়, ৩য় ও ৪র্থ সপ্তাহের প্রতি রবিবার, সকাল ৯টা – দুপুর ১২:৩০', location: 'ভোগডাবুরি কমিউনিটি সেন্টার', participants: 150, category: 'স্বাস্থ্য', link: '#activities' },
      ],
      images: [
        { key: 'activity-0', url: '', sortOrder: 0 },
        { key: 'activity-1', url: '', sortOrder: 1 },
        { key: 'activity-2', url: '', sortOrder: 2 },
        { key: 'activity-3', url: '', sortOrder: 3 },
      ],
    },
  },
  {
    sectionKey: 'contact',
    contentEn: {
      title: 'Get in Touch',
      subtitle: 'Join us in building smart communities',
      nonprofitNote: 'SHOMAJGORI FOUNDATION — U.S. nonprofit organization (IRS 501(c)(3))',
      usOfficeTitle: 'U.S. Registered Office',
      usOfficeAddress: '23707 Lively Ferry Lane\nRichmond, Texas 77469, USA',
      bangladeshAddressLabel: 'Bangladesh Program Address',
      bangladeshPhoneLabel: 'Bangladesh Program Phone',
      address: 'Vogdaburi Community Center, BOP Bazar, Chilahati, Nilphamari, Bangladesh',
      email: 'shomajgorifoundationvcc@gmail.com',
      phone: '+880-1759213198',
      cta: 'Contact Us',
      volunteer: 'Become a Volunteer',
      volunteerLink: '#contact',
      formSuccess: 'Your message has been sent successfully. We will get back to you soon.',
      formError: 'Something went wrong sending your message. Please try again or email us directly.',
    },
    contentBn: {
      title: 'যোগাযোগ করুন',
      subtitle: 'স্মার্ট কমিউনিটি গড়ে তুলতে আমাদের সাথে যোগ দিন',
      nonprofitNote: 'SHOMAJGORI FOUNDATION — যুক্তরাষ্ট্রের অলাভজনক সংস্থা (IRS 501(c)(3))',
      usOfficeTitle: 'যুক্তরাষ্ট্রের নিবন্ধিত অফিস',
      usOfficeAddress: '23707 Lively Ferry Lane\nRichmond, Texas 77469, USA',
      bangladeshAddressLabel: 'বাংলাদেশ প্রোগ্রাম ঠিকানা',
      bangladeshPhoneLabel: 'বাংলাদেশ প্রোগ্রাম ফোন',
      address: 'ভোগডাবুরী কমিউনিটি সেন্টার, বিওপি বাজার , চিলাহাটি ',
      email: 'shomajgorifoundationvcc@gmail.com',
      phone: '+৮৮০-১৭৫৯২১৩১৯৮',
      cta: 'যোগাযোগ করুন',
      volunteer: 'স্বেচ্ছাসেবক হন',
      volunteerLink: '#contact',
      formSuccess: 'আপনার বার্তা সফলভাবে পাঠানো হয়েছে। আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।',
      formError: 'বার্তা পাঠাতে সমস্যা হয়েছে। আবার চেষ্টা করুন বা সরাসরি ইমেইল করুন।',
    },
  },
  {
    sectionKey: 'footer',
    contentEn: {
      name: 'Shomajgori Foundation',
      description: 'Empowering communities through education, health, social engagement, and economic empowerment',
      links: [
        { label: 'About Us', href: '#about' },
        { label: 'Programs', href: '#programs' },
        { label: 'Impact', href: '#impact' },
        { label: 'Contact', href: '#contact' },
      ],
      copyright: '© 2025 -2026 Shomajgori Foundation. All rights reserved.',
    },
    contentBn: {
      name: 'সমাজ গড়ি ফাউন্ডেশন',
      description: 'শিক্ষা, স্বাস্থ্য , সামাজিক সামাজিক এবং আর্থিক  সম্পৃক্ততার মাধ্যমে কমিউনিটিকে শক্তিশালী করা',
      links: [
        { label: 'আমাদের সম্পর্কে', href: '#about' },
        { label: 'প্রোগ্রাম', href: '#programs' },
        { label: 'প্রভাব', href: '#impact' },
        { label: 'যোগাযোগ', href: '#contact' },
      ],
      copyright: '© ২০২৫ -২০২৬ সমাজ গড়ি ফাউন্ডেশন। সকল অধিকার সংরক্ষিত।',
    },
  },
  {
    sectionKey: 'founder_modal',
    contentEn: founderModalContent.en,
    contentBn: founderModalContent.bn,
  },
];

export const seedGalleryCategories = [
  { slug: 'education', nameEn: 'Education', nameBn: 'শিক্ষা', sortOrder: 0 },
  { slug: 'health', nameEn: 'Health', nameBn: 'স্বাস্থ্য', sortOrder: 1 },
  { slug: 'social', nameEn: 'Social', nameBn: 'সামাজিক', sortOrder: 2 },
  { slug: 'economic', nameEn: 'Economic', nameBn: 'অর্থনৈতিক', sortOrder: 3 },
];
