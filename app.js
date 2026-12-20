const app = document.querySelector('#app');
const state = {
  page: 'home', tab: 'All', myOnly: false, eventId: 0,
  industry: null, profession: null, region: 0, cart: 0, notifications: false,
  toast: '', sheet: null, ticket: 0, registered: new Set([2,5,6,7,8,9,11,12,13,14,15,16]), myTicket: {2:0,5:0,6:0,7:0,8:0,9:0,11:0,12:0,13:0,14:0,15:0,16:0}, time: 'All',
  scopes: new Set(), cats: new Set(), price: 'Any', draft: null, myLO: false, renewed: true, readNotes: false, notesOpen: false
};
const MY_LO = 'JCI Kuching';

// ---------- Sample data (illustrative only) ----------
const events = [
  { id:0, title:'2027 TOYM Awards Night', short:'TOYM<br>2027', img:'ev-gmm.jpg', cover:'toym', cat:'Project', scope:'National', date:'18 Sep 2027 · 7:00 PM', place:'Kuala Lumpur', price:'From RM238', organizer:'JCI Malaysia', open:'Member, Alumni, Public', featured:true,
    about:'The Ten Outstanding Young Malaysians awards night, celebrating young people creating lasting change.', tickets:[['Super Early Bird','RM238'],['Normal','RM288']] },
  { id:1, title:'JCIM Inspire 2.0', short:'INSPIRE<br>2.0', img:'ev-inspire.jpg', cover:'inspire', cat:'Skill Development', scope:'Area', date:'23 Jan 2027 · 10:30 AM', place:'JCI Kuching Secretariat', price:'RM10', organizer:'JCI Area Sarawak', open:'Member, Alumni', featured:true,
    about:'A half-day leadership and personal growth session with guest trainers.', tickets:[['Member','RM10'],['Non-member','RM20']] },
  { id:2, title:'JCI Lutong GMM 1: Gratitude Bake', short:'GMM<br>BAKE', img:'ev-bake.jpg', cover:'gmm', cat:'Event', scope:'Local', date:'7 Feb 2027 · 2:00 PM', place:'JCI Lutong Secretariat', price:'RM30 – RM40', organizer:'JCI Lutong', open:'Member, Alumni',
    about:'General members meeting followed by a festive Chinese New Year cookie baking session.', tickets:[['Member','RM30'],['Guest','RM40']] },
  { id:3, title:'Gather for Sport: Hiking', short:'HIKING<br>2027', img:'ev-hike.jpg', cover:'hike', cat:'Program', scope:'Local', date:'10 Jan 2027 · 7:00 AM', place:'Bukit Mor, Muar', price:'Free (RSVP)', organizer:'JCI Muar', open:'Member, Alumni, Public', featured:true,
    about:'A morning hike to meet members from nearby LOs. Bring water and good shoes.', tickets:[['RSVP','Free']] },
  { id:4, title:'Chinese New Year House Warming', short:'CNY<br>2027', img:'ev-cny.jpg', cover:'biz', cat:'Event', scope:'Area', date:'20 Feb 2027 · 7:00 PM', place:'Petaling Jaya', price:'RM50', organizer:'JCI Area Central', open:'Member, Alumni',
    about:'Lo hei, house warming and networking to welcome the new year with members and partners.', tickets:[['Member','RM50']] },
  { id:5, title:'Public Speaking Workshop', short:'SPEAK<br>UP', cover:'speak', cat:'Skill Development', scope:'Local', date:'6 Mar 2027 · 9:00 AM', place:'JCI Penang Secretariat', price:'RM25', organizer:'JCI Penang', open:'Member, Alumni, Public',
    about:'Hands-on practice with feedback from certified JCI trainers.', tickets:[['Member','RM25'],['Public','RM45']] },
  { id:6, title:'Year-End Fellowship Night', short:'YEAR<br>END', cover:'biz', cat:'Event', scope:'Local', date:'27 Dec 2026 · 7:30 PM', place:'Kuching Waterfront', price:'RM45', organizer:'JCI Kuching', open:'Member, Alumni',
    about:'Dinner and fellowship to close the JCI year with members and alumni.', tickets:[['Member','RM45']] },
  // Past events (the member attended 7, 8 and 9)
  { id:7, title:'Kuching Charity Run', short:'CHARITY<br>RUN', cover:'hike', cat:'Project', scope:'Local', date:'12 Oct 2026 · 6:30 AM', place:'Kuching Waterfront', price:'RM35', organizer:'JCI Kuching', open:'Member, Alumni, Public',
    about:'A 5 km community run raising funds for local children\'s homes.', tickets:[['Runner','RM35']] },
  { id:8, title:'Effective Leadership Training', short:'LEAD<br>TRAIN', cover:'speak', cat:'Skill Development', scope:'Local', date:'21 Nov 2026 · 9:00 AM', place:'JCI Kuching Secretariat', price:'RM20', organizer:'JCI Kuching', open:'Member, Alumni',
    about:'One-day leadership training by certified JCI trainers.', tickets:[['Member','RM20']] },
  { id:9, title:'Area Convention 2026', short:'AREA<br>CON', cover:'inspire', cat:'Event', scope:'Area', date:'15 Aug 2026 · 9:00 AM', place:'Miri', price:'RM120', organizer:'JCI Area Sarawak', open:'Member, Alumni',
    about:'Annual area convention with trainings, awards and the area general assembly.', tickets:[['Delegate','RM120']] },
  { id:10, title:'National Convention 2026', short:'NATCON<br>2026', cover:'toym', cat:'Event', scope:'National', date:'6 Jun 2026 · 9:00 AM', place:'Kuala Lumpur', price:'RM280', organizer:'JCI Malaysia', open:'Member, Alumni',
    about:'The yearly national convention of JCI Malaysia.', tickets:[['Delegate','RM280']] },
  // More past events the member attended
  { id:11, title:'Mid-Autumn Lantern Night', short:'LANTERN<br>NIGHT', cover:'inspire', cat:'Event', scope:'Local', date:'5 Oct 2026 · 7:00 PM', place:'Kuching Old Bazaar', price:'Free (RSVP)', organizer:'JCI Kuching', open:'Member, Alumni, Public',
    about:'Lantern walk and mooncake tasting with members, families and friends.', tickets:[['RSVP','Free']] },
  { id:12, title:'Beach Clean-Up Day', short:'BEACH<br>CLEAN', cover:'hike', cat:'Project', scope:'Local', date:'19 Sep 2026 · 7:30 AM', place:'Damai Beach, Santubong', price:'Free (RSVP)', organizer:'JCI Kuching', open:'Member, Alumni, Public',
    about:'Community project clearing litter along Damai Beach with local schools.', tickets:[['Volunteer','Free']] },
  { id:13, title:'Personal Branding Workshop', short:'BRAND<br>YOU', cover:'speak', cat:'Skill Development', scope:'Area', date:'29 Aug 2026 · 9:30 AM', place:'JCI Kuching Secretariat', price:'RM30', organizer:'JCI Area Sarawak', open:'Member, Alumni',
    about:'Build your LinkedIn profile, pitch and online presence in one morning.', tickets:[['Member','RM30']] },
  { id:14, title:'Rise & Climb: GMM Bouldering Hangout', short:'RISE &amp;<br>CLIMB', img:'ev-climb.jpg', cover:'biz', cat:'Program', scope:'Local', date:'25 Jul 2026 · 2:00 PM', place:'Top Climb, MYY Mall', price:'RM15', organizer:'JCI Kuching', open:'Member, Alumni',
    about:'General members meeting followed by a beginner-friendly bouldering session.', tickets:[['Player','RM15']] },
  { id:15, title:'Entrepreneur Sharing Session', short:'BIZ<br>TALK', cover:'gmm', cat:'Program', scope:'Local', date:'13 Jun 2026 · 2:00 PM', place:'Kuching Co-working Hub', price:'RM20', organizer:'JCI Kuching', open:'Member, Alumni, Public',
    about:'Three local founders share how they started and grew their businesses.', tickets:[['Member','RM20']] },
  { id:16, title:'New Members Orientation', short:'NEW<br>MEMBERS', cover:'toym', cat:'Event', scope:'Local', date:'18 Apr 2026 · 10:00 AM', place:'JCI Kuching Secretariat', price:'Free', organizer:'JCI Kuching', open:'New members',
    about:'Introduction to JCI, the local organisation and how to get involved.', tickets:[['New member','Free']] }
];
// Person in charge (PIC) for each event, shown on the event's Contact Organizer card
[['Amanda Wee','Project Director'],['Jessica Lo','Event Chair'],['Brandon Tay','Event Chair'],['Faizal Rahim','Program Director'],['Cheng Li Ting','Event Chair'],['Hidayah Omar','Program Director'],
 ['Ivy Sim','Event Chair'],['Ahmad Faris','Project Director'],['Grace Ting','Training Director'],['Kenny Wong','Convention Chair'],['Lim Siew Ling','Convention Chair'],
 ['Chloe Ngu','Event Chair'],['Daniel Kho','Project Director'],['Rebecca Lim','Training Director'],['Jason Ling','Sports Director'],['Aaron Chai','Program Director'],['Michelle Ting','Membership Director']]
  .forEach((pic,i)=>events[i].pic=pic);
