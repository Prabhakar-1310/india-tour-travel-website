/**
 * Base departure cities supported by the company.
 * Users pick their home/base city to filter tours and see departure-specific pricing & transport.
 */
export const BASE_CITIES = [
  {
    id: 'bangalore',
    name: 'Bengaluru',
    shortName: 'BLR',
    state: 'Karnataka',
    tagline: 'Weekend hill & heritage drives + pan-India flights',
    hubNote: 'Pickup from Majestic, Indiranagar, or Kempegowda Airport',
  },
  {
    id: 'delhi',
    name: 'Delhi NCR',
    shortName: 'DEL',
    state: 'Delhi',
    tagline: 'Direct road/rail access to Agra, Mathura, Ayodhya & Himalayas',
    hubNote: 'Pickup from Connaught Place, Noida, Gurugram, or IGI Airport',
  },
  {
    id: 'mumbai',
    name: 'Mumbai',
    shortName: 'BOM',
    state: 'Maharashtra',
    tagline: 'Coastal escapes, temple circuits & direct flights nationwide',
    hubNote: 'Pickup from Bandra, Dadar, Thane, or CSMIA Airport',
  },
  {
    id: 'varanasi',
    name: 'Varanasi',
    shortName: 'VNS',
    state: 'Uttar Pradesh',
    tagline: 'Gateway to Kashi, Ayodhya, Prayagraj & Braj pilgrimage tours',
    hubNote: 'Pickup from Varanasi Jn, Cantt, or Lal Bahadur Shastri Airport',
  },
  {
    id: 'lucknow',
    name: 'Lucknow',
    shortName: 'LKO',
    state: 'Uttar Pradesh',
    tagline: 'Fast express drives to Ayodhya, Varanasi, Agra & Mathura',
    hubNote: 'Pickup from Charbagh, Gomti Nagar, or Chaudhary Charan Singh Airport',
  },
  {
    id: 'kolkata',
    name: 'Kolkata',
    shortName: 'CCU',
    state: 'West Bengal',
    tagline: 'Eastern Himalayas, Varanasi spiritual routes & South India',
    hubNote: 'Pickup from Howrah, Park Street, or NSCBI Airport',
  },
  {
    id: 'chennai',
    name: 'Chennai',
    shortName: 'MAA',
    state: 'Tamil Nadu',
    tagline: 'Temple corridors, Kerala backwaters, Ooty & North India flights',
    hubNote: 'Pickup from Central, Guindy, or Chennai International Airport',
  },
  {
    id: 'hyderabad',
    name: 'Hyderabad',
    shortName: 'HYD',
    state: 'Telangana',
    tagline: 'Hampi, Goa, Coorg, Kerala & North India pilgrimage packages',
    hubNote: 'Pickup from Banjara Hills, Secunderabad, or RGIA Airport',
  },
  {
    id: 'kochi',
    name: 'Kochi',
    shortName: 'COK',
    state: 'Kerala',
    tagline: 'Backwaters, misty Western Ghats & North India heritage circuits',
    hubNote: 'Pickup from Ernakulam Jn, Fort Kochi, or COK Airport',
  },
  {
    id: 'jaipur',
    name: 'Jaipur',
    shortName: 'JAI',
    state: 'Rajasthan',
    tagline: 'Golden Triangle, Mathura, Ayodhya, Varanasi & royal Rajasthan',
    hubNote: 'Pickup from Sindhi Camp, Malviya Nagar, or Jaipur Airport',
  },
];

export const getCityById = (id) =>
  BASE_CITIES.find((c) => c.id === id) || BASE_CITIES[0];
