export const site = {
  name: "RS2000 Tax Consultants",
  legalName: "RS2000 Tax Consultants Inc.",
  tagline: "Ontario's Remote Trucking, Business and Farming Tax Consultants",
  valueProp:
    "Offering on-location service providing you comfort, convenience and confidentiality!",
  description:
    "RS2000 Tax Consultants provides in-home/office service by taking a new & fresh approach to your Tax Planning and Tax Preparation needs.",
  since: 1994,
  serviceArea: "Windsor to Ottawa",
  serviceAreaDetail:
    "Servicing Windsor to Ottawa since 1994! We service a large portion of Southern Ontario, with a network of Professionals in select regions across Ontario.",
  truckersPerYear: "over 6000",
  phone: "(519) 474-7776",
  tollFree: "1-800-304-3986",
  fax: "(519) 474-3004",
  email: "sales@rs2000tax.com",
  address: {
    line1: "22499 Jefferies Road",
    line2: "Komoka, ON N0L 1R0",
    label: "Ontario Head Office",
  },
  /** Not listed on the source site */
  hoursPlaceholder: "[ADD BUSINESS HOURS]",
  social: {
    facebook: "https://www.facebook.com/rs2000tax/",
    twitter: "https://twitter.com/TaxRs2000",
    linkedin: "https://ca.linkedin.com/company/rs2000-tax-consultants-inc.",
  },
  craFilingDatesUrl:
    "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/corporations/corporation-payments/when-file-pay-your-corporation-income-tax.html",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/trucking-solutions", label: "Trucking" },
  { href: "/business-solutions", label: "Business" },
  { href: "/farming-solutions", label: "Farming" },
  { href: "/industry-links", label: "Industry Links" },
  { href: "/rs2000-tax-blog", label: "Blog" },
  { href: "/contact-us", label: "Contact" },
] as const;

export const services = [
  {
    id: "tax-preparation",
    title: "Tax Preparation",
    summary: "Expert preparation using all available credits and tax rules that work in your favour.",
    items: ["HST", "Audits", "CRA Reassessments"],
  },
  {
    id: "tax-planning",
    title: "Tax Planning",
    summary:
      "Careful planning for corporations, sole proprietorships, and partnerships to maximize long-term profits.",
    items: ["Corporations", "Sole Proprietorship", "Partnerships"],
  },
  {
    id: "accounting",
    title: "Full-Service Accounting",
    summary:
      "On-location or in-home full-service accounting, income statements, and corporate tax preparation.",
    items: ["Income Statements", "Tax Consulting", "Corporate Tax Preparation"],
  },
  {
    id: "personal-insurance",
    title: "Personal Insurance",
    summary: "Support for personal insurance needs alongside your tax consulting relationship.",
    items: ["Home", "Life", "Auto", "Truck"],
  },
  {
    id: "hst-credits",
    title: "HST Credits",
    summary:
      "Expert consultation with HST credits for trucking, business, and agricultural clients.",
    items: ["HST Consultation", "Credits Review"],
  },
  {
    id: "partnership-incorporation",
    title: "Partnership & Incorporation Tax",
    summary:
      "Partnership arrangements, incorporation advice & planning, and capital gains planning for businesses.",
    items: ["Partnership Arrangements", "Incorporation Advice", "Capital Gains Planning"],
  },
  {
    id: "on-location",
    title: "In-Home / On-Location Tax Services",
    summary:
      "Tax preparation and consulting by appointment in your home or place of business for comfort, convenience, and confidentiality.",
    items: ["In-Home Appointments", "On-Location Service", "Toll-Free Support"],
  },
  {
    id: "past-returns",
    title: "Review of Past Returns",
    summary:
      "We look back at previous returns for all overlooked tax credits and help clients who are behind in filing get caught up.",
    items: ["Overlooked Credits", "Tax Arrears", "Catch-Up Filing"],
  },
] as const;

export const industries = [
  {
    id: "trucking",
    href: "/trucking-solutions",
    title: "Trucking Tax Solutions",
    short:
      "RS2000 Tax Consultants understand Owner/Operators needs through special consideration when it comes to preparing their taxes.",
    image: "/images/industries/trucking-hero.webp",
    imageAlt: "Female trucker — Trucking Tax Solutions",
  },
  {
    id: "business",
    href: "/business-solutions",
    title: "Business Tax Solutions",
    short: "RS2000 Tax Consultants help Ontario Businesses save time & money!",
    image: "/images/industries/small-business.webp",
    imageAlt: "Small business owner — Business Tax Solutions",
  },
  {
    id: "farming",
    href: "/farming-solutions",
    title: "Farming Tax Solutions",
    short:
      "RS2000 Tax Consultants help Ontario Farmers protect their assets while saving Tax Dollars!",
    image: "/images/industries/farmers-field.webp",
    imageAlt: "Farmers in field — Farming Tax Solutions",
  },
] as const;

export const homeCopy = {
  welcomeHeading: "Welcome to RS2000 Tax Consultants",
  welcomeBody: [
    "RS2000 Tax provides In-Home/On-Location Service by taking a new & fresh approach to your Tax Planning and Tax Preparation needs. With a network of Professionals in select regions across Ontario from Windsor to Ottawa, we are ready to help save you time & money.",
    "To learn more about RS2000 visit About Us or Contact Us to request additional information for your Tax Planning or Preparation Needs!",
    "RS2000 Tax provides not only Tax Planning and Preparation services but we also offer On-Location or In-Home full-service accounting. Whether it's to review your Past Returns, provide Expert Consultation with HST Credits, Partnerships, Incorporations or just support our clients to organize their business to MAXIMIZE THEIR LONG TERM PROFITS!",
  ],
  helpHeading: "At RS2000, we are here to help!",
  aboutBlurb:
    "RS2000 Tax Consultants Inc. has been serving most of Ontario, from Windsor to Ottawa since 1994. Our Company was founded on the premise that we are here to serve our clients better than anyone else by coming directly to you. Our dedicated Consultants and Administration has been our pride and driving force in our growth. We have a distributed network of Tax Professionals in select regions throughout the province of Ontario, ready to help you with your Tax needs.",
  truckingBlurb:
    "Specializing in the Trucking Tax Industry: With over 6000 truckers each year we know what it takes to get the job done! Trucking Owner/Operators require special consideration when preparing their taxes, we make it our job to ensure all available Tax Credits and Tax Rules are reviewed when preparing your Taxes. Careful Tax Planning, Convenient Tax Preparation in your home or on-location and providing you with a qualified Tax Industry liaison, RS2000 is here for you!",
  businessBlurb:
    "Specializing in Business Tax Industry: Business Tax Planning & Preparation is important to your overall business success. At RS2000 we represent our clients in all Business Tax matters. Tax Audits, Reassessments, Partnership Arrangements, Incorporation Advice and HST credits, RS2000 is here for you. We save you time and money by coming to your home or office. We make it our responsibility to be your Tax Liaison dealing with government officials and answering any of your Tax questions or concerns.",
  farmingBlurb:
    "Specializing in Farming/Agricultural Tax Industry: Our agricultural clients require special consideration with HST credits, Partnerships, Income Splitting, Business Organization Opportunities, Tax Savings & Tax Planning. RS2000 also specializes in farm safety net programs such as Agri-Invest & Agri-Stability. We are here to represent you and understand your long hours and busy schedules. Consulting is done by appointment in your home or place of business providing you comfort, convenience and peace of mind.",
  didYouKnow:
    'Businesses have different Filing and Payment Deadlines? Click the link below for a quick reference, to see if they apply to you!',
  hireHeading: "Hire Our Services",
  hireBody:
    "We offer various tax services to meet your needs, for more information please submit the form below or call 1-800-304-3986 or email sales@rs2000tax.com",
} as const;

export const aboutCopy = {
  heading: "About Us",
  body: [
    "Founded by Stan Wlodarek & Ron Steeper, RS2000 Tax Consultants Inc. has been serving most of Ontario since 1994. Our Company was founded on the idea that we can serve the Business Client better than anyone else. Dedication by our Consultants and Administration has been the driving force in our growth. We have a distributed network of Tax Professionals in select regions of the province, ready to help you with your Business Tax needs.",
    "RS2000 provides an On-Location service. We serve Businesses by appointment, in your home or place of business for your comfort, convenience, and confidentiality. We service a large portion of Southern Ontario, so visit our Contact Us page to request additional information on your Tax Preparation or Tax Planning needs!",
    "Don't wait...Call today and let RS2000 Tax Consultants help save you time & money by calling 1-800-304-3986 or via email at sales@rs2000tax.com.",
  ],
} as const;

export const team = [
  { name: "Stan Wlodarek", role: "Owner", image: "/images/team/stan-wlodarek.webp" },
  { name: "Ron Steeper", role: "Owner", image: "/images/team/ron-steeper.webp" },
  { name: "John S.", role: "Consultant Manager", image: "/images/team/john-s-manager.webp" },
  { name: "Kim S.", role: "Controller", image: "/images/team/kim-s.webp" },
  { name: "Brent A.", role: "Office Manager", image: "/images/team/brent-a.webp" },
  { name: "Tanya S.", role: "Sales Manager", image: "/images/team/tanya-s.webp" },
  { name: "Patrick H.", role: "Tax Consultant", image: "/images/team/patrick-h.webp" },
  { name: "Paul C.", role: "Tax Consultant", image: "/images/team/paul-c.webp" },
  { name: "Grant H.", role: "Tax Consultant", image: "/images/team/grant-h.webp" },
  { name: "Andrew T.", role: "Tax Consultant", image: "/images/team/andrew-t.webp" },
  { name: "George K.", role: "Tax Consultant", image: "/images/team/george-k.webp" },
  { name: "Len C.", role: "Tax Consultant", image: "/images/team/len-c.webp" },
  { name: "Jeremy S.", role: "Tax Consultant", image: "/images/team/jeremy-s.webp" },
  { name: "Rick F.", role: "Tax Consultant", image: "/images/team/rick-f.webp" },
  { name: "Darryl S.", role: "Tax Consultant", image: "/images/team/darryl-s.webp" },
  { name: "Doug K.", role: "Tax Consultant", image: "/images/team/doug-k.webp" },
  { name: "Jason K.", role: "Tax Consultant", image: "/images/team/jason-k.webp" },
  { name: "J.D. A.", role: "Tax Consultant", image: "/images/team/jd-a.webp" },
  { name: "Brian S.", role: "Tax Consultant", image: "/images/team/brian-s.webp" },
  { name: "Bill K.", role: "Tax Consultant", image: "/images/team/bill-k.webp" },
  { name: "Kash M.", role: "Tax Consultant", image: "/images/team/kash-m.webp" },
  { name: "Kuldip S.", role: "Tax Consultant", image: "/images/team/kuldip-s.webp" },
  { name: "Matthew S.", role: "Tax Consultant", image: "/images/team/matthew-s.webp" },
  { name: "Taylor H.", role: "Tax Consultant", image: "/images/team/taylor-h.webp" },
  { name: "John S.", role: "Sales", image: "/images/team/john-s-sales.webp" },
  { name: "Tim G.", role: "Sales", image: "/images/team/tim-g.webp" },
  { name: "Ryan W.", role: "Sales", image: "/images/team/ryan-w.webp" },
  { name: "Sarah P.", role: "Receptionist", image: "/images/team/sarah-p.webp" },
  { name: "Jen T.", role: "Office", image: "/images/team/jen-t.webp" },
  { name: "Joanne W.", role: "Office", image: "/images/team/joanne-w.webp" },
  { name: "Lindsay V.", role: "Office", image: "/images/team/lindsay-v.webp" },
  { name: "Mei W.", role: "Office", image: "/images/team/mei-w.webp" },
  { name: "Claudia H.", role: "Office", image: "/images/team/claudia-h.webp" },
] as const;

export const truckingCopy = {
  heading: "Trucking Tax Solutions",
  eyebrow: "Specialized Tax Solutions",
  lead: "Don't wait until tax season!",
  body: [
    "Whatever your situation our consultant will expertly prepare your Taxes for you. Your Taxes will be completed using all the available Credits or Tax Rules that will work in your favour.",
    "We look back at previous returns for all overlooked tax credits. Are you behind in filing? We can easily help you get caught up. Give us a call. You can be assured that you will benefit from MAXIMUM TAX SAVINGS by experts who help thousands of Truckers every year!",
  ],
  driverHeading: "How we help truck drivers",
  driverCredits: ["meals", "showers", "cell phone", "and more"],
  ownerHeading: "How we help truck Owner/Operators",
  ownerBody: [
    "Owner/Operators require special consideration when it comes to preparing their Taxes. Truckers are business owners that require additional & careful Tax Planning with Tax Professionals that really understand their needs.",
    "Tax Preparation and Consulting is done by appointment, in your home or place of business, for your comfort, convenience, and confidentiality. All records and documents are available, so you'll save time and money!",
  ],
  ownerCredits: [
    "meals",
    "showers",
    "cell phone",
    "service vehicle",
    "wages/salaries",
    "CCA",
    "and more",
  ],
  features: [
    { title: "Tax Planning", body: "Careful planning tailored to trucking Owner/Operators and company drivers." },
    { title: "Tax Preparation", body: "Expert preparation using all available credits and tax rules in your favour." },
    { title: "Review Past Tax Returns", body: "We look back at previous returns for all overlooked Tax Credits." },
    { title: "Tax Arrears", body: "Behind in filing? We can help you get caught up." },
    { title: "Toll-Free Tax Support", body: "Our toll-free Canada & US wide telephone system provides tax answers when you need them at no additional cost." },
    { title: "Protection", body: "Representation and liaison support for your trucking tax matters." },
  ],
  cta: "Call 1-800-304-3986 or email us to plan for this year's tax savings!",
} as const;

export const businessCopy = {
  heading: "Business Tax Solutions",
  eyebrow: "Specialized Tax Solutions",
  lead: "Minimize your Taxes payable, maximize your Tax Credits!",
  body: [
    "Whatever your situation our Consultant will expertly prepare your Taxes for you. Your Taxes will be completed using all the available Credits or Tax Rules that will work in your favour.",
    "We look back at previous returns for all overlooked Tax Credits. We assist our clients with HST Credits, Partnership Arrangements, and Incorporation Advice & Planning. We also do Capital Gains Planning for businesses.",
    "Tax Preparation and Consulting is done by appointment, in your home or place of business, for your comfort, convenience, and confidentiality. All records and documents are available, so you'll save time and money!",
    "Our toll-free telephone system provides tax answers when you need them at no additional cost.",
    "We represent our clients in all Business Tax matters, including Audits, Assessments and Reassessments from CRA or HST. It's our responsibility to deal with government officials.",
  ],
  howHeading: "How we help small business",
  features: [
    { title: "Save Tax Dollars", body: "Minimize taxes payable and maximize available tax credits." },
    { title: "Review Past Tax Returns", body: "We look back at previous returns for all overlooked Tax Credits." },
    { title: "Consultation", body: "Expert consultation for your business tax questions year-round." },
    { title: "Business Tax Planning", body: "Planning for partnerships, incorporations, HST credits, and capital gains." },
    { title: "On-Location Service", body: "Appointments in your home or place of business for comfort, convenience, and confidentiality." },
    { title: "Toll-Free Support", body: "Tax answers when you need them at no additional cost." },
    { title: "Protection", body: "Representation in audits, assessments, and reassessments from CRA or HST." },
  ],
  cta: "Call 1-800-304-3986 or email us to plan for this year's tax savings!",
} as const;

export const farmingCopy = {
  heading: "Farming Tax Solutions",
  eyebrow: "Specialized Tax Solutions",
  lead: "Minimize your Taxes Payable, maximize your Tax Credits!",
  body: [
    "We assist our Agricultural clients with HST Credits, Partnership Arrangements, and Incorporation Advice & Planning. We also specialize in farm safety net programs such as Agri-invest & Agri-stability.",
  ],
  howHeading: "How we help farmers",
  howBody: [
    "We advise Ontario farmers on Income Splitting & Tax Savings, Business Organization opportunities. We also make Preliminary Tax calls to ensure your wishes are met! Peace of Mind for Farmers!",
    "We look back at previous returns for all overlooked Tax Credits.",
    "Tax Preparation and Consulting is done by appointment, in your home or place of business, for your comfort, convenience, and confidentiality. All records and documents are available, so you'll save time and money!",
    "Our toll-free telephone system provides tax answers when you need them at no additional cost.",
    "We represent our clients in all Agriculture Tax matters, including Audits, Assessments and Reassessments from CRA or HST. It's our responsibility to deal with government officials.",
  ],
  features: [
    { title: "Save Tax Dollars", body: "Minimize taxes payable and maximize available tax credits." },
    { title: "Consultation", body: "Advice on income splitting, tax savings, and business organization opportunities." },
    { title: "Review Past Tax Returns", body: "We look back at previous returns for all overlooked Tax Credits." },
    { title: "Tax Planning", body: "Including Agri-Invest & Agri-Stability farm safety net programs." },
    { title: "On-Location Service", body: "Appointments in your home or place of business." },
    { title: "Toll-Free Support", body: "Tax answers when you need them at no additional cost." },
    { title: "Protection", body: "Representation in agriculture tax matters with CRA or HST." },
  ],
  cta: "Call 1-800-304-3986 or email us to plan for this year's tax savings!",
} as const;

export const contactCopy = {
  heading: "Contact Us",
  intro:
    "RS2000 provides a home/office service. Our Tax Consultants will come to your home or office for your Tax Planning and Tax Preparation needs. We service a large portion of Ontario, from Windsor to Ottawa. Don't wait...Call RS2000 today to book an appointment with a Consultant near you at 1-800-304-3986 or email us here.",
  formHeading: "Write a Message",
  formNote: "If you have any questions, please do not hesitate to send us a message. We aim to reply within 24 hours.",
  careersHeading: "RS2000 Careers",
  careersBody:
    "RS2000 Tax Consultants is seeking salespeople in select areas of Ontario. If you are self-motivated, own a car, enjoy making good money for hard work, send your resume below or call at 1-800-304-3986.",
  hireFields: [
    "Full Name",
    "City of Residence",
    "Phone",
    "Email",
    "Type of Business (Trucking, Business, Farming)",
    "Where Did You Hear About Us (Referral, Google, Social Media, Other)",
    "Details",
  ],
  contactFields: [
    "Name",
    "Subject",
    "Today's Date",
    "Phone",
    "Email",
    "City of Residence",
    "Type of Industry (Trucking, Business, Farming)",
    "Where Did You Hear About Us (Facebook, Twitter, Google, Referral, Other)",
    "Message",
  ],
} as const;

export const testimonials = [
  {
    name: "Jeannette B",
    location: "Ontario",
    quote:
      "We have been with RS 2000 tax consultants since September 1997. Grant has been our accountant for 22 years and always satisfied with his service and expertise in the trucking business. He's almost part of the family for doing our taxes for so long. We greatly appreciate his service and deserve a 5 star rating.",
  },
  {
    name: "Laura W",
    location: "Ontario",
    quote:
      "I've been going to RS 2000, specifically Jeremy, for 10 years now. Jeremy always takes the time to explain everything and ensure that all of the documentation is input correctly and nothing is missed. I can call Jeremy throughout the year with any questions, concerns, and financial advice, and I could not be more appreciative of him for that. I highly recommend this company for all your tax needs; you aren't just another number, and that makes a huge difference!",
  },
  {
    name: "Joe McInnis",
    location: "Ontario",
    quote:
      "Been Using RS2000 for 13 years and have had top notch service every year. Very friendly and professional service. The best tax professionals you will find. Thanks Darryl for the top notch service and look forward to seeing you next year!",
  },
  {
    name: "N. Clark",
    location: "Ontario",
    quote:
      "Great Service, Great Results! Ideal personal service for small business. They take the time and effort to build a professional relationship. We feel assured that our tax savings are optimized and that they're available to consult with us any time of the year if we need them. Been with them for many years, plan to stay with them for many more!",
  },
] as const;

export const industryLinks = {
  intro:
    "We believe in partnering with our community to help educate and grow your knowledge and ours! To learn more about our partnerships please click on the links below.",
  note: 'To become an RS2000 recommended industry link or organization message us at sales@rs2000tax.com. (Please submit an email with subject line "RE: Industry Links & Organization Page")',
  partners: [
    { name: "AMJ Campbell", image: "/images/partners/amj-campbell.webp" },
    { name: "Contrans Flatbed Group", image: "/images/partners/contrans.webp" },
    { name: "Gorski Bulk Transport Inc.", image: "/images/partners/gorski.webp" },
    { name: "Harold Marcus Ltd.", image: "/images/partners/harold-marcus.webp" },
    { name: "International Freight System", image: "/images/partners/ifs.webp" },
    { name: "IMVR Canada", image: "/images/partners/imvr.webp" },
    { name: "Messenger Freight", image: "/images/partners/messenger.webp" },
    { name: "Premier Bulk Systems", image: "/images/partners/premier-bulk.webp" },
    { name: "Robinson Transport", image: "/images/partners/robinson.webp" },
    { name: "RTL Motor Express", image: "/images/partners/rtl.webp" },
    { name: "SM Freight", image: "/images/partners/sm-freight.webp" },
    { name: "Thompson Emergency Freight Systems", image: "/images/partners/thompson.webp" },
    { name: "Titanium", image: "/images/partners/titanium.webp" },
    { name: "Trimac", image: "/images/partners/trimac.webp" },
    { name: "Wiebe Transport", image: "/images/partners/wiebe.webp" },
    { name: "Better Business Bureau", image: "/images/partners/bbb.png" },
    { name: "Fleet Tax Service", image: "/images/partners/fleet-tax.webp" },
    { name: "St. Thomas Raceway Park", image: "/images/partners/st-thomas-raceway.png" },
    { name: "The Lead Pedal Podcast", image: "/images/partners/lead-pedal.png" },
    { name: "Trucking World", image: "/images/partners/truckworld.png" },
    { name: "National Truck League", image: "/images/partners/national-truck-league.webp" },
  ],
} as const;