// Real dates, parsed from the display text, for sorting and the time filter
// (parsed by hand: iPhone Safari rejects strings like "6 Feb 2027 7:30 PM")
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
events.forEach(e=>{
  const [, d, mon, y, h, min, ap] = e.date.match(/(\d+) (\w{3}) (\d{4}) · (\d+):(\d+) (AM|PM)/);
  e.when = new Date(+y, MONTHS.indexOf(mon), +d, (+h % 12) + (ap==='PM'?12:0), +min);
});
const startOfToday = () => { const d=new Date(); d.setHours(0,0,0,0); return d; };
const isPast = e => e.when < startOfToday();
const shortDate = d => `${d.getDate()} ${MONTHS[d.getMonth()]}`;
const daysUntil = e => Math.round((new Date(e.when).setHours(0,0,0,0) - startOfToday()) / 864e5);
const inDays = n => n===0 ? 'Today' : n===1 ? 'Tomorrow' : `In ${n} days`;
// Seats left and registration deadline (3 days before) for upcoming events
const SPOTS = {0:120,1:18,2:25,3:40,4:12,5:8,6:30};
events.forEach(e=>{ e.spots = SPOTS[e.id]; const c=new Date(e.when); c.setDate(c.getDate()-3); e.closes=shortDate(c); });
const timeFilters = {
  'All': ()=>true,
  'This Month': e=>{ const t=new Date(); return e.when.getMonth()===t.getMonth() && e.when.getFullYear()===t.getFullYear(); },
  'Next 3 Months': e=>{ const t=startOfToday(), end=new Date(t); end.setMonth(end.getMonth()+3); return e.when>=t && e.when<=end; },
  'Past': e=>isPast(e),
  'All Time': ()=>true
};

