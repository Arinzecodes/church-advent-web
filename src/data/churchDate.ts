import type { Activity, Business, CalendarEvent, ChurchNeed, Clergy, Notice } from "../types";

// 1. Import your saved photos from the assets folder
// (Change the file names below if yours are named differently!)
import bishopPhoto from '../assets/bishop.jpg';
import vicarAguPhoto from '../assets/agu.jpg';
import canonAkinmoladunPhoto from '../assets/akinmoladun.jpg';
import revChidinduPhoto from '../assets/chidindu.jpg';
import revOnyekaPhoto from '../assets/onyeka.jpg';

export const clergyData: Clergy[] = [
  { 
    id: 1, 
    name: 'The Rt. Revd. Dr. Ifedola Senasu Gabriel Okupevi', 
    role: 'The Diocesan', 
    phone: 'N/A', 
    imageUrl: bishopPhoto // 2. Use the imported variable here without quotes
  },
  { 
    id: 2, 
    name: 'The Ven. Kingsley K. Agu', 
    role: 'Vicar', 
    phone: '08023115436', 
    imageUrl: vicarAguPhoto 
  },
  { 
    id: 3, 
    name: 'The Rev. Canon Emmanuel Akinmoladun', 
    role: 'Curate', 
    phone: '08034363220', 
    imageUrl: canonAkinmoladunPhoto 
  },
  { 
    id: 4, 
    name: 'The Rev. Samuel Odindu.', 
    role: 'Curate', 
    phone: '08035712404', 
    imageUrl: revChidinduPhoto 
  },
  { 
    id: 5, 
    name: 'The Rev. Dr. Emeka Onyeka', 
    role: 'Curate', 
    phone: '08087187160', 
    imageUrl: revOnyekaPhoto 
  },
];

export const activitiesData: Activity[] = [
  { day: 'Sunday', events: [{ time: '7:30 am', name: 'Holy Communion Service' }, { time: '9:30 am', name: 'Worship Service' }] },
  { day: 'Saturday', events: [{ time: '4:00 pm', name: 'Girls Guild' }, { time: '5:00 pm', name: 'Choir Practice' }, { time: '7:00 pm', name: 'Band Practice' }] },
  {
    day: "Wednesday",
    events: [
      { name: "Bible Study", time: "6:00 PM" }, // You can adjust the exact time here!
    ],
  },
];

export const calendarData: CalendarEvent[] = [
  { date: 'JAN. 12-17', event: 'Prayer & Fasting' },
  { date: 'FEB. 18', event: 'Ash Wednesday' },
  { date: 'FEBRUARY 22', event: 'Vestry Meeting' },
  { date: 'MARCH 15', event: 'Mothering Sunday' },
  { date: 'APRIL 5', event: 'Easter Sunday' },
  { date: 'APRIL 15-18', event: 'Revival 1' },
  { date: 'JUNE 14', event: 'Harvest Launch' },
  { date: 'JUNE 21', event: 'Father\'s Day' },
  { date: 'JULY 26', event: 'First Fruit Harvest' },
  { date: 'AUGUST 12-16', event: 'Revival 2' },
  { date: 'SEPTEMBER 13', event: 'Children / Young People\'s Harvest' },
  { date: 'OCTOBER 25', event: 'Adult Harvest' },
  { date: 'DECEMBER 13', event: 'Praise Day' },
  { date: 'DECEMBER 20', event: 'Carol Service' },
  { date: 'DECEMBER 25', event: 'Christmas Day' },
  { date: 'DECEMBER 31', event: 'Watch Night Service' },
];

export const noticesData: Notice[] = [
  { id: 1, title: '5-Day Prayer and Fasting Programme', details: 'Monday, 27th July to Friday, 31st July, 2026. Prayer time: 6:00pm. All members are encouraged to participate fully.' },
  { id: 2, title: '2026 Confirmation Classes', details: 'The Confirmation classes have commenced. Interested persons should register with the Rev. Canon Emmanuel Akinmoladun.' },
  { id: 3, title: 'Vacancy: Security Man', details: 'The church has an opening for the position of a Security Man. Submit your CV and application letter to the Admin Office addressed to The Vicar.' },
];

export const needsData: ChurchNeed[] = [
  { id: 1, item: 'Doors x 12 @ N170,000' },
  { id: 2, item: 'Wardrobes X 6 @ N350,000' },
  { id: 3, item: 'Office Tables and Chairs X 2' },
  { id: 4, item: 'Electrical Wires and Fittings' },
  { id: 5, item: 'Toilet Accessories' },
];

export const businessesData: Business[] = [
  { id: 1, name: 'Lynchris Impex Properties Ltd.', imageUrl: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=500&auto=format&fit=crop&q=60' },
  { id: 2, name: 'Amazucce Int. Ser. Ltd.', imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&auto=format&fit=crop&q=60' },
  { id: 3, name: 'Steveson Nigeria Limited', imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&auto=format&fit=crop&q=60' },
  { id: 4, name: 'Gusken Interiors Nig. Ltd.', imageUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=500&auto=format&fit=crop&q=60' },
  { id: 5, name: 'Gold Point and Arrow Int. Ltd.', imageUrl: 'https://images.unsplash.com/photo-1554774853-719586f82d77?w=500&auto=format&fit=crop&q=60' },
];