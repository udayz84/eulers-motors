import type { Schema, Struct } from '@strapi/strapi';

export interface AboutBeliefCard extends Struct.ComponentSchema {
  collectionName: 'components_about_belief_cards';
  info: {
    description: 'Belief section card with title and vehicle image';
    displayName: 'Belief Card';
    icon: 'heart';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    mobileImage: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface AboutBeliefSection extends Struct.ComponentSchema {
  collectionName: 'components_about_belief_sections';
  info: {
    description: 'Our Belief section with heading, description, and four cards';
    displayName: 'Belief Section';
    icon: 'heart';
  };
  attributes: {
    cards: Schema.Attribute.Component<'about.belief-card', true>;
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<"At Euler Motors, we believe a commercial vehicle should do more than move goods. It should help businesses grow, reduce running costs and make every working day more productive. That's why every vehicle, every technology and every decision starts with the people who use it every day.">;
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Customers'>;
    mobileEyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Our Belief'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Building More Than Electric Vehicles'>;
  };
}

export interface AboutEsgCard extends Struct.ComponentSchema {
  collectionName: 'components_about_esg_cards';
  info: {
    description: 'Numbered ESG impact highlight card';
    displayName: 'ESG Impact Card';
    icon: 'earth';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    number: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface AboutEsgSection extends Struct.ComponentSchema {
  collectionName: 'components_about_esg_sections';
  info: {
    description: 'ESG in Action section with tabbed impact breakdown';
    displayName: 'ESG Section';
    icon: 'earth';
  };
  attributes: {
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<"See how we're creating a positive impact through sustainability, people and responsible business practices.">;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Esg in Action'>;
    tabs: Schema.Attribute.Component<'about.esg-tab', true>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Building a Better Tomorrow'>;
  };
}

export interface AboutEsgTab extends Struct.ComponentSchema {
  collectionName: 'components_about_esg_tabs';
  info: {
    description: 'ESG focus area tab content with image, metrics, and impact cards';
    displayName: 'ESG Tab';
    icon: 'bulletList';
  };
  attributes: {
    cards: Schema.Attribute.Component<'about.esg-card', true>;
    headline: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    stats: Schema.Attribute.Component<'shared.stat-item', true>;
    summary: Schema.Attribute.Text & Schema.Attribute.Required;
    tabTitle: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface AboutEulerCard extends Struct.ComponentSchema {
  collectionName: 'components_about_euler_cards';
  info: {
    description: 'Mission and values card in About Euler carousel';
    displayName: 'Euler Card';
    icon: 'apps';
  };
  attributes: {
    badge: Schema.Attribute.String & Schema.Attribute.Required;
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    desktopImage: Schema.Attribute.Media<'images'>;
    mobileImage: Schema.Attribute.Media<'images'>;
    stat: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface AboutEulerSection extends Struct.ComponentSchema {
  collectionName: 'components_about_euler_sections';
  info: {
    description: 'Horizontal mission and values card carousel';
    displayName: 'About Euler Section';
    icon: 'layers';
  };
  attributes: {
    cards: Schema.Attribute.Component<'about.euler-card', true>;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'About Euler'>;
  };
}

export interface AboutFactorySection extends Struct.ComponentSchema {
  collectionName: 'components_about_factory_sections';
  info: {
    description: 'Inside Our Factory showcase section';
    displayName: 'Factory Section';
    icon: 'cog';
  };
  attributes: {
    cta: Schema.Attribute.Component<'shared.cta-button', false>;
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'See how every Euler vehicle is built and tested.'>;
    desktopImage: Schema.Attribute.Media<'images'>;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'How we build'>;
    mobileImage: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Inside Our Factory'>;
    videoUrl: Schema.Attribute.String;
  };
}

export interface AboutHero extends Struct.ComponentSchema {
  collectionName: 'components_about_heroes';
  info: {
    description: 'About page hero banner with eyebrow, heading, description, and responsive background images';
    displayName: 'About Hero';
    icon: 'landscape';
  };
  attributes: {
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Euler Motors is an Indian electric vehicle company focused on building reliable commercial vehicles for businesses that move India every day.'>;
    desktopImage: Schema.Attribute.Media<'images'>;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'About Euler Motors'>;
    mobileImage: Schema.Attribute.Media<'images'>;
    mobileOverlayImage: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<"Driving India's Electric Future">;
  };
}

export interface AboutHiringSection extends Struct.ComponentSchema {
  collectionName: 'components_about_hiring_sections';
  info: {
    description: 'Join the journey hiring callout banner';
    displayName: 'Hiring Section';
    icon: 'briefcase';
  };
  attributes: {
    cta: Schema.Attribute.Component<'shared.cta-button', false>;
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Either way, the same question applies. Does the work help somebody earn more than they did yesterday?'>;
    desktopImage: Schema.Attribute.Media<'images'>;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Join the journey'>;
    mobileImage: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'We are hiring, and we are selling.'>;
  };
}

export interface AboutLeadershipSection extends Struct.ComponentSchema {
  collectionName: 'components_about_leadership_sections';
  info: {
    description: 'Leadership section header (team members come from Leadership Member collection)';
    displayName: 'Leadership Section';
    icon: 'user';
  };
  attributes: {
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'OUR LEADERSHIP'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<"The People Building What's Next">;
  };
}

export interface AboutRecognitionSection extends Struct.ComponentSchema {
  collectionName: 'components_about_recognition_sections';
  info: {
    description: 'Awards and recognition section header and feature image (awards come from Award collection)';
    displayName: 'Recognition Section';
    icon: 'star';
  };
  attributes: {
    awards: Schema.Attribute.Relation<'oneToMany', 'api::award.award'>;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Recognition'>;
    image: Schema.Attribute.Media<'images'>;
    mobileImage: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Awards and recognition.'>;
  };
}

export interface AboutReportsSection extends Struct.ComponentSchema {
  collectionName: 'components_about_reports_sections';
  info: {
    description: 'ESG Reports & Policies section header and photo (reports come from ESG Report collection)';
    displayName: 'Reports Section';
    icon: 'filePdf';
  };
  attributes: {
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Reports and disclosures'>;
    image: Schema.Attribute.Media<'images'>;
    mobileImage: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'ESG Reports & Policies'>;
    viewAllCta: Schema.Attribute.Component<'shared.cta-button', false>;
  };
}

export interface AboutTimelineSection extends Struct.ComponentSchema {
  collectionName: 'components_about_timeline_sections';
  info: {
    description: 'Milestones timeline section header (items come from Timeline Milestone collection)';
    displayName: 'Timeline Section';
    icon: 'clock';
  };
  attributes: {
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Euler Motors is an Indian electric vehicle company focused on building reliable commercial vehicles for businesses that move India every day.'>;
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Timeline'>;
    milestones: Schema.Attribute.Relation<
      'oneToMany',
      'api::timeline-milestone.timeline-milestone'
    >;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Milestones That Shaped Euler'>;
  };
}

export interface CareersBenefitItem extends Struct.ComponentSchema {
  collectionName: 'components_careers_benefit_items';
  info: {
    description: 'Value proposition card for careers';
    displayName: 'Benefit Item';
    icon: 'heart';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    number: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface CareersBenefitsSection extends Struct.ComponentSchema {
  collectionName: 'components_careers_benefits_sections';
  info: {
    description: 'Why work with us impact section';
    displayName: 'Benefits Section';
    icon: 'heart';
  };
  attributes: {
    benefits: Schema.Attribute.Component<'careers.benefit-item', true>;
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'At Euler Motors, we build commercial vehicles that drive micro-economies forward. Our team integrates engineering, software, and real operations to deliver reliability where it matters most.'>;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Why work with us'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Engineering Impact, Every Day'>;
  };
}

export interface CareersCtaButton extends Struct.ComponentSchema {
  collectionName: 'components_careers_cta_buttons';
  info: {
    description: 'Call-to-action button without variant';
    displayName: 'CTA Button';
    icon: 'cursor';
  };
  attributes: {
    href: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'#open-positions'>;
    isExternal: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    label: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Find Jobs'>;
  };
}

export interface CareersGallerySection extends Struct.ComponentSchema {
  collectionName: 'components_careers_gallery_sections';
  info: {
    description: 'Life at Euler Motors photo gallery';
    displayName: 'Gallery Section';
    icon: 'picture';
  };
  attributes: {
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Inside the depots'>;
    images: Schema.Attribute.Media<'images', true>;
    subtitle: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'From the assembly lines in New Delhi to real road testing across state lines \u2014 see what our day-to-day looks like.'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Life at Euler Motors'>;
  };
}

export interface CareersHero extends Struct.ComponentSchema {
  collectionName: 'components_careers_heroes';
  info: {
    description: 'Careers page hero banner and mission statement';
    displayName: 'Career Hero';
    icon: 'user';
  };
  attributes: {
    cta: Schema.Attribute.Component<'careers.cta-button', false>;
    desktopImage: Schema.Attribute.Media<'images'>;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Grow with us'>;
    mobileImage: Schema.Attribute.Media<'images'>;
    subtitle: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Be part of a collaborative, focused team solving real infrastructure and engineering challenges to clean commercial transport across India.'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Shape the Future of Electric Mobility'>;
  };
}

export interface CareersPositionsSection extends Struct.ComponentSchema {
  collectionName: 'components_careers_positions_sections';
  info: {
    description: 'Careers page open positions section headings';
    displayName: 'Positions Section';
    icon: 'briefcase';
  };
  attributes: {
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Open positions'>;
    positions: Schema.Attribute.Relation<
      'oneToMany',
      'api::career-position.career-position'
    >;
    subtitle: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Take the next step with a role where your ideas and work can make a real impact.'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Build Your Career with Us'>;
  };
}

export interface CareersSupportItem extends Struct.ComponentSchema {
  collectionName: 'components_careers_support_items';
  info: {
    description: 'Perks and employee benefits item';
    displayName: 'Support Item';
    icon: 'handHeart';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface CareersSupportSection extends Struct.ComponentSchema {
  collectionName: 'components_careers_support_sections';
  info: {
    description: 'Employee support and workplace perks section';
    displayName: 'Support Section';
    icon: 'handHeart';
  };
  attributes: {
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Our offering'>;
    items: Schema.Attribute.Component<'careers.support-item', true>;
    subtitle: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'We focus on complete physical, mental, and professional growth support. No standard corporate fluff, just helpful baseline perks.'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Support That Matters'>;
  };
}

export interface CareersTestimonialItem extends Struct.ComponentSchema {
  collectionName: 'components_careers_testimonial_items';
  info: {
    description: 'Employee testimonial and experience quote';
    displayName: 'Testimonial Item';
    icon: 'quote';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    quote: Schema.Attribute.Text & Schema.Attribute.Required;
    role: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface CareersTestimonialsSection extends Struct.ComponentSchema {
  collectionName: 'components_careers_testimonials_sections';
  info: {
    description: 'Employee quotes and testimonials carousel section';
    displayName: 'Testimonials Section';
    icon: 'quote';
  };
  attributes: {
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Employee voices'>;
    subtitle: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Read unfiltered feedback and experiences shared by members of the Euler Motors tech, manufacturing, and support divisions.'>;
    testimonials: Schema.Attribute.Component<'careers.testimonial-item', true>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'What Our People Say'>;
  };
}

export interface ChromeFooterColumn extends Struct.ComponentSchema {
  collectionName: 'components_chrome_footer_columns';
  info: {
    description: 'Footer link column';
    displayName: 'Footer Column';
    icon: 'apps';
  };
  attributes: {
    links: Schema.Attribute.Component<'chrome.footer-link', true>;
    openOnMobile: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ChromeFooterLink extends Struct.ComponentSchema {
  collectionName: 'components_chrome_footer_links';
  info: {
    description: 'Single footer column link';
    displayName: 'Footer Link';
    icon: 'link';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ChromeMenuItem extends Struct.ComponentSchema {
  collectionName: 'components_chrome_menu_items';
  info: {
    description: 'Dropdown menu entry with label, description, and link';
    displayName: 'Menu Item';
    icon: 'list';
  };
  attributes: {
    desc: Schema.Attribute.String;
    href: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ChromeNavLink extends Struct.ComponentSchema {
  collectionName: 'components_chrome_nav_links';
  info: {
    description: 'Main navbar link';
    displayName: 'Nav Link';
    icon: 'link';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ChromeSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_chrome_social_links';
  info: {
    description: 'Social profile link with icon asset path';
    displayName: 'Social Link';
    icon: 'earth';
  };
  attributes: {
    flip: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    href: Schema.Attribute.String & Schema.Attribute.Required;
    icon: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ChromeVehicleCard extends Struct.ComponentSchema {
  collectionName: 'components_chrome_vehicle_cards';
  info: {
    description: 'Product mega-menu vehicle card';
    displayName: 'Vehicle Card';
    icon: 'car';
  };
  attributes: {
    category: Schema.Attribute.Enumeration<['4-Wheelers', '3-Wheelers']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'4-Wheelers'>;
    href: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    payload: Schema.Attribute.String;
  };
}

export interface DealerChargingContactSection extends Struct.ComponentSchema {
  collectionName: 'components_dealer_charging_contact_sections';
  info: {
    description: 'Host a charging point enquiry and contact cards';
    displayName: 'Charging Contact Section';
    icon: 'lightningBolt';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<'images'>;
    cards: Schema.Attribute.Component<'dealer.contact-card', true>;
    cityLabel: Schema.Attribute.String & Schema.Attribute.DefaultTo<'City'>;
    cityPlaceholder: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Mumbai'>;
    cityRequired: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    ctaLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Send enquiry'>;
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Have land, a warehouse or a petrol pump on a freight route? Host an Euler charging point and earn from it.'>;
    disclaimer: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'We never share your number with anyone else. No spam calls.'>;
    dropdownLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'What you have'>;
    dropdownOptions: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Petrol Pump, Warehouse, Land'>;
    dropdownRequired: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'NEXT STEP'>;
    form: Schema.Attribute.Component<'dealer.charging-form', false>;
    formHeading: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Book a test drive'>;
    formSubheading: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Two steps. We call you within one working day.'>;
    mobileBackgroundImage: Schema.Attribute.Media<'images'>;
    mobileDescription: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Have land, a warehouse or a petrol pump on a freight route? Host an Euler charging point and earn from it.'>;
    mobileLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Mobile number'>;
    mobilePlaceholder: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'10 digit'>;
    mobileRequired: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    mobileTitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Host a charging point.'>;
    nameLabel: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Name'>;
    namePlaceholder: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Full name'>;
    nameRequired: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    privacyNotice: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Euler Motors may contact me about this enquiry.'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Host a charging point.'>;
  };
}

export interface DealerChargingFaqSection extends Struct.ComponentSchema {
  collectionName: 'components_dealer_charging_faq_sections';
  info: {
    description: 'Charging stations FAQ section linked to FAQ collection';
    displayName: 'Charging FAQ Section';
    icon: 'question';
  };
  attributes: {
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'FAQ'>;
    faqs: Schema.Attribute.Relation<'oneToMany', 'api::faq.faq'>;
    image: Schema.Attribute.Media<'images'>;
    mobileImage: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Frequently Asked Questions'>;
  };
}

export interface DealerChargingForm extends Struct.ComponentSchema {
  collectionName: 'components_dealer_charging_forms';
  info: {
    description: 'Host a charging point enquiry form card';
    displayName: 'Charging Form';
    icon: 'mail';
  };
  attributes: {
    cityLabel: Schema.Attribute.String & Schema.Attribute.DefaultTo<'City'>;
    cityPlaceholder: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Mumbai'>;
    cityRequired: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    ctaLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Send enquiry'>;
    disclaimer: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'We never share your number with anyone else. No spam calls.'>;
    dropdownLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'What you have'>;
    dropdownOptions: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Petrol Pump, Warehouse, Land'>;
    dropdownRequired: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    heading: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Book a test drive'>;
    mobileLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Mobile number'>;
    mobilePlaceholder: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'10 digit'>;
    mobileRequired: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    nameLabel: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Name'>;
    namePlaceholder: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Full name'>;
    nameRequired: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    privacyNotice: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Euler Motors may contact me about this enquiry.'>;
    subheading: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Two steps. We call you within one working day.'>;
  };
}

export interface DealerContactCard extends Struct.ComponentSchema {
  collectionName: 'components_dealer_contact_cards';
  info: {
    description: 'Quick support or contact method card';
    displayName: 'Contact Card';
    icon: 'phone';
  };
  attributes: {
    detail: Schema.Attribute.String & Schema.Attribute.Required;
    icon: Schema.Attribute.String & Schema.Attribute.DefaultTo<'phone'>;
    iconMedia: Schema.Attribute.Media<'images'>;
    mobileIconMedia: Schema.Attribute.Media<'images'>;
    mobileOrder: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DealerContactSection extends Struct.ComponentSchema {
  collectionName: 'components_dealer_contact_sections';
  info: {
    description: 'Dealer enquiry, book test drive form and contact cards with internally grouped tabs';
    displayName: 'Dealer Contact Section';
    icon: 'mail';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<'images'>;
    cards: Schema.Attribute.Component<'dealer.contact-card', true>;
    desktopDescription: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Tell us where you work and how much you carry. We will put you with the right dealer and call you within one working day.'>;
    desktopTitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Not sure which dealer to use?'>;
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'NEXT STEP'>;
    form: Schema.Attribute.Component<'home.contact-form', false>;
    mobileBackgroundImage: Schema.Attribute.Media<'images'>;
    mobileDescription: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'We bring the vehicle to your depot with a load on it. Forty minutes. No pressure. You keep the cost report.'>;
    mobileTitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Tell us what you need!'>;
  };
}

export interface DealerFaqSection extends Struct.ComponentSchema {
  collectionName: 'components_dealer_faq_sections';
  info: {
    description: 'Dealer & charging station FAQ section';
    displayName: 'Dealer FAQ Section';
    icon: 'question';
  };
  attributes: {
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'FAQ'>;
    image: Schema.Attribute.Media<'images'>;
    items: Schema.Attribute.Component<'technology.faq-item', true>;
    mobileImage: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Frequently Asked Questions'>;
  };
}

export interface DealerHero extends Struct.ComponentSchema {
  collectionName: 'components_dealer_heroes';
  info: {
    description: 'Dealer locator hero with support badge, tabs, search, and map';
    displayName: 'Dealer Locator Hero';
    icon: 'pinMap';
  };
  attributes: {
    chargingResultsLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Charging Points'>;
    chargingSearchPlaceholder: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Search charging points by area'>;
    chargingStations: Schema.Attribute.Relation<
      'oneToMany',
      'api::charging-station.charging-station'
    >;
    chargingTabLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Charging Stations'>;
    chargingTabSubtitle: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'1,412 points across India, with live status on each one.'>;
    chargingTabTitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Find a charging point.'>;
    cities: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Hyderabad, Delhi NCR, Bengaluru, Mumbai, Ahmedabad, Kolkata'>;
    dealerResultsLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Dealers Found'>;
    dealers: Schema.Attribute.Relation<'oneToMany', 'api::dealer.dealer'>;
    dealerSearchPlaceholder: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Search dealers by area'>;
    dealerTabLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Dealer Locator'>;
    dealerTabSubtitle: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Every dealer brings the vehicle to you for a test drive.'>;
    dealerTabTitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Find your nearest dealer.'>;
    defaultCity: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Mumbai'>;
    directionsButtonLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Get Directions'>;
    distanceUnit: Schema.Attribute.String & Schema.Attribute.DefaultTo<'km'>;
    emptyStateText: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'No matching locations found.'>;
    locationButtonLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Use my current location'>;
    mapImage: Schema.Attribute.Media<'images'>;
    serviceCenters: Schema.Attribute.Relation<
      'oneToMany',
      'api::service-center.service-center'
    >;
    serviceResultsLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Service Centers Found'>;
    serviceSearchPlaceholder: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Search service centers by area'>;
    serviceTabLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Service Centers'>;
    serviceTabSubtitle: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Authorized Euler service centers with genuine parts and certified experts.'>;
    serviceTabTitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Find a service center.'>;
    supportBadge: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Support'>;
  };
}

export interface DealerPageHero extends Struct.ComponentSchema {
  collectionName: 'components_dealer_page_heroes';
  info: {
    description: "Isolated per-page hero: support badge, the three tab labels, this page's title/subtitle, and locator widget config";
    displayName: 'Locator Page Hero';
    icon: 'mapPin';
  };
  attributes: {
    cities: Schema.Attribute.String;
    defaultCity: Schema.Attribute.String;
    directionsButtonLabel: Schema.Attribute.String;
    distanceUnit: Schema.Attribute.String;
    emptyStateText: Schema.Attribute.Text;
    helplineLabel: Schema.Attribute.String;
    helplineNumber: Schema.Attribute.String;
    locationButtonLabel: Schema.Attribute.String;
    mapImage: Schema.Attribute.Media<'images'>;
    resultsLabel: Schema.Attribute.String;
    searchPlaceholder: Schema.Attribute.String;
    subtitle: Schema.Attribute.Text;
    supportBadge: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Support'>;
    tabChargingLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Charging Stations'>;
    tabDealerLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Dealer Locator'>;
    tabServiceLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Service Centers'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface FaqCategory extends Struct.ComponentSchema {
  collectionName: 'components_faq_categories';
  info: {
    description: 'Category pill label used to filter FAQ items';
    displayName: 'FAQ Category';
    icon: 'tag';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface FaqFaqsSection extends Struct.ComponentSchema {
  collectionName: 'components_faq_faqs_sections';
  info: {
    description: 'Searchable FAQ accordion list with category filters and intro text';
    displayName: 'FAQs Section';
    icon: 'list';
  };
  attributes: {
    categories: Schema.Attribute.Component<'faq.category', true>;
    introText: Schema.Attribute.Text;
    items: Schema.Attribute.Component<'faq.item', true>;
    lastUpdated: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'October 22, 2021'>;
    searchPlaceholder: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Search for the question'>;
  };
}

export interface FaqHero extends Struct.ComponentSchema {
  collectionName: 'components_faq_heroes';
  info: {
    description: 'FAQ page banner eyebrow, heading, and description';
    displayName: 'FAQ Hero';
    icon: 'question';
  };
  attributes: {
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Find answers to the most common questions about our vehicles, charging, service, warranty and more.'>;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Help centre'>;
    image: Schema.Attribute.Media<'images'>;
    mobileImage: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Frequently asked questions'>;
  };
}

export interface FaqItem extends Struct.ComponentSchema {
  collectionName: 'components_faq_items';
  info: {
    description: 'A single question and answer with its category';
    displayName: 'FAQ Item';
    icon: 'question';
  };
  attributes: {
    answer: Schema.Attribute.Text & Schema.Attribute.Required;
    category: Schema.Attribute.String & Schema.Attribute.Required;
    isFeatured: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    question: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface FaqQuickHelpCard extends Struct.ComponentSchema {
  collectionName: 'components_faq_quick_help_cards';
  info: {
    description: 'Quick help action card with icon, copy, and link';
    displayName: 'Quick Help Card';
    icon: 'cursor';
  };
  attributes: {
    buttonText: Schema.Attribute.String & Schema.Attribute.Required;
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    href: Schema.Attribute.String & Schema.Attribute.Required;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface FaqQuickHelpSection extends Struct.ComponentSchema {
  collectionName: 'components_faq_quick_help_sections';
  info: {
    description: 'Dark next-steps section with quick help cards';
    displayName: 'Quick Help Section';
    icon: 'handHeart';
  };
  attributes: {
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Quick help'>;
    items: Schema.Attribute.Component<'faq.quick-help-card', true>;
    subtitle: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Maximize efficiency and prolong vehicle battery lifespan with simple routine habits.'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'The three things people ask for next.'>;
  };
}

export interface HomeComparePoint extends Struct.ComponentSchema {
  collectionName: 'components_home_compare_points';
  info: {
    description: 'A repeatable comparison point with text, icon, and optional persona/image';
    displayName: 'Compare Point';
    icon: 'bulletList';
  };
  attributes: {
    icon: Schema.Attribute.Enumeration<
      [
        'fuel',
        'cancel',
        'chart-down',
        'swap',
        'cash',
        'clock',
        'chart-up',
        'truck',
        'custom',
      ]
    > &
      Schema.Attribute.DefaultTo<'fuel'>;
    iconMedia: Schema.Attribute.Media<'images'>;
    image: Schema.Attribute.Media<'images'>;
    persona: Schema.Attribute.Enumeration<
      [
        'All',
        'Fleet owner',
        'Transport company',
        'Small business',
        'Driver',
        'Dealer',
      ]
    > &
      Schema.Attribute.DefaultTo<'All'>;
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomeCompareSection extends Struct.ComponentSchema {
  collectionName: 'components_home_compare_sections';
  info: {
    description: 'Comparison section showing with vs without Euler benefits and 30-sec test quiz';
    displayName: 'Compare Section';
    icon: 'layer';
  };
  attributes: {
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'WHAT CHANGES'>;
    quizCta: Schema.Attribute.Component<'shared.cta-button', false>;
    quizSubtitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Sirf 5 questions, 30 seconds. No phone number needed.'>;
    quizTitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Which vehicle fits your work?'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'What changes when you switch?'>;
    withEulerPoints: Schema.Attribute.Component<'home.compare-point', true>;
    withoutEulerPoints: Schema.Attribute.Component<'home.compare-point', true>;
  };
}

export interface HomeContactForm extends Struct.ComponentSchema {
  collectionName: 'components_home_contact_forms';
  info: {
    description: 'Configurable contact form card with internally grouped tabs';
    displayName: 'Contact Form';
    icon: 'mail';
  };
  attributes: {
    disclaimer: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'We never share your number with anyone else. No spam calls.'>;
    heading: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'What are you looking for?'>;
    privacyNotice: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Euler Motors and its dealers may contact me about this enquiry. Privacy policy.'>;
    subheading: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Two steps. We call you within one working day.'>;
    tabs: Schema.Attribute.Component<'shared.form-tab', true>;
    thankYouMessage: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Thank you! We will call you within one working day.'>;
    vehicleOptions: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Storm EV LongRange 200, Storm EV T1500, HiLoad EV, Turbo EV 1000, Neo HiRange, Neo HiCity'>;
  };
}

export interface HomeContactSection extends Struct.ComponentSchema {
  collectionName: 'components_home_contact_sections';
  info: {
    description: 'Contact and callback prompts';
    displayName: 'Contact Section';
    icon: 'phone';
  };
  attributes: {
    description: Schema.Attribute.Text;
    email: Schema.Attribute.String;
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'NEXT STEP'>;
    form: Schema.Attribute.Component<'home.contact-form', false>;
    image: Schema.Attribute.Media<'images'>;
    phone: Schema.Attribute.String;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Ready to make the switch?'>;
  };
}

export interface HomeEnterpriseDealer extends Struct.ComponentSchema {
  collectionName: 'components_home_enterprise_dealers';
  info: {
    description: 'Enterprise fleet inquiries and dealership application split cards';
    displayName: 'Enterprise & Dealer Section';
    icon: 'briefcase';
  };
  attributes: {
    dealerDesc: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Your area, with clear numbers.\nWe manage showroom setup and training.'>;
    dealerEyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'38 cities open'>;
    dealerImage: Schema.Attribute.Media<'images'>;
    dealerPrimaryCta: Schema.Attribute.Component<'shared.cta-button', false>;
    dealerSecondaryCta: Schema.Attribute.Component<'shared.cta-button', false>;
    dealerTitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Want to become a dealer?'>;
    enterpriseBullets: Schema.Attribute.Text;
    enterpriseCta: Schema.Attribute.Component<'shared.cta-button', false>;
    enterpriseDesc: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'We check your routes on your own data first. Then connect with you.'>;
    enterpriseEyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Enterprise'>;
    enterpriseTitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Need 50+ trucks?'>;
  };
}

export interface HomeHero extends Struct.ComponentSchema {
  collectionName: 'components_home_heroes';
  info: {
    description: 'Hero section container';
    displayName: 'Hero Section';
    icon: 'crown';
  };
  attributes: {
    slides: Schema.Attribute.Component<'home.hero-slide', true>;
  };
}

export interface HomeHeroSlide extends Struct.ComponentSchema {
  collectionName: 'components_home_hero_slides';
  info: {
    description: 'Carousel slide in the hero section';
    displayName: 'Hero Slide';
    icon: 'slideshow';
  };
  attributes: {
    desktopImage: Schema.Attribute.Media<'images'>;
    headline: Schema.Attribute.String & Schema.Attribute.Required;
    mobileImage: Schema.Attribute.Media<'images'>;
    primaryCta: Schema.Attribute.Component<'shared.cta-button', false>;
    secondaryCta: Schema.Attribute.Component<'shared.cta-button', false>;
    subheading: Schema.Attribute.String;
    tag: Schema.Attribute.String;
  };
}

export interface HomeInsightsSection extends Struct.ComponentSchema {
  collectionName: 'components_home_insights_sections';
  info: {
    description: 'Learn more about EVs - educational articles';
    displayName: 'Insights Section';
    icon: 'book';
  };
  attributes: {
    articles: Schema.Attribute.Relation<'oneToMany', 'api::article.article'>;
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'insights'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Learn more about EVs'>;
    viewAllCta: Schema.Attribute.Component<'shared.cta-button', false>;
  };
}

export interface HomePrimeBanner extends Struct.ComponentSchema {
  collectionName: 'components_home_prime_banners';
  info: {
    description: 'Euler Prime loyalty and benefits banner';
    displayName: 'Prime Banner';
    icon: 'star';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<'images'>;
    cta: Schema.Attribute.Component<'shared.cta-button', false>;
    description: Schema.Attribute.Text;
    mobileBackgroundImage: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Euler Prime'>;
  };
}

export interface HomeProductShowcase extends Struct.ComponentSchema {
  collectionName: 'components_home_product_showcases';
  info: {
    description: 'Featured vehicles and interactive switcher';
    displayName: 'Product Showcase';
    icon: 'car';
  };
  attributes: {
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Vehicles'>;
    products: Schema.Attribute.Relation<'oneToMany', 'api::product.product'>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Powering every commercial delivery'>;
  };
}

export interface HomePromoCard extends Struct.ComponentSchema {
  collectionName: 'components_home_promo_cards';
  info: {
    description: 'Featured promotional section';
    displayName: 'Promo Card';
    icon: 'layer';
  };
  attributes: {
    align: Schema.Attribute.Enumeration<['left', 'right']> &
      Schema.Attribute.DefaultTo<'left'>;
    body: Schema.Attribute.Text & Schema.Attribute.Required;
    ctaHref: Schema.Attribute.String;
    ctaLabel: Schema.Attribute.String;
    eyebrow: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    imageAlt: Schema.Attribute.String;
    mobileImage: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    wash: Schema.Attribute.Enumeration<['blue', 'white', 'mobile-blue']> &
      Schema.Attribute.DefaultTo<'blue'>;
  };
}

export interface HomeReviewsSection extends Struct.ComponentSchema {
  collectionName: 'components_home_reviews_sections';
  info: {
    description: 'Customer stories and reviews marquee';
    displayName: 'Reviews Section';
    icon: 'thumbUp';
  };
  attributes: {
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Watch real customers share their experience with Euler Motors.'>;
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Customers'>;
    reviews: Schema.Attribute.Relation<'oneToMany', 'api::review.review'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Customer reviews'>;
  };
}

export interface HomeSocialPost extends Struct.ComponentSchema {
  collectionName: 'components_home_social_posts';
  info: {
    description: 'Individual YouTube video card for the homepage Social Wall';
    displayName: 'Social Post';
    icon: 'play';
  };
  attributes: {
    youtubeUrl: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomeSocialWall extends Struct.ComponentSchema {
  collectionName: 'components_home_social_walls';
  info: {
    description: 'Social media community showcase wall';
    displayName: 'Social Wall';
    icon: 'earth';
  };
  attributes: {
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'OUR SOCIAL COMMUNITY'>;
    posts: Schema.Attribute.Component<'home.social-post', true>;
    subtitle: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'See how drivers and fleet owners are transforming their business with Euler across India.'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Follow the movement'>;
  };
}

export interface HomeStatsBanner extends Struct.ComponentSchema {
  collectionName: 'components_home_stats_banners';
  info: {
    description: 'Stats and KPI metric counters';
    displayName: 'Stats Banner';
    icon: 'bulletList';
  };
  attributes: {
    heading: Schema.Attribute.String;
    stats: Schema.Attribute.Component<'shared.stat-item', true>;
  };
}

export interface HomeTechnology extends Struct.ComponentSchema {
  collectionName: 'components_home_technologies';
  info: {
    description: 'Technology section headings, copy, CTA and feature cards';
    displayName: 'Technology Section';
    icon: 'cog';
  };
  attributes: {
    cards: Schema.Attribute.Component<'home.technology-card', true>;
    cta: Schema.Attribute.Component<'shared.cta-button', false>;
    description: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'MADE FOR THE MILES'>;
    subheading: Schema.Attribute.String;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Built for Indian roads.'>;
  };
}

export interface HomeTechnologyCard extends Struct.ComponentSchema {
  collectionName: 'components_home_technology_cards';
  info: {
    description: 'Interactive feature card in technology section';
    displayName: 'Technology Card';
    icon: 'layer';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    mobileImage: Schema.Attribute.Media<'images'>;
    tag: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface InsightsArticle extends Struct.ComponentSchema {
  collectionName: 'components_insights_articles';
  info: {
    description: 'Article card: title, slug, category, date, read time, excerpt, and cover image';
    displayName: 'Insight Article';
    icon: 'write';
  };
  attributes: {
    author: Schema.Attribute.String;
    authorImage: Schema.Attribute.Media<'images'>;
    category: Schema.Attribute.String;
    date: Schema.Attribute.String;
    excerpt: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    readTime: Schema.Attribute.String;
    slug: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface InsightsCategory extends Struct.ComponentSchema {
  collectionName: 'components_insights_categories';
  info: {
    description: 'Article category pill label';
    displayName: 'Insights Category';
    icon: 'tag';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface InsightsFeaturedSection extends Struct.ComponentSchema {
  collectionName: 'components_insights_featured_sections';
  info: {
    description: "Editor's picks featured articles carousel";
    displayName: 'Featured Section';
    icon: 'star';
  };
  attributes: {
    articles: Schema.Attribute.Component<'insights.article', true>;
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Featured'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<"Editor's picks">;
  };
}

export interface InsightsHero extends Struct.ComponentSchema {
  collectionName: 'components_insights_heroes';
  info: {
    description: 'Insights listing banner eyebrow, heading, and description';
    displayName: 'Insights Hero';
    icon: 'bulb';
  };
  attributes: {
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Practical thinking about electric commercial mobility, from technology and operations to the business of running a fleet.'>;
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Insights'>;
    image: Schema.Attribute.Media<'images'>;
    mobileImage: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Stories, Ideas & Insights'>;
  };
}

export interface InsightsListingSection extends Struct.ComponentSchema {
  collectionName: 'components_insights_listing_sections';
  info: {
    description: 'Article grid with search and category filters';
    displayName: 'Listing Section';
    icon: 'grid';
  };
  attributes: {
    articles: Schema.Attribute.Component<'insights.article', true>;
    categories: Schema.Attribute.Component<'insights.category', true>;
    searchPlaceholder: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Search articles'>;
  };
}

export interface LegalCallout extends Struct.ComponentSchema {
  collectionName: 'components_legal_callouts';
  info: {
    description: 'Highlighted policy callout with a bulleted list';
    displayName: 'Legal Callout';
    icon: 'layer';
  };
  attributes: {
    items: Schema.Attribute.Component<'legal.list-item', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface LegalHero extends Struct.ComponentSchema {
  collectionName: 'components_legal_heroes';
  info: {
    description: 'Policy page banner label, heading, and description';
    displayName: 'Legal Hero';
    icon: 'shield';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    mobileImage: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface LegalIntro extends Struct.ComponentSchema {
  collectionName: 'components_legal_intros';
  info: {
    description: 'Last updated date and intro paragraphs (separate paragraphs with a blank line)';
    displayName: 'Legal Intro';
    icon: 'clock';
  };
  attributes: {
    lastUpdated: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'October 22, 2021'>;
    paragraphs: Schema.Attribute.Text;
  };
}

export interface LegalListItem extends Struct.ComponentSchema {
  collectionName: 'components_legal_list_items';
  info: {
    description: 'Single bullet line inside a policy callout';
    displayName: 'Legal List Item';
    icon: 'bulletList';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface LegalSectionItem extends Struct.ComponentSchema {
  collectionName: 'components_legal_section_items';
  info: {
    description: 'Accordion section with title and body copy';
    displayName: 'Legal Section Item';
    icon: 'list';
  };
  attributes: {
    body: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface NeoAboutBeliefSection extends Struct.ComponentSchema {
  collectionName: 'components_neo_about_beliefs';
  info: {
    description: 'Our belief full-bleed banner on NEO About page';
    displayName: 'Neo About Belief Section';
    icon: 'heart';
  };
  attributes: {
    description: Schema.Attribute.Text;
    desktopImage: Schema.Attribute.Media<'images'>;
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Our belief'>;
    mobileImage: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Technology should work for the people who keep cities moving.'>;
  };
}

export interface NeoAboutDrivesCard extends Struct.ComponentSchema {
  collectionName: 'components_neo_about_drives_cards';
  info: {
    description: 'Feature card in the What Drives Us section';
    displayName: 'Neo About Drives Card';
    icon: 'layer';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    eyebrow: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface NeoAboutDrivesSection extends Struct.ComponentSchema {
  collectionName: 'components_neo_about_drives';
  info: {
    description: 'What drives us section on NEO About page';
    displayName: 'Neo About Drives Section';
    icon: 'rocket';
  };
  attributes: {
    cards: Schema.Attribute.Component<'neo-about.drives-card', true>;
    description: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'WHAT DRIVES US'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Built for real routes, real loads and real earnings.'>;
  };
}

export interface NeoAboutEsgSection extends Struct.ComponentSchema {
  collectionName: 'components_neo_about_esg';
  info: {
    description: 'Environment, People, Governance tabs section on NEO About page';
    displayName: 'Neo About ESG Section';
    icon: 'earth';
  };
  attributes: {
    description: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'OUR IMPACT'>;
    tabs: Schema.Attribute.Component<'about.esg-tab', true>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Built for sustainable impact.'>;
  };
}

export interface NeoAboutHero extends Struct.ComponentSchema {
  collectionName: 'components_neo_about_heroes';
  info: {
    description: 'Hero banner for the NEO About page';
    displayName: 'Neo About Hero';
    icon: 'crown';
  };
  attributes: {
    cta: Schema.Attribute.Component<'shared.cta-button', false>;
    desktopImage: Schema.Attribute.Media<'images'>;
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'About Neo'>;
    mobileImage: Schema.Attribute.Media<'images'>;
    subtitle: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'We build electric vehicles around the needs of the people who drive them every day.'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Built around the people who keep India moving.'>;
  };
}

export interface NeoAboutJourneySection extends Struct.ComponentSchema {
  collectionName: 'components_neo_about_journeys';
  info: {
    description: 'Journey timeline section on NEO About page';
    displayName: 'Neo About Journey Section';
    icon: 'clock';
  };
  attributes: {
    description: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'OUR JOURNEY'>;
    milestones: Schema.Attribute.Relation<
      'oneToMany',
      'api::timeline-milestone.timeline-milestone'
    >;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'From the first prototype to Neo.'>;
  };
}

export interface NeoAboutLifeSection extends Struct.ComponentSchema {
  collectionName: 'components_neo_about_life';
  info: {
    description: 'Life at Neo gallery & careers CTA section';
    displayName: 'Neo About Life Section';
    icon: 'briefcase';
  };
  attributes: {
    cta: Schema.Attribute.Component<'shared.cta-button', false>;
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'From the engineering floor to the test track, people here work on problems that matter.'>;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Life at Neo'>;
    images: Schema.Attribute.Media<'images', true>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Good work needs good people.'>;
  };
}

export interface NeoAboutNumbersSection extends Struct.ComponentSchema {
  collectionName: 'components_neo_about_numbers';
  info: {
    description: 'Neo in numbers impact stats section';
    displayName: 'Neo About Numbers Section';
    icon: 'chartCircle';
  };
  attributes: {
    description: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'NEO IN NUMBERS'>;
    stats: Schema.Attribute.Component<'shared.stat-item', true>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Already moving with India.'>;
  };
}

export interface NeoAboutPartnersSection extends Struct.ComponentSchema {
  collectionName: 'components_neo_about_partners';
  info: {
    description: 'Partners & investors marquee section on NEO About page';
    displayName: 'Neo About Partners Section';
    icon: 'globe';
  };
  attributes: {
    description: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'PARTNERS & INVESTORS'>;
    logos: Schema.Attribute.Component<'shared.partner-logo', true>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Backed by partners who believe in electric mobility.'>;
  };
}

export interface NeoAboutPeopleSection extends Struct.ComponentSchema {
  collectionName: 'components_neo_about_people';
  info: {
    description: 'People behind Neo leadership grid';
    displayName: 'Neo About People Section';
    icon: 'user';
  };
  attributes: {
    description: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'THE PEOPLE'>;
    members: Schema.Attribute.Relation<
      'oneToMany',
      'api::leadership-member.leadership-member'
    >;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Meet the people building Neo.'>;
  };
}

export interface NeoAboutReportsSection extends Struct.ComponentSchema {
  collectionName: 'components_neo_about_reports';
  info: {
    description: 'ESG reports & disclosures section on NEO About page';
    displayName: 'Neo About Reports Section';
    icon: 'filePdf';
  };
  attributes: {
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Browse reports and policies that highlight our environmental, social and governance initiatives.'>;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'REPORTS AND DISCLOSURES'>;
    image: Schema.Attribute.Media<'images'>;
    reports: Schema.Attribute.Relation<
      'oneToMany',
      'api::esg-report.esg-report'
    >;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'ESG Reports & Policies'>;
  };
}

export interface NeoTechBuiltByEuler extends Struct.ComponentSchema {
  collectionName: 'components_neo_tech_built_by_eulers';
  info: {
    description: 'Built by Euler showcase banner on NEO Technology page';
    displayName: 'Neo Tech Built By Euler';
    icon: 'play';
  };
  attributes: {
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'From battery and software to final assembly, every part comes together to make one vehicle.'>;
    desktopImage: Schema.Attribute.Media<'images'>;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Built by Euler'>;
    mobileImage: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Built with technology. Tested in the real world.'>;
    videoUrl: Schema.Attribute.String;
  };
}

export interface NeoTechChargingCard extends Struct.ComponentSchema {
  collectionName: 'components_neo_tech_charging_cards';
  info: {
    description: 'Charging scenario card on NEO Technology page';
    displayName: 'Neo Tech Charging Card';
    icon: 'lightning';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    eyebrow: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface NeoTechChargingNetwork extends Struct.ComponentSchema {
  collectionName: 'components_neo_tech_charging_networks';
  info: {
    description: 'Charging network banner on NEO Technology page';
    displayName: 'Neo Tech Charging Network';
    icon: 'pinMap';
  };
  attributes: {
    cta: Schema.Attribute.Component<'shared.cta-button', false>;
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Find a charging station near your route.'>;
    desktopImage: Schema.Attribute.Media<'images'>;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Charging network'>;
    mobileImage: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Need a charge on the way?'>;
  };
}

export interface NeoTechChargingSection extends Struct.ComponentSchema {
  collectionName: 'components_neo_tech_charging_sections';
  info: {
    description: 'Charging flexibility section on NEO Technology page';
    displayName: 'Neo Tech Charging Section';
    icon: 'battery';
  };
  attributes: {
    cards: Schema.Attribute.Component<'neo-tech.charging-card', true>;
    description: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Charging'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Charge where your day takes you.'>;
  };
}

export interface NeoTechHero extends Struct.ComponentSchema {
  collectionName: 'components_neo_tech_heroes';
  info: {
    description: 'Hero banner for the NEO Technology page';
    displayName: 'Neo Tech Hero';
    icon: 'crown';
  };
  attributes: {
    cta: Schema.Attribute.Component<'shared.cta-button', false>;
    desktopImage: Schema.Attribute.Media<'images'>;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Neo Technology'>;
    mobileImage: Schema.Attribute.Media<'images'>;
    subtitle: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Every part of Neo is built to help you drive, earn and worry less.'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Technology that works for your day.'>;
  };
}

export interface NeoTechInsideNeoSection extends Struct.ComponentSchema {
  collectionName: 'components_neo_tech_inside_neo_sections';
  info: {
    description: 'Inside Neo interactive subsystems section';
    displayName: 'Neo Tech Inside Neo Section';
    icon: 'cog';
  };
  attributes: {
    description: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Inside Neo'>;
    subsystems: Schema.Attribute.Component<'neo-tech.subsystem', true>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Every component engineered together.'>;
  };
}

export interface NeoTechShepherdCard extends Struct.ComponentSchema {
  collectionName: 'components_neo_tech_shepherd_cards';
  info: {
    description: 'Shepherd app feature card on NEO Technology page';
    displayName: 'Neo Tech Shepherd Card';
    icon: 'phone';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface NeoTechShepherdSection extends Struct.ComponentSchema {
  collectionName: 'components_neo_tech_shepherd_sections';
  info: {
    description: 'Shepherd connected app carousel section on NEO Technology page';
    displayName: 'Neo Tech Shepherd Section';
    icon: 'apps';
  };
  attributes: {
    cards: Schema.Attribute.Component<'neo-tech.shepherd-card', true>;
    description: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Shepherd App'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Your vehicle in your pocket.'>;
  };
}

export interface NeoTechSubsystem extends Struct.ComponentSchema {
  collectionName: 'components_neo_tech_subsystems';
  info: {
    description: 'Interactive subsystem tab item for Inside Neo';
    displayName: 'Neo Tech Subsystem';
    icon: 'microchip';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    eyebrow: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    key: Schema.Attribute.String & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    statLabel: Schema.Attribute.String;
    statValue: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface NeoTechTestedProvenSection extends Struct.ComponentSchema {
  collectionName: 'components_neo_tech_tested_proven_sections';
  info: {
    description: 'Tested, Certified, Proven section on NEO Technology page';
    displayName: 'Neo Tech Tested Proven Section';
    icon: 'shield';
  };
  attributes: {
    description: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Tested & Proven'>;
    items: Schema.Attribute.Component<'neo-tech.testing-item', true>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Tested, Certified, Proven.'>;
  };
}

export interface NeoTechTestingItem extends Struct.ComponentSchema {
  collectionName: 'components_neo_tech_testing_items';
  info: {
    description: 'Testing / certification item in Tested, Certified, Proven';
    displayName: 'Neo Tech Testing Item';
    icon: 'check';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.Media<'images'>;
    key: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface NeoTechWhyMattersCard extends Struct.ComponentSchema {
  collectionName: 'components_neo_tech_why_matters_cards';
  info: {
    description: 'Feature card in the Why Technology Matters carousel';
    displayName: 'Neo Tech Why Matters Card';
    icon: 'layer';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    eyebrow: Schema.Attribute.String;
    footnote: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    tag: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface NeoTechWhyMattersSection extends Struct.ComponentSchema {
  collectionName: 'components_neo_tech_why_matters_sections';
  info: {
    description: 'Why technology matters carousel section';
    displayName: 'Neo Tech Why Matters Section';
    icon: 'bulletList';
  };
  attributes: {
    cards: Schema.Attribute.Component<'neo-tech.why-matters-card', true>;
    description: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Why it matters'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Built for real roads and real work.'>;
  };
}

export interface NeoAboutSection extends Struct.ComponentSchema {
  collectionName: 'components_neo_about_sections';
  info: {
    description: 'About NEO by Euler section';
    displayName: 'Neo About Section';
    icon: 'information';
  };
  attributes: {
    cta: Schema.Attribute.Component<'shared.cta-button', false>;
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<"Neo is Euler Motors' EV brand for drivers on the road. Each vehicle is designed for their routes and work to help them earn more.">;
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'ABOUT NEO'>;
    mobileVehicleImage: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Built for drivers on the road.'>;
    vehicleImage: Schema.Attribute.Media<'images'>;
  };
}

export interface NeoContactSection extends Struct.ComponentSchema {
  collectionName: 'components_neo_contact_sections';
  info: {
    description: 'Contact & test-drive booking section on the NEO homepage';
    displayName: 'Neo Contact Section';
    icon: 'phone';
  };
  attributes: {
    dealerSubtitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'112 locations, 24 states'>;
    dealerTitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Find your nearest dealer'>;
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Book a test drive, check pricing, or speak with our fleet specialists.'>;
    email: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'fleet@eulermotors.com'>;
    emailSubtitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'For fleets over 50 vehicles'>;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'GET IN TOUCH'>;
    formSubtitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Share your details and our team will call you within one working day.'>;
    formTitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Book a callback'>;
    phone: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'1800 000 0000'>;
    phoneHours: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'9 am to 8 pm Monday to Saturday'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Talk to our team.'>;
  };
}

export interface NeoEnterpriseCard extends Struct.ComponentSchema {
  collectionName: 'components_neo_enterprise_cards';
  info: {
    description: 'Enterprise fleet or dealer CTA card on the NEO homepage';
    displayName: 'Neo Enterprise Card';
    icon: 'briefcase';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<'images'>;
    cta: Schema.Attribute.Component<'shared.cta-button', false>;
    description: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface NeoEnterpriseSection extends Struct.ComponentSchema {
  collectionName: 'components_neo_enterprise_sections';
  info: {
    description: 'Enterprise fleet and dealer cards section on the NEO homepage';
    displayName: 'Neo Enterprise Section';
    icon: 'globe';
  };
  attributes: {
    dealerCard: Schema.Attribute.Component<'neo.enterprise-card', false>;
    fleetCard: Schema.Attribute.Component<'neo.enterprise-card', false>;
  };
}

export interface NeoHero extends Struct.ComponentSchema {
  collectionName: 'components_neo_heroes';
  info: {
    description: 'Hero banner for the NEO by Euler homepage';
    displayName: 'Neo Hero';
    icon: 'crown';
  };
  attributes: {
    cta: Schema.Attribute.Component<'shared.cta-button', false>;
    desktopImage: Schema.Attribute.Media<'images'>;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'NEO BY EULER'>;
    mobileImage: Schema.Attribute.Media<'images'>;
    proofLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'RealRange\u2122 on a single charge'>;
    proofValue: Schema.Attribute.String & Schema.Attribute.DefaultTo<'200+ km'>;
    stats: Schema.Attribute.Component<'shared.stat-item', true>;
    subtitle: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Meet NEO by Euler. Electric three-wheelers designed around real drives, lower running costs and everyday work.'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'More trips. Less kharcha.'>;
  };
}

export interface NeoHowItWorksSection extends Struct.ComponentSchema {
  collectionName: 'components_neo_how_it_works_sections';
  info: {
    description: 'A day with Neo step carousel section';
    displayName: 'Neo How It Works Section';
    icon: 'clock';
  };
  attributes: {
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'HOW IT WORKS'>;
    steps: Schema.Attribute.Component<'neo.step-card', true>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'A day with Neo.'>;
  };
}

export interface NeoInsightsSection extends Struct.ComponentSchema {
  collectionName: 'components_neo_insights_sections';
  info: {
    description: 'Insights & articles section on the NEO homepage';
    displayName: 'Neo Insights Section';
    icon: 'book';
  };
  attributes: {
    articles: Schema.Attribute.Relation<'oneToMany', 'api::article.article'>;
    ctaHref: Schema.Attribute.String & Schema.Attribute.DefaultTo<'/insights'>;
    ctaLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'All stories'>;
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'INSIGHTS'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Guides and stories for EV owners.'>;
  };
}

export interface NeoPrimeBanner extends Struct.ComponentSchema {
  collectionName: 'components_neo_prime_banners';
  info: {
    description: 'Euler Prime service banner on the NEO homepage';
    displayName: 'Neo Prime Banner';
    icon: 'star';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<'images'>;
    cta: Schema.Attribute.Component<'shared.cta-button', false>;
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Doorstep service, battery warranty and roadside support built for drivers who cannot afford downtime.'>;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'EULER PRIME'>;
    facts: Schema.Attribute.Component<'shared.stat-item', true>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Your vehicle stays on the road.'>;
    vehicleImage: Schema.Attribute.Media<'images'>;
  };
}

export interface NeoRoadStoriesSection extends Struct.ComponentSchema {
  collectionName: 'components_neo_road_stories_sections';
  info: {
    description: 'Driver road stories carousel section on the NEO homepage';
    displayName: 'Neo Road Stories Section';
    icon: 'play';
  };
  attributes: {
    cta: Schema.Attribute.Component<'shared.cta-button', false>;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'ROAD STORIES'>;
    stories: Schema.Attribute.Component<'neo.road-story', true>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Hear from drivers on the road.'>;
  };
}

export interface NeoRoadStory extends Struct.ComponentSchema {
  collectionName: 'components_neo_road_stories';
  info: {
    description: 'Driver road story card on the NEO homepage';
    displayName: 'Neo Road Story';
    icon: 'quote';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    quote: Schema.Attribute.Text;
    routeOrRole: Schema.Attribute.String;
    videoUrl: Schema.Attribute.String;
  };
}

export interface NeoStepCard extends Struct.ComponentSchema {
  collectionName: 'components_neo_step_cards';
  info: {
    description: 'How it works step card on the NEO homepage';
    displayName: 'Neo Step Card';
    icon: 'bulletList';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface NeoTechnologyCard extends Struct.ComponentSchema {
  collectionName: 'components_neo_technology_cards';
  info: {
    description: 'Single technology feature card on the NEO homepage';
    displayName: 'Neo Technology Card';
    icon: 'layer';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    mobileImage: Schema.Attribute.Media<'images'>;
    tag: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface NeoTechnologySection extends Struct.ComponentSchema {
  collectionName: 'components_neo_technology_sections';
  info: {
    description: 'Technology section on the NEO homepage';
    displayName: 'Neo Technology Section';
    icon: 'microchip';
  };
  attributes: {
    cards: Schema.Attribute.Component<'neo.technology-card', true>;
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'No manuals, no guessing. Everything you need to know sits on your phone and on your dashboard.'>;
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'TECHNOLOGY'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<"Your vehicle tells you what's happening.">;
  };
}

export interface PressArticle extends Struct.ComponentSchema {
  collectionName: 'components_press_articles';
  info: {
    description: 'Press coverage article card';
    displayName: 'Press Article';
    icon: 'file';
  };
  attributes: {
    category: Schema.Attribute.String & Schema.Attribute.Required;
    date: Schema.Attribute.String & Schema.Attribute.Required;
    source: Schema.Attribute.String & Schema.Attribute.Required;
    summary: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.DefaultTo<'#'>;
  };
}

export interface PressCategory extends Struct.ComponentSchema {
  collectionName: 'components_press_categories';
  info: {
    description: 'Press coverage category pill label';
    displayName: 'Press Category';
    icon: 'tag';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface PressContactSection extends Struct.ComponentSchema {
  collectionName: 'components_press_contact_sections';
  info: {
    description: 'Press enquiries banner with communications email';
    displayName: 'Press Contact Section';
    icon: 'envelope';
  };
  attributes: {
    buttonLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Contact communications'>;
    email: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'press@eulermotors.com'>;
    subtitle: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'For media enquiries, interviews or press requests, our communications team is here to help.'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Looking to speak with Euler Motors?'>;
  };
}

export interface PressCoverageSection extends Struct.ComponentSchema {
  collectionName: 'components_press_coverage_sections';
  info: {
    description: 'Latest press coverage carousel with category filters';
    displayName: 'Coverage Section';
    icon: 'grid';
  };
  attributes: {
    articles: Schema.Attribute.Component<'press.article', true>;
    categories: Schema.Attribute.Component<'press.category', true>;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Latest press coverage'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'News & Media Coverage'>;
  };
}

export interface PressFeaturedSection extends Struct.ComponentSchema {
  collectionName: 'components_press_featured_sections';
  info: {
    description: 'Featured story carousel section';
    displayName: 'Featured Section';
    icon: 'star';
  };
  attributes: {
    stories: Schema.Attribute.Component<'press.story', true>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Featured story'>;
  };
}

export interface PressHero extends Struct.ComponentSchema {
  collectionName: 'components_press_heroes';
  info: {
    description: 'Newsroom banner eyebrow, heading, description, and CTA';
    displayName: 'Press Hero';
    icon: 'newspaper';
  };
  attributes: {
    ctaHref: Schema.Attribute.String & Schema.Attribute.DefaultTo<'#media-kit'>;
    ctaLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Download Media Kit'>;
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'See the latest media coverage, company announcements and industry updates from Euler Motors.'>;
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Newsroom'>;
    image: Schema.Attribute.Media<'images'>;
    mobileImage: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.DefaultTo<'In the News'>;
  };
}

export interface PressMediaKitItem extends Struct.ComponentSchema {
  collectionName: 'components_press_media_kit_items';
  info: {
    description: 'Downloadable media resource card';
    displayName: 'Media Kit Item';
    icon: 'package';
  };
  attributes: {
    filename: Schema.Attribute.String & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    size: Schema.Attribute.String;
    title: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface PressMediaKitSection extends Struct.ComponentSchema {
  collectionName: 'components_press_media_kit_sections';
  info: {
    description: 'Media kit downloads carousel';
    displayName: 'Media Kit Section';
    icon: 'download';
  };
  attributes: {
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Media kit'>;
    items: Schema.Attribute.Component<'press.media-kit-item', true>;
    subtitle: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Official company information, brand assets and media resources, all in one place.'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Everything you need to cover Euler'>;
  };
}

export interface PressStory extends Struct.ComponentSchema {
  collectionName: 'components_press_stories';
  info: {
    description: 'Featured press story card';
    displayName: 'Press Story';
    icon: 'picture';
  };
  attributes: {
    date: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    source: Schema.Attribute.String & Schema.Attribute.Required;
    summary: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.DefaultTo<'#'>;
  };
}

export interface ProductHero extends Struct.ComponentSchema {
  collectionName: 'components_product_heroes';
  info: {
    description: 'Product detail page hero section with specs, price, and variant selector';
    displayName: 'Product Hero';
    icon: 'crown';
  };
  attributes: {
    brochureFile: Schema.Attribute.Media<'files' | 'images'>;
    eyebrow: Schema.Attribute.String;
    gallery: Schema.Attribute.Media<'images', true>;
    mainImage: Schema.Attribute.Media<'images'>;
    priceNote: Schema.Attribute.String;
    primaryCta: Schema.Attribute.Component<'shared.cta-button', false>;
    secondaryCta: Schema.Attribute.Component<'shared.cta-button', false>;
    startingPrice: Schema.Attribute.String;
    stats: Schema.Attribute.Component<'shared.stat-item', true>;
    tagline: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    variants: Schema.Attribute.Component<'product.variant-option', true>;
  };
}

export interface ProductLoanCalculator extends Struct.ComponentSchema {
  collectionName: 'components_product_loan_calculators';
  info: {
    description: 'Interactive EMI and loan financing calculator section';
    displayName: 'Product Loan Calculator';
    icon: 'priceTag';
  };
  attributes: {
    cta: Schema.Attribute.Component<'shared.cta-button', false>;
    defaultDownPayment: Schema.Attribute.Decimal;
    defaultInterestRate: Schema.Attribute.Decimal &
      Schema.Attribute.DefaultTo<9.5>;
    defaultPrice: Schema.Attribute.Decimal;
    defaultTenureMonths: Schema.Attribute.Integer &
      Schema.Attribute.DefaultTo<48>;
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'FINANCE'>;
    partners: Schema.Attribute.Media<'images', true>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Calculate your loan EMI'>;
  };
}

export interface ProductOtherVehicleItem extends Struct.ComponentSchema {
  collectionName: 'components_product_other_vehicle_items';
  info: {
    description: "One vehicle in the 'Also worth a look' section, linked to a product with an optional dedicated image override";
    displayName: 'Other Vehicle Item';
    icon: 'car';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    slug: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ProductOtherVehicles extends Struct.ComponentSchema {
  collectionName: 'components_product_other_vehicles';
  info: {
    description: 'Recommended alternative vehicles in the fleet';
    displayName: 'Other Vehicles Section';
    icon: 'car';
  };
  attributes: {
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'OTHER VEHICLES'>;
    items: Schema.Attribute.Component<'product.other-vehicle-item', true>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Explore other vehicles in our fleet'>;
  };
}

export interface ProductOverview extends Struct.ComponentSchema {
  collectionName: 'components_product_overviews';
  info: {
    description: 'What this vehicle is good at - 5-card Bento grid';
    displayName: 'Product Overview Section';
    icon: 'layout';
  };
  attributes: {
    cards: Schema.Attribute.Component<'product.overview-card', true>;
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'OVERVIEW'>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'What this vehicle is good at.'>;
  };
}

export interface ProductOverviewCard extends Struct.ComponentSchema {
  collectionName: 'components_product_overview_cards';
  info: {
    description: 'Bento grid card in the product overview section';
    displayName: 'Overview Card';
    icon: 'apps';
  };
  attributes: {
    badge: Schema.Attribute.String;
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    imageAlt: Schema.Attribute.String;
    tags: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ProductSpecCategory extends Struct.ComponentSchema {
  collectionName: 'components_product_spec_categories';
  info: {
    description: 'Tab category of specifications with image and rows';
    displayName: 'Spec Category';
    icon: 'folder';
  };
  attributes: {
    categoryName: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    imageAlt: Schema.Attribute.String;
    rows: Schema.Attribute.Component<'product.spec-row', true>;
  };
}

export interface ProductSpecRow extends Struct.ComponentSchema {
  collectionName: 'components_product_spec_rows';
  info: {
    description: 'Single key-value specification row';
    displayName: 'Spec Row';
    icon: 'bulletList';
  };
  attributes: {
    icon: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ProductSpecs extends Struct.ComponentSchema {
  collectionName: 'components_product_specs';
  info: {
    description: 'Interactive specifications section with category tabs';
    displayName: 'Product Specs Section';
    icon: 'cog';
  };
  attributes: {
    categories: Schema.Attribute.Component<'product.spec-category', true>;
    description: Schema.Attribute.Text;
    downloadCta: Schema.Attribute.Component<'shared.cta-button', false>;
    downloadFile: Schema.Attribute.Media<'files' | 'images'>;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'SPECIFICATIONS'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Technical Specifications'>;
  };
}

export interface ProductVariantDetail extends Struct.ComponentSchema {
  collectionName: 'components_product_variant_details';
  info: {
    description: 'Variant comparison row item with full pricing and specs';
    displayName: 'Variant Detail';
    icon: 'layer';
  };
  attributes: {
    bodyType: Schema.Attribute.String;
    cargoSpace: Schema.Attribute.String;
    fullCharge: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    payload: Schema.Attribute.String;
    price: Schema.Attribute.String & Schema.Attribute.Required;
    priceNumeric: Schema.Attribute.Decimal;
    range: Schema.Attribute.String;
    runningCost: Schema.Attribute.String;
    specRows: Schema.Attribute.Component<'product.spec-row', true>;
  };
}

export interface ProductVariantOption extends Struct.ComponentSchema {
  collectionName: 'components_product_variant_options';
  info: {
    description: 'Product model variant option for selector dropdown';
    displayName: 'Variant Option';
    icon: 'car';
  };
  attributes: {
    fullName: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    overviewCards: Schema.Attribute.Component<'product.overview-card', true>;
    price: Schema.Attribute.String;
    range: Schema.Attribute.String;
    specCategories: Schema.Attribute.Component<'product.spec-category', true>;
    stats: Schema.Attribute.Component<'shared.stat-item', true>;
    tagline: Schema.Attribute.Text;
  };
}

export interface ProductVariantsCompare extends Struct.ComponentSchema {
  collectionName: 'components_product_variants_compares';
  info: {
    description: 'Variant comparison table comparing trim levels and deck types';
    displayName: 'Variants Comparison Section';
    icon: 'dashboard';
  };
  attributes: {
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'VARIANTS'>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Compare variants'>;
    truckImage: Schema.Attribute.Media<'images'>;
    variants: Schema.Attribute.Component<'product.variant-detail', true>;
  };
}

export interface ServiceGuidelines extends Struct.ComponentSchema {
  collectionName: 'components_service_guidelines';
  info: {
    description: "Do's and Don'ts section for the service centers page";
    displayName: 'Guidelines Section';
    icon: 'information';
  };
  attributes: {
    donts: Schema.Attribute.Component<'service.text-item', true>;
    dos: Schema.Attribute.Component<'service.text-item', true>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ServiceNextStep extends Struct.ComponentSchema {
  collectionName: 'components_service_next_steps';
  info: {
    description: 'Maintenance and warranty cards section for the service centers page';
    displayName: 'Next Step Section';
    icon: 'directions';
  };
  attributes: {
    headerSubtitle: Schema.Attribute.Text;
    headerTitle: Schema.Attribute.String;
    maintenanceBody: Schema.Attribute.Text;
    maintenanceBullets: Schema.Attribute.Component<'service.text-item', true>;
    maintenanceCtaLabel: Schema.Attribute.String;
    maintenanceTitle: Schema.Attribute.String & Schema.Attribute.Required;
    warrantyBody: Schema.Attribute.Text;
    warrantyCtaLabel: Schema.Attribute.String;
    warrantyStat1Label: Schema.Attribute.String;
    warrantyStat1Value: Schema.Attribute.String;
    warrantyStat2Label: Schema.Attribute.String;
    warrantyStat2Value: Schema.Attribute.String;
    warrantyTerms: Schema.Attribute.Text;
    warrantyTitle: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ServicePreventiveAdvice extends Struct.ComponentSchema {
  collectionName: 'components_service_preventive_advice';
  info: {
    description: 'Maintenance tips carousel for the service centers page';
    displayName: 'Preventive Advice Section';
    icon: 'heart';
  };
  attributes: {
    eyebrow: Schema.Attribute.String;
    headerLine: Schema.Attribute.String;
    subtitle: Schema.Attribute.Text;
    tips: Schema.Attribute.Component<'service.tip-item', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ServicePrimeBanner extends Struct.ComponentSchema {
  collectionName: 'components_service_prime_banners';
  info: {
    description: 'Euler Prime on-site assistance banner for the service centers page';
    displayName: 'Prime Assistance Section';
    icon: 'car';
  };
  attributes: {
    body: Schema.Attribute.Text;
    ctaHref: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'/#prime-banner'>;
    ctaLabel: Schema.Attribute.String;
    stats: Schema.Attribute.Component<'service.stat-item', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ServiceStatItem extends Struct.ComponentSchema {
  collectionName: 'components_service_stat_items';
  info: {
    description: 'Value + label stat';
    displayName: 'Stat Item';
    icon: 'chartBubble';
  };
  attributes: {
    label: Schema.Attribute.String;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ServiceSupportSection extends Struct.ComponentSchema {
  collectionName: 'components_service_support_sections';
  info: {
    description: 'Single unified customer support card with Euler Care helpline, email, and Euler Prime CTA';
    displayName: 'Support Section';
    icon: 'headphones';
  };
  attributes: {
    body: Schema.Attribute.Text;
    emailAddress: Schema.Attribute.String;
    emailLabel: Schema.Attribute.String;
    eyebrow: Schema.Attribute.String;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    helplineLabel: Schema.Attribute.String;
    helplineNumber: Schema.Attribute.String;
    primeCtaHref: Schema.Attribute.String;
    primeCtaLabel: Schema.Attribute.String;
  };
}

export interface ServiceTextItem extends Struct.ComponentSchema {
  collectionName: 'components_service_text_items';
  info: {
    description: 'Single line of text';
    displayName: 'Text Item';
    icon: 'write';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ServiceTipItem extends Struct.ComponentSchema {
  collectionName: 'components_service_tip_items';
  info: {
    description: 'Maintenance tip card';
    displayName: 'Tip Item';
    icon: 'bulletList';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedCtaButton extends Struct.ComponentSchema {
  collectionName: 'components_shared_cta_buttons';
  info: {
    description: 'Call-to-action button';
    displayName: 'CTA Button';
    icon: 'cursor';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.Required;
    isExternal: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    variant: Schema.Attribute.Enumeration<
      ['primary', 'secondary', 'outline', 'ghost']
    > &
      Schema.Attribute.DefaultTo<'primary'>;
  };
}

export interface SharedFormTab extends Struct.ComponentSchema {
  collectionName: 'components_shared_form_tabs';
  info: {
    description: 'Per-tab form field labels, placeholders, required flags, and CTA';
    displayName: 'Form Tab';
    icon: 'bulletList';
  };
  attributes: {
    cityLabel: Schema.Attribute.String & Schema.Attribute.DefaultTo<'City'>;
    cityPlaceholder: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Mumbai'>;
    cityRequired: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    ctaLabel: Schema.Attribute.String;
    customFieldLabel: Schema.Attribute.String;
    customFieldPlaceholder: Schema.Attribute.String;
    customFieldRequired: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
    nameLabel: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Name'>;
    namePlaceholder: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Full name'>;
    nameRequired: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    phoneLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Mobile number'>;
    phonePlaceholder: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'10 digit'>;
    phoneRequired: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    tabTitle: Schema.Attribute.String;
    vehicleLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Which vehicle'>;
    vehiclePlaceholder: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Not sure, please suggest one'>;
    vehicleRequired: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
  };
}

export interface SharedPartnerLogo extends Struct.ComponentSchema {
  collectionName: 'components_shared_partner_logos';
  info: {
    description: 'Partner or investor logo item';
    displayName: 'Partner Logo';
    icon: 'picture';
  };
  attributes: {
    logo: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedPartnersSection extends Struct.ComponentSchema {
  collectionName: 'components_shared_partners_sections';
  info: {
    description: 'Partners and investors logo carousel section';
    displayName: 'Partners and Investors Section';
    icon: 'briefcase';
  };
  attributes: {
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Partners and investors'>;
    logos: Schema.Attribute.Media<'images', true>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Trusted network partners'>;
  };
}

export interface SharedSavingsCalculator extends Struct.ComponentSchema {
  collectionName: 'components_shared_savings_calculators';
  info: {
    description: 'Interactive operational cost and savings comparison calculator';
    displayName: 'Savings Calculator';
    icon: 'calculator';
  };
  attributes: {
    chartImage: Schema.Attribute.Media<'images'>;
    chartImageAlt: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Bar chart comparing monthly profit with petrol, diesel, CNG and Euler EV'>;
    defaultDailyKm: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<80>;
    defaultYears: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<3>;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Savings calculator'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Calculate your savings'>;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: 'Page SEO metadata';
    displayName: 'SEO';
    icon: 'search';
  };
  attributes: {
    keywords: Schema.Attribute.String;
    metaDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    metaTitle: Schema.Attribute.String & Schema.Attribute.Required;
    preventIndexing: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    shareImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedStatItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_stat_items';
  info: {
    description: 'Metric or statistic counter';
    displayName: 'Stat Item';
    icon: 'chartBubble';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    unit: Schema.Attribute.String;
    unitMobile: Schema.Attribute.String;
    value: Schema.Attribute.String & Schema.Attribute.Required;
    valueMobile: Schema.Attribute.String;
  };
}

export interface TechnologyChargingRule extends Struct.ComponentSchema {
  collectionName: 'components_technology_charging_rules';
  info: {
    description: "Single Do or Don't item for charging guide";
    displayName: 'Charging Guideline Item';
    icon: 'check';
  };
  attributes: {
    text: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface TechnologyChargingSection extends Struct.ComponentSchema {
  collectionName: 'components_technology_charging_sections';
  info: {
    description: "Charging guidance with Home/Public toggle, action tiles, Do's and Don'ts";
    displayName: 'Charging Section';
    icon: 'bolt';
  };
  attributes: {
    actionTiles: Schema.Attribute.Component<'technology.charging-tile', true>;
    dontsTitle: Schema.Attribute.String & Schema.Attribute.DefaultTo<"Don'ts">;
    dosTitle: Schema.Attribute.String & Schema.Attribute.DefaultTo<"Do's">;
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Charging'>;
    home: Schema.Attribute.Component<'technology.charging-tab', false>;
    public: Schema.Attribute.Component<'technology.charging-tab', false>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Where Will I Charge?'>;
  };
}

export interface TechnologyChargingTab extends Struct.ComponentSchema {
  collectionName: 'components_technology_charging_tabs';
  info: {
    description: "Grouped charging tab settings (label, image, Do's and Don'ts)";
    displayName: 'Charging Tab';
    icon: 'bulletList';
  };
  attributes: {
    donts: Schema.Attribute.Component<'technology.charging-rule', true>;
    dos: Schema.Attribute.Component<'technology.charging-rule', true>;
    image: Schema.Attribute.Media<'images'>;
    label: Schema.Attribute.String;
  };
}

export interface TechnologyChargingTile extends Struct.ComponentSchema {
  collectionName: 'components_technology_charging_tiles';
  info: {
    description: 'Quick action link tile in Charging showcase card';
    displayName: 'Charging Action Tile';
    icon: 'cursor';
  };
  attributes: {
    href: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'/products'>;
    iconType: Schema.Attribute.Enumeration<['app', 'station']> &
      Schema.Attribute.DefaultTo<'app'>;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface TechnologyFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_technology_faq_items';
  info: {
    description: 'Technology question and answer item';
    displayName: 'FAQ Item';
    icon: 'question';
  };
  attributes: {
    answer: Schema.Attribute.Text & Schema.Attribute.Required;
    category: Schema.Attribute.String & Schema.Attribute.DefaultTo<'General'>;
    question: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface TechnologyFaqSection extends Struct.ComponentSchema {
  collectionName: 'components_technology_faq_sections';
  info: {
    description: 'Categorized technology FAQ accordion section';
    displayName: 'FAQ Section';
    icon: 'question';
  };
  attributes: {
    allCategoryLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'All'>;
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'FAQ'>;
    faqs: Schema.Attribute.Relation<'oneToMany', 'api::faq.faq'>;
    image: Schema.Attribute.Media<'images'>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Frequently asked questions'>;
  };
}

export interface TechnologyHero extends Struct.ComponentSchema {
  collectionName: 'components_technology_heroes';
  info: {
    description: 'Technology page hero, uptime banner, and philosophy cards';
    displayName: 'Technology Hero';
    icon: 'rocket';
  };
  attributes: {
    cta: Schema.Attribute.Component<'shared.cta-button', false>;
    desktopImage: Schema.Attribute.Media<'images'>;
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Technology'>;
    mobileImage: Schema.Attribute.Media<'images'>;
    philosophyCards: Schema.Attribute.Component<
      'technology.philosophy-card',
      true
    >;
    philosophyDescription: Schema.Attribute.Text;
    philosophyEyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Philosophy'>;
    philosophyTitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Technology That Helps You Earn More'>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.Text & Schema.Attribute.Required;
    uptimeDescription: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Fleet uptime last year, across 15,000 vehicles'>;
    uptimeUnit: Schema.Attribute.String & Schema.Attribute.DefaultTo<'%'>;
    uptimeValue: Schema.Attribute.String & Schema.Attribute.DefaultTo<'96.4'>;
  };
}

export interface TechnologyIndianRoads extends Struct.ComponentSchema {
  collectionName: 'components_technology_indian_roads';
  info: {
    description: 'Engineering for Indian road conditions';
    displayName: 'Indian Roads Section';
    icon: 'earth';
  };
  attributes: {
    cards: Schema.Attribute.Component<'technology.road-condition-card', true>;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Built for here'>;
    problemLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'The problem'>;
    solutionLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'What Euler does'>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Built for Indian roads.'>;
  };
}

export interface TechnologyKnowVehicle extends Struct.ComponentSchema {
  collectionName: 'components_technology_know_vehicles';
  info: {
    description: 'Interactive diagram and technical breakdown of key vehicle parts';
    displayName: 'Know Vehicle Section';
    icon: 'cog';
  };
  attributes: {
    businessMeaningLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'WHAT IT MEANS FOR YOUR BUSINESS'>;
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'The parts'>;
    parts: Schema.Attribute.Component<'technology.vehicle-part', true>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Know Your Vehicle Better'>;
    vehicleImage: Schema.Attribute.Media<'images'>;
    whatIsItLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'WHAT IS IT'>;
    whyMatterLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'WHY DOES IT MATTER'>;
  };
}

export interface TechnologyLoadCard extends Struct.ComponentSchema {
  collectionName: 'components_technology_load_cards';
  info: {
    description: 'Engineering test card inside Load section';
    displayName: 'Load Card';
    icon: 'layers';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Load'>;
    image: Schema.Attribute.Media<'images'>;
    statLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'payload, rated'>;
    statUnit: Schema.Attribute.String & Schema.Attribute.DefaultTo<'kg'>;
    statValue: Schema.Attribute.String & Schema.Attribute.DefaultTo<'1,500'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface TechnologyLoadSection extends Struct.ComponentSchema {
  collectionName: 'components_technology_load_sections';
  info: {
    description: 'Rated with weight payload section';
    displayName: 'Load Section';
    icon: 'layer';
  };
  attributes: {
    cards: Schema.Attribute.Component<'technology.load-card', true>;
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Load'>;
    subtitle: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Every range and performance number we publish is measured with rated payload on board \u2014 not on an empty flat track.'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Rated with weight on it.'>;
  };
}

export interface TechnologyManufacturing extends Struct.ComponentSchema {
  collectionName: 'components_technology_manufacturings';
  info: {
    description: 'In-house manufacturing facility section';
    displayName: 'Manufacturing Section';
    icon: 'store';
  };
  attributes: {
    description: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Manufacturing'>;
    mainImage: Schema.Attribute.Media<'images'>;
    mobileImage: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Where Every Vehicle Begins'>;
    videoBadgeLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Factory film'>;
    videoBadgeTag: Schema.Attribute.String;
    videoUrl: Schema.Attribute.String;
  };
}

export interface TechnologyPhilosophyCard extends Struct.ComponentSchema {
  collectionName: 'components_technology_philosophy_cards';
  info: {
    description: 'Engineering philosophy card inside Technology Hero';
    displayName: 'Philosophy Card';
    icon: 'bulletList';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface TechnologyProofSection extends Struct.ComponentSchema {
  collectionName: 'components_technology_proof_sections';
  info: {
    description: 'Proof statistics demonstrating commercial EV uptime and scale';
    displayName: 'Proof Section';
    icon: 'check';
  };
  attributes: {
    eyebrow: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Proof'>;
    stats: Schema.Attribute.Component<'shared.stat-item', true>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Why businesses trust Euler.'>;
  };
}

export interface TechnologyRoadConditionCard extends Struct.ComponentSchema {
  collectionName: 'components_technology_road_condition_cards';
  info: {
    description: 'Specific road challenge and Euler solution';
    displayName: 'Road Condition Card';
    icon: 'globe';
  };
  attributes: {
    condition: Schema.Attribute.String & Schema.Attribute.Required;
    icon: Schema.Attribute.Media<'images'>;
    problem: Schema.Attribute.Text & Schema.Attribute.Required;
    solution: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface TechnologyShepherdFeature extends Struct.ComponentSchema {
  collectionName: 'components_technology_shepherd_features';
  info: {
    description: 'Individual telemetry/fleet management feature card in Shepherd section';
    displayName: 'Shepherd Feature';
    icon: 'apps';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface TechnologyShepherdSection extends Struct.ComponentSchema {
  collectionName: 'components_technology_shepherd_sections';
  info: {
    description: 'Shepherd IoT fleet management dashboard showcase';
    displayName: 'Shepherd Section';
    icon: 'mobile';
  };
  attributes: {
    appImage: Schema.Attribute.Media<'images'>;
    cta: Schema.Attribute.Component<'shared.cta-button', false>;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Shepherd app'>;
    features: Schema.Attribute.Component<'technology.shepherd-feature', true>;
    secondaryCta: Schema.Attribute.Component<'shared.cta-button', false>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Manage Everything in One Place'>;
  };
}

export interface TechnologyVehiclePart extends Struct.ComponentSchema {
  collectionName: 'components_technology_vehicle_parts';
  info: {
    description: 'Component part technical deep-dive';
    displayName: 'Vehicle Part';
    icon: 'cog';
  };
  attributes: {
    businessMeaning: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.Media<'images'>;
    partName: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    whatIsIt: Schema.Attribute.Text & Schema.Attribute.Required;
    whyDoesItMatter: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'about.belief-card': AboutBeliefCard;
      'about.belief-section': AboutBeliefSection;
      'about.esg-card': AboutEsgCard;
      'about.esg-section': AboutEsgSection;
      'about.esg-tab': AboutEsgTab;
      'about.euler-card': AboutEulerCard;
      'about.euler-section': AboutEulerSection;
      'about.factory-section': AboutFactorySection;
      'about.hero': AboutHero;
      'about.hiring-section': AboutHiringSection;
      'about.leadership-section': AboutLeadershipSection;
      'about.recognition-section': AboutRecognitionSection;
      'about.reports-section': AboutReportsSection;
      'about.timeline-section': AboutTimelineSection;
      'careers.benefit-item': CareersBenefitItem;
      'careers.benefits-section': CareersBenefitsSection;
      'careers.cta-button': CareersCtaButton;
      'careers.gallery-section': CareersGallerySection;
      'careers.hero': CareersHero;
      'careers.positions-section': CareersPositionsSection;
      'careers.support-item': CareersSupportItem;
      'careers.support-section': CareersSupportSection;
      'careers.testimonial-item': CareersTestimonialItem;
      'careers.testimonials-section': CareersTestimonialsSection;
      'chrome.footer-column': ChromeFooterColumn;
      'chrome.footer-link': ChromeFooterLink;
      'chrome.menu-item': ChromeMenuItem;
      'chrome.nav-link': ChromeNavLink;
      'chrome.social-link': ChromeSocialLink;
      'chrome.vehicle-card': ChromeVehicleCard;
      'dealer.charging-contact-section': DealerChargingContactSection;
      'dealer.charging-faq-section': DealerChargingFaqSection;
      'dealer.charging-form': DealerChargingForm;
      'dealer.contact-card': DealerContactCard;
      'dealer.contact-section': DealerContactSection;
      'dealer.faq-section': DealerFaqSection;
      'dealer.hero': DealerHero;
      'dealer.page-hero': DealerPageHero;
      'faq.category': FaqCategory;
      'faq.faqs-section': FaqFaqsSection;
      'faq.hero': FaqHero;
      'faq.item': FaqItem;
      'faq.quick-help-card': FaqQuickHelpCard;
      'faq.quick-help-section': FaqQuickHelpSection;
      'home.compare-point': HomeComparePoint;
      'home.compare-section': HomeCompareSection;
      'home.contact-form': HomeContactForm;
      'home.contact-section': HomeContactSection;
      'home.enterprise-dealer': HomeEnterpriseDealer;
      'home.hero': HomeHero;
      'home.hero-slide': HomeHeroSlide;
      'home.insights-section': HomeInsightsSection;
      'home.prime-banner': HomePrimeBanner;
      'home.product-showcase': HomeProductShowcase;
      'home.promo-card': HomePromoCard;
      'home.reviews-section': HomeReviewsSection;
      'home.social-post': HomeSocialPost;
      'home.social-wall': HomeSocialWall;
      'home.stats-banner': HomeStatsBanner;
      'home.technology': HomeTechnology;
      'home.technology-card': HomeTechnologyCard;
      'insights.article': InsightsArticle;
      'insights.category': InsightsCategory;
      'insights.featured-section': InsightsFeaturedSection;
      'insights.hero': InsightsHero;
      'insights.listing-section': InsightsListingSection;
      'legal.callout': LegalCallout;
      'legal.hero': LegalHero;
      'legal.intro': LegalIntro;
      'legal.list-item': LegalListItem;
      'legal.section-item': LegalSectionItem;
      'neo-about.belief-section': NeoAboutBeliefSection;
      'neo-about.drives-card': NeoAboutDrivesCard;
      'neo-about.drives-section': NeoAboutDrivesSection;
      'neo-about.esg-section': NeoAboutEsgSection;
      'neo-about.hero': NeoAboutHero;
      'neo-about.journey-section': NeoAboutJourneySection;
      'neo-about.life-section': NeoAboutLifeSection;
      'neo-about.numbers-section': NeoAboutNumbersSection;
      'neo-about.partners-section': NeoAboutPartnersSection;
      'neo-about.people-section': NeoAboutPeopleSection;
      'neo-about.reports-section': NeoAboutReportsSection;
      'neo-tech.built-by-euler': NeoTechBuiltByEuler;
      'neo-tech.charging-card': NeoTechChargingCard;
      'neo-tech.charging-network': NeoTechChargingNetwork;
      'neo-tech.charging-section': NeoTechChargingSection;
      'neo-tech.hero': NeoTechHero;
      'neo-tech.inside-neo-section': NeoTechInsideNeoSection;
      'neo-tech.shepherd-card': NeoTechShepherdCard;
      'neo-tech.shepherd-section': NeoTechShepherdSection;
      'neo-tech.subsystem': NeoTechSubsystem;
      'neo-tech.tested-proven-section': NeoTechTestedProvenSection;
      'neo-tech.testing-item': NeoTechTestingItem;
      'neo-tech.why-matters-card': NeoTechWhyMattersCard;
      'neo-tech.why-matters-section': NeoTechWhyMattersSection;
      'neo.about-section': NeoAboutSection;
      'neo.contact-section': NeoContactSection;
      'neo.enterprise-card': NeoEnterpriseCard;
      'neo.enterprise-section': NeoEnterpriseSection;
      'neo.hero': NeoHero;
      'neo.how-it-works-section': NeoHowItWorksSection;
      'neo.insights-section': NeoInsightsSection;
      'neo.prime-banner': NeoPrimeBanner;
      'neo.road-stories-section': NeoRoadStoriesSection;
      'neo.road-story': NeoRoadStory;
      'neo.step-card': NeoStepCard;
      'neo.technology-card': NeoTechnologyCard;
      'neo.technology-section': NeoTechnologySection;
      'press.article': PressArticle;
      'press.category': PressCategory;
      'press.contact-section': PressContactSection;
      'press.coverage-section': PressCoverageSection;
      'press.featured-section': PressFeaturedSection;
      'press.hero': PressHero;
      'press.media-kit-item': PressMediaKitItem;
      'press.media-kit-section': PressMediaKitSection;
      'press.story': PressStory;
      'product.hero': ProductHero;
      'product.loan-calculator': ProductLoanCalculator;
      'product.other-vehicle-item': ProductOtherVehicleItem;
      'product.other-vehicles': ProductOtherVehicles;
      'product.overview': ProductOverview;
      'product.overview-card': ProductOverviewCard;
      'product.spec-category': ProductSpecCategory;
      'product.spec-row': ProductSpecRow;
      'product.specs': ProductSpecs;
      'product.variant-detail': ProductVariantDetail;
      'product.variant-option': ProductVariantOption;
      'product.variants-compare': ProductVariantsCompare;
      'service.guidelines': ServiceGuidelines;
      'service.next-step': ServiceNextStep;
      'service.preventive-advice': ServicePreventiveAdvice;
      'service.prime-banner': ServicePrimeBanner;
      'service.stat-item': ServiceStatItem;
      'service.support-section': ServiceSupportSection;
      'service.text-item': ServiceTextItem;
      'service.tip-item': ServiceTipItem;
      'shared.cta-button': SharedCtaButton;
      'shared.form-tab': SharedFormTab;
      'shared.partner-logo': SharedPartnerLogo;
      'shared.partners-section': SharedPartnersSection;
      'shared.savings-calculator': SharedSavingsCalculator;
      'shared.seo': SharedSeo;
      'shared.stat-item': SharedStatItem;
      'technology.charging-rule': TechnologyChargingRule;
      'technology.charging-section': TechnologyChargingSection;
      'technology.charging-tab': TechnologyChargingTab;
      'technology.charging-tile': TechnologyChargingTile;
      'technology.faq-item': TechnologyFaqItem;
      'technology.faq-section': TechnologyFaqSection;
      'technology.hero': TechnologyHero;
      'technology.indian-roads': TechnologyIndianRoads;
      'technology.know-vehicle': TechnologyKnowVehicle;
      'technology.load-card': TechnologyLoadCard;
      'technology.load-section': TechnologyLoadSection;
      'technology.manufacturing': TechnologyManufacturing;
      'technology.philosophy-card': TechnologyPhilosophyCard;
      'technology.proof-section': TechnologyProofSection;
      'technology.road-condition-card': TechnologyRoadConditionCard;
      'technology.shepherd-feature': TechnologyShepherdFeature;
      'technology.shepherd-section': TechnologyShepherdSection;
      'technology.vehicle-part': TechnologyVehiclePart;
    }
  }
}