// Directory goes broad → narrow: industry → profession → members
const industries = [
  ['Professional Services','▣',['Accounting & Audit','Legal','Business Consulting']],
  ['Business & Finance','▥',['Banking & Loans','Insurance','Financial Planning']],
  ['Media & Marketing','♬',['Branding & Design','Video & Photography','PR & Events']],
  ['Retail','♧',['Furniture & Home','Gifts & Florist','Fashion']],
  ['Property','⌂',['Real Estate Agency','Interior Design','Construction']],
  ['Food & Beverage','♨',['Café & Catering','Food Manufacturing','Restaurants']],
  ['Technology','▰',['Software & Apps','IoT & Hardware','IT Services']],
  ['Health & Medical','♡',['Clinics','Health Products','Fitness & Wellness']],
  ['Education','✎',['Tuition & Enrichment','Training & Coaching','Schools & Childcare']],
  ['Logistics & Transportation','⇄',['Courier & Delivery','Freight & Shipping','Transport & Rental']],
  ['Manufacturing','⚙',['Industrial Manufacturing','Packaging & Printing','Electronics & Components']],
  ['Agriculture & Environment','❦',['Agriculture & Farming','Recycling & Waste','Renewable Energy']],
  ['Government & Public Sector','⚑',['Government Agencies','NGOs & Associations','Public Services']],
  ['Others','◫',['Other Services']]
];
// Industries A–Z, with "Others" always last (same rule as professions)
industries.sort((a,b)=>a[0]==='Others'?1:b[0]==='Others'?-1:a[0].localeCompare(b[0]));
const industryOf = p => industries.find(i=>i[2].includes(p))[0];
const regions = ['All','Central','South','North','Sarawak','Sabah'];
const members = [
  ['Desmond Lim','Massiv Advisory Sdn Bhd','Accounting & Audit','JCI Kuala Lumpur','Central','Audit, tax & company secretarial','Startups needing compliance help'],
  ['Grace Ling','GL Tax Consultancy','Accounting & Audit','JCI Kuching','Sarawak','Bookkeeping & tax filing for SMEs','New business owners'],
  ['Aisyah Rahman','Rahman Legal Chambers','Legal','JCI Shah Alam','Central','Contracts & SME legal advice','Property developers'],
  ['Daniel Wong','Wong & Partners','Legal','JCI Kuching','Sarawak','Conveyancing & company law','Real estate agents'],
  ['Hannah Yap','Northstar Consulting','Business Consulting','JCI Penang','North','Business plans & grant applications','Founders seeking funding'],
  ['Ng Aik Sunn','Sunn Capital','Banking & Loans','JCI Johor Bahru','South','SME loans & financing','Retail franchise owners'],
  ['Priya Nair','Nair Insurance Agency','Insurance','JCI Penang','North','Group & business insurance','Companies with 20+ staff'],
  ['Eric Lau','Lau Wealth Planning','Financial Planning','JCI Kuching','Sarawak','Retirement & investment planning','Young professionals'],
  ['Jason Tan','Pixelbay Studio','Branding & Design','JCI Petaling Jaya','Central','Logos, branding & packaging','F&B and retail brands'],
  ['Ivan Chin','Frame & Co','Video & Photography','JCI Kota Kinabalu','Sabah','Corporate video & event photography','Event organisers'],
  ['Farah Idris','Kitaco PR','PR & Events','JCI Kota Kinabalu','Sabah','Event PR & media relations','Brands launching products'],
  ['Lim Chin Kiang','LCK Home Living','Furniture & Home','JCI Muar','South','Furniture & home décor','Interior designers'],
  ['Wong Mei Ling','Bloom Florist','Gifts & Florist','JCI Ipoh','North','Corporate gifts & flowers','Hotels & event venues'],
  ['Alicia Tiong','Tiong Batik House','Fashion','JCI Kuching','Sarawak','Batik & corporate uniforms','Companies & associations'],
  ['Hafiz Kamal','Kamal Realty','Real Estate Agency','JCI Kuantan','Central','Commercial property agency','Investors & SMEs expanding'],
  ['Sarah Chong','SC Interior Design','Interior Design','JCI Kuching','Sarawak','Office & retail fit-outs','Property owners'],
  ['Kenneth Ho','Ho Builders','Construction','JCI Seremban','Central','Renovation & small builds','Architects & developers'],
  ['Vincent Chai','Kopi Kita Café','Café & Catering','JCI Kuching','Sarawak','Catering for events up to 300 pax','Event organisers & offices'],
  ['Amir Zulkifli','Dapur Amir','Food Manufacturing','JCI Kota Bharu','North','Halal frozen food supply','Retailers & distributors'],
  ['Melissa Goh','Laksa Lane','Restaurants','JCI Kuching','Sarawak','Private dining & group bookings','Corporate event planners'],
  ['Michelle Teo','CloudNest Solutions','Software & Apps','JCI Kuala Lumpur','Central','Websites, apps & cloud setup','Traditional SMEs going digital'],
  ['Kelvin Ooi','Tct Motor','IoT & Hardware','JCI Penang','North','Fleet GPS & IoT tracking','Logistics companies'],
  ['Ryan Sim','SimTech IT','IT Services','JCI Melaka','South','Office IT support & networking','Growing offices'],
  ['Dr. Ravi Kumar','Kumar Family Clinic','Clinics','JCI Seremban','Central','Corporate health screening','HR managers'],
  ['Nurul Huda','Sun Protection Sdn Bhd','Health Products','JCI Melaka','South','Skincare & sun-care products','Pharmacies & retailers'],
  ['Joanne Kho','FitLab Studio','Fitness & Wellness','JCI Kuching','Sarawak','Corporate wellness programmes','HR & team leaders'],
  ['Felicia Ngu','BrightMinds Learning','Tuition & Enrichment','JCI Kuching','Sarawak','STEM & language enrichment classes','Schools & parent groups'],
  ['Azman Hamid','LeadUp Training','Training & Coaching','JCI Kuala Lumpur','Central','Leadership & sales training (HRDF)','HR & training managers'],
  ['Cheryl Lee','Little Sprouts Kindergarten','Schools & Childcare','JCI Ipoh','North','Preschool & after-school care','Working parents & employers'],
  ['Marcus Teh','Swift Runner Express','Courier & Delivery','JCI Johor Bahru','South','Same-day delivery within the city','Online sellers'],
  ['Siti Aminah','Borneo Freight Services','Freight & Shipping','JCI Kuching','Sarawak','Sea & air freight, customs clearance','Importers & exporters'],
  ['Kevin Lau','GoVan Rental','Transport & Rental','JCI Penang','North','Van & bus rental for events','Event organisers'],
  ['Tan Wei Ming','TWM Precision','Industrial Manufacturing','JCI Melaka','South','CNC machining & metal parts','Factories & engineers'],
  ['Rachel Ong','PrintPak Solutions','Packaging & Printing','JCI Petaling Jaya','Central','Custom boxes, labels & printing','F&B and retail brands'],
  ['Lee Kah Hin','Circuitline Electronics','Electronics & Components','JCI Penang','North','PCB assembly & components','Hardware startups'],
  ['Hamzah Yusof','Hijau Farms','Agriculture & Farming','JCI Kuantan','Central','Fresh vegetables & fruit supply','Restaurants & grocers'],
  ['Nicole Chan','ReCycle Hub','Recycling & Waste','JCI Kota Kinabalu','Sabah','Office recycling & e-waste collection','Offices & malls'],
  ['Jonathan Liew','SunPower Solar','Renewable Energy','JCI Kuching','Sarawak','Rooftop solar installation','Factories & homeowners'],
  ['Aida Rosli','State Investment Centre (example)','Government Agencies','JCI Shah Alam','Central','Guidance on grants & licences','SMEs looking to expand'],
  ['Benjamin Yeo','Youth Care Association','NGOs & Associations','JCI Seremban','Central','Volunteers & community projects','Corporate CSR partners'],
  ['Norazlina Ahmad','Community Service Centre (example)','Public Services','JCI Kota Bharu','North','Community programmes & outreach','Event and venue partners'],
  ['Victor Lim','VL Trading','Other Services','JCI Kuching','Sarawak','General trading & sourcing','Suppliers & distributors']
].map(([name,company,profession,lo,region,offer,seek])=>({name,company,profession,industry:industryOf(profession),lo,region,offer,seek}));
const products = [['2027 Rise as One T-Shirt','RM58.00','JCIM TEE'],["JCI Leader's Jacket",'RM139.00','JCI JACKET'],['JCIM Batik','RM155.00','BATIK'],['JCI Collar Pin','RM16.00','JCI PIN']];

// ---------- Shared pieces ----------
// Line icons (Lucide-style, drawn with the current text colour)
const ICONS = {
  home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  calendar:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  book:'<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
  file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
  image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
  cap:'<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  award:'<circle cx="12" cy="8" r="6"/><path d="M15.5 13.5 17 22l-5-3-5 3 1.5-8.5"/>',
  crown:'<path d="M2 19h20M4 19 3 8l5 4 4-7 4 7 5-4-1 11"/>',
  qr:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM21 14v.01M14 21h.01M17 21h4v-4"/>',
  chevron:'<path d="m9 18 6-6-6-6"/>',
  chevdown:'<path d="m6 9 6 6 6-6"/>',
  back:'<path d="m15 18-6-6 6-6"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  sliders:'<path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4"/>',
  bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
  mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  chat:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/>',
  briefcase:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  banknote:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
  megaphone:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>',
  building:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
  utensils:'<path d="M3 2v7a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6a2 2 0 0 0 2 2h3zm0 0v7"/>',
  laptop:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>',
  heart:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>',
  truck:'<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.6a1 1 0 0 0-.2-.6l-3.5-4.4a1 1 0 0 0-.8-.4H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  factory:'<path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"/>',
  leaf:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.4 5.2-6"/>',
  landmark:'<path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2l8 5H4z"/>',
  idcard:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M7 21v-1a5 5 0 0 1 10 0v1"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
  logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>'
};
// Line icon for each industry in the Directory
// Each industry gets its own soft colour so the list is easy to scan: [icon colour, tile background]
const IND_COLOR = {'Agriculture & Environment':['#2e9d5b','#e2f5e9'],'Business & Finance':['#c98a00','#fdf3d7'],'Education':['#7b4fd6','#efe8fc'],'Food & Beverage':['#e56a1f','#fdeadd'],'Government & Public Sector':['#4a6178','#e6ecf2'],'Health & Medical':['#e0475b','#fde6e9'],'Logistics & Transportation':['#0f9a8f','#dcf4f1'],'Manufacturing':['#5a6b7d','#e9edf1'],'Media & Marketing':['#d0469b','#fbe5f2'],'Others':['#6f7c86','#eceff1'],'Professional Services':['#3d5bd9','#e6eafc'],'Property':['#9a6b3f','#f5ece2'],'Retail':['#b545c9','#f5e5f9'],'Technology':['#1a8ad4','#e0f0fb']};
const INDUSTRY_IC = {'Professional Services':'briefcase','Business & Finance':'banknote','Media & Marketing':'megaphone','Retail':'bag','Property':'building','Food & Beverage':'utensils','Technology':'laptop','Health & Medical':'heart','Education':'cap','Logistics & Transportation':'truck','Manufacturing':'factory','Agriculture & Environment':'leaf','Government & Public Sector':'landmark','Others':'grid'};
const ic = (name, cls='') => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;
const tabs = [['home','home','Home'],['events','calendar','Events'],['directory','users','Directory'],['more','menu','More']];
const navOwner = { detail:'events', shop:'more', cart:'more', profile:'more', notifications:'home' };
const nav = () => `<nav class="nav">${tabs.map(([p,i,l])=>`<button class="${(navOwner[state.page]||state.page)===p?'selected':''}" onclick="go('${p}')" aria-label="${l}">${ic(i)}<small>${l}</small></button>`).join('')}</nav>`;
const header = (title, back, extra='') => `<header class="top">${back?`<button class="back" onclick="go('${back}')" aria-label="Back">‹</button>`:'<span></span>'}<h1>${title}</h1>${extra||'<span></span>'}</header>`;
const initials = n => n.replace(/^Dr\.\s*/,'').split(' ').map(w=>w[0]).slice(0,2).join('');
const isReg = e => state.registered.has(e.id);

const byDate = (a,b)=>a.when-b.when;
function eventCard(e){
  const reg = isReg(e), past = isPast(e), t = reg ? e.tickets[state.myTicket[e.id] ?? 0] : null;
  const cls = past ? (reg?'past-card attended':'past-card') : (reg?'reg-card':'');
  // Bottom row. My events: status + ticket, no price (I already paid). Others: price on the right in one colour,
  // with a "few spots left" hint when seats are low. The card colour shows the status.
  const foot = reg
    ? `<span class="ticket-name">${past?'✓ Attended':'✓ Going'} · ${t[0]}</span>`
    : `${past?'<span class="ticket-name">Ended</span>':e.spots<=20?`<span class="spots">Only ${e.spots} spots left</span>`:'<span></span>'}<b class="card-price">${e.price}</b>`;
  return `<article class="event-card ${cls}" onclick="openEvent(${e.id})">${e.img?`<div class="poster has-img" style="background-image:url(img/${e.img})"></div>`:`<div class="poster cover-${e.cover}">${e.short}</div>`}<div class="event-info"><h3>${e.title}</h3><div class="meta"><span>${ic('calendar')}${e.date}</span><span>${ic('pin')}${e.place}</span></div><div class="card-foot">${foot}</div></div></article>`;
}

// ---------- Pages ----------
function home(){
  const featured = events.filter(e=>e.featured&&!isPast(e));
  const next = events.filter(e=>isReg(e)&&!isPast(e)).sort(byDate)[0];
  const unread = state.readNotes ? 0 : notes().length;
  return `<section class="screen home-screen">
    <div class="home-hero" role="img" aria-label="JCI Malaysia · Together we create lasting change">
      <button class="hero-bell" onclick="toggleNotes()" aria-label="Notifications" aria-expanded="${state.notesOpen?'true':'false'}">${ic('bell')}${unread?`<b>${unread}</b>`:''}</button>
    </div>
    <div class="home-sheet">
      ${next?`<div class="next-event" onclick="openEvent(${next.id})">
        <div class="next-head"><span>Your next event</span><i class="countdown">${inDays(daysUntil(next))}</i></div>
        <b>${next.title}</b>
        <small>${ic('calendar')}${next.date}</small><small>${ic('pin')}${next.place}</small>
        <div class="next-actions"><button class="ghost" onclick="event.stopPropagation();addToCalendar(${next.id})">${ic('calendar')}Add to Calendar</button><button onclick="event.stopPropagation();openSheet('id')">${ic('qr')}Check-in Code</button></div>
      </div>`:''}
      <div class="row-title"><h2>Featured Events</h2><button onclick="go('events')">See All</button></div>
      <div class="featured">${featured.map(e=>`<article class="feature-card cover-${e.cover}" onclick="openEvent(${e.id})"><h2>${e.title}</h2><p>${e.date}<br>${e.place}</p><button class="feature-cta ${isReg(e)?'done':''}" onclick="event.stopPropagation();${isReg(e)?`openEvent(${e.id})`:`openRegister(${e.id})`}">${isReg(e)?'Going ✓':'Register Now'}</button></article>`).join('')}</div>
      <div class="row-title"><h2>Announcements</h2><button onclick="toast('All announcements (prototype)')">See All</button></div>
      <button class="ann-banner" onclick="toast('Award details (prototype)')"><img src="img/award-banner.jpg" alt="JCI Malaysia Sustainable Development Award"></button>
      <div class="ann-list">${announcements.map(([lvl,date,title,sub])=>`<button class="ann" onclick="toast('Announcement (prototype)')"><span class="lvl lvl-${lvl.toLowerCase()}">${lvl}</span><span class="ann-body"><b>${title}</b><small>${sub} · ${date}</small></span>${ic('chevron','chev')}</button>`).join('')}</div>
      <div class="row-title"><h2>Member Resources</h2></div>
      <div class="quick-grid">${resources.map(([i,label,soon])=>`<button class="quick" onclick="toast('${label} ${soon?'— coming soon':'(prototype)'}')"><span class="quick-ic">${ic(i)}</span><span>${label}</span>${soon?'<em>Soon</em>':''}</button>`).join('')}</div>
    </div>
  </section>`;
}
// Announcements from National, Area and the member's LO (sample text)
const announcements = [
  ['National','15 Dec','2027 membership renewal is now open','Renew before 31 Jan to keep member rates'],
  ['Area','12 Dec','2027 Area Convention host announced','Area Sarawak · Miri, Aug 2027'],
  ['LO','18 Dec','December GMM moved to the Secretariat',`${MY_LO} · 30 Dec, 7:30 PM`]
];
// Member Resources tiles (same look as the original app's Quick Access)
const resources = [['book','Member Handbook'],['file','Forms & Templates'],['image','Brand Kit'],['cap','Trainings'],['award','Awards'],['crown','Find Leaders',true]];
// The member's own LO, shown at the bottom of Home
const loInfo = {
  president: 'Jonathan Ting',
  news: [
    ['18 Dec','December GMM moved to the Secretariat','Same date and time · 7:30 PM, 30 Dec'],
    ['10 Dec','2027 Board nominations are open','Submit by 31 Dec to the LO Secretary']
  ]
};
// Notifications behind the bell on Home
const notes = () => [
  ['⏰', `Year-End Fellowship Night is ${inDays(daysUntil(events[6])).toLowerCase()}`, 'Tap to see the details and your check-in code', 'openEvent(6)', 'Today'],
  ['✓', 'Registration confirmed: Public Speaking Workshop', 'Member ticket · RM25', 'openEvent(5)', '2 days ago'],
  ['📣', `${MY_LO}: December GMM moved to the Secretariat`, 'Same date and time · 7:30 PM, 30 Dec', "go('home')", '18 Dec'],
  ['◈', 'Your membership expires on 31 Dec 2026', 'Renew to keep member prices', "openSheet('renew')", '15 Dec'],
  ['★', 'New event: JCIM Inspire 2.0 is open for registration', 'Area Sarawak · 23 Jan 2027', 'openEvent(1)', '12 Dec']
].filter(n=>!(state.renewed && n[0]==='◈'));
function notesPanel(){
  if(!state.notesOpen) return '';
  return `<div class="notes-backdrop" onclick="toggleNotes()"></div>
  <div class="notes-panel" role="dialog" aria-label="Notifications">
    <div class="notes-head"><b>Notifications</b><button onclick="toggleNotes()">Mark all as read</button></div>
    <div class="notes-scroll">${notes().map(([i,t,s,fn,when])=>`<button class="note ${state.readNotes?'':'unread'}" onclick="state.notesOpen=false;state.readNotes=true;${fn}"><i>${i}</i><span><b>${t}</b><small>${s}</small></span><time>${when}</time></button>`).join('')}</div>
  </div>`;
}
// Opening the panel shows the messages; closing it marks them as read
function toggleNotes(){ if(state.notesOpen) state.readNotes=true; state.notesOpen=!state.notesOpen; render(true); }
function notifications(){
  return `<section class="screen">${header('Notifications','home')}
    <div class="note-list">${notes().map(([i,t,s,fn,when])=>`<button class="note ${state.readNotes?'':'unread'}" onclick="${fn}"><i>${i}</i><span><b>${t}</b><small>${s}</small></span><time>${when}</time></button>`).join('')}</div>
  </section>`;
}

// Groups, top to bottom: my upcoming events, other upcoming (public) events, past events (newest first)
function eventGroups(list){
  const mine = list.filter(e=>isReg(e)&&!isPast(e)).sort(byDate);
  const pub = list.filter(e=>!isReg(e)&&!isPast(e)).sort(byDate);
  const past = list.filter(isPast).sort((a,b)=>b.when-a.when);
  const group = (title,cls,items)=>items.length?`<div class="group-title ${cls}">${title} (${items.length})</div>${items.map(eventCard).join('')}`:'';
  return group('Upcoming Events','reg',mine) + group('Public Events','',pub) + group(state.myOnly?'Attended':'Past Events','past',past);
}

function eventsPage(){
  // Two rows only: search (+ Filter) and All Events / My Events. Time, type, level and price live in the Filter sheet
  const timeOptions = timeChoices();
  if(!timeOptions.includes(state.time)) state.time = timeOptions[0];
  const list = events.filter(e=>(state.myOnly?isReg(e):!isPast(e)&&!isReg(e))&&timeFilters[state.time](e)&&passesFilters(e));
  const picked = activeFilters(), n = picked.length;
  return `<section class="screen"><div class="page-top"></div>
    <div class="search-row"><label class="search">${ic('search')}<input placeholder="Search events…" oninput="liveSearch(this.value,'.event-card')"></label><button class="filter-button ${n?'on':''}" onclick="openFilter()" aria-label="Filter events">${ic('sliders')}${n?`<b>${n}</b>`:''}</button></div>
    <div class="segment"><button class="${state.myOnly?'':'on'}" onclick="setEventView(false)">All Events</button><button class="${state.myOnly?'on':''}" onclick="setEventView(true)">My Events (${state.registered.size})</button></div>
    ${n?`<div class="active-filter"><span>${picked.join(' · ')}</span><button onclick="clearFilters();render(true)">Clear ×</button></div>`:''}
    ${list.length?eventGroups(list):`<div class="empty">No events match these filters${state.myOnly?' in My Events':''}.</div>`}
  </section>`;
}
const CATS = ['Program','Skill Development','Event','Project'];
const isFree = e => /^Free/.test(e.price);
// All Events never shows past events; My Events also has Past and All Time
const timeChoices = () => state.myOnly ? ['All Time','This Month','Next 3 Months','Past'] : ['All','This Month','Next 3 Months'];
const passesFilters = e => (!state.cats.size||state.cats.has(e.cat)) && (!state.scopes.size||state.scopes.has(e.scope)) && (state.price==='Any'||(state.price==='Free')===isFree(e));
function activeFilters(){
  const out = [];
  if(state.time!==timeChoices()[0]) out.push(state.time);
  out.push(...state.cats, ...state.scopes);
  if(state.price!=='Any') out.push(state.price);
  return out;
}
function clearFilters(){ state.time=timeChoices()[0]; state.cats.clear(); state.scopes.clear(); state.price='Any'; }
function setEventView(mine){ state.myOnly=mine; state.time = mine?'All Time':'All'; render(true); }

function detail(){
  const e = events[state.eventId], reg = isReg(e);
  const [picName, picRole] = e.pic;
  const t = e.tickets[state.myTicket[e.id] ?? 0];
  // The action bar sits outside the scrolling page, like the nav bar, so it never covers the text
  const bar = isPast(e)
    ? (reg ? `<div class="action-bar attended"><div class="bar-info"><b>✓ You attended</b><small>${t[0]} ticket · ${e.date.split(' · ')[0]}</small></div><button class="bar-btn ghost" onclick="toast('Certificate prototype')">Certificate</button></div>`
           : `<div class="action-bar attended"><div class="bar-info"><b>This event has ended</b><small>${e.date.split(' · ')[0]}</small></div></div>`)
    : reg
    ? `<div class="action-bar registered"><div class="bar-info"><b>✓ You're going</b><small>${t[0]} ticket · ${t[1]}</small></div><button class="bar-btn ghost" onclick="openSheet('id')">Check-in Code</button></div>`
    : `<div class="action-bar"><div class="bar-info"><small>Price</small><b>${e.price}</b></div><button class="bar-btn" onclick="openRegister(${e.id})">Register Now</button></div>`;
  return `<section class="screen detail-screen">${header('Event Details','events')}
    ${e.img?`<div class="detail-hero has-img" style="--img:url(img/${e.img})"><img src="img/${e.img}" alt="${e.title} poster"></div>`:`<div class="detail-hero cover-${e.cover}">${e.short}</div>`}
    <div class="detail">
      <div class="detail-tags"><span class="pill">${e.scope}</span><span class="pill soft">${e.cat}</span></div>
      <h1>${e.title}</h1><p class="organizer">Organized by ${e.organizer}</p>
      <div class="price-big">${e.price}</div>
      <div class="info-line"><span>${ic('calendar')}</span><div>${e.date}</div></div>
      <div class="info-line"><span>${ic('pin')}</span><div>${e.place}<br><span class="link" onclick="toast('Opening Google Maps / Waze (prototype)')">Open in Maps</span></div></div>
      ${!isPast(e)&&!reg&&e.spots?`<div class="info-line"><span>${ic('clock')}</span><div>Registration closes ${e.closes}<br><span class="${e.spots<=20?'spots':'muted'}">${e.spots} spots left</span></div></div>`:''}
      ${isPast(e)?'':`<div class="quick-actions"><button onclick="addToCalendar(${e.id})">${ic('calendar')}Add to Calendar</button><button onclick="shareEvent(${e.id})">${ic('share')}Share</button></div>`}
      <div class="detail-content"><h3>About</h3><p>${e.about}</p><h3>Open For</h3><p>${e.open}</p>
        <h3>Contact Organizer</h3>
        <div class="pic-card"><div class="avatar">${initials(picName)}</div><div><b>${picName}</b><small>${picRole} · ${e.organizer}</small></div><button onclick="openSheet('organizer')">Contact</button></div>
      </div>
    </div>
  </section>${bar}`;
}

function memberCard(m){
  return `<article class="member"><div class="avatar">${initials(m.name)}</div><div class="member-body"><strong>${m.name}</strong><span>${m.company}</span><div class="tags"><em>${m.profession}</em><em>${m.lo}</em></div><p><b>Offers:</b> ${m.offer}</p><p><b>Looking for:</b> ${m.seek}</p><div class="member-actions"><button class="wa" onclick="toast('Opening WhatsApp (prototype)')">${ic('chat')}WhatsApp</button><button onclick="toast('Calling (prototype)')">${ic('phone')}Call</button><button onclick="toast('Opening email (prototype)')">${ic('mail')}Email</button></div></div></article>`;
}

// Directory: industry grid → professions in that industry → members. Region filter applies at every level.
const inRegion = m => state.myLO ? m.lo===MY_LO : (state.region===0 || m.region===regions[state.region]);
const countWhere = f => members.filter(m=>inRegion(m)&&f(m)).length;
const plural = n => `${n} member${n===1?'':'s'}`;

function dirResults(){
  const q = (state.q||'').trim().toLowerCase();
  if(q){ // typing searches all members, whatever level you are on
    const hits = members.filter(m=>inRegion(m)&&[m.name,m.company,m.profession,m.industry,m.offer,m.lo].join(' ').toLowerCase().includes(q));
    return `<div class="result-head">${plural(hits.length)} found for "${state.q.replace(/[<>&"]/g,'')}"</div>${hits.map(memberCard).join('')||'<div class="empty">No members match your search.</div>'}`;
  }
  if(!state.profession){
    // Accordion: each industry is a row; tapping it opens its professions underneath
    // With My LO or a region picked, hide industries that have nobody in them
    const filtered = state.myLO || state.region!==0;
    return `<div class="accordion">${industries.map(([n,i,profs],k)=>{
      if(filtered && !countWhere(m=>m.industry===n)) return '';
      const open = state.industry===k;
      return `<div class="acc ${open?'open':''}"><button class="acc-head" onclick="toggleIndustry(${k})" aria-expanded="${open}"><i style="--c:${IND_COLOR[n][0]};--bg:${IND_COLOR[n][1]}">${ic(INDUSTRY_IC[n])}</i><span><b>${n}</b><small>${plural(countWhere(m=>m.industry===n))}</small></span>${ic('chevdown','acc-chev')}</button>${open?`<div class="acc-body">${[...profs].sort((a,b)=>a.localeCompare(b)).map(p=>`<button class="acc-item" onclick="pickProfession('${p}')"><span>${p}</span><small>${countWhere(m=>m.profession===p)}</small>${ic('chevron','chev')}</button>`).join('')}</div>`:''}</div>`;
    }).join('')}</div>`;
  }
  const ind = industries[state.industry][0];
  const crumbs = `<div class="dir-back"><button onclick="pickProfession(null)">${ic('back')}${ind}</button><h2>${state.profession}</h2></div>`;
  const list = members.filter(m=>inRegion(m)&&m.profession===state.profession);
  return `${crumbs}<div class="result-head">${plural(list.length)}</div>${list.map(memberCard).join('')||'<div class="empty">No members in this area yet. Try "All Areas".</div>'}`;
}

function directory(){
  return `<section class="screen"><div class="page-top"></div>
    <div class="search-row"><label class="search">${ic('search')}<input placeholder="Search name, company or service…" value="${(state.q||'').replace(/"/g,'&quot;')}" oninput="state.q=this.value;document.querySelector('#dir-results').innerHTML=dirResults()"></label><button class="filter-button ${areaPicked()?'on':''}" onclick="openSheet('area')" aria-label="Filter by area">${ic('sliders')}${areaPicked()?'<b>1</b>':''}</button></div>
    ${areaPicked()?`<div class="active-filter"><span>Showing ${areaPicked()}</span><button onclick="state.myLO=false;state.region=0;render(true)">Clear ×</button></div>`:''}
    <div id="dir-results">${dirResults()}</div>
  </section>`;
}
// The area filter lives in a sheet now (like Events); the page itself is just search + industries
const areaPicked = () => state.myLO ? MY_LO+' members' : state.region ? 'Area '+regions[state.region] : '';
function pickArea(lo,k){ state.myLO=lo; state.region=k; state.sheet=null; render(true); }
function toggleIndustry(k){ state.industry = state.industry===k ? null : k; render(true); }
function pickProfession(p){ state.profession=p; render(true); if(p) document.querySelector('.screen').scrollTop=0; }

// Digital ID: shown as a pop-up from the floating button on the More page
function idSheet(){
  let cells=''; for(let i=0;i<121;i++){ const on=((i*37+i*i*7)%5)<2 || [0,1,2,10,11,12,22,110,111,112,120].includes(i); cells+=`<i class="${on?'on':''}"></i>`; }
  return `<div class="id-card"><div class="id-top"><div class="brand">JCI <span class="shield">◈</span></div><small>Malaysia</small></div>
      <div class="id-person"><div class="settings-avatar">VC</div><div><b>Vincent Chai</b><span>JCI Kuching</span></div></div>
      <div class="id-grid"><div><small>Member No.</small><b>JCIM-028-0179</b></div><div><small>Status</small><b class="active-status">Active</b></div><div><small>Member since</small><b>2024</b></div><div><small>Valid until</small><b>31 Dec ${state.renewed?2027:2026}</b></div></div>
    </div>
    <div class="qr-box"><div class="qr">${cells}</div><p>Show this code at event check-in</p></div>
    <button class="secondary sheet-close" onclick="closeSheet()">Close</button>`;
}

function more(){
  const row = (fn,i,t,s='',end='<em>›</em>') => `<button class="more-row" onclick="${fn}"><i>${ic(i)}</i><span><b>${t}</b>${s?`<small>${s}</small>`:''}</span>${end}</button>`;
  return `<section class="screen more-page"><div class="page-top"></div>
    <div class="member-summary"><div class="settings-avatar">VC</div><div class="ms-text"><b>Vincent Chai</b><small>JCI Kuching · Member</small></div><button class="id-btn" onclick="openSheet('id')" aria-label="Show Digital ID">${ic('idcard')}<small>Digital ID</small></button></div>
    <div class="more-section"><div class="more-heading"><h2>JCI Malaysia</h2></div>
      <button class="msg-card" onclick="toast('National President message prototype')"><img src="img/msg-president.jpg" alt="JCI Malaysia is a 5-Stars Premier Youth Organization. Message from the JCI Malaysia National President"></button>
    </div>
    <div class="more-section"><div class="more-heading"><h2>My JCI</h2></div><div class="explore-section">
      ${row("go('profile')",'idcard','My Business Profile','How members find you in the Directory')}
      ${row('openMyEvents()','calendar','My Events',`${state.registered.size} registered`)}
      ${row("toast('My Trainings & Awards prototype')",'award','My Trainings & Awards','Positions, trainings & certificates')}
      ${row("go('shop')",'bag','JCIM Shop','Merchandise, cart & my orders')}
    </div></div>
    <div class="more-section"><div class="more-heading"><h2>Settings</h2></div><div class="explore-section">
      ${row("toast('Security prototype')",'lock','Lock screen and security','Fingerprints, Touch ID')}
      ${row('toggleNotifications()','bell','Get Notifications','',`<em class="toggle ${state.notifications?'on':''}"><b></b></em>`)}
      ${row("toast('Appearance prototype')",'sun','Appearance','Light Theme')}
      ${row("toast('Privacy & Terms prototype')",'file','Privacy & Terms')}
      ${row("toast('Rate the App prototype')",'star','Rate the App')}
      ${row("toast('Logout is disabled in this prototype')",'logout','Logout','','')}
    </div></div>
  </section>`;
}

// My Business Profile: the member keeps their own Directory entry up to date (edits show in Directory right away)
const me = () => members.find(m=>m.name==='Vincent Chai');
function profile(){
  const m = me(), esc = v => String(v).replace(/"/g,'&quot;');
  const profOptions = industries.map(([n,,ps])=>`<optgroup label="${n}">${[...ps].sort().map(p=>`<option ${p===m.profession?'selected':''}>${p}</option>`).join('')}</optgroup>`).join('');
  return `<section class="screen">${header('My Business Profile','more')}
    <div class="profile-form">
      <p class="sheet-note">This is how other members find you in the Directory.</p>
      <label>Company<input id="pf-company" value="${esc(m.company)}"></label>
      <label>Profession<select id="pf-prof">${profOptions}</select></label>
      <label>What I offer<textarea id="pf-offer" rows="2">${m.offer}</textarea></label>
      <label>Who I'm looking for<textarea id="pf-seek" rows="2">${m.seek}</textarea></label>
      <label class="choice"><input type="checkbox" checked> <span><b>Show my WhatsApp and phone</b><small>Only signed-in members can see them</small></span></label>
      <button class="primary wide" onclick="saveProfile()">Save</button>
      <h3 class="preview-title">Preview in Directory</h3>
      ${memberCard(m)}
    </div>
  </section>`;
}
function saveProfile(){
  const m = me(), v = id => document.querySelector(id).value.trim();
  m.company = v('#pf-company')||m.company; m.profession = v('#pf-prof'); m.industry = industryOf(m.profession);
  m.offer = v('#pf-offer')||m.offer; m.seek = v('#pf-seek')||m.seek;
  toast('Profile saved');
}

function shop(){
  const cartBtn = `<button class="cart-btn" onclick="go('cart')" aria-label="Cart">🛒${state.cart?`<b>${state.cart}</b>`:''}</button>`;
  return `<section class="screen">${header('JCIM Shop','more',cartBtn)}<p class="eyebrow shop-sub">Wear the movement. Support the mission. <button class="link-btn" onclick="toast('My Orders prototype')">My Orders ›</button></p>
    <div class="product-grid">${products.map((p,i)=>`<article class="product"><div class="product-img ${i%2?'two':''}">${p[2]}</div><h3>${p[0]}</h3><b>${p[1]}</b><br><small>In Stock</small><button onclick="addCart()">Add to cart</button></article>`).join('')}</div>
  </section>`;
}

function cart(){
  return `<section class="screen">${header('My Cart','shop')}${state.cart?`<div class="section"><h2 class="section-title">${state.cart} item${state.cart>1?'s':''} added</h2>${Array.from({length:state.cart},()=>`<div class="result"><div class="product-img" style="height:60px;width:60px;flex:0 0 60px;font-size:10px">JCIM</div><div><strong>JCI Merchandise</strong><span>RM58.00</span></div></div>`).join('')}</div>`:`<div class="cart-empty"><b>♧</b><h2>Your cart is empty</h2><p>Looks like you haven't added any items yet.</p></div>`}
    <div class="cart-foot"><span>RM${state.cart*58}.00</span>${state.cart?`<button onclick="toast('Checkout prototype')">CHECKOUT</button>`:`<button onclick="go('shop')">START SHOPPING</button>`}</div></section>`;
}

// ---------- Bottom sheets ----------
function sheet(){
  if(!state.sheet) return '';
  let body = '';
  // Filter: when, type, level and price, all as chips; nothing changes until "Show events"
  if(state.sheet==='filter'){
    const d = state.draft;
    const one = (key,opts) => `<div class="fchips">${opts.map(o=>`<button class="chip ${d[key]===o?'on':''}" onclick="state.draft.${key}='${o}';render(true)">${o}</button>`).join('')}</div>`;
    const many = (key,opts) => `<div class="fchips">${opts.map(o=>`<button class="chip ${d[key].has(o)?'on':''}" onclick="toggleDraft('${key}','${o}')">${o}</button>`).join('')}</div>`;
    body = `<h2>Filter Events</h2>
      <h3 class="fhead">When</h3>${one('time',timeChoices())}
      <h3 class="fhead">Type</h3>${many('cats',CATS)}
      <h3 class="fhead">Organised by</h3>${many('scopes',['Local','Area','National'])}
      <h3 class="fhead">Price</h3>${one('price',['Any','Free','Paid'])}
      <div class="sheet-actions"><button class="secondary" onclick="clearFilters();closeSheet()">Clear</button><button class="primary" onclick="applyFilters()">Show events</button></div>`;
  }
  if(state.sheet==='area') body = `<h2>Filter Members</h2><h3 class="fhead">Show members from</h3>
    <div class="fchips"><button class="chip ${state.myLO?'on':''}" onclick="pickArea(true,0)">My LO · ${MY_LO}</button></div>
    <div class="fchips mt">${regions.map((r,k)=>`<button class="chip ${!state.myLO&&state.region===k?'on':''}" onclick="pickArea(false,${k})">${r==='All'?'All Areas':r}</button>`).join('')}</div>`;
  if(state.sheet==='lo') body = `<h2>Contact ${loInfo.president}</h2><p class="sheet-note">LO President 2026 · ${MY_LO}</p>
    <button class="contact-row" onclick="toast('Opening WhatsApp (prototype)')"><i>✆</i><span><b>WhatsApp</b><small>Fastest reply</small></span><em>›</em></button>
    <button class="contact-row" onclick="toast('Opening email (prototype)')"><i>✉</i><span><b>Email</b><small>LO enquiries</small></span><em>›</em></button>`;
  if(state.sheet==='renew') body = `<h2>Renew Membership</h2><p class="sheet-note">Vincent Chai · ${MY_LO}<br>Current membership ends 31 Dec 2026</p><label class="choice ticket"><input type="radio" checked> <span>2027 Membership</span><b>RM120</b></label><div class="sheet-actions"><button class="secondary" onclick="closeSheet()">Later</button><button class="primary" onclick="state.renewed=true;state.sheet=null;toast('Renewed until 31 Dec 2027')">Pay RM120</button></div>`;
  if(state.sheet==='id') body = idSheet();
  if(state.sheet==='organizer'){ const e = events[state.eventId];
    body = `<h2>Contact ${e.pic[0]}</h2><p class="sheet-note">${e.pic[1]} · ${e.organizer}<br>For questions about ${e.title}</p>
    <button class="contact-row" onclick="toast('Opening WhatsApp (prototype)')"><i>✆</i><span><b>WhatsApp</b><small>Fastest reply</small></span><em>›</em></button>
    <button class="contact-row" onclick="toast('Calling (prototype)')"><i>☎</i><span><b>Call</b><small>Mobile</small></span><em>›</em></button>
    <button class="contact-row" onclick="toast('Opening email (prototype)')"><i>✉</i><span><b>Email</b><small>Event enquiries</small></span><em>›</em></button>`; }
  if(state.sheet==='register'){ const e = events[state.eventId];
    body = `<h2>Register</h2><p class="sheet-note"><b>${e.title}</b><br>${e.date}</p>${e.tickets.map(([n,p],k)=>`<label class="choice ticket"><input type="radio" name="ticket" ${state.ticket===k?'checked':''} onchange="state.ticket=${k}"> <span>${n}</span><b>${p}</b></label>`).join('')}<div class="sheet-actions"><button class="secondary" onclick="closeSheet()">Cancel</button><button class="primary" onclick="confirmRegister()">Confirm</button></div>`; }
  return `<div class="sheet-backdrop" onclick="closeSheet()"></div><div class="sheet"><div class="handle"></div>${body}</div>`;
}

// ---------- Actions ----------
const pages = { home, events:eventsPage, detail, directory, more, shop, cart, profile, notifications };
// keep=true re-renders the same page in place (keeps scroll position); false = fresh page from the top
function render(keep){
  const sx = keep ? [...document.querySelectorAll('.chips')].map(c=>c.scrollLeft) : [];
  const sy = keep ? (document.querySelector('.screen')?.scrollTop||0) : 0;
  app.innerHTML = pages[state.page]() + (state.page!=='detail'?nav():'') + (state.page==='home'?notesPanel():'') + sheet() + (state.toast?`<div class="toast">${state.toast}</div>`:'');
  document.querySelectorAll('.chips').forEach((c,i)=>c.scrollLeft=sx[i]||0);
  const screen = document.querySelector('.screen'); if(screen) screen.scrollTop = sy;
}
function go(page){ if(page==='events'&&state.page!=='detail'){ state.myOnly=false; state.time='All'; } if(state.page==='notifications') state.readNotes=true; state.page=page; state.sheet=null; state.notesOpen=false; render(false); }
function openMyEvents(){ state.myOnly=true; state.time='All Time'; state.tab='All'; state.page='events'; state.sheet=null; render(false); }
function openEvent(id){ state.eventId=id; go('detail'); }
function openRegister(id){ state.eventId=id; state.ticket=0; state.sheet='register'; render(true); }
function confirmRegister(){ state.registered.add(state.eventId); state.myTicket[state.eventId]=state.ticket; state.sheet=null; toast(`You're going: ${events[state.eventId].title}`); }
function openSheet(name){ state.sheet=name; render(true); }
function openFilter(){ state.draft={time:state.time,cats:new Set(state.cats),scopes:new Set(state.scopes),price:state.price}; openSheet('filter'); }
function toggleDraft(key,o){ const s=state.draft[key]; s.has(o)?s.delete(o):s.add(o); render(true); }
function applyFilters(){ const d=state.draft; state.time=d.time; state.cats=d.cats; state.scopes=d.scopes; state.price=d.price; closeSheet(); }
function addToCalendar(id){ toast('Added to your calendar'); }
function shareEvent(id){ const e=events[id]; if(navigator.share) navigator.share({title:e.title, text:e.title+' · '+e.date}).catch(()=>{}); else toast('Event link copied'); }
function closeSheet(){ state.sheet=null; render(true); }
function addCart(){ state.cart++; toast('Added to cart'); }
function toggleNotifications(){ state.notifications=!state.notifications; render(true); }
function liveSearch(q, sel){ q=q.trim().toLowerCase(); document.querySelectorAll(sel).forEach(el=>el.hidden=!!q && !el.textContent.toLowerCase().includes(q)); }
let toastTimer;
function toast(message){ state.toast=message; render(true); clearTimeout(toastTimer); toastTimer=setTimeout(()=>{ state.toast=''; render(true); },1800); }
render();
