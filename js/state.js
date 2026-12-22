/**
 * State Management & Business Logic for Route Sales CRM
 * FMCG Distribution Suite: Food & Cleaning Products, Live GPS Outlets, Route Billing & Loading
 */

const SEED_USERS = [
  {
    "id": "user_admin_001",
    "username": "admin",
    "password": "admin123",
    "fullName": "Super Admin",
    "role": "SUPER_ADMIN",
    "phone": "9876543210",
    "isActive": true,
    "createdAt": "2026-01-01"
  },
  {
    "id": "user_agent_101",
    "username": "agent1",
    "password": "pass123",
    "fullName": "Rahul K (Sales Agent)",
    "role": "FIELD_AGENT",
    "phone": "9847123456",
    "baseSalary": 25000,
    "isActive": true,
    "createdAt": "2026-01-15"
  },
  {
    "id": "user_agent_102",
    "username": "agent2",
    "password": "pass123",
    "fullName": "Sujith M (Sales Agent)",
    "role": "FIELD_AGENT",
    "phone": "9847654321",
    "baseSalary": 22000,
    "isActive": true,
    "createdAt": "2026-01-15"
  },
  {
    "id": "user_agent_103",
    "username": "agent3",
    "password": "pass123",
    "fullName": "Pradeep Kumar (Sales Agent)",
    "role": "FIELD_AGENT",
    "phone": "9847998877",
    "baseSalary": 20000,
    "isActive": true,
    "createdAt": "2026-01-15"
  },
  {
    "id": "user_agent_104",
    "username": "agent4",
    "password": "pass123",
    "fullName": "Arun Kumar (Sales Agent)",
    "role": "FIELD_AGENT",
    "phone": "9847334411",
    "baseSalary": 18000,
    "isActive": true,
    "createdAt": "2026-01-15"
  },
  {
    "id": "user_agent_105",
    "username": "agent5",
    "password": "pass123",
    "fullName": "Manoj V (Sales Agent)",
    "role": "FIELD_AGENT",
    "phone": "9847556622",
    "baseSalary": 18000,
    "isActive": true,
    "createdAt": "2026-01-15"
  },
  {
    "id": "user_agent_106",
    "username": "agent6",
    "password": "pass123",
    "fullName": "Nikhil Raj (Sales Agent)",
    "role": "FIELD_AGENT",
    "phone": "9847778833",
    "baseSalary": 16000,
    "isActive": true,
    "createdAt": "2026-01-15"
  },
  {
    "id": "user_billing_201",
    "username": "billing1",
    "password": "pass123",
    "fullName": "Anjali P (Billing & Accounts)",
    "role": "BILLING_STAFF",
    "phone": "9745112233",
    "baseSalary": 24000,
    "isActive": true,
    "createdAt": "2026-01-10"
  }
];

const SEED_ROUTES = [
  {
    "id": "route_1",
    "name": "Calicut City Route",
    "area": "Palayam, Mavoor Road, SM Street, Mananchira"
  },
  {
    "id": "route_2",
    "name": "Koyilandy Coastal Route",
    "area": "Elathur, Kappad, Koyilandy Town, Moodadi"
  },
  {
    "id": "route_3",
    "name": "Feroke - Ramanattukara Route",
    "area": "Feroke Town, Ramanattukara, Pantheerankavu"
  },
  {
    "id": "route_4",
    "name": "Beypore Port Route",
    "area": "Kallayi, Meenchanda, Arakkinar, Beypore Harbour"
  },
  {
    "id": "route_5",
    "name": "Vadakara Highway Route",
    "area": "Payyoli, Iringal, Vadakara Commercial Center"
  },
  {
    "id": "route_6",
    "name": "Thamarassery Hill Route",
    "area": "Koduvally, Thamarassery, Adivaram"
  },
  {
    "id": "route_7",
    "name": "Balussery Route",
    "area": "Atholi, Ulliyeri, Balussery Town"
  },
  {
    "id": "route_8",
    "name": "Kunnamangalam Metro Route",
    "area": "Chevayur, Medical College, Kunnamangalam"
  },
  {
    "id": "route_9",
    "name": "Koduvally Gold Market Route",
    "area": "Eranhikkal, Kakkodi, Koduvally Market"
  },
  {
    "id": "route_10",
    "name": "Nadakkavu - Kannur Road Route",
    "area": "Vellayil, Nadakkavu, Puthiyangadi, Pavangad"
  }
];

const SEED_SHOPS = [
  {
    "id": "shop_1",
    "routeId": "route_1",
    "routeName": "Calicut City Route",
    "name": "Royal Bakers & Cool Bar",
    "ownerName": "Raveendran P",
    "phone": "9846384043",
    "address": "Palayam, Kozhikode",
    "latitude": 11.265,
    "longitude": 75.782,
    "createdBy": "user_agent_101",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_2",
    "routeId": "route_1",
    "routeName": "Calicut City Route",
    "name": "Green Stores Provision",
    "ownerName": "K.P. Narayanan",
    "phone": "9846672763",
    "address": "Mavoor Road, Kozhikode",
    "latitude": 11.28,
    "longitude": 75.794,
    "createdBy": "user_agent_102",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_3",
    "routeId": "route_1",
    "routeName": "Calicut City Route",
    "name": "SM Hyper Supermarket",
    "ownerName": "Biju Varma",
    "phone": "9846718896",
    "address": "SM Street, Kozhikode",
    "latitude": 11.295,
    "longitude": 75.806,
    "createdBy": "user_agent_103",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_4",
    "routeId": "route_1",
    "routeName": "Calicut City Route",
    "name": "Metro Bakers & Cafe",
    "ownerName": "Suresh Kumar",
    "phone": "9846180114",
    "address": "Mananchira, Kozhikode",
    "latitude": 11.31,
    "longitude": 75.818,
    "createdBy": "user_agent_104",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_5",
    "routeId": "route_1",
    "routeName": "Calicut City Route",
    "name": "Malabar Spices & Dryfruits",
    "ownerName": "George Thomas",
    "phone": "9846490301",
    "address": "Palayam, Kozhikode",
    "latitude": 11.325,
    "longitude": 75.83,
    "createdBy": "user_agent_105",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_6",
    "routeId": "route_1",
    "routeName": "Calicut City Route",
    "name": "City Centre Mart",
    "ownerName": "Raveendran P",
    "phone": "9846876838",
    "address": "Mavoor Road, Kozhikode",
    "latitude": 11.34,
    "longitude": 75.842,
    "createdBy": "user_agent_106",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_7",
    "routeId": "route_2",
    "routeName": "Koyilandy Coastal Route",
    "name": "Coastal Hypermarket",
    "ownerName": "Suresh Kumar",
    "phone": "9846298889",
    "address": "Elathur, Kozhikode",
    "latitude": 11.355,
    "longitude": 75.854,
    "createdBy": "user_agent_101",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_8",
    "routeId": "route_2",
    "routeName": "Koyilandy Coastal Route",
    "name": "Kappad Beach Traders",
    "ownerName": "George Thomas",
    "phone": "9846836975",
    "address": "Kappad, Kozhikode",
    "latitude": 11.37,
    "longitude": 75.866,
    "createdBy": "user_agent_102",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_9",
    "routeId": "route_2",
    "routeName": "Koyilandy Coastal Route",
    "name": "Seaside Daily Needs",
    "ownerName": "Raveendran P",
    "phone": "9846558483",
    "address": "Koyilandy Town, Kozhikode",
    "latitude": 11.385,
    "longitude": 75.878,
    "createdBy": "user_agent_103",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_10",
    "routeId": "route_2",
    "routeName": "Koyilandy Coastal Route",
    "name": "Koyilandy General Store",
    "ownerName": "K.P. Narayanan",
    "phone": "9846791683",
    "address": "Moodadi, Kozhikode",
    "latitude": 11.4,
    "longitude": 75.89,
    "createdBy": "user_agent_104",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_11",
    "routeId": "route_2",
    "routeName": "Koyilandy Coastal Route",
    "name": "Highway Provision Hub",
    "ownerName": "Biju Varma",
    "phone": "9846410216",
    "address": "Elathur, Kozhikode",
    "latitude": 11.415,
    "longitude": 75.902,
    "createdBy": "user_agent_105",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_12",
    "routeId": "route_2",
    "routeName": "Koyilandy Coastal Route",
    "name": "Marina Fresh Mart",
    "ownerName": "Suresh Kumar",
    "phone": "9846385945",
    "address": "Kappad, Kozhikode",
    "latitude": 11.43,
    "longitude": 75.914,
    "createdBy": "user_agent_106",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_13",
    "routeId": "route_3",
    "routeName": "Feroke - Ramanattukara Route",
    "name": "Feroke River Mart",
    "ownerName": "K.P. Narayanan",
    "phone": "9846476662",
    "address": "Feroke Town, Kozhikode",
    "latitude": 11.445,
    "longitude": 75.926,
    "createdBy": "user_agent_101",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_14",
    "routeId": "route_3",
    "routeName": "Feroke - Ramanattukara Route",
    "name": "Ramanattukara Junction Store",
    "ownerName": "Biju Varma",
    "phone": "9846270928",
    "address": "Ramanattukara, Kozhikode",
    "latitude": 11.46,
    "longitude": 75.938,
    "createdBy": "user_agent_102",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_15",
    "routeId": "route_3",
    "routeName": "Feroke - Ramanattukara Route",
    "name": "Chaliyam Fresh Provisions",
    "ownerName": "Suresh Kumar",
    "phone": "9846724817",
    "address": "Pantheerankavu, Kozhikode",
    "latitude": 11.475,
    "longitude": 75.95,
    "createdBy": "user_agent_103",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_16",
    "routeId": "route_3",
    "routeName": "Feroke - Ramanattukara Route",
    "name": "Modern Food World",
    "ownerName": "George Thomas",
    "phone": "9846696379",
    "address": "Feroke Town, Kozhikode",
    "latitude": 11.49,
    "longitude": 75.962,
    "createdBy": "user_agent_104",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_17",
    "routeId": "route_3",
    "routeName": "Feroke - Ramanattukara Route",
    "name": "Highway Corner Mart",
    "ownerName": "Raveendran P",
    "phone": "9846922555",
    "address": "Ramanattukara, Kozhikode",
    "latitude": 11.505,
    "longitude": 75.974,
    "createdBy": "user_agent_105",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_18",
    "routeId": "route_3",
    "routeName": "Feroke - Ramanattukara Route",
    "name": "Sunrise Wholesale Mart",
    "ownerName": "K.P. Narayanan",
    "phone": "9846833241",
    "address": "Pantheerankavu, Kozhikode",
    "latitude": 11.52,
    "longitude": 75.986,
    "createdBy": "user_agent_106",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_19",
    "routeId": "route_4",
    "routeName": "Beypore Port Route",
    "name": "Beypore Port Provisions",
    "ownerName": "George Thomas",
    "phone": "9846327681",
    "address": "Kallayi, Kozhikode",
    "latitude": 11.535,
    "longitude": 75.998,
    "createdBy": "user_agent_101",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_20",
    "routeId": "route_4",
    "routeName": "Beypore Port Route",
    "name": "Harbour View Coolbar",
    "ownerName": "Raveendran P",
    "phone": "9846335216",
    "address": "Meenchanda, Kozhikode",
    "latitude": 11.55,
    "longitude": 76.01,
    "createdBy": "user_agent_102",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_21",
    "routeId": "route_4",
    "routeName": "Beypore Port Route",
    "name": "Kallayi Timber Mart Grocery",
    "ownerName": "K.P. Narayanan",
    "phone": "9846672834",
    "address": "Arakkinar, Kozhikode",
    "latitude": 11.565,
    "longitude": 76.022,
    "createdBy": "user_agent_103",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_22",
    "routeId": "route_4",
    "routeName": "Beypore Port Route",
    "name": "Arakkinar Super Store",
    "ownerName": "Biju Varma",
    "phone": "9846654497",
    "address": "Beypore Harbour, Kozhikode",
    "latitude": 11.58,
    "longitude": 76.034,
    "createdBy": "user_agent_104",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_23",
    "routeId": "route_4",
    "routeName": "Beypore Port Route",
    "name": "Meenchanda Daily Needs",
    "ownerName": "Suresh Kumar",
    "phone": "9846747392",
    "address": "Kallayi, Kozhikode",
    "latitude": 11.595,
    "longitude": 76.046,
    "createdBy": "user_agent_105",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_24",
    "routeId": "route_4",
    "routeName": "Beypore Port Route",
    "name": "Fisherman Port Corner",
    "ownerName": "George Thomas",
    "phone": "9846626465",
    "address": "Meenchanda, Kozhikode",
    "latitude": 11.61,
    "longitude": 76.058,
    "createdBy": "user_agent_106",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_25",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "name": "Vadakara Central Hypermarket",
    "ownerName": "Biju Varma",
    "phone": "9846234021",
    "address": "Payyoli, Kozhikode",
    "latitude": 11.625,
    "longitude": 76.07,
    "createdBy": "user_agent_101",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_26",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "name": "Payyoli Express Store",
    "ownerName": "Suresh Kumar",
    "phone": "9846664795",
    "address": "Iringal, Kozhikode",
    "latitude": 11.64,
    "longitude": 76.082,
    "createdBy": "user_agent_102",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_27",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "name": "Iringal Craft & Spices",
    "ownerName": "George Thomas",
    "phone": "9846534468",
    "address": "Vadakara Commercial Center, Kozhikode",
    "latitude": 11.655,
    "longitude": 76.094,
    "createdBy": "user_agent_103",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_28",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "name": "Kottakkal Agencies Vadakara",
    "ownerName": "Raveendran P",
    "phone": "9846266752",
    "address": "Payyoli, Kozhikode",
    "latitude": 11.67,
    "longitude": 76.106,
    "createdBy": "user_agent_104",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_29",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "name": "Grand Bazaar Provisions",
    "ownerName": "K.P. Narayanan",
    "phone": "9846706156",
    "address": "Iringal, Kozhikode",
    "latitude": 11.685,
    "longitude": 76.118,
    "createdBy": "user_agent_105",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_30",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "name": "Malabar Coast Retailers",
    "ownerName": "Biju Varma",
    "phone": "9846662325",
    "address": "Vadakara Commercial Center, Kozhikode",
    "latitude": 11.7,
    "longitude": 76.13,
    "createdBy": "user_agent_106",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_31",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "name": "Thamarassery Ghat Store",
    "ownerName": "Raveendran P",
    "phone": "9846640296",
    "address": "Koduvally, Kozhikode",
    "latitude": 11.715,
    "longitude": 76.142,
    "createdBy": "user_agent_101",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_32",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "name": "Wayanad View Provision",
    "ownerName": "K.P. Narayanan",
    "phone": "9846696026",
    "address": "Thamarassery, Kozhikode",
    "latitude": 11.73,
    "longitude": 76.154,
    "createdBy": "user_agent_102",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_33",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "name": "Hilltop Fresh Mart",
    "ownerName": "Biju Varma",
    "phone": "9846697609",
    "address": "Adivaram, Kozhikode",
    "latitude": 11.745,
    "longitude": 76.166,
    "createdBy": "user_agent_103",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_34",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "name": "Adivaram Spices Hub",
    "ownerName": "Suresh Kumar",
    "phone": "9846444352",
    "address": "Koduvally, Kozhikode",
    "latitude": 11.76,
    "longitude": 76.178,
    "createdBy": "user_agent_104",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_35",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "name": "Koduvally Valley Bakers",
    "ownerName": "George Thomas",
    "phone": "9846178699",
    "address": "Thamarassery, Kozhikode",
    "latitude": 11.775,
    "longitude": 76.19,
    "createdBy": "user_agent_105",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_36",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "name": "Mountain View Mart",
    "ownerName": "Raveendran P",
    "phone": "9846752259",
    "address": "Adivaram, Kozhikode",
    "latitude": 11.79,
    "longitude": 76.202,
    "createdBy": "user_agent_106",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_37",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "name": "Balussery Town Supermarket",
    "ownerName": "Suresh Kumar",
    "phone": "9846345775",
    "address": "Atholi, Kozhikode",
    "latitude": 11.805,
    "longitude": 76.214,
    "createdBy": "user_agent_101",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_38",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "name": "Atholi Junction Provisions",
    "ownerName": "George Thomas",
    "phone": "9846779370",
    "address": "Ulliyeri, Kozhikode",
    "latitude": 11.82,
    "longitude": 76.226,
    "createdBy": "user_agent_102",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_39",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "name": "Ulliyeri Central Store",
    "ownerName": "Raveendran P",
    "phone": "9846813344",
    "address": "Balussery Town, Kozhikode",
    "latitude": 11.835,
    "longitude": 76.238,
    "createdBy": "user_agent_103",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_40",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "name": "Evergreen Daily Market",
    "ownerName": "K.P. Narayanan",
    "phone": "9846140869",
    "address": "Atholi, Kozhikode",
    "latitude": 11.85,
    "longitude": 76.25,
    "createdBy": "user_agent_104",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_41",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "name": "New Kerala Store",
    "ownerName": "Biju Varma",
    "phone": "9846993607",
    "address": "Ulliyeri, Kozhikode",
    "latitude": 11.865,
    "longitude": 76.262,
    "createdBy": "user_agent_105",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_42",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "name": "Valley View Groceries",
    "ownerName": "Suresh Kumar",
    "phone": "9846692286",
    "address": "Balussery Town, Kozhikode",
    "latitude": 11.88,
    "longitude": 76.274,
    "createdBy": "user_agent_106",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_43",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "name": "Kunnamangalam Metro Mart",
    "ownerName": "K.P. Narayanan",
    "phone": "9846732556",
    "address": "Chevayur, Kozhikode",
    "latitude": 11.895,
    "longitude": 76.286,
    "createdBy": "user_agent_101",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_44",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "name": "Medical College Corner Store",
    "ownerName": "Biju Varma",
    "phone": "9846923285",
    "address": "Medical College, Kozhikode",
    "latitude": 11.91,
    "longitude": 76.298,
    "createdBy": "user_agent_102",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_45",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "name": "Chevayur Fresh Basket",
    "ownerName": "Suresh Kumar",
    "phone": "9846304949",
    "address": "Kunnamangalam, Kozhikode",
    "latitude": 11.925,
    "longitude": 76.31,
    "createdBy": "user_agent_103",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_46",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "name": "Campus Super Store",
    "ownerName": "George Thomas",
    "phone": "9846531827",
    "address": "Chevayur, Kozhikode",
    "latitude": 11.94,
    "longitude": 76.322,
    "createdBy": "user_agent_104",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_47",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "name": "IIM Road Provision",
    "ownerName": "Raveendran P",
    "phone": "9846416108",
    "address": "Medical College, Kozhikode",
    "latitude": 11.955,
    "longitude": 76.334,
    "createdBy": "user_agent_105",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_48",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "name": "Cyberpark Daily Needs",
    "ownerName": "K.P. Narayanan",
    "phone": "9846769675",
    "address": "Kunnamangalam, Kozhikode",
    "latitude": 11.97,
    "longitude": 76.346,
    "createdBy": "user_agent_106",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_49",
    "routeId": "route_9",
    "routeName": "Koduvally Gold Market Route",
    "name": "Koduvally Gold Market Grocery",
    "ownerName": "George Thomas",
    "phone": "9846754810",
    "address": "Eranhikkal, Kozhikode",
    "latitude": 11.985,
    "longitude": 76.358,
    "createdBy": "user_agent_101",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_50",
    "routeId": "route_9",
    "routeName": "Koduvally Gold Market Route",
    "name": "Eranhikkal Spices & Bakery",
    "ownerName": "Raveendran P",
    "phone": "9846112916",
    "address": "Kakkodi, Kozhikode",
    "latitude": 12.0,
    "longitude": 76.37,
    "createdBy": "user_agent_102",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_51",
    "routeId": "route_9",
    "routeName": "Koduvally Gold Market Route",
    "name": "Kakkodi Junction Market",
    "ownerName": "K.P. Narayanan",
    "phone": "9846949482",
    "address": "Koduvally Market, Kozhikode",
    "latitude": 12.015,
    "longitude": 76.382,
    "createdBy": "user_agent_103",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_52",
    "routeId": "route_9",
    "routeName": "Koduvally Gold Market Route",
    "name": "Jewel Street Mart",
    "ownerName": "Biju Varma",
    "phone": "9846541311",
    "address": "Eranhikkal, Kozhikode",
    "latitude": 12.03,
    "longitude": 76.394,
    "createdBy": "user_agent_104",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_53",
    "routeId": "route_9",
    "routeName": "Koduvally Gold Market Route",
    "name": "Prestige Food Point",
    "ownerName": "Suresh Kumar",
    "phone": "9846876125",
    "address": "Kakkodi, Kozhikode",
    "latitude": 12.045,
    "longitude": 76.406,
    "createdBy": "user_agent_105",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_54",
    "routeId": "route_9",
    "routeName": "Koduvally Gold Market Route",
    "name": "Gold Crest Provisions",
    "ownerName": "George Thomas",
    "phone": "9846435145",
    "address": "Koduvally Market, Kozhikode",
    "latitude": 12.06,
    "longitude": 76.418,
    "createdBy": "user_agent_106",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_55",
    "routeId": "route_10",
    "routeName": "Nadakkavu - Kannur Road Route",
    "name": "Nadakkavu High Street Store",
    "ownerName": "Biju Varma",
    "phone": "9846203758",
    "address": "Vellayil, Kozhikode",
    "latitude": 12.075,
    "longitude": 76.43,
    "createdBy": "user_agent_101",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_56",
    "routeId": "route_10",
    "routeName": "Nadakkavu - Kannur Road Route",
    "name": "Vellayil Coastal Provisions",
    "ownerName": "Suresh Kumar",
    "phone": "9846575261",
    "address": "Nadakkavu, Kozhikode",
    "latitude": 12.09,
    "longitude": 76.442,
    "createdBy": "user_agent_102",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_57",
    "routeId": "route_10",
    "routeName": "Nadakkavu - Kannur Road Route",
    "name": "Puthiyangadi Beach Mart",
    "ownerName": "George Thomas",
    "phone": "9846150549",
    "address": "Puthiyangadi, Kozhikode",
    "latitude": 12.105,
    "longitude": 76.454,
    "createdBy": "user_agent_103",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_58",
    "routeId": "route_10",
    "routeName": "Nadakkavu - Kannur Road Route",
    "name": "Pavangad Super Store",
    "ownerName": "Raveendran P",
    "phone": "9846200553",
    "address": "Pavangad, Kozhikode",
    "latitude": 12.12,
    "longitude": 76.466,
    "createdBy": "user_agent_104",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_59",
    "routeId": "route_10",
    "routeName": "Nadakkavu - Kannur Road Route",
    "name": "Kannur Road Wholesale",
    "ownerName": "K.P. Narayanan",
    "phone": "9846494111",
    "address": "Vellayil, Kozhikode",
    "latitude": 12.135,
    "longitude": 76.478,
    "createdBy": "user_agent_105",
    "createdAt": "2026-01-10"
  },
  {
    "id": "shop_60",
    "routeId": "route_10",
    "routeName": "Nadakkavu - Kannur Road Route",
    "name": "North Malabar Traders",
    "ownerName": "Biju Varma",
    "phone": "9846314287",
    "address": "Nadakkavu, Kozhikode",
    "latitude": 12.15,
    "longitude": 76.49,
    "createdBy": "user_agent_106",
    "createdAt": "2026-01-10"
  }
];

const SEED_PRODUCTS = [
  {
    "id": "prod_food_1",
    "sku": "#FMCG-RICE-01",
    "name": "Premium Basmati Rice (5 Kg)",
    "category": "Food Products",
    "distributor": "Malabar Agro Mills",
    "unit": "Bag",
    "costPrice": 380.0,
    "price": 450.0,
    "currentStock": 1450,
    "minAlertLevel": 50,
    "totalAddedStock": 1800,
    "gstRate": 5,
    "icon": "package"
  },
  {
    "id": "prod_food_2",
    "sku": "#FMCG-ATTA-02",
    "name": "Chakki Fresh Wheat Atta (10 Kg)",
    "category": "Food Products",
    "distributor": "Aashirvad Feeds",
    "unit": "Bag",
    "costPrice": 340.0,
    "price": 395.0,
    "currentStock": 1200,
    "minAlertLevel": 40,
    "totalAddedStock": 1500,
    "gstRate": 5,
    "icon": "package"
  },
  {
    "id": "prod_food_3",
    "sku": "#FMCG-OIL-03",
    "name": "Refined Sunflower Cooking Oil (1L)",
    "category": "Food Products",
    "distributor": "Sun Agro Industries",
    "unit": "Pouch",
    "costPrice": 115.0,
    "price": 138.0,
    "currentStock": 2500,
    "minAlertLevel": 100,
    "totalAddedStock": 3000,
    "gstRate": 5,
    "icon": "droplet"
  },
  {
    "id": "prod_food_4",
    "sku": "#FMCG-COCOIL-04",
    "name": "Pure Coconut Oil Special (1L)",
    "category": "Food Products",
    "distributor": "Kera Keralam Co",
    "unit": "Bottle",
    "costPrice": 185.0,
    "price": 220.0,
    "currentStock": 1850,
    "minAlertLevel": 60,
    "totalAddedStock": 2200,
    "gstRate": 5,
    "icon": "droplet"
  },
  {
    "id": "prod_food_5",
    "sku": "#FMCG-CHIPS-05",
    "name": "Malabar Special Banana Chips (500g)",
    "category": "Food Products",
    "distributor": "Malabar Agro Mills",
    "unit": "Pkt",
    "costPrice": 120.0,
    "price": 155.0,
    "currentStock": 850,
    "minAlertLevel": 40,
    "totalAddedStock": 1100,
    "gstRate": 12,
    "icon": "cookie"
  },
  {
    "id": "prod_food_6",
    "sku": "#FMCG-MIXT-06",
    "name": "Kerala Spicy Mixture (500g)",
    "category": "Food Products",
    "distributor": "Malabar Agro Mills",
    "unit": "Pkt",
    "costPrice": 95.0,
    "price": 125.0,
    "currentStock": 920,
    "minAlertLevel": 40,
    "totalAddedStock": 1200,
    "gstRate": 12,
    "icon": "cookie"
  },
  {
    "id": "prod_food_7",
    "sku": "#FMCG-COFFEE-07",
    "name": "Pure Filter Coffee Powder (500g)",
    "category": "Food Products",
    "distributor": "Wayanad Plantations",
    "unit": "Pkt",
    "costPrice": 210.0,
    "price": 260.0,
    "currentStock": 640,
    "minAlertLevel": 30,
    "totalAddedStock": 800,
    "gstRate": 5,
    "icon": "coffee"
  },
  {
    "id": "prod_food_8",
    "sku": "#FMCG-CHILLI-08",
    "name": "Kashmiri Chilli Powder (1 Kg)",
    "category": "Food Products",
    "distributor": "Eastern Spices Hub",
    "unit": "Pkt",
    "costPrice": 280.0,
    "price": 340.0,
    "currentStock": 750,
    "minAlertLevel": 30,
    "totalAddedStock": 900,
    "gstRate": 5,
    "icon": "flame"
  },
  {
    "id": "prod_food_9",
    "sku": "#FMCG-HALWA-09",
    "name": "Calicut Black Halwa (1 Kg Box)",
    "category": "Food Products",
    "distributor": "Sweet City Bakers",
    "unit": "Box",
    "costPrice": 220.0,
    "price": 290.0,
    "currentStock": 0,
    "minAlertLevel": 20,
    "totalAddedStock": 400,
    "gstRate": 5,
    "icon": "cake"
  },
  {
    "id": "prod_food_10",
    "sku": "#FMCG-CASHEW-10",
    "name": "Roasted Cashew Nuts W320 (500g)",
    "category": "Food Products",
    "distributor": "Kollam Cashews Ltd",
    "unit": "Box",
    "costPrice": 380.0,
    "price": 460.0,
    "currentStock": 0,
    "minAlertLevel": 25,
    "totalAddedStock": 350,
    "gstRate": 12,
    "icon": "nuts"
  },
  {
    "id": "prod_clean_1",
    "sku": "#CLN-DET-11",
    "name": "Heavy Duty Laundry Detergent (5 Kg)",
    "category": "Cleaning Products",
    "distributor": "Hygienix Solutions",
    "unit": "Bag",
    "costPrice": 320.0,
    "price": 399.0,
    "currentStock": 1600,
    "minAlertLevel": 60,
    "totalAddedStock": 2000,
    "gstRate": 18,
    "icon": "sparkles"
  },
  {
    "id": "prod_clean_2",
    "sku": "#CLN-DISH-12",
    "name": "Dishwash Gel Lemon Fresh (1 Litre)",
    "category": "Cleaning Products",
    "distributor": "CleanMax Care",
    "unit": "Bottle",
    "costPrice": 110.0,
    "price": 145.0,
    "currentStock": 2100,
    "minAlertLevel": 80,
    "totalAddedStock": 2600,
    "gstRate": 18,
    "icon": "shield"
  },
  {
    "id": "prod_clean_3",
    "sku": "#CLN-FLOOR-13",
    "name": "Pine Disinfectant Floor Cleaner (5L)",
    "category": "Cleaning Products",
    "distributor": "CleanMax Care",
    "unit": "Can",
    "costPrice": 290.0,
    "price": 380.0,
    "currentStock": 1350,
    "minAlertLevel": 50,
    "totalAddedStock": 1700,
    "gstRate": 18,
    "icon": "spray-can"
  },
  {
    "id": "prod_clean_4",
    "sku": "#CLN-TOILET-14",
    "name": "Toilet Bowl Power Cleaner (500ml)",
    "category": "Cleaning Products",
    "distributor": "Hygienix Solutions",
    "unit": "Bottle",
    "costPrice": 62.0,
    "price": 85.0,
    "currentStock": 2800,
    "minAlertLevel": 100,
    "totalAddedStock": 3400,
    "gstRate": 18,
    "icon": "shield"
  },
  {
    "id": "prod_clean_5",
    "sku": "#CLN-GLASS-15",
    "name": "Glass & Shiny Surface Cleaner (500ml)",
    "category": "Cleaning Products",
    "distributor": "CleanMax Care",
    "unit": "Bottle",
    "costPrice": 75.0,
    "price": 99.0,
    "currentStock": 1950,
    "minAlertLevel": 75,
    "totalAddedStock": 2400,
    "gstRate": 18,
    "icon": "spray-can"
  },
  {
    "id": "prod_clean_6",
    "sku": "#CLN-HAND-16",
    "name": "Antibacterial Handwash Refill (5L)",
    "category": "Cleaning Products",
    "distributor": "Hygienix Solutions",
    "unit": "Can",
    "costPrice": 340.0,
    "price": 440.0,
    "currentStock": 980,
    "minAlertLevel": 40,
    "totalAddedStock": 1300,
    "gstRate": 18,
    "icon": "heart"
  },
  {
    "id": "prod_clean_7",
    "sku": "#CLN-MOP-17",
    "name": "Spin Mop with Stainless Bucket",
    "category": "Cleaning Products",
    "distributor": "CleanMax Care",
    "unit": "Set",
    "costPrice": 480.0,
    "price": 650.0,
    "currentStock": 420,
    "minAlertLevel": 25,
    "totalAddedStock": 600,
    "gstRate": 18,
    "icon": "brush"
  },
  {
    "id": "prod_clean_8",
    "sku": "#CLN-BLEACH-18",
    "name": "Bleach & Stain Remover (1 Litre)",
    "category": "Cleaning Products",
    "distributor": "Hygienix Solutions",
    "unit": "Bottle",
    "costPrice": 90.0,
    "price": 125.0,
    "currentStock": 1500,
    "minAlertLevel": 50,
    "totalAddedStock": 1800,
    "gstRate": 18,
    "icon": "zap"
  }
];

const SEED_REJECTIONS = [
  {
    "id": "rej_1",
    "channel": "Transit Damage",
    "label": "Transit Damage",
    "count": 85,
    "color": "teal",
    "description": "Crushed boxes or leaking containers during route transport"
  },
  {
    "id": "rej_2",
    "channel": "Expiry & Seal Breach",
    "label": "Expiry / Seal Breach",
    "count": 45,
    "color": "sky",
    "description": "Damaged seals or shelf expiration returns"
  },
  {
    "id": "rej_3",
    "channel": "Customer Rejection",
    "label": "Retailer Return",
    "count": 55,
    "color": "navy",
    "description": "Retail outlet overstock or incorrect order booked"
  }
];

const SEED_STOCK_LOGS = [
  {
    "id": "stock_log_1",
    "productId": "prod_food_1",
    "productName": "Premium Basmati Rice (5 Kg)",
    "quantityAdded": 500,
    "addedByStaffId": "user_admin_001",
    "addedByName": "Super Admin",
    "addedAt": "2026-10-10",
    "notes": "Direct Mill Supply Intake Batch 1"
  },
  {
    "id": "stock_log_2",
    "productId": "prod_clean_1",
    "productName": "Heavy Duty Laundry Detergent (5 Kg)",
    "quantityAdded": 400,
    "addedByStaffId": "user_admin_001",
    "addedByName": "Super Admin",
    "addedAt": "2026-10-15",
    "notes": "Hygienix Factory Consignment"
  },
  {
    "id": "stock_log_3",
    "productId": "prod_clean_3",
    "productName": "Pine Disinfectant Floor Cleaner (5L)",
    "quantityAdded": 300,
    "addedByStaffId": "user_admin_001",
    "addedByName": "Super Admin",
    "addedAt": "2026-10-18",
    "notes": "CleanMax bulk dispatch intake"
  }
];

const SEED_ORDERS = [
  {
    "id": "ord_1001",
    "invoiceNumber": "INV-2026-1001",
    "shopId": "shop_41",
    "shopName": "New Kerala Store",
    "shopAddress": "Ulliyeri, Kozhikode",
    "shopPhone": "9846993607",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "PENDING",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS4257B1Z9",
    "subtotalAmount": 4760.0,
    "discountAmount": 345,
    "gstAmount": 856.8,
    "totalAmount": 5616.8,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_8",
        "productName": "Kashmiri Chilli Powder (1 Kg)",
        "quantity": 13,
        "originalPrice": 340.0,
        "unitPrice": 315.0,
        "discountPerUnit": 25,
        "subtotal": 4095.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_8",
        "productName": "Bleach & Stain Remover (1 Litre)",
        "quantity": 3,
        "originalPrice": 125.0,
        "unitPrice": 125.0,
        "discountPerUnit": 0,
        "subtotal": 375.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 2,
        "originalPrice": 155.0,
        "unitPrice": 145.0,
        "discountPerUnit": 10,
        "subtotal": 290.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T09:57:00.000Z",
    "billedAt": null,
    "billedBy": null
  },
  {
    "id": "ord_1002",
    "invoiceNumber": "INV-2026-1002",
    "shopId": "shop_27",
    "shopName": "Iringal Craft & Spices",
    "shopAddress": "Vadakara Commercial Center, Kozhikode",
    "shopPhone": "9846534468",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCS5333B1Z1",
    "subtotalAmount": 5085.0,
    "discountAmount": 70,
    "gstAmount": 610.2,
    "totalAmount": 5695.2,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_1",
        "productName": "Premium Basmati Rice (5 Kg)",
        "quantity": 7,
        "originalPrice": 450.0,
        "unitPrice": 440.0,
        "discountPerUnit": 10,
        "subtotal": 3080.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_6",
        "productName": "Kerala Spicy Mixture (500g)",
        "quantity": 14,
        "originalPrice": 125.0,
        "unitPrice": 125.0,
        "discountPerUnit": 0,
        "subtotal": 1750.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_4",
        "productName": "Toilet Bowl Power Cleaner (500ml)",
        "quantity": 3,
        "originalPrice": 85.0,
        "unitPrice": 85.0,
        "discountPerUnit": 0,
        "subtotal": 255.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T16:47:00.000Z",
    "billedAt": "2026-10-24T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1003",
    "invoiceNumber": "INV-2026-1003",
    "shopId": "shop_47",
    "shopName": "IIM Road Provision",
    "shopAddress": "Medical College, Kozhikode",
    "shopPhone": "9846416108",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "PENDING",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 4343.0,
    "discountAmount": 125,
    "gstAmount": 0.0,
    "totalAmount": 4343.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_food_3",
        "productName": "Refined Sunflower Cooking Oil (1L)",
        "quantity": 11,
        "originalPrice": 138.0,
        "unitPrice": 133.0,
        "discountPerUnit": 5,
        "subtotal": 1463.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_10",
        "productName": "Roasted Cashew Nuts W320 (500g)",
        "quantity": 2,
        "originalPrice": 460.0,
        "unitPrice": 460.0,
        "discountPerUnit": 0,
        "subtotal": 920.0,
        "isShortage": true
      },
      {
        "productId": "prod_clean_2",
        "productName": "Dishwash Gel Lemon Fresh (1 Litre)",
        "quantity": 14,
        "originalPrice": 145.0,
        "unitPrice": 140.0,
        "discountPerUnit": 5,
        "subtotal": 1960.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T17:17:00.000Z",
    "billedAt": null,
    "billedBy": null
  },
  {
    "id": "ord_1004",
    "invoiceNumber": "INV-2026-1004",
    "shopId": "shop_25",
    "shopName": "Vadakara Central Hypermarket",
    "shopAddress": "Payyoli, Kozhikode",
    "shopPhone": "9846234021",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "PENDING",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCS8573B1Z7",
    "subtotalAmount": 10190.0,
    "discountAmount": 120,
    "gstAmount": 509.5,
    "totalAmount": 10699.5,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_6",
        "productName": "Kerala Spicy Mixture (500g)",
        "quantity": 5,
        "originalPrice": 125.0,
        "unitPrice": 125.0,
        "discountPerUnit": 0,
        "subtotal": 625.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_2",
        "productName": "Dishwash Gel Lemon Fresh (1 Litre)",
        "quantity": 13,
        "originalPrice": 145.0,
        "unitPrice": 145.0,
        "discountPerUnit": 0,
        "subtotal": 1885.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_7",
        "productName": "Spin Mop with Stainless Bucket",
        "quantity": 12,
        "originalPrice": 650.0,
        "unitPrice": 640.0,
        "discountPerUnit": 10,
        "subtotal": 7680.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T16:50:00.000Z",
    "billedAt": null,
    "billedBy": null
  },
  {
    "id": "ord_1005",
    "invoiceNumber": "INV-2026-1005",
    "shopId": "shop_18",
    "shopName": "Sunrise Wholesale Mart",
    "shopAddress": "Pantheerankavu, Kozhikode",
    "shopPhone": "9846833241",
    "routeId": "route_3",
    "routeName": "Feroke - Ramanattukara Route",
    "agentId": "user_agent_106",
    "agentName": "Nikhil Raj (Sales Agent)",
    "agentUsername": "agent6",
    "status": "PENDING",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS3340B1Z5",
    "subtotalAmount": 8073.0,
    "discountAmount": 220,
    "gstAmount": 1453.14,
    "totalAmount": 9526.14,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_1",
        "productName": "Heavy Duty Laundry Detergent (5 Kg)",
        "quantity": 2,
        "originalPrice": 399.0,
        "unitPrice": 399.0,
        "discountPerUnit": 0,
        "subtotal": 798.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_2",
        "productName": "Chakki Fresh Wheat Atta (10 Kg)",
        "quantity": 8,
        "originalPrice": 395.0,
        "unitPrice": 385.0,
        "discountPerUnit": 10,
        "subtotal": 3080.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_8",
        "productName": "Kashmiri Chilli Powder (1 Kg)",
        "quantity": 11,
        "originalPrice": 340.0,
        "unitPrice": 340.0,
        "discountPerUnit": 0,
        "subtotal": 3740.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_4",
        "productName": "Toilet Bowl Power Cleaner (500ml)",
        "quantity": 7,
        "originalPrice": 85.0,
        "unitPrice": 65.0,
        "discountPerUnit": 20,
        "subtotal": 455.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T17:24:00.000Z",
    "billedAt": null,
    "billedBy": null
  },
  {
    "id": "ord_1006",
    "invoiceNumber": "INV-2026-1006",
    "shopId": "shop_9",
    "shopName": "Seaside Daily Needs",
    "shopAddress": "Koyilandy Town, Kozhikode",
    "shopPhone": "9846558483",
    "routeId": "route_2",
    "routeName": "Koyilandy Coastal Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "PENDING",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 2380.0,
    "discountAmount": 0,
    "gstAmount": 0.0,
    "totalAmount": 2380.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_4",
        "productName": "Toilet Bowl Power Cleaner (500ml)",
        "quantity": 5,
        "originalPrice": 85.0,
        "unitPrice": 85.0,
        "discountPerUnit": 0,
        "subtotal": 425.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_3",
        "productName": "Pine Disinfectant Floor Cleaner (5L)",
        "quantity": 4,
        "originalPrice": 380.0,
        "unitPrice": 380.0,
        "discountPerUnit": 0,
        "subtotal": 1520.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_2",
        "productName": "Dishwash Gel Lemon Fresh (1 Litre)",
        "quantity": 3,
        "originalPrice": 145.0,
        "unitPrice": 145.0,
        "discountPerUnit": 0,
        "subtotal": 435.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T17:44:00.000Z",
    "billedAt": null,
    "billedBy": null
  },
  {
    "id": "ord_1007",
    "invoiceNumber": "INV-2026-1007",
    "shopId": "shop_41",
    "shopName": "New Kerala Store",
    "shopAddress": "Ulliyeri, Kozhikode",
    "shopPhone": "9846993607",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "PENDING",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 5180.0,
    "discountAmount": 250,
    "gstAmount": 0.0,
    "totalAmount": 5180.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_3",
        "productName": "Pine Disinfectant Floor Cleaner (5L)",
        "quantity": 11,
        "originalPrice": 380.0,
        "unitPrice": 380.0,
        "discountPerUnit": 0,
        "subtotal": 4180.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_8",
        "productName": "Bleach & Stain Remover (1 Litre)",
        "quantity": 10,
        "originalPrice": 125.0,
        "unitPrice": 100.0,
        "discountPerUnit": 25,
        "subtotal": 1000.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T15:48:00.000Z",
    "billedAt": null,
    "billedBy": null
  },
  {
    "id": "ord_1008",
    "invoiceNumber": "INV-2026-1008",
    "shopId": "shop_44",
    "shopName": "Medical College Corner Store",
    "shopAddress": "Medical College, Kozhikode",
    "shopPhone": "9846923285",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "agentId": "user_agent_106",
    "agentName": "Nikhil Raj (Sales Agent)",
    "agentUsername": "agent6",
    "status": "PENDING",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 10887.0,
    "discountAmount": 110,
    "gstAmount": 0.0,
    "totalAmount": 10887.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_food_9",
        "productName": "Calicut Black Halwa (1 Kg Box)",
        "quantity": 8,
        "originalPrice": 290.0,
        "unitPrice": 285.0,
        "discountPerUnit": 5,
        "subtotal": 2280.0,
        "isShortage": true
      },
      {
        "productId": "prod_clean_1",
        "productName": "Heavy Duty Laundry Detergent (5 Kg)",
        "quantity": 13,
        "originalPrice": 399.0,
        "unitPrice": 399.0,
        "discountPerUnit": 0,
        "subtotal": 5187.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_4",
        "productName": "Pure Coconut Oil Special (1L)",
        "quantity": 6,
        "originalPrice": 220.0,
        "unitPrice": 220.0,
        "discountPerUnit": 0,
        "subtotal": 1320.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 14,
        "originalPrice": 155.0,
        "unitPrice": 150.0,
        "discountPerUnit": 5,
        "subtotal": 2100.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T10:53:00.000Z",
    "billedAt": null,
    "billedBy": null
  },
  {
    "id": "ord_1009",
    "invoiceNumber": "INV-2026-1009",
    "shopId": "shop_54",
    "shopName": "Gold Crest Provisions",
    "shopAddress": "Koduvally Market, Kozhikode",
    "shopPhone": "9846435145",
    "routeId": "route_9",
    "routeName": "Koduvally Gold Market Route",
    "agentId": "user_agent_106",
    "agentName": "Nikhil Raj (Sales Agent)",
    "agentUsername": "agent6",
    "status": "PENDING",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCS6038B1Z4",
    "subtotalAmount": 2110.0,
    "discountAmount": 350,
    "gstAmount": 105.5,
    "totalAmount": 2215.5,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 14,
        "originalPrice": 155.0,
        "unitPrice": 130.0,
        "discountPerUnit": 25,
        "subtotal": 1820.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_2",
        "productName": "Dishwash Gel Lemon Fresh (1 Litre)",
        "quantity": 2,
        "originalPrice": 145.0,
        "unitPrice": 145.0,
        "discountPerUnit": 0,
        "subtotal": 290.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T17:48:00.000Z",
    "billedAt": null,
    "billedBy": null
  },
  {
    "id": "ord_1010",
    "invoiceNumber": "INV-2026-1010",
    "shopId": "shop_4",
    "shopName": "Metro Bakers & Cafe",
    "shopAddress": "Mananchira, Kozhikode",
    "shopPhone": "9846180114",
    "routeId": "route_1",
    "routeName": "Calicut City Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 11985.0,
    "discountAmount": 250,
    "gstAmount": 0.0,
    "totalAmount": 11985.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_6",
        "productName": "Antibacterial Handwash Refill (5L)",
        "quantity": 12,
        "originalPrice": 440.0,
        "unitPrice": 440.0,
        "discountPerUnit": 0,
        "subtotal": 5280.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_3",
        "productName": "Refined Sunflower Cooking Oil (1L)",
        "quantity": 10,
        "originalPrice": 138.0,
        "unitPrice": 113.0,
        "discountPerUnit": 25,
        "subtotal": 1130.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 15,
        "originalPrice": 155.0,
        "unitPrice": 155.0,
        "discountPerUnit": 0,
        "subtotal": 2325.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_7",
        "productName": "Spin Mop with Stainless Bucket",
        "quantity": 5,
        "originalPrice": 650.0,
        "unitPrice": 650.0,
        "discountPerUnit": 0,
        "subtotal": 3250.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T10:15:00.000Z",
    "billedAt": "2026-10-24T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1011",
    "invoiceNumber": "INV-2026-1011",
    "shopId": "shop_13",
    "shopName": "Feroke River Mart",
    "shopAddress": "Feroke Town, Kozhikode",
    "shopPhone": "9846476662",
    "routeId": "route_3",
    "routeName": "Feroke - Ramanattukara Route",
    "agentId": "user_agent_106",
    "agentName": "Nikhil Raj (Sales Agent)",
    "agentUsername": "agent6",
    "status": "PENDING",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCS2160B1Z9",
    "subtotalAmount": 4878.0,
    "discountAmount": 85,
    "gstAmount": 243.9,
    "totalAmount": 5121.9,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_2",
        "productName": "Dishwash Gel Lemon Fresh (1 Litre)",
        "quantity": 5,
        "originalPrice": 145.0,
        "unitPrice": 130.0,
        "discountPerUnit": 15,
        "subtotal": 650.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_5",
        "productName": "Glass & Shiny Surface Cleaner (500ml)",
        "quantity": 2,
        "originalPrice": 99.0,
        "unitPrice": 99.0,
        "discountPerUnit": 0,
        "subtotal": 198.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_7",
        "productName": "Spin Mop with Stainless Bucket",
        "quantity": 5,
        "originalPrice": 650.0,
        "unitPrice": 650.0,
        "discountPerUnit": 0,
        "subtotal": 3250.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_2",
        "productName": "Chakki Fresh Wheat Atta (10 Kg)",
        "quantity": 2,
        "originalPrice": 395.0,
        "unitPrice": 390.0,
        "discountPerUnit": 5,
        "subtotal": 780.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T13:35:00.000Z",
    "billedAt": null,
    "billedBy": null
  },
  {
    "id": "ord_1012",
    "invoiceNumber": "INV-2026-1012",
    "shopId": "shop_16",
    "shopName": "Modern Food World",
    "shopAddress": "Feroke Town, Kozhikode",
    "shopPhone": "9846696379",
    "routeId": "route_3",
    "routeName": "Feroke - Ramanattukara Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS2612B1Z1",
    "subtotalAmount": 9295.0,
    "discountAmount": 100,
    "gstAmount": 1673.1,
    "totalAmount": 10968.1,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 9,
        "originalPrice": 155.0,
        "unitPrice": 155.0,
        "discountPerUnit": 0,
        "subtotal": 1395.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_6",
        "productName": "Antibacterial Handwash Refill (5L)",
        "quantity": 5,
        "originalPrice": 440.0,
        "unitPrice": 420.0,
        "discountPerUnit": 20,
        "subtotal": 2100.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_8",
        "productName": "Kashmiri Chilli Powder (1 Kg)",
        "quantity": 7,
        "originalPrice": 340.0,
        "unitPrice": 340.0,
        "discountPerUnit": 0,
        "subtotal": 2380.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_3",
        "productName": "Pine Disinfectant Floor Cleaner (5L)",
        "quantity": 9,
        "originalPrice": 380.0,
        "unitPrice": 380.0,
        "discountPerUnit": 0,
        "subtotal": 3420.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T16:23:00.000Z",
    "billedAt": "2026-10-24T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1013",
    "invoiceNumber": "INV-2026-1013",
    "shopId": "shop_26",
    "shopName": "Payyoli Express Store",
    "shopAddress": "Iringal, Kozhikode",
    "shopPhone": "9846664795",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_106",
    "agentName": "Nikhil Raj (Sales Agent)",
    "agentUsername": "agent6",
    "status": "PENDING",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCS2604B1Z1",
    "subtotalAmount": 3440.0,
    "discountAmount": 160,
    "gstAmount": 172.0,
    "totalAmount": 3612.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_7",
        "productName": "Pure Filter Coffee Powder (500g)",
        "quantity": 10,
        "originalPrice": 260.0,
        "unitPrice": 260.0,
        "discountPerUnit": 0,
        "subtotal": 2600.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_8",
        "productName": "Bleach & Stain Remover (1 Litre)",
        "quantity": 8,
        "originalPrice": 125.0,
        "unitPrice": 105.0,
        "discountPerUnit": 20,
        "subtotal": 840.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T14:16:00.000Z",
    "billedAt": null,
    "billedBy": null
  },
  {
    "id": "ord_1014",
    "invoiceNumber": "INV-2026-1014",
    "shopId": "shop_42",
    "shopName": "Valley View Groceries",
    "shopAddress": "Balussery Town, Kozhikode",
    "shopPhone": "9846692286",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "PENDING",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCS7396B1Z5",
    "subtotalAmount": 2400.0,
    "discountAmount": 0,
    "gstAmount": 288.0,
    "totalAmount": 2688.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_6",
        "productName": "Kerala Spicy Mixture (500g)",
        "quantity": 9,
        "originalPrice": 125.0,
        "unitPrice": 125.0,
        "discountPerUnit": 0,
        "subtotal": 1125.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_4",
        "productName": "Toilet Bowl Power Cleaner (500ml)",
        "quantity": 15,
        "originalPrice": 85.0,
        "unitPrice": 85.0,
        "discountPerUnit": 0,
        "subtotal": 1275.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T09:15:00.000Z",
    "billedAt": null,
    "billedBy": null
  },
  {
    "id": "ord_1015",
    "invoiceNumber": "INV-2026-1015",
    "shopId": "shop_60",
    "shopName": "North Malabar Traders",
    "shopAddress": "Nadakkavu, Kozhikode",
    "shopPhone": "9846314287",
    "routeId": "route_10",
    "routeName": "Nadakkavu - Kannur Road Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "PENDING",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS1931B1Z9",
    "subtotalAmount": 6270.0,
    "discountAmount": 70,
    "gstAmount": 1128.6,
    "totalAmount": 7398.6,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_8",
        "productName": "Bleach & Stain Remover (1 Litre)",
        "quantity": 6,
        "originalPrice": 125.0,
        "unitPrice": 120.0,
        "discountPerUnit": 5,
        "subtotal": 720.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_6",
        "productName": "Antibacterial Handwash Refill (5L)",
        "quantity": 11,
        "originalPrice": 440.0,
        "unitPrice": 440.0,
        "discountPerUnit": 0,
        "subtotal": 4840.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 2,
        "originalPrice": 155.0,
        "unitPrice": 155.0,
        "discountPerUnit": 0,
        "subtotal": 310.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_4",
        "productName": "Pure Coconut Oil Special (1L)",
        "quantity": 2,
        "originalPrice": 220.0,
        "unitPrice": 200.0,
        "discountPerUnit": 20,
        "subtotal": 400.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T13:37:00.000Z",
    "billedAt": null,
    "billedBy": null
  },
  {
    "id": "ord_1016",
    "invoiceNumber": "INV-2026-1016",
    "shopId": "shop_6",
    "shopName": "City Centre Mart",
    "shopAddress": "Mavoor Road, Kozhikode",
    "shopPhone": "9846876838",
    "routeId": "route_1",
    "routeName": "Calicut City Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "PENDING",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCS9565B1Z6",
    "subtotalAmount": 4925.0,
    "discountAmount": 275,
    "gstAmount": 246.25,
    "totalAmount": 5171.25,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_8",
        "productName": "Kashmiri Chilli Powder (1 Kg)",
        "quantity": 3,
        "originalPrice": 340.0,
        "unitPrice": 340.0,
        "discountPerUnit": 0,
        "subtotal": 1020.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_3",
        "productName": "Pine Disinfectant Floor Cleaner (5L)",
        "quantity": 11,
        "originalPrice": 380.0,
        "unitPrice": 355.0,
        "discountPerUnit": 25,
        "subtotal": 3905.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T10:48:00.000Z",
    "billedAt": null,
    "billedBy": null
  },
  {
    "id": "ord_1017",
    "invoiceNumber": "INV-2026-1017",
    "shopId": "shop_60",
    "shopName": "North Malabar Traders",
    "shopAddress": "Nadakkavu, Kozhikode",
    "shopPhone": "9846314287",
    "routeId": "route_10",
    "routeName": "Nadakkavu - Kannur Road Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 8216.0,
    "discountAmount": 0,
    "gstAmount": 0.0,
    "totalAmount": 8216.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_clean_1",
        "productName": "Heavy Duty Laundry Detergent (5 Kg)",
        "quantity": 4,
        "originalPrice": 399.0,
        "unitPrice": 399.0,
        "discountPerUnit": 0,
        "subtotal": 1596.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_8",
        "productName": "Kashmiri Chilli Powder (1 Kg)",
        "quantity": 6,
        "originalPrice": 340.0,
        "unitPrice": 340.0,
        "discountPerUnit": 0,
        "subtotal": 2040.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_9",
        "productName": "Calicut Black Halwa (1 Kg Box)",
        "quantity": 14,
        "originalPrice": 290.0,
        "unitPrice": 290.0,
        "discountPerUnit": 0,
        "subtotal": 4060.0,
        "isShortage": true
      },
      {
        "productId": "prod_food_7",
        "productName": "Pure Filter Coffee Powder (500g)",
        "quantity": 2,
        "originalPrice": 260.0,
        "unitPrice": 260.0,
        "discountPerUnit": 0,
        "subtotal": 520.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T12:52:00.000Z",
    "billedAt": "2026-10-23T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1018",
    "invoiceNumber": "INV-2026-1018",
    "shopId": "shop_7",
    "shopName": "Coastal Hypermarket",
    "shopAddress": "Elathur, Kozhikode",
    "shopPhone": "9846298889",
    "routeId": "route_2",
    "routeName": "Koyilandy Coastal Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 4584.0,
    "discountAmount": 140,
    "gstAmount": 0.0,
    "totalAmount": 4584.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_food_9",
        "productName": "Calicut Black Halwa (1 Kg Box)",
        "quantity": 3,
        "originalPrice": 290.0,
        "unitPrice": 290.0,
        "discountPerUnit": 0,
        "subtotal": 870.0,
        "isShortage": true
      },
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 7,
        "originalPrice": 155.0,
        "unitPrice": 135.0,
        "discountPerUnit": 20,
        "subtotal": 945.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_2",
        "productName": "Dishwash Gel Lemon Fresh (1 Litre)",
        "quantity": 15,
        "originalPrice": 145.0,
        "unitPrice": 145.0,
        "discountPerUnit": 0,
        "subtotal": 2175.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_5",
        "productName": "Glass & Shiny Surface Cleaner (500ml)",
        "quantity": 6,
        "originalPrice": 99.0,
        "unitPrice": 99.0,
        "discountPerUnit": 0,
        "subtotal": 594.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T17:23:00.000Z",
    "billedAt": "2026-10-23T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1019",
    "invoiceNumber": "INV-2026-1019",
    "shopId": "shop_42",
    "shopName": "Valley View Groceries",
    "shopAddress": "Balussery Town, Kozhikode",
    "shopPhone": "9846692286",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 10830.0,
    "discountAmount": 60,
    "gstAmount": 0.0,
    "totalAmount": 10830.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_food_10",
        "productName": "Roasted Cashew Nuts W320 (500g)",
        "quantity": 3,
        "originalPrice": 460.0,
        "unitPrice": 460.0,
        "discountPerUnit": 0,
        "subtotal": 1380.0,
        "isShortage": true
      },
      {
        "productId": "prod_food_4",
        "productName": "Pure Coconut Oil Special (1L)",
        "quantity": 13,
        "originalPrice": 220.0,
        "unitPrice": 220.0,
        "discountPerUnit": 0,
        "subtotal": 2860.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 6,
        "originalPrice": 155.0,
        "unitPrice": 145.0,
        "discountPerUnit": 10,
        "subtotal": 870.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_6",
        "productName": "Antibacterial Handwash Refill (5L)",
        "quantity": 13,
        "originalPrice": 440.0,
        "unitPrice": 440.0,
        "discountPerUnit": 0,
        "subtotal": 5720.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T09:52:00.000Z",
    "billedAt": "2026-10-23T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1020",
    "invoiceNumber": "INV-2026-1020",
    "shopId": "shop_55",
    "shopName": "Nadakkavu High Street Store",
    "shopAddress": "Vellayil, Kozhikode",
    "shopPhone": "9846203758",
    "routeId": "route_10",
    "routeName": "Nadakkavu - Kannur Road Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCS8007B1Z9",
    "subtotalAmount": 7836.0,
    "discountAmount": 75,
    "gstAmount": 940.32,
    "totalAmount": 8776.32,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_2",
        "productName": "Chakki Fresh Wheat Atta (10 Kg)",
        "quantity": 15,
        "originalPrice": 395.0,
        "unitPrice": 390.0,
        "discountPerUnit": 5,
        "subtotal": 5850.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_3",
        "productName": "Refined Sunflower Cooking Oil (1L)",
        "quantity": 7,
        "originalPrice": 138.0,
        "unitPrice": 138.0,
        "discountPerUnit": 0,
        "subtotal": 966.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_4",
        "productName": "Toilet Bowl Power Cleaner (500ml)",
        "quantity": 12,
        "originalPrice": 85.0,
        "unitPrice": 85.0,
        "discountPerUnit": 0,
        "subtotal": 1020.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T17:41:00.000Z",
    "billedAt": "2026-10-23T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1021",
    "invoiceNumber": "INV-2026-1021",
    "shopId": "shop_1",
    "shopName": "Royal Bakers & Cool Bar",
    "shopAddress": "Palayam, Kozhikode",
    "shopPhone": "9846384043",
    "routeId": "route_1",
    "routeName": "Calicut City Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCS1653B1Z6",
    "subtotalAmount": 5725.0,
    "discountAmount": 100,
    "gstAmount": 687.0,
    "totalAmount": 6412.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_8",
        "productName": "Bleach & Stain Remover (1 Litre)",
        "quantity": 15,
        "originalPrice": 125.0,
        "unitPrice": 125.0,
        "discountPerUnit": 0,
        "subtotal": 1875.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_2",
        "productName": "Chakki Fresh Wheat Atta (10 Kg)",
        "quantity": 10,
        "originalPrice": 395.0,
        "unitPrice": 385.0,
        "discountPerUnit": 10,
        "subtotal": 3850.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T10:54:00.000Z",
    "billedAt": "2026-10-23T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1022",
    "invoiceNumber": "INV-2026-1022",
    "shopId": "shop_14",
    "shopName": "Ramanattukara Junction Store",
    "shopAddress": "Ramanattukara, Kozhikode",
    "shopPhone": "9846270928",
    "routeId": "route_3",
    "routeName": "Feroke - Ramanattukara Route",
    "agentId": "user_agent_106",
    "agentName": "Nikhil Raj (Sales Agent)",
    "agentUsername": "agent6",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 2020.0,
    "discountAmount": 0,
    "gstAmount": 0.0,
    "totalAmount": 2020.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_2",
        "productName": "Dishwash Gel Lemon Fresh (1 Litre)",
        "quantity": 11,
        "originalPrice": 145.0,
        "unitPrice": 145.0,
        "discountPerUnit": 0,
        "subtotal": 1595.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_4",
        "productName": "Toilet Bowl Power Cleaner (500ml)",
        "quantity": 5,
        "originalPrice": 85.0,
        "unitPrice": 85.0,
        "discountPerUnit": 0,
        "subtotal": 425.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T12:52:00.000Z",
    "billedAt": "2026-10-23T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1023",
    "invoiceNumber": "INV-2026-1023",
    "shopId": "shop_52",
    "shopName": "Jewel Street Mart",
    "shopAddress": "Eranhikkal, Kozhikode",
    "shopPhone": "9846541311",
    "routeId": "route_9",
    "routeName": "Koduvally Gold Market Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS2771B1Z7",
    "subtotalAmount": 6691.0,
    "discountAmount": 0,
    "gstAmount": 1204.38,
    "totalAmount": 7895.38,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_1",
        "productName": "Heavy Duty Laundry Detergent (5 Kg)",
        "quantity": 14,
        "originalPrice": 399.0,
        "unitPrice": 399.0,
        "discountPerUnit": 0,
        "subtotal": 5586.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_4",
        "productName": "Toilet Bowl Power Cleaner (500ml)",
        "quantity": 13,
        "originalPrice": 85.0,
        "unitPrice": 85.0,
        "discountPerUnit": 0,
        "subtotal": 1105.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T15:11:00.000Z",
    "billedAt": "2026-10-23T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1024",
    "invoiceNumber": "INV-2026-1024",
    "shopId": "shop_56",
    "shopName": "Vellayil Coastal Provisions",
    "shopAddress": "Nadakkavu, Kozhikode",
    "shopPhone": "9846575261",
    "routeId": "route_10",
    "routeName": "Nadakkavu - Kannur Road Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 2694.0,
    "discountAmount": 75,
    "gstAmount": 0.0,
    "totalAmount": 2694.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_5",
        "productName": "Glass & Shiny Surface Cleaner (500ml)",
        "quantity": 6,
        "originalPrice": 99.0,
        "unitPrice": 99.0,
        "discountPerUnit": 0,
        "subtotal": 594.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_2",
        "productName": "Dishwash Gel Lemon Fresh (1 Litre)",
        "quantity": 15,
        "originalPrice": 145.0,
        "unitPrice": 140.0,
        "discountPerUnit": 5,
        "subtotal": 2100.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T16:24:00.000Z",
    "billedAt": "2026-10-23T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1025",
    "invoiceNumber": "INV-2026-1025",
    "shopId": "shop_26",
    "shopName": "Payyoli Express Store",
    "shopAddress": "Iringal, Kozhikode",
    "shopPhone": "9846664795",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCS1626B1Z2",
    "subtotalAmount": 8970.0,
    "discountAmount": 30,
    "gstAmount": 1076.4,
    "totalAmount": 10046.4,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_2",
        "productName": "Dishwash Gel Lemon Fresh (1 Litre)",
        "quantity": 12,
        "originalPrice": 145.0,
        "unitPrice": 145.0,
        "discountPerUnit": 0,
        "subtotal": 1740.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_7",
        "productName": "Spin Mop with Stainless Bucket",
        "quantity": 10,
        "originalPrice": 650.0,
        "unitPrice": 650.0,
        "discountPerUnit": 0,
        "subtotal": 6500.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_3",
        "productName": "Pine Disinfectant Floor Cleaner (5L)",
        "quantity": 2,
        "originalPrice": 380.0,
        "unitPrice": 365.0,
        "discountPerUnit": 15,
        "subtotal": 730.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T13:14:00.000Z",
    "billedAt": "2026-10-23T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1026",
    "invoiceNumber": "INV-2026-1026",
    "shopId": "shop_39",
    "shopName": "Ulliyeri Central Store",
    "shopAddress": "Balussery Town, Kozhikode",
    "shopPhone": "9846813344",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 4270.0,
    "discountAmount": 100,
    "gstAmount": 0.0,
    "totalAmount": 4270.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_4",
        "productName": "Toilet Bowl Power Cleaner (500ml)",
        "quantity": 8,
        "originalPrice": 85.0,
        "unitPrice": 85.0,
        "discountPerUnit": 0,
        "subtotal": 680.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_7",
        "productName": "Spin Mop with Stainless Bucket",
        "quantity": 5,
        "originalPrice": 650.0,
        "unitPrice": 630.0,
        "discountPerUnit": 20,
        "subtotal": 3150.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_4",
        "productName": "Pure Coconut Oil Special (1L)",
        "quantity": 2,
        "originalPrice": 220.0,
        "unitPrice": 220.0,
        "discountPerUnit": 0,
        "subtotal": 440.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T14:56:00.000Z",
    "billedAt": "2026-10-23T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1027",
    "invoiceNumber": "INV-2026-1027",
    "shopId": "shop_44",
    "shopName": "Medical College Corner Store",
    "shopAddress": "Medical College, Kozhikode",
    "shopPhone": "9846923285",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "agentId": "user_agent_106",
    "agentName": "Nikhil Raj (Sales Agent)",
    "agentUsername": "agent6",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCS5844B1Z9",
    "subtotalAmount": 13343.0,
    "discountAmount": 0,
    "gstAmount": 1601.16,
    "totalAmount": 14944.16,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_3",
        "productName": "Refined Sunflower Cooking Oil (1L)",
        "quantity": 12,
        "originalPrice": 138.0,
        "unitPrice": 138.0,
        "discountPerUnit": 0,
        "subtotal": 1656.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_1",
        "productName": "Heavy Duty Laundry Detergent (5 Kg)",
        "quantity": 13,
        "originalPrice": 399.0,
        "unitPrice": 399.0,
        "discountPerUnit": 0,
        "subtotal": 5187.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_7",
        "productName": "Spin Mop with Stainless Bucket",
        "quantity": 10,
        "originalPrice": 650.0,
        "unitPrice": 650.0,
        "discountPerUnit": 0,
        "subtotal": 6500.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T12:33:00.000Z",
    "billedAt": "2026-10-23T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1028",
    "invoiceNumber": "INV-2026-1028",
    "shopId": "shop_9",
    "shopName": "Seaside Daily Needs",
    "shopAddress": "Koyilandy Town, Kozhikode",
    "shopPhone": "9846558483",
    "routeId": "route_2",
    "routeName": "Koyilandy Coastal Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 9210.0,
    "discountAmount": 120,
    "gstAmount": 0.0,
    "totalAmount": 9210.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_food_6",
        "productName": "Kerala Spicy Mixture (500g)",
        "quantity": 10,
        "originalPrice": 125.0,
        "unitPrice": 125.0,
        "discountPerUnit": 0,
        "subtotal": 1250.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_10",
        "productName": "Roasted Cashew Nuts W320 (500g)",
        "quantity": 6,
        "originalPrice": 460.0,
        "unitPrice": 440.0,
        "discountPerUnit": 20,
        "subtotal": 2640.0,
        "isShortage": true
      },
      {
        "productId": "prod_clean_3",
        "productName": "Pine Disinfectant Floor Cleaner (5L)",
        "quantity": 14,
        "originalPrice": 380.0,
        "unitPrice": 380.0,
        "discountPerUnit": 0,
        "subtotal": 5320.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T15:52:00.000Z",
    "billedAt": "2026-10-23T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1029",
    "invoiceNumber": "INV-2026-1029",
    "shopId": "shop_30",
    "shopName": "Malabar Coast Retailers",
    "shopAddress": "Vadakara Commercial Center, Kozhikode",
    "shopPhone": "9846662325",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 15260.0,
    "discountAmount": 0,
    "gstAmount": 0.0,
    "totalAmount": 15260.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_7",
        "productName": "Spin Mop with Stainless Bucket",
        "quantity": 14,
        "originalPrice": 650.0,
        "unitPrice": 650.0,
        "discountPerUnit": 0,
        "subtotal": 9100.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_6",
        "productName": "Antibacterial Handwash Refill (5L)",
        "quantity": 14,
        "originalPrice": 440.0,
        "unitPrice": 440.0,
        "discountPerUnit": 0,
        "subtotal": 6160.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T16:53:00.000Z",
    "billedAt": "2026-10-23T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1030",
    "invoiceNumber": "INV-2026-1030",
    "shopId": "shop_19",
    "shopName": "Beypore Port Provisions",
    "shopAddress": "Kallayi, Kozhikode",
    "shopPhone": "9846327681",
    "routeId": "route_4",
    "routeName": "Beypore Port Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 7010.0,
    "discountAmount": 110,
    "gstAmount": 0.0,
    "totalAmount": 7010.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_food_10",
        "productName": "Roasted Cashew Nuts W320 (500g)",
        "quantity": 14,
        "originalPrice": 460.0,
        "unitPrice": 455.0,
        "discountPerUnit": 5,
        "subtotal": 6370.0,
        "isShortage": true
      },
      {
        "productId": "prod_food_8",
        "productName": "Kashmiri Chilli Powder (1 Kg)",
        "quantity": 2,
        "originalPrice": 340.0,
        "unitPrice": 320.0,
        "discountPerUnit": 20,
        "subtotal": 640.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T14:15:00.000Z",
    "billedAt": "2026-10-23T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1031",
    "invoiceNumber": "INV-2026-1031",
    "shopId": "shop_50",
    "shopName": "Eranhikkal Spices & Bakery",
    "shopAddress": "Kakkodi, Kozhikode",
    "shopPhone": "9846112916",
    "routeId": "route_9",
    "routeName": "Koduvally Gold Market Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS5082B1Z2",
    "subtotalAmount": 8415.0,
    "discountAmount": 150,
    "gstAmount": 1514.7,
    "totalAmount": 9929.7,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_7",
        "productName": "Pure Filter Coffee Powder (500g)",
        "quantity": 5,
        "originalPrice": 260.0,
        "unitPrice": 255.0,
        "discountPerUnit": 5,
        "subtotal": 1275.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_3",
        "productName": "Pine Disinfectant Floor Cleaner (5L)",
        "quantity": 14,
        "originalPrice": 380.0,
        "unitPrice": 380.0,
        "discountPerUnit": 0,
        "subtotal": 5320.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_6",
        "productName": "Antibacterial Handwash Refill (5L)",
        "quantity": 3,
        "originalPrice": 440.0,
        "unitPrice": 440.0,
        "discountPerUnit": 0,
        "subtotal": 1320.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_8",
        "productName": "Bleach & Stain Remover (1 Litre)",
        "quantity": 5,
        "originalPrice": 125.0,
        "unitPrice": 100.0,
        "discountPerUnit": 25,
        "subtotal": 500.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T16:36:00.000Z",
    "billedAt": "2026-10-23T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1032",
    "invoiceNumber": "INV-2026-1032",
    "shopId": "shop_30",
    "shopName": "Malabar Coast Retailers",
    "shopAddress": "Vadakara Commercial Center, Kozhikode",
    "shopPhone": "9846662325",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCS5050B1Z5",
    "subtotalAmount": 8695.0,
    "discountAmount": 0,
    "gstAmount": 1043.4,
    "totalAmount": 9738.4,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_clean_8",
        "productName": "Bleach & Stain Remover (1 Litre)",
        "quantity": 15,
        "originalPrice": 125.0,
        "unitPrice": 125.0,
        "discountPerUnit": 0,
        "subtotal": 1875.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_1",
        "productName": "Heavy Duty Laundry Detergent (5 Kg)",
        "quantity": 10,
        "originalPrice": 399.0,
        "unitPrice": 399.0,
        "discountPerUnit": 0,
        "subtotal": 3990.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_5",
        "productName": "Glass & Shiny Surface Cleaner (500ml)",
        "quantity": 10,
        "originalPrice": 99.0,
        "unitPrice": 99.0,
        "discountPerUnit": 0,
        "subtotal": 990.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_10",
        "productName": "Roasted Cashew Nuts W320 (500g)",
        "quantity": 4,
        "originalPrice": 460.0,
        "unitPrice": 460.0,
        "discountPerUnit": 0,
        "subtotal": 1840.0,
        "isShortage": true
      }
    ],
    "createdAt": "2026-10-23T16:52:00.000Z",
    "billedAt": "2026-10-23T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1033",
    "invoiceNumber": "INV-2026-1033",
    "shopId": "shop_50",
    "shopName": "Eranhikkal Spices & Bakery",
    "shopAddress": "Kakkodi, Kozhikode",
    "shopPhone": "9846112916",
    "routeId": "route_9",
    "routeName": "Koduvally Gold Market Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 1290.0,
    "discountAmount": 75,
    "gstAmount": 0.0,
    "totalAmount": 1290.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_food_9",
        "productName": "Calicut Black Halwa (1 Kg Box)",
        "quantity": 3,
        "originalPrice": 290.0,
        "unitPrice": 290.0,
        "discountPerUnit": 0,
        "subtotal": 870.0,
        "isShortage": true
      },
      {
        "productId": "prod_clean_5",
        "productName": "Glass & Shiny Surface Cleaner (500ml)",
        "quantity": 5,
        "originalPrice": 99.0,
        "unitPrice": 84.0,
        "discountPerUnit": 15,
        "subtotal": 420.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T16:50:00.000Z",
    "billedAt": "2026-10-23T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1034",
    "invoiceNumber": "INV-2026-1034",
    "shopId": "shop_6",
    "shopName": "City Centre Mart",
    "shopAddress": "Mavoor Road, Kozhikode",
    "shopPhone": "9846876838",
    "routeId": "route_1",
    "routeName": "Calicut City Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS1320B1Z7",
    "subtotalAmount": 4076.0,
    "discountAmount": 40,
    "gstAmount": 733.68,
    "totalAmount": 4809.68,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 8,
        "originalPrice": 155.0,
        "unitPrice": 155.0,
        "discountPerUnit": 0,
        "subtotal": 1240.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_7",
        "productName": "Pure Filter Coffee Powder (500g)",
        "quantity": 10,
        "originalPrice": 260.0,
        "unitPrice": 260.0,
        "discountPerUnit": 0,
        "subtotal": 2600.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_3",
        "productName": "Refined Sunflower Cooking Oil (1L)",
        "quantity": 2,
        "originalPrice": 138.0,
        "unitPrice": 118.0,
        "discountPerUnit": 20,
        "subtotal": 236.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T11:24:00.000Z",
    "billedAt": "2026-10-23T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1035",
    "invoiceNumber": "INV-2026-1035",
    "shopId": "shop_31",
    "shopName": "Thamarassery Ghat Store",
    "shopAddress": "Koduvally, Kozhikode",
    "shopPhone": "9846640296",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCS8657B1Z3",
    "subtotalAmount": 6285.0,
    "discountAmount": 100,
    "gstAmount": 314.25,
    "totalAmount": 6599.25,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_4",
        "productName": "Toilet Bowl Power Cleaner (500ml)",
        "quantity": 5,
        "originalPrice": 85.0,
        "unitPrice": 65.0,
        "discountPerUnit": 20,
        "subtotal": 325.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_8",
        "productName": "Kashmiri Chilli Powder (1 Kg)",
        "quantity": 2,
        "originalPrice": 340.0,
        "unitPrice": 340.0,
        "discountPerUnit": 0,
        "subtotal": 680.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_6",
        "productName": "Antibacterial Handwash Refill (5L)",
        "quantity": 12,
        "originalPrice": 440.0,
        "unitPrice": 440.0,
        "discountPerUnit": 0,
        "subtotal": 5280.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-22T14:29:00.000Z",
    "billedAt": "2026-10-22T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1036",
    "invoiceNumber": "INV-2026-1036",
    "shopId": "shop_40",
    "shopName": "Evergreen Daily Market",
    "shopAddress": "Atholi, Kozhikode",
    "shopPhone": "9846140869",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCS5133B1Z2",
    "subtotalAmount": 11971.0,
    "discountAmount": 30,
    "gstAmount": 1436.52,
    "totalAmount": 13407.52,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_1",
        "productName": "Premium Basmati Rice (5 Kg)",
        "quantity": 15,
        "originalPrice": 450.0,
        "unitPrice": 450.0,
        "discountPerUnit": 0,
        "subtotal": 6750.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_3",
        "productName": "Refined Sunflower Cooking Oil (1L)",
        "quantity": 2,
        "originalPrice": 138.0,
        "unitPrice": 123.0,
        "discountPerUnit": 15,
        "subtotal": 246.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_4",
        "productName": "Toilet Bowl Power Cleaner (500ml)",
        "quantity": 5,
        "originalPrice": 85.0,
        "unitPrice": 85.0,
        "discountPerUnit": 0,
        "subtotal": 425.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_7",
        "productName": "Spin Mop with Stainless Bucket",
        "quantity": 7,
        "originalPrice": 650.0,
        "unitPrice": 650.0,
        "discountPerUnit": 0,
        "subtotal": 4550.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-22T09:35:00.000Z",
    "billedAt": "2026-10-22T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1037",
    "invoiceNumber": "INV-2026-1037",
    "shopId": "shop_31",
    "shopName": "Thamarassery Ghat Store",
    "shopAddress": "Koduvally, Kozhikode",
    "shopPhone": "9846640296",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCS4571B1Z8",
    "subtotalAmount": 9545.0,
    "discountAmount": 250,
    "gstAmount": 477.25,
    "totalAmount": 10022.25,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_8",
        "productName": "Kashmiri Chilli Powder (1 Kg)",
        "quantity": 14,
        "originalPrice": 340.0,
        "unitPrice": 330.0,
        "discountPerUnit": 10,
        "subtotal": 4620.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_3",
        "productName": "Refined Sunflower Cooking Oil (1L)",
        "quantity": 5,
        "originalPrice": 138.0,
        "unitPrice": 138.0,
        "discountPerUnit": 0,
        "subtotal": 690.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_2",
        "productName": "Chakki Fresh Wheat Atta (10 Kg)",
        "quantity": 11,
        "originalPrice": 395.0,
        "unitPrice": 385.0,
        "discountPerUnit": 10,
        "subtotal": 4235.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-22T17:13:00.000Z",
    "billedAt": "2026-10-22T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1038",
    "invoiceNumber": "INV-2026-1038",
    "shopId": "shop_45",
    "shopName": "Chevayur Fresh Basket",
    "shopAddress": "Kunnamangalam, Kozhikode",
    "shopPhone": "9846304949",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 12120.0,
    "discountAmount": 490,
    "gstAmount": 0.0,
    "totalAmount": 12120.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_food_4",
        "productName": "Pure Coconut Oil Special (1L)",
        "quantity": 11,
        "originalPrice": 220.0,
        "unitPrice": 205.0,
        "discountPerUnit": 15,
        "subtotal": 2255.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_6",
        "productName": "Kerala Spicy Mixture (500g)",
        "quantity": 11,
        "originalPrice": 125.0,
        "unitPrice": 125.0,
        "discountPerUnit": 0,
        "subtotal": 1375.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_10",
        "productName": "Roasted Cashew Nuts W320 (500g)",
        "quantity": 8,
        "originalPrice": 460.0,
        "unitPrice": 460.0,
        "discountPerUnit": 0,
        "subtotal": 3680.0,
        "isShortage": true
      },
      {
        "productId": "prod_food_2",
        "productName": "Chakki Fresh Wheat Atta (10 Kg)",
        "quantity": 13,
        "originalPrice": 395.0,
        "unitPrice": 370.0,
        "discountPerUnit": 25,
        "subtotal": 4810.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-22T14:20:00.000Z",
    "billedAt": "2026-10-22T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1039",
    "invoiceNumber": "INV-2026-1039",
    "shopId": "shop_41",
    "shopName": "New Kerala Store",
    "shopAddress": "Ulliyeri, Kozhikode",
    "shopPhone": "9846993607",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 5150.0,
    "discountAmount": 105,
    "gstAmount": 0.0,
    "totalAmount": 5150.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_4",
        "productName": "Pure Coconut Oil Special (1L)",
        "quantity": 10,
        "originalPrice": 220.0,
        "unitPrice": 220.0,
        "discountPerUnit": 0,
        "subtotal": 2200.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_2",
        "productName": "Chakki Fresh Wheat Atta (10 Kg)",
        "quantity": 7,
        "originalPrice": 395.0,
        "unitPrice": 380.0,
        "discountPerUnit": 15,
        "subtotal": 2660.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_2",
        "productName": "Dishwash Gel Lemon Fresh (1 Litre)",
        "quantity": 2,
        "originalPrice": 145.0,
        "unitPrice": 145.0,
        "discountPerUnit": 0,
        "subtotal": 290.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-22T10:54:00.000Z",
    "billedAt": "2026-10-22T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1040",
    "invoiceNumber": "INV-2026-1040",
    "shopId": "shop_7",
    "shopName": "Coastal Hypermarket",
    "shopAddress": "Elathur, Kozhikode",
    "shopPhone": "9846298889",
    "routeId": "route_2",
    "routeName": "Koyilandy Coastal Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS5397B1Z6",
    "subtotalAmount": 4485.0,
    "discountAmount": 300,
    "gstAmount": 807.3,
    "totalAmount": 5292.3,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 13,
        "originalPrice": 155.0,
        "unitPrice": 155.0,
        "discountPerUnit": 0,
        "subtotal": 2015.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_4",
        "productName": "Toilet Bowl Power Cleaner (500ml)",
        "quantity": 12,
        "originalPrice": 85.0,
        "unitPrice": 60.0,
        "discountPerUnit": 25,
        "subtotal": 720.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_6",
        "productName": "Kerala Spicy Mixture (500g)",
        "quantity": 14,
        "originalPrice": 125.0,
        "unitPrice": 125.0,
        "discountPerUnit": 0,
        "subtotal": 1750.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-22T14:50:00.000Z",
    "billedAt": "2026-10-22T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1041",
    "invoiceNumber": "INV-2026-1041",
    "shopId": "shop_55",
    "shopName": "Nadakkavu High Street Store",
    "shopAddress": "Vellayil, Kozhikode",
    "shopPhone": "9846203758",
    "routeId": "route_10",
    "routeName": "Nadakkavu - Kannur Road Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS5526B1Z9",
    "subtotalAmount": 5331.0,
    "discountAmount": 105,
    "gstAmount": 959.58,
    "totalAmount": 6290.58,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_8",
        "productName": "Kashmiri Chilli Powder (1 Kg)",
        "quantity": 7,
        "originalPrice": 340.0,
        "unitPrice": 325.0,
        "discountPerUnit": 15,
        "subtotal": 2275.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_5",
        "productName": "Glass & Shiny Surface Cleaner (500ml)",
        "quantity": 4,
        "originalPrice": 99.0,
        "unitPrice": 99.0,
        "discountPerUnit": 0,
        "subtotal": 396.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_3",
        "productName": "Pine Disinfectant Floor Cleaner (5L)",
        "quantity": 7,
        "originalPrice": 380.0,
        "unitPrice": 380.0,
        "discountPerUnit": 0,
        "subtotal": 2660.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-22T10:27:00.000Z",
    "billedAt": "2026-10-22T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1042",
    "invoiceNumber": "INV-2026-1042",
    "shopId": "shop_1",
    "shopName": "Royal Bakers & Cool Bar",
    "shopAddress": "Palayam, Kozhikode",
    "shopPhone": "9846384043",
    "routeId": "route_1",
    "routeName": "Calicut City Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 6570.0,
    "discountAmount": 0,
    "gstAmount": 0.0,
    "totalAmount": 6570.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_4",
        "productName": "Toilet Bowl Power Cleaner (500ml)",
        "quantity": 10,
        "originalPrice": 85.0,
        "unitPrice": 85.0,
        "discountPerUnit": 0,
        "subtotal": 850.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_6",
        "productName": "Antibacterial Handwash Refill (5L)",
        "quantity": 13,
        "originalPrice": 440.0,
        "unitPrice": 440.0,
        "discountPerUnit": 0,
        "subtotal": 5720.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-22T12:15:00.000Z",
    "billedAt": "2026-10-22T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1043",
    "invoiceNumber": "INV-2026-1043",
    "shopId": "shop_29",
    "shopName": "Grand Bazaar Provisions",
    "shopAddress": "Iringal, Kozhikode",
    "shopPhone": "9846706156",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCS6419B1Z6",
    "subtotalAmount": 4660.0,
    "discountAmount": 0,
    "gstAmount": 559.2,
    "totalAmount": 5219.2,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_3",
        "productName": "Pine Disinfectant Floor Cleaner (5L)",
        "quantity": 6,
        "originalPrice": 380.0,
        "unitPrice": 380.0,
        "discountPerUnit": 0,
        "subtotal": 2280.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_8",
        "productName": "Kashmiri Chilli Powder (1 Kg)",
        "quantity": 7,
        "originalPrice": 340.0,
        "unitPrice": 340.0,
        "discountPerUnit": 0,
        "subtotal": 2380.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-20T10:28:00.000Z",
    "billedAt": "2026-10-20T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1044",
    "invoiceNumber": "INV-2026-1044",
    "shopId": "shop_45",
    "shopName": "Chevayur Fresh Basket",
    "shopAddress": "Kunnamangalam, Kozhikode",
    "shopPhone": "9846304949",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS9595B1Z5",
    "subtotalAmount": 6485.0,
    "discountAmount": 275,
    "gstAmount": 1167.3,
    "totalAmount": 7652.3,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_8",
        "productName": "Kashmiri Chilli Powder (1 Kg)",
        "quantity": 7,
        "originalPrice": 340.0,
        "unitPrice": 315.0,
        "discountPerUnit": 25,
        "subtotal": 2205.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_4",
        "productName": "Pure Coconut Oil Special (1L)",
        "quantity": 14,
        "originalPrice": 220.0,
        "unitPrice": 220.0,
        "discountPerUnit": 0,
        "subtotal": 3080.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_7",
        "productName": "Pure Filter Coffee Powder (500g)",
        "quantity": 5,
        "originalPrice": 260.0,
        "unitPrice": 240.0,
        "discountPerUnit": 20,
        "subtotal": 1200.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-20T13:29:00.000Z",
    "billedAt": "2026-10-20T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1045",
    "invoiceNumber": "INV-2026-1045",
    "shopId": "shop_7",
    "shopName": "Coastal Hypermarket",
    "shopAddress": "Elathur, Kozhikode",
    "shopPhone": "9846298889",
    "routeId": "route_2",
    "routeName": "Koyilandy Coastal Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 8755.0,
    "discountAmount": 130,
    "gstAmount": 0.0,
    "totalAmount": 8755.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_food_6",
        "productName": "Kerala Spicy Mixture (500g)",
        "quantity": 13,
        "originalPrice": 125.0,
        "unitPrice": 125.0,
        "discountPerUnit": 0,
        "subtotal": 1625.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_10",
        "productName": "Roasted Cashew Nuts W320 (500g)",
        "quantity": 6,
        "originalPrice": 460.0,
        "unitPrice": 455.0,
        "discountPerUnit": 5,
        "subtotal": 2730.0,
        "isShortage": true
      },
      {
        "productId": "prod_food_1",
        "productName": "Premium Basmati Rice (5 Kg)",
        "quantity": 10,
        "originalPrice": 450.0,
        "unitPrice": 440.0,
        "discountPerUnit": 10,
        "subtotal": 4400.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-20T13:24:00.000Z",
    "billedAt": "2026-10-20T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1046",
    "invoiceNumber": "INV-2026-1046",
    "shopId": "shop_49",
    "shopName": "Koduvally Gold Market Grocery",
    "shopAddress": "Eranhikkal, Kozhikode",
    "shopPhone": "9846754810",
    "routeId": "route_9",
    "routeName": "Koduvally Gold Market Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS1878B1Z3",
    "subtotalAmount": 14350.0,
    "discountAmount": 80,
    "gstAmount": 2583.0,
    "totalAmount": 16933.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_food_10",
        "productName": "Roasted Cashew Nuts W320 (500g)",
        "quantity": 7,
        "originalPrice": 460.0,
        "unitPrice": 455.0,
        "discountPerUnit": 5,
        "subtotal": 3185.0,
        "isShortage": true
      },
      {
        "productId": "prod_clean_6",
        "productName": "Antibacterial Handwash Refill (5L)",
        "quantity": 6,
        "originalPrice": 440.0,
        "unitPrice": 440.0,
        "discountPerUnit": 0,
        "subtotal": 2640.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_7",
        "productName": "Spin Mop with Stainless Bucket",
        "quantity": 9,
        "originalPrice": 650.0,
        "unitPrice": 645.0,
        "discountPerUnit": 5,
        "subtotal": 5805.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_8",
        "productName": "Kashmiri Chilli Powder (1 Kg)",
        "quantity": 8,
        "originalPrice": 340.0,
        "unitPrice": 340.0,
        "discountPerUnit": 0,
        "subtotal": 2720.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-20T10:10:00.000Z",
    "billedAt": "2026-10-20T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1047",
    "invoiceNumber": "INV-2026-1047",
    "shopId": "shop_10",
    "shopName": "Koyilandy General Store",
    "shopAddress": "Moodadi, Kozhikode",
    "shopPhone": "9846791683",
    "routeId": "route_2",
    "routeName": "Koyilandy Coastal Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCS5871B1Z7",
    "subtotalAmount": 3080.0,
    "discountAmount": 275,
    "gstAmount": 369.6,
    "totalAmount": 3449.6,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_4",
        "productName": "Pure Coconut Oil Special (1L)",
        "quantity": 11,
        "originalPrice": 220.0,
        "unitPrice": 220.0,
        "discountPerUnit": 0,
        "subtotal": 2420.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_4",
        "productName": "Toilet Bowl Power Cleaner (500ml)",
        "quantity": 11,
        "originalPrice": 85.0,
        "unitPrice": 60.0,
        "discountPerUnit": 25,
        "subtotal": 660.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-20T13:15:00.000Z",
    "billedAt": "2026-10-20T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1048",
    "invoiceNumber": "INV-2026-1048",
    "shopId": "shop_20",
    "shopName": "Harbour View Coolbar",
    "shopAddress": "Meenchanda, Kozhikode",
    "shopPhone": "9846335216",
    "routeId": "route_4",
    "routeName": "Beypore Port Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCS5720B1Z5",
    "subtotalAmount": 8095.0,
    "discountAmount": 200,
    "gstAmount": 404.75,
    "totalAmount": 8499.75,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_4",
        "productName": "Pure Coconut Oil Special (1L)",
        "quantity": 12,
        "originalPrice": 220.0,
        "unitPrice": 210.0,
        "discountPerUnit": 10,
        "subtotal": 2520.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_7",
        "productName": "Pure Filter Coffee Powder (500g)",
        "quantity": 4,
        "originalPrice": 260.0,
        "unitPrice": 260.0,
        "discountPerUnit": 0,
        "subtotal": 1040.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_7",
        "productName": "Spin Mop with Stainless Bucket",
        "quantity": 4,
        "originalPrice": 650.0,
        "unitPrice": 630.0,
        "discountPerUnit": 20,
        "subtotal": 2520.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 13,
        "originalPrice": 155.0,
        "unitPrice": 155.0,
        "discountPerUnit": 0,
        "subtotal": 2015.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-20T09:49:00.000Z",
    "billedAt": "2026-10-20T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1049",
    "invoiceNumber": "INV-2026-1049",
    "shopId": "shop_45",
    "shopName": "Chevayur Fresh Basket",
    "shopAddress": "Kunnamangalam, Kozhikode",
    "shopPhone": "9846304949",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 5180.0,
    "discountAmount": 260,
    "gstAmount": 0.0,
    "totalAmount": 5180.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_food_9",
        "productName": "Calicut Black Halwa (1 Kg Box)",
        "quantity": 8,
        "originalPrice": 290.0,
        "unitPrice": 280.0,
        "discountPerUnit": 10,
        "subtotal": 2240.0,
        "isShortage": true
      },
      {
        "productId": "prod_food_7",
        "productName": "Pure Filter Coffee Powder (500g)",
        "quantity": 12,
        "originalPrice": 260.0,
        "unitPrice": 245.0,
        "discountPerUnit": 15,
        "subtotal": 2940.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-20T10:53:00.000Z",
    "billedAt": "2026-10-20T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1050",
    "invoiceNumber": "INV-2026-1050",
    "shopId": "shop_5",
    "shopName": "Malabar Spices & Dryfruits",
    "shopAddress": "Palayam, Kozhikode",
    "shopPhone": "9846490301",
    "routeId": "route_1",
    "routeName": "Calicut City Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 11987.0,
    "discountAmount": 45,
    "gstAmount": 0.0,
    "totalAmount": 11987.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_food_10",
        "productName": "Roasted Cashew Nuts W320 (500g)",
        "quantity": 13,
        "originalPrice": 460.0,
        "unitPrice": 460.0,
        "discountPerUnit": 0,
        "subtotal": 5980.0,
        "isShortage": true
      },
      {
        "productId": "prod_clean_5",
        "productName": "Glass & Shiny Surface Cleaner (500ml)",
        "quantity": 8,
        "originalPrice": 99.0,
        "unitPrice": 99.0,
        "discountPerUnit": 0,
        "subtotal": 792.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_4",
        "productName": "Pure Coconut Oil Special (1L)",
        "quantity": 10,
        "originalPrice": 220.0,
        "unitPrice": 220.0,
        "discountPerUnit": 0,
        "subtotal": 2200.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_8",
        "productName": "Kashmiri Chilli Powder (1 Kg)",
        "quantity": 9,
        "originalPrice": 340.0,
        "unitPrice": 335.0,
        "discountPerUnit": 5,
        "subtotal": 3015.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-20T11:29:00.000Z",
    "billedAt": "2026-10-20T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1051",
    "invoiceNumber": "INV-2026-1051",
    "shopId": "shop_48",
    "shopName": "Cyberpark Daily Needs",
    "shopAddress": "Kunnamangalam, Kozhikode",
    "shopPhone": "9846769675",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 7460.0,
    "discountAmount": 0,
    "gstAmount": 0.0,
    "totalAmount": 7460.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_8",
        "productName": "Kashmiri Chilli Powder (1 Kg)",
        "quantity": 14,
        "originalPrice": 340.0,
        "unitPrice": 340.0,
        "discountPerUnit": 0,
        "subtotal": 4760.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_1",
        "productName": "Premium Basmati Rice (5 Kg)",
        "quantity": 6,
        "originalPrice": 450.0,
        "unitPrice": 450.0,
        "discountPerUnit": 0,
        "subtotal": 2700.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-20T13:11:00.000Z",
    "billedAt": "2026-10-20T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1052",
    "invoiceNumber": "INV-2026-1052",
    "shopId": "shop_12",
    "shopName": "Marina Fresh Mart",
    "shopAddress": "Kappad, Kozhikode",
    "shopPhone": "9846385945",
    "routeId": "route_2",
    "routeName": "Koyilandy Coastal Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 4535.0,
    "discountAmount": 0,
    "gstAmount": 0.0,
    "totalAmount": 4535.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_food_9",
        "productName": "Calicut Black Halwa (1 Kg Box)",
        "quantity": 12,
        "originalPrice": 290.0,
        "unitPrice": 290.0,
        "discountPerUnit": 0,
        "subtotal": 3480.0,
        "isShortage": true
      },
      {
        "productId": "prod_food_6",
        "productName": "Kerala Spicy Mixture (500g)",
        "quantity": 3,
        "originalPrice": 125.0,
        "unitPrice": 125.0,
        "discountPerUnit": 0,
        "subtotal": 375.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_4",
        "productName": "Toilet Bowl Power Cleaner (500ml)",
        "quantity": 8,
        "originalPrice": 85.0,
        "unitPrice": 85.0,
        "discountPerUnit": 0,
        "subtotal": 680.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-20T17:51:00.000Z",
    "billedAt": "2026-10-20T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1053",
    "invoiceNumber": "INV-2026-1053",
    "shopId": "shop_55",
    "shopName": "Nadakkavu High Street Store",
    "shopAddress": "Vellayil, Kozhikode",
    "shopPhone": "9846203758",
    "routeId": "route_10",
    "routeName": "Nadakkavu - Kannur Road Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 13960.0,
    "discountAmount": 275,
    "gstAmount": 0.0,
    "totalAmount": 13960.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_clean_6",
        "productName": "Antibacterial Handwash Refill (5L)",
        "quantity": 14,
        "originalPrice": 440.0,
        "unitPrice": 440.0,
        "discountPerUnit": 0,
        "subtotal": 6160.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_10",
        "productName": "Roasted Cashew Nuts W320 (500g)",
        "quantity": 9,
        "originalPrice": 460.0,
        "unitPrice": 445.0,
        "discountPerUnit": 15,
        "subtotal": 4005.0,
        "isShortage": true
      },
      {
        "productId": "prod_clean_3",
        "productName": "Pine Disinfectant Floor Cleaner (5L)",
        "quantity": 7,
        "originalPrice": 380.0,
        "unitPrice": 360.0,
        "discountPerUnit": 20,
        "subtotal": 2520.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_4",
        "productName": "Toilet Bowl Power Cleaner (500ml)",
        "quantity": 15,
        "originalPrice": 85.0,
        "unitPrice": 85.0,
        "discountPerUnit": 0,
        "subtotal": 1275.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-18T14:36:00.000Z",
    "billedAt": "2026-10-18T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1054",
    "invoiceNumber": "INV-2026-1054",
    "shopId": "shop_43",
    "shopName": "Kunnamangalam Metro Mart",
    "shopAddress": "Chevayur, Kozhikode",
    "shopPhone": "9846732556",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 7670.0,
    "discountAmount": 0,
    "gstAmount": 0.0,
    "totalAmount": 7670.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_7",
        "productName": "Pure Filter Coffee Powder (500g)",
        "quantity": 7,
        "originalPrice": 260.0,
        "unitPrice": 260.0,
        "discountPerUnit": 0,
        "subtotal": 1820.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_7",
        "productName": "Spin Mop with Stainless Bucket",
        "quantity": 9,
        "originalPrice": 650.0,
        "unitPrice": 650.0,
        "discountPerUnit": 0,
        "subtotal": 5850.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-18T16:36:00.000Z",
    "billedAt": "2026-10-18T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1055",
    "invoiceNumber": "INV-2026-1055",
    "shopId": "shop_14",
    "shopName": "Ramanattukara Junction Store",
    "shopAddress": "Ramanattukara, Kozhikode",
    "shopPhone": "9846270928",
    "routeId": "route_3",
    "routeName": "Feroke - Ramanattukara Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCS2527B1Z4",
    "subtotalAmount": 7573.0,
    "discountAmount": 325,
    "gstAmount": 908.76,
    "totalAmount": 8481.76,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_5",
        "productName": "Glass & Shiny Surface Cleaner (500ml)",
        "quantity": 2,
        "originalPrice": 99.0,
        "unitPrice": 99.0,
        "discountPerUnit": 0,
        "subtotal": 198.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_6",
        "productName": "Antibacterial Handwash Refill (5L)",
        "quantity": 11,
        "originalPrice": 440.0,
        "unitPrice": 440.0,
        "discountPerUnit": 0,
        "subtotal": 4840.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_4",
        "productName": "Pure Coconut Oil Special (1L)",
        "quantity": 13,
        "originalPrice": 220.0,
        "unitPrice": 195.0,
        "discountPerUnit": 25,
        "subtotal": 2535.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-18T17:18:00.000Z",
    "billedAt": "2026-10-18T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1056",
    "invoiceNumber": "INV-2026-1056",
    "shopId": "shop_54",
    "shopName": "Gold Crest Provisions",
    "shopAddress": "Koduvally Market, Kozhikode",
    "shopPhone": "9846435145",
    "routeId": "route_9",
    "routeName": "Koduvally Gold Market Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 10520.0,
    "discountAmount": 485,
    "gstAmount": 0.0,
    "totalAmount": 10520.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 13,
        "originalPrice": 155.0,
        "unitPrice": 135.0,
        "discountPerUnit": 20,
        "subtotal": 1755.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_6",
        "productName": "Antibacterial Handwash Refill (5L)",
        "quantity": 9,
        "originalPrice": 440.0,
        "unitPrice": 415.0,
        "discountPerUnit": 25,
        "subtotal": 3735.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_10",
        "productName": "Roasted Cashew Nuts W320 (500g)",
        "quantity": 4,
        "originalPrice": 460.0,
        "unitPrice": 460.0,
        "discountPerUnit": 0,
        "subtotal": 1840.0,
        "isShortage": true
      },
      {
        "productId": "prod_food_9",
        "productName": "Calicut Black Halwa (1 Kg Box)",
        "quantity": 11,
        "originalPrice": 290.0,
        "unitPrice": 290.0,
        "discountPerUnit": 0,
        "subtotal": 3190.0,
        "isShortage": true
      }
    ],
    "createdAt": "2026-10-18T16:17:00.000Z",
    "billedAt": "2026-10-18T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1057",
    "invoiceNumber": "INV-2026-1057",
    "shopId": "shop_56",
    "shopName": "Vellayil Coastal Provisions",
    "shopAddress": "Nadakkavu, Kozhikode",
    "shopPhone": "9846575261",
    "routeId": "route_10",
    "routeName": "Nadakkavu - Kannur Road Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS8935B1Z6",
    "subtotalAmount": 13650.0,
    "discountAmount": 0,
    "gstAmount": 2457.0,
    "totalAmount": 16107.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_clean_7",
        "productName": "Spin Mop with Stainless Bucket",
        "quantity": 6,
        "originalPrice": 650.0,
        "unitPrice": 650.0,
        "discountPerUnit": 0,
        "subtotal": 3900.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_9",
        "productName": "Calicut Black Halwa (1 Kg Box)",
        "quantity": 15,
        "originalPrice": 290.0,
        "unitPrice": 290.0,
        "discountPerUnit": 0,
        "subtotal": 4350.0,
        "isShortage": true
      },
      {
        "productId": "prod_food_1",
        "productName": "Premium Basmati Rice (5 Kg)",
        "quantity": 12,
        "originalPrice": 450.0,
        "unitPrice": 450.0,
        "discountPerUnit": 0,
        "subtotal": 5400.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-18T13:36:00.000Z",
    "billedAt": "2026-10-18T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1058",
    "invoiceNumber": "INV-2026-1058",
    "shopId": "shop_22",
    "shopName": "Arakkinar Super Store",
    "shopAddress": "Beypore Harbour, Kozhikode",
    "shopPhone": "9846654497",
    "routeId": "route_4",
    "routeName": "Beypore Port Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCS7325B1Z3",
    "subtotalAmount": 8969.0,
    "discountAmount": 0,
    "gstAmount": 1076.28,
    "totalAmount": 10045.28,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_1",
        "productName": "Heavy Duty Laundry Detergent (5 Kg)",
        "quantity": 11,
        "originalPrice": 399.0,
        "unitPrice": 399.0,
        "discountPerUnit": 0,
        "subtotal": 4389.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_7",
        "productName": "Pure Filter Coffee Powder (500g)",
        "quantity": 15,
        "originalPrice": 260.0,
        "unitPrice": 260.0,
        "discountPerUnit": 0,
        "subtotal": 3900.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_8",
        "productName": "Kashmiri Chilli Powder (1 Kg)",
        "quantity": 2,
        "originalPrice": 340.0,
        "unitPrice": 340.0,
        "discountPerUnit": 0,
        "subtotal": 680.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-18T17:34:00.000Z",
    "billedAt": "2026-10-18T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1059",
    "invoiceNumber": "INV-2026-1059",
    "shopId": "shop_32",
    "shopName": "Wayanad View Provision",
    "shopAddress": "Thamarassery, Kozhikode",
    "shopPhone": "9846696026",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS7512B1Z2",
    "subtotalAmount": 6742.0,
    "discountAmount": 60,
    "gstAmount": 1213.56,
    "totalAmount": 7955.56,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_1",
        "productName": "Heavy Duty Laundry Detergent (5 Kg)",
        "quantity": 10,
        "originalPrice": 399.0,
        "unitPrice": 399.0,
        "discountPerUnit": 0,
        "subtotal": 3990.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_4",
        "productName": "Pure Coconut Oil Special (1L)",
        "quantity": 2,
        "originalPrice": 220.0,
        "unitPrice": 220.0,
        "discountPerUnit": 0,
        "subtotal": 440.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_5",
        "productName": "Glass & Shiny Surface Cleaner (500ml)",
        "quantity": 8,
        "originalPrice": 99.0,
        "unitPrice": 99.0,
        "discountPerUnit": 0,
        "subtotal": 792.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_2",
        "productName": "Chakki Fresh Wheat Atta (10 Kg)",
        "quantity": 4,
        "originalPrice": 395.0,
        "unitPrice": 380.0,
        "discountPerUnit": 15,
        "subtotal": 1520.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-18T11:42:00.000Z",
    "billedAt": "2026-10-18T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1060",
    "invoiceNumber": "INV-2026-1060",
    "shopId": "shop_55",
    "shopName": "Nadakkavu High Street Store",
    "shopAddress": "Vellayil, Kozhikode",
    "shopPhone": "9846203758",
    "routeId": "route_10",
    "routeName": "Nadakkavu - Kannur Road Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 6299.0,
    "discountAmount": 65,
    "gstAmount": 0.0,
    "totalAmount": 6299.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_6",
        "productName": "Antibacterial Handwash Refill (5L)",
        "quantity": 5,
        "originalPrice": 440.0,
        "unitPrice": 440.0,
        "discountPerUnit": 0,
        "subtotal": 2200.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_2",
        "productName": "Chakki Fresh Wheat Atta (10 Kg)",
        "quantity": 6,
        "originalPrice": 395.0,
        "unitPrice": 395.0,
        "discountPerUnit": 0,
        "subtotal": 2370.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_3",
        "productName": "Refined Sunflower Cooking Oil (1L)",
        "quantity": 13,
        "originalPrice": 138.0,
        "unitPrice": 133.0,
        "discountPerUnit": 5,
        "subtotal": 1729.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-18T17:34:00.000Z",
    "billedAt": "2026-10-18T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1061",
    "invoiceNumber": "INV-2026-1061",
    "shopId": "shop_46",
    "shopName": "Campus Super Store",
    "shopAddress": "Chevayur, Kozhikode",
    "shopPhone": "9846531827",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCS2293B1Z7",
    "subtotalAmount": 12730.0,
    "discountAmount": 210,
    "gstAmount": 636.5,
    "totalAmount": 13366.5,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_food_10",
        "productName": "Roasted Cashew Nuts W320 (500g)",
        "quantity": 14,
        "originalPrice": 460.0,
        "unitPrice": 445.0,
        "discountPerUnit": 15,
        "subtotal": 6230.0,
        "isShortage": true
      },
      {
        "productId": "prod_food_1",
        "productName": "Premium Basmati Rice (5 Kg)",
        "quantity": 7,
        "originalPrice": 450.0,
        "unitPrice": 450.0,
        "discountPerUnit": 0,
        "subtotal": 3150.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_2",
        "productName": "Chakki Fresh Wheat Atta (10 Kg)",
        "quantity": 5,
        "originalPrice": 395.0,
        "unitPrice": 395.0,
        "discountPerUnit": 0,
        "subtotal": 1975.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_6",
        "productName": "Kerala Spicy Mixture (500g)",
        "quantity": 11,
        "originalPrice": 125.0,
        "unitPrice": 125.0,
        "discountPerUnit": 0,
        "subtotal": 1375.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-15T16:20:00.000Z",
    "billedAt": "2026-10-15T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1062",
    "invoiceNumber": "INV-2026-1062",
    "shopId": "shop_40",
    "shopName": "Evergreen Daily Market",
    "shopAddress": "Atholi, Kozhikode",
    "shopPhone": "9846140869",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "agentId": "user_agent_106",
    "agentName": "Nikhil Raj (Sales Agent)",
    "agentUsername": "agent6",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 6900.0,
    "discountAmount": 300,
    "gstAmount": 0.0,
    "totalAmount": 6900.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 6,
        "originalPrice": 155.0,
        "unitPrice": 155.0,
        "discountPerUnit": 0,
        "subtotal": 930.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_8",
        "productName": "Kashmiri Chilli Powder (1 Kg)",
        "quantity": 12,
        "originalPrice": 340.0,
        "unitPrice": 320.0,
        "discountPerUnit": 20,
        "subtotal": 3840.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_5",
        "productName": "Glass & Shiny Surface Cleaner (500ml)",
        "quantity": 6,
        "originalPrice": 99.0,
        "unitPrice": 99.0,
        "discountPerUnit": 0,
        "subtotal": 594.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_1",
        "productName": "Heavy Duty Laundry Detergent (5 Kg)",
        "quantity": 4,
        "originalPrice": 399.0,
        "unitPrice": 384.0,
        "discountPerUnit": 15,
        "subtotal": 1536.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-15T12:41:00.000Z",
    "billedAt": "2026-10-15T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1063",
    "invoiceNumber": "INV-2026-1063",
    "shopId": "shop_20",
    "shopName": "Harbour View Coolbar",
    "shopAddress": "Meenchanda, Kozhikode",
    "shopPhone": "9846335216",
    "routeId": "route_4",
    "routeName": "Beypore Port Route",
    "agentId": "user_agent_106",
    "agentName": "Nikhil Raj (Sales Agent)",
    "agentUsername": "agent6",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 3917.0,
    "discountAmount": 75,
    "gstAmount": 0.0,
    "totalAmount": 3917.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_clean_5",
        "productName": "Glass & Shiny Surface Cleaner (500ml)",
        "quantity": 8,
        "originalPrice": 99.0,
        "unitPrice": 99.0,
        "discountPerUnit": 0,
        "subtotal": 792.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_10",
        "productName": "Roasted Cashew Nuts W320 (500g)",
        "quantity": 3,
        "originalPrice": 460.0,
        "unitPrice": 435.0,
        "discountPerUnit": 25,
        "subtotal": 1305.0,
        "isShortage": true
      },
      {
        "productId": "prod_food_7",
        "productName": "Pure Filter Coffee Powder (500g)",
        "quantity": 7,
        "originalPrice": 260.0,
        "unitPrice": 260.0,
        "discountPerUnit": 0,
        "subtotal": 1820.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-15T15:54:00.000Z",
    "billedAt": "2026-10-15T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1064",
    "invoiceNumber": "INV-2026-1064",
    "shopId": "shop_19",
    "shopName": "Beypore Port Provisions",
    "shopAddress": "Kallayi, Kozhikode",
    "shopPhone": "9846327681",
    "routeId": "route_4",
    "routeName": "Beypore Port Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCS4588B1Z4",
    "subtotalAmount": 8565.0,
    "discountAmount": 0,
    "gstAmount": 1027.8,
    "totalAmount": 9592.8,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_2",
        "productName": "Chakki Fresh Wheat Atta (10 Kg)",
        "quantity": 15,
        "originalPrice": 395.0,
        "unitPrice": 395.0,
        "discountPerUnit": 0,
        "subtotal": 5925.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_6",
        "productName": "Antibacterial Handwash Refill (5L)",
        "quantity": 6,
        "originalPrice": 440.0,
        "unitPrice": 440.0,
        "discountPerUnit": 0,
        "subtotal": 2640.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-15T15:27:00.000Z",
    "billedAt": "2026-10-15T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1065",
    "invoiceNumber": "INV-2026-1065",
    "shopId": "shop_40",
    "shopName": "Evergreen Daily Market",
    "shopAddress": "Atholi, Kozhikode",
    "shopPhone": "9846140869",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCS6352B1Z7",
    "subtotalAmount": 10590.0,
    "discountAmount": 0,
    "gstAmount": 1270.8,
    "totalAmount": 11860.8,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_food_2",
        "productName": "Chakki Fresh Wheat Atta (10 Kg)",
        "quantity": 14,
        "originalPrice": 395.0,
        "unitPrice": 395.0,
        "discountPerUnit": 0,
        "subtotal": 5530.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_10",
        "productName": "Roasted Cashew Nuts W320 (500g)",
        "quantity": 11,
        "originalPrice": 460.0,
        "unitPrice": 460.0,
        "discountPerUnit": 0,
        "subtotal": 5060.0,
        "isShortage": true
      }
    ],
    "createdAt": "2026-10-15T11:50:00.000Z",
    "billedAt": "2026-10-15T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1066",
    "invoiceNumber": "INV-2026-1066",
    "shopId": "shop_12",
    "shopName": "Marina Fresh Mart",
    "shopAddress": "Kappad, Kozhikode",
    "shopPhone": "9846385945",
    "routeId": "route_2",
    "routeName": "Koyilandy Coastal Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCS7511B1Z9",
    "subtotalAmount": 14980.0,
    "discountAmount": 580,
    "gstAmount": 749.0,
    "totalAmount": 15729.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_clean_7",
        "productName": "Spin Mop with Stainless Bucket",
        "quantity": 15,
        "originalPrice": 650.0,
        "unitPrice": 630.0,
        "discountPerUnit": 20,
        "subtotal": 9450.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_8",
        "productName": "Bleach & Stain Remover (1 Litre)",
        "quantity": 14,
        "originalPrice": 125.0,
        "unitPrice": 110.0,
        "discountPerUnit": 15,
        "subtotal": 1540.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_9",
        "productName": "Calicut Black Halwa (1 Kg Box)",
        "quantity": 14,
        "originalPrice": 290.0,
        "unitPrice": 285.0,
        "discountPerUnit": 5,
        "subtotal": 3990.0,
        "isShortage": true
      }
    ],
    "createdAt": "2026-10-15T11:44:00.000Z",
    "billedAt": "2026-10-15T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1067",
    "invoiceNumber": "INV-2026-1067",
    "shopId": "shop_24",
    "shopName": "Fisherman Port Corner",
    "shopAddress": "Meenchanda, Kozhikode",
    "shopPhone": "9846626465",
    "routeId": "route_4",
    "routeName": "Beypore Port Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS4830B1Z8",
    "subtotalAmount": 4760.0,
    "discountAmount": 240,
    "gstAmount": 856.8,
    "totalAmount": 5616.8,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_8",
        "productName": "Bleach & Stain Remover (1 Litre)",
        "quantity": 7,
        "originalPrice": 125.0,
        "unitPrice": 125.0,
        "discountPerUnit": 0,
        "subtotal": 875.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_4",
        "productName": "Pure Coconut Oil Special (1L)",
        "quantity": 12,
        "originalPrice": 220.0,
        "unitPrice": 200.0,
        "discountPerUnit": 20,
        "subtotal": 2400.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_5",
        "productName": "Glass & Shiny Surface Cleaner (500ml)",
        "quantity": 15,
        "originalPrice": 99.0,
        "unitPrice": 99.0,
        "discountPerUnit": 0,
        "subtotal": 1485.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-15T15:10:00.000Z",
    "billedAt": "2026-10-15T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1068",
    "invoiceNumber": "INV-2026-1068",
    "shopId": "shop_2",
    "shopName": "Green Stores Provision",
    "shopAddress": "Mavoor Road, Kozhikode",
    "shopPhone": "9846672763",
    "routeId": "route_1",
    "routeName": "Calicut City Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 9552.0,
    "discountAmount": 130,
    "gstAmount": 0.0,
    "totalAmount": 9552.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_8",
        "productName": "Kashmiri Chilli Powder (1 Kg)",
        "quantity": 13,
        "originalPrice": 340.0,
        "unitPrice": 340.0,
        "discountPerUnit": 0,
        "subtotal": 4420.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_3",
        "productName": "Refined Sunflower Cooking Oil (1L)",
        "quantity": 8,
        "originalPrice": 138.0,
        "unitPrice": 133.0,
        "discountPerUnit": 5,
        "subtotal": 1064.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_5",
        "productName": "Glass & Shiny Surface Cleaner (500ml)",
        "quantity": 2,
        "originalPrice": 99.0,
        "unitPrice": 99.0,
        "discountPerUnit": 0,
        "subtotal": 198.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_6",
        "productName": "Antibacterial Handwash Refill (5L)",
        "quantity": 9,
        "originalPrice": 440.0,
        "unitPrice": 430.0,
        "discountPerUnit": 10,
        "subtotal": 3870.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-15T17:30:00.000Z",
    "billedAt": "2026-10-15T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1069",
    "invoiceNumber": "INV-2026-1069",
    "shopId": "shop_9",
    "shopName": "Seaside Daily Needs",
    "shopAddress": "Koyilandy Town, Kozhikode",
    "shopPhone": "9846558483",
    "routeId": "route_2",
    "routeName": "Koyilandy Coastal Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCS4868B1Z6",
    "subtotalAmount": 4019.0,
    "discountAmount": 90,
    "gstAmount": 482.28,
    "totalAmount": 4501.28,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_8",
        "productName": "Bleach & Stain Remover (1 Litre)",
        "quantity": 8,
        "originalPrice": 125.0,
        "unitPrice": 125.0,
        "discountPerUnit": 0,
        "subtotal": 1000.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_4",
        "productName": "Toilet Bowl Power Cleaner (500ml)",
        "quantity": 15,
        "originalPrice": 85.0,
        "unitPrice": 85.0,
        "discountPerUnit": 0,
        "subtotal": 1275.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 8,
        "originalPrice": 155.0,
        "unitPrice": 155.0,
        "discountPerUnit": 0,
        "subtotal": 1240.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_5",
        "productName": "Glass & Shiny Surface Cleaner (500ml)",
        "quantity": 6,
        "originalPrice": 99.0,
        "unitPrice": 84.0,
        "discountPerUnit": 15,
        "subtotal": 504.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-15T16:33:00.000Z",
    "billedAt": "2026-10-15T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1070",
    "invoiceNumber": "INV-2026-1070",
    "shopId": "shop_7",
    "shopName": "Coastal Hypermarket",
    "shopAddress": "Elathur, Kozhikode",
    "shopPhone": "9846298889",
    "routeId": "route_2",
    "routeName": "Koyilandy Coastal Route",
    "agentId": "user_agent_106",
    "agentName": "Nikhil Raj (Sales Agent)",
    "agentUsername": "agent6",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 9650.0,
    "discountAmount": 0,
    "gstAmount": 0.0,
    "totalAmount": 9650.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_2",
        "productName": "Dishwash Gel Lemon Fresh (1 Litre)",
        "quantity": 5,
        "originalPrice": 145.0,
        "unitPrice": 145.0,
        "discountPerUnit": 0,
        "subtotal": 725.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_2",
        "productName": "Chakki Fresh Wheat Atta (10 Kg)",
        "quantity": 15,
        "originalPrice": 395.0,
        "unitPrice": 395.0,
        "discountPerUnit": 0,
        "subtotal": 5925.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_3",
        "productName": "Pine Disinfectant Floor Cleaner (5L)",
        "quantity": 3,
        "originalPrice": 380.0,
        "unitPrice": 380.0,
        "discountPerUnit": 0,
        "subtotal": 1140.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 12,
        "originalPrice": 155.0,
        "unitPrice": 155.0,
        "discountPerUnit": 0,
        "subtotal": 1860.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-15T14:44:00.000Z",
    "billedAt": "2026-10-15T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1071",
    "invoiceNumber": "INV-2026-1071",
    "shopId": "shop_4",
    "shopName": "Metro Bakers & Cafe",
    "shopAddress": "Mananchira, Kozhikode",
    "shopPhone": "9846180114",
    "routeId": "route_1",
    "routeName": "Calicut City Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 7440.0,
    "discountAmount": 110,
    "gstAmount": 0.0,
    "totalAmount": 7440.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_food_7",
        "productName": "Pure Filter Coffee Powder (500g)",
        "quantity": 5,
        "originalPrice": 260.0,
        "unitPrice": 260.0,
        "discountPerUnit": 0,
        "subtotal": 1300.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_3",
        "productName": "Refined Sunflower Cooking Oil (1L)",
        "quantity": 5,
        "originalPrice": 138.0,
        "unitPrice": 138.0,
        "discountPerUnit": 0,
        "subtotal": 690.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_8",
        "productName": "Bleach & Stain Remover (1 Litre)",
        "quantity": 4,
        "originalPrice": 125.0,
        "unitPrice": 125.0,
        "discountPerUnit": 0,
        "subtotal": 500.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_10",
        "productName": "Roasted Cashew Nuts W320 (500g)",
        "quantity": 11,
        "originalPrice": 460.0,
        "unitPrice": 450.0,
        "discountPerUnit": 10,
        "subtotal": 4950.0,
        "isShortage": true
      }
    ],
    "createdAt": "2026-10-12T12:18:00.000Z",
    "billedAt": "2026-10-12T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1072",
    "invoiceNumber": "INV-2026-1072",
    "shopId": "shop_35",
    "shopName": "Koduvally Valley Bakers",
    "shopAddress": "Thamarassery, Kozhikode",
    "shopPhone": "9846178699",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCS8802B1Z8",
    "subtotalAmount": 10090.0,
    "discountAmount": 40,
    "gstAmount": 504.5,
    "totalAmount": 10594.5,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_1",
        "productName": "Premium Basmati Rice (5 Kg)",
        "quantity": 14,
        "originalPrice": 450.0,
        "unitPrice": 450.0,
        "discountPerUnit": 0,
        "subtotal": 6300.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 11,
        "originalPrice": 155.0,
        "unitPrice": 155.0,
        "discountPerUnit": 0,
        "subtotal": 1705.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_8",
        "productName": "Bleach & Stain Remover (1 Litre)",
        "quantity": 4,
        "originalPrice": 125.0,
        "unitPrice": 115.0,
        "discountPerUnit": 10,
        "subtotal": 460.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_6",
        "productName": "Kerala Spicy Mixture (500g)",
        "quantity": 13,
        "originalPrice": 125.0,
        "unitPrice": 125.0,
        "discountPerUnit": 0,
        "subtotal": 1625.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-12T11:17:00.000Z",
    "billedAt": "2026-10-12T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1073",
    "invoiceNumber": "INV-2026-1073",
    "shopId": "shop_50",
    "shopName": "Eranhikkal Spices & Bakery",
    "shopAddress": "Kakkodi, Kozhikode",
    "shopPhone": "9846112916",
    "routeId": "route_9",
    "routeName": "Koduvally Gold Market Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 1795.0,
    "discountAmount": 0,
    "gstAmount": 0.0,
    "totalAmount": 1795.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_5",
        "productName": "Glass & Shiny Surface Cleaner (500ml)",
        "quantity": 5,
        "originalPrice": 99.0,
        "unitPrice": 99.0,
        "discountPerUnit": 0,
        "subtotal": 495.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_7",
        "productName": "Spin Mop with Stainless Bucket",
        "quantity": 2,
        "originalPrice": 650.0,
        "unitPrice": 650.0,
        "discountPerUnit": 0,
        "subtotal": 1300.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-12T17:47:00.000Z",
    "billedAt": "2026-10-12T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1074",
    "invoiceNumber": "INV-2026-1074",
    "shopId": "shop_43",
    "shopName": "Kunnamangalam Metro Mart",
    "shopAddress": "Chevayur, Kozhikode",
    "shopPhone": "9846732556",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCS9984B1Z6",
    "subtotalAmount": 9295.0,
    "discountAmount": 45,
    "gstAmount": 1115.4,
    "totalAmount": 10410.4,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_1",
        "productName": "Premium Basmati Rice (5 Kg)",
        "quantity": 8,
        "originalPrice": 450.0,
        "unitPrice": 450.0,
        "discountPerUnit": 0,
        "subtotal": 3600.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_2",
        "productName": "Chakki Fresh Wheat Atta (10 Kg)",
        "quantity": 3,
        "originalPrice": 395.0,
        "unitPrice": 395.0,
        "discountPerUnit": 0,
        "subtotal": 1185.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_6",
        "productName": "Antibacterial Handwash Refill (5L)",
        "quantity": 9,
        "originalPrice": 440.0,
        "unitPrice": 435.0,
        "discountPerUnit": 5,
        "subtotal": 3915.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_4",
        "productName": "Toilet Bowl Power Cleaner (500ml)",
        "quantity": 7,
        "originalPrice": 85.0,
        "unitPrice": 85.0,
        "discountPerUnit": 0,
        "subtotal": 595.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-12T13:39:00.000Z",
    "billedAt": "2026-10-12T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1075",
    "invoiceNumber": "INV-2026-1075",
    "shopId": "shop_25",
    "shopName": "Vadakara Central Hypermarket",
    "shopAddress": "Payyoli, Kozhikode",
    "shopPhone": "9846234021",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 13455.0,
    "discountAmount": 0,
    "gstAmount": 0.0,
    "totalAmount": 13455.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_7",
        "productName": "Spin Mop with Stainless Bucket",
        "quantity": 14,
        "originalPrice": 650.0,
        "unitPrice": 650.0,
        "discountPerUnit": 0,
        "subtotal": 9100.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_4",
        "productName": "Toilet Bowl Power Cleaner (500ml)",
        "quantity": 15,
        "originalPrice": 85.0,
        "unitPrice": 85.0,
        "discountPerUnit": 0,
        "subtotal": 1275.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_4",
        "productName": "Pure Coconut Oil Special (1L)",
        "quantity": 14,
        "originalPrice": 220.0,
        "unitPrice": 220.0,
        "discountPerUnit": 0,
        "subtotal": 3080.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-12T17:28:00.000Z",
    "billedAt": "2026-10-12T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1076",
    "invoiceNumber": "INV-2026-1076",
    "shopId": "shop_28",
    "shopName": "Kottakkal Agencies Vadakara",
    "shopAddress": "Payyoli, Kozhikode",
    "shopPhone": "9846266752",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 4282.0,
    "discountAmount": 260,
    "gstAmount": 0.0,
    "totalAmount": 4282.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_5",
        "productName": "Glass & Shiny Surface Cleaner (500ml)",
        "quantity": 13,
        "originalPrice": 99.0,
        "unitPrice": 79.0,
        "discountPerUnit": 20,
        "subtotal": 1027.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_3",
        "productName": "Pine Disinfectant Floor Cleaner (5L)",
        "quantity": 7,
        "originalPrice": 380.0,
        "unitPrice": 380.0,
        "discountPerUnit": 0,
        "subtotal": 2660.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_4",
        "productName": "Toilet Bowl Power Cleaner (500ml)",
        "quantity": 7,
        "originalPrice": 85.0,
        "unitPrice": 85.0,
        "discountPerUnit": 0,
        "subtotal": 595.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-12T12:36:00.000Z",
    "billedAt": "2026-10-12T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1077",
    "invoiceNumber": "INV-2026-1077",
    "shopId": "shop_31",
    "shopName": "Thamarassery Ghat Store",
    "shopAddress": "Koduvally, Kozhikode",
    "shopPhone": "9846640296",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS6400B1Z2",
    "subtotalAmount": 4115.0,
    "discountAmount": 70,
    "gstAmount": 740.7,
    "totalAmount": 4855.7,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_4",
        "productName": "Toilet Bowl Power Cleaner (500ml)",
        "quantity": 13,
        "originalPrice": 85.0,
        "unitPrice": 85.0,
        "discountPerUnit": 0,
        "subtotal": 1105.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_4",
        "productName": "Pure Coconut Oil Special (1L)",
        "quantity": 14,
        "originalPrice": 220.0,
        "unitPrice": 215.0,
        "discountPerUnit": 5,
        "subtotal": 3010.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-12T10:15:00.000Z",
    "billedAt": "2026-10-12T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1078",
    "invoiceNumber": "INV-2026-1078",
    "shopId": "shop_27",
    "shopName": "Iringal Craft & Spices",
    "shopAddress": "Vadakara Commercial Center, Kozhikode",
    "shopPhone": "9846534468",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCS6736B1Z9",
    "subtotalAmount": 3570.0,
    "discountAmount": 275,
    "gstAmount": 178.5,
    "totalAmount": 3748.5,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_food_10",
        "productName": "Roasted Cashew Nuts W320 (500g)",
        "quantity": 7,
        "originalPrice": 460.0,
        "unitPrice": 435.0,
        "discountPerUnit": 25,
        "subtotal": 3045.0,
        "isShortage": true
      },
      {
        "productId": "prod_clean_8",
        "productName": "Bleach & Stain Remover (1 Litre)",
        "quantity": 5,
        "originalPrice": 125.0,
        "unitPrice": 105.0,
        "discountPerUnit": 20,
        "subtotal": 525.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-12T15:56:00.000Z",
    "billedAt": "2026-10-12T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1079",
    "invoiceNumber": "INV-2026-1079",
    "shopId": "shop_24",
    "shopName": "Fisherman Port Corner",
    "shopAddress": "Meenchanda, Kozhikode",
    "shopPhone": "9846626465",
    "routeId": "route_4",
    "routeName": "Beypore Port Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCS6062B1Z6",
    "subtotalAmount": 7685.0,
    "discountAmount": 0,
    "gstAmount": 922.2,
    "totalAmount": 8607.2,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_4",
        "productName": "Toilet Bowl Power Cleaner (500ml)",
        "quantity": 11,
        "originalPrice": 85.0,
        "unitPrice": 85.0,
        "discountPerUnit": 0,
        "subtotal": 935.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_1",
        "productName": "Premium Basmati Rice (5 Kg)",
        "quantity": 15,
        "originalPrice": 450.0,
        "unitPrice": 450.0,
        "discountPerUnit": 0,
        "subtotal": 6750.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-10T13:46:00.000Z",
    "billedAt": "2026-10-10T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1080",
    "invoiceNumber": "INV-2026-1080",
    "shopId": "shop_23",
    "shopName": "Meenchanda Daily Needs",
    "shopAddress": "Kallayi, Kozhikode",
    "shopPhone": "9846747392",
    "routeId": "route_4",
    "routeName": "Beypore Port Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS6314B1Z2",
    "subtotalAmount": 7054.0,
    "discountAmount": 0,
    "gstAmount": 1269.72,
    "totalAmount": 8323.72,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_3",
        "productName": "Pine Disinfectant Floor Cleaner (5L)",
        "quantity": 12,
        "originalPrice": 380.0,
        "unitPrice": 380.0,
        "discountPerUnit": 0,
        "subtotal": 4560.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_3",
        "productName": "Refined Sunflower Cooking Oil (1L)",
        "quantity": 3,
        "originalPrice": 138.0,
        "unitPrice": 138.0,
        "discountPerUnit": 0,
        "subtotal": 414.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 5,
        "originalPrice": 155.0,
        "unitPrice": 155.0,
        "discountPerUnit": 0,
        "subtotal": 775.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_2",
        "productName": "Dishwash Gel Lemon Fresh (1 Litre)",
        "quantity": 9,
        "originalPrice": 145.0,
        "unitPrice": 145.0,
        "discountPerUnit": 0,
        "subtotal": 1305.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-10T11:19:00.000Z",
    "billedAt": "2026-10-10T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1081",
    "invoiceNumber": "INV-2026-1081",
    "shopId": "shop_57",
    "shopName": "Puthiyangadi Beach Mart",
    "shopAddress": "Puthiyangadi, Kozhikode",
    "shopPhone": "9846150549",
    "routeId": "route_10",
    "routeName": "Nadakkavu - Kannur Road Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS8972B1Z9",
    "subtotalAmount": 8868.0,
    "discountAmount": 150,
    "gstAmount": 1596.24,
    "totalAmount": 10464.24,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_food_2",
        "productName": "Chakki Fresh Wheat Atta (10 Kg)",
        "quantity": 12,
        "originalPrice": 395.0,
        "unitPrice": 395.0,
        "discountPerUnit": 0,
        "subtotal": 4740.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_3",
        "productName": "Refined Sunflower Cooking Oil (1L)",
        "quantity": 11,
        "originalPrice": 138.0,
        "unitPrice": 138.0,
        "discountPerUnit": 0,
        "subtotal": 1518.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_9",
        "productName": "Calicut Black Halwa (1 Kg Box)",
        "quantity": 6,
        "originalPrice": 290.0,
        "unitPrice": 265.0,
        "discountPerUnit": 25,
        "subtotal": 1590.0,
        "isShortage": true
      },
      {
        "productId": "prod_food_8",
        "productName": "Kashmiri Chilli Powder (1 Kg)",
        "quantity": 3,
        "originalPrice": 340.0,
        "unitPrice": 340.0,
        "discountPerUnit": 0,
        "subtotal": 1020.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-10T11:20:00.000Z",
    "billedAt": "2026-10-10T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1082",
    "invoiceNumber": "INV-2026-1082",
    "shopId": "shop_43",
    "shopName": "Kunnamangalam Metro Mart",
    "shopAddress": "Chevayur, Kozhikode",
    "shopPhone": "9846732556",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS8055B1Z3",
    "subtotalAmount": 10020.0,
    "discountAmount": 210,
    "gstAmount": 1803.6,
    "totalAmount": 11823.6,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_2",
        "productName": "Chakki Fresh Wheat Atta (10 Kg)",
        "quantity": 6,
        "originalPrice": 395.0,
        "unitPrice": 395.0,
        "discountPerUnit": 0,
        "subtotal": 2370.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_1",
        "productName": "Premium Basmati Rice (5 Kg)",
        "quantity": 14,
        "originalPrice": 450.0,
        "unitPrice": 435.0,
        "discountPerUnit": 15,
        "subtotal": 6090.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_7",
        "productName": "Pure Filter Coffee Powder (500g)",
        "quantity": 6,
        "originalPrice": 260.0,
        "unitPrice": 260.0,
        "discountPerUnit": 0,
        "subtotal": 1560.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-10T09:24:00.000Z",
    "billedAt": "2026-10-10T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1083",
    "invoiceNumber": "INV-2026-1083",
    "shopId": "shop_9",
    "shopName": "Seaside Daily Needs",
    "shopAddress": "Koyilandy Town, Kozhikode",
    "shopPhone": "9846558483",
    "routeId": "route_2",
    "routeName": "Koyilandy Coastal Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCS6129B1Z7",
    "subtotalAmount": 3770.0,
    "discountAmount": 65,
    "gstAmount": 188.5,
    "totalAmount": 3958.5,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_7",
        "productName": "Spin Mop with Stainless Bucket",
        "quantity": 3,
        "originalPrice": 650.0,
        "unitPrice": 650.0,
        "discountPerUnit": 0,
        "subtotal": 1950.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_2",
        "productName": "Dishwash Gel Lemon Fresh (1 Litre)",
        "quantity": 13,
        "originalPrice": 145.0,
        "unitPrice": 140.0,
        "discountPerUnit": 5,
        "subtotal": 1820.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-10T17:55:00.000Z",
    "billedAt": "2026-10-10T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1084",
    "invoiceNumber": "INV-2026-1084",
    "shopId": "shop_37",
    "shopName": "Balussery Town Supermarket",
    "shopAddress": "Atholi, Kozhikode",
    "shopPhone": "9846345775",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 6535.0,
    "discountAmount": 175,
    "gstAmount": 0.0,
    "totalAmount": 6535.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_3",
        "productName": "Pine Disinfectant Floor Cleaner (5L)",
        "quantity": 7,
        "originalPrice": 380.0,
        "unitPrice": 355.0,
        "discountPerUnit": 25,
        "subtotal": 2485.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_1",
        "productName": "Premium Basmati Rice (5 Kg)",
        "quantity": 9,
        "originalPrice": 450.0,
        "unitPrice": 450.0,
        "discountPerUnit": 0,
        "subtotal": 4050.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-10T15:28:00.000Z",
    "billedAt": "2026-10-10T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1085",
    "invoiceNumber": "INV-2026-1085",
    "shopId": "shop_6",
    "shopName": "City Centre Mart",
    "shopAddress": "Mavoor Road, Kozhikode",
    "shopPhone": "9846876838",
    "routeId": "route_1",
    "routeName": "Calicut City Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS2868B1Z9",
    "subtotalAmount": 12456.0,
    "discountAmount": 0,
    "gstAmount": 2242.08,
    "totalAmount": 14698.08,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_3",
        "productName": "Pine Disinfectant Floor Cleaner (5L)",
        "quantity": 8,
        "originalPrice": 380.0,
        "unitPrice": 380.0,
        "discountPerUnit": 0,
        "subtotal": 3040.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_7",
        "productName": "Spin Mop with Stainless Bucket",
        "quantity": 13,
        "originalPrice": 650.0,
        "unitPrice": 650.0,
        "discountPerUnit": 0,
        "subtotal": 8450.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_3",
        "productName": "Refined Sunflower Cooking Oil (1L)",
        "quantity": 7,
        "originalPrice": 138.0,
        "unitPrice": 138.0,
        "discountPerUnit": 0,
        "subtotal": 966.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-10T10:25:00.000Z",
    "billedAt": "2026-10-10T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1086",
    "invoiceNumber": "INV-2026-1086",
    "shopId": "shop_33",
    "shopName": "Hilltop Fresh Mart",
    "shopAddress": "Adivaram, Kozhikode",
    "shopPhone": "9846697609",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 5782.0,
    "discountAmount": 390,
    "gstAmount": 0.0,
    "totalAmount": 5782.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 6,
        "originalPrice": 155.0,
        "unitPrice": 130.0,
        "discountPerUnit": 25,
        "subtotal": 780.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_8",
        "productName": "Kashmiri Chilli Powder (1 Kg)",
        "quantity": 4,
        "originalPrice": 340.0,
        "unitPrice": 340.0,
        "discountPerUnit": 0,
        "subtotal": 1360.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_4",
        "productName": "Pure Coconut Oil Special (1L)",
        "quantity": 12,
        "originalPrice": 220.0,
        "unitPrice": 200.0,
        "discountPerUnit": 20,
        "subtotal": 2400.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_3",
        "productName": "Refined Sunflower Cooking Oil (1L)",
        "quantity": 9,
        "originalPrice": 138.0,
        "unitPrice": 138.0,
        "discountPerUnit": 0,
        "subtotal": 1242.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-10T14:32:00.000Z",
    "billedAt": "2026-10-10T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1087",
    "invoiceNumber": "INV-2026-1087",
    "shopId": "shop_29",
    "shopName": "Grand Bazaar Provisions",
    "shopAddress": "Iringal, Kozhikode",
    "shopPhone": "9846706156",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_106",
    "agentName": "Nikhil Raj (Sales Agent)",
    "agentUsername": "agent6",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCS8404B1Z1",
    "subtotalAmount": 3232.0,
    "discountAmount": 275,
    "gstAmount": 387.84,
    "totalAmount": 3619.84,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 9,
        "originalPrice": 155.0,
        "unitPrice": 155.0,
        "discountPerUnit": 0,
        "subtotal": 1395.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_5",
        "productName": "Glass & Shiny Surface Cleaner (500ml)",
        "quantity": 6,
        "originalPrice": 99.0,
        "unitPrice": 99.0,
        "discountPerUnit": 0,
        "subtotal": 594.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_3",
        "productName": "Refined Sunflower Cooking Oil (1L)",
        "quantity": 11,
        "originalPrice": 138.0,
        "unitPrice": 113.0,
        "discountPerUnit": 25,
        "subtotal": 1243.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-05T14:50:00.000Z",
    "billedAt": "2026-10-05T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1088",
    "invoiceNumber": "INV-2026-1088",
    "shopId": "shop_4",
    "shopName": "Metro Bakers & Cafe",
    "shopAddress": "Mananchira, Kozhikode",
    "shopPhone": "9846180114",
    "routeId": "route_1",
    "routeName": "Calicut City Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS8792B1Z9",
    "subtotalAmount": 16138.0,
    "discountAmount": 0,
    "gstAmount": 2904.84,
    "totalAmount": 19042.84,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_3",
        "productName": "Refined Sunflower Cooking Oil (1L)",
        "quantity": 11,
        "originalPrice": 138.0,
        "unitPrice": 138.0,
        "discountPerUnit": 0,
        "subtotal": 1518.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_7",
        "productName": "Spin Mop with Stainless Bucket",
        "quantity": 14,
        "originalPrice": 650.0,
        "unitPrice": 650.0,
        "discountPerUnit": 0,
        "subtotal": 9100.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_3",
        "productName": "Pine Disinfectant Floor Cleaner (5L)",
        "quantity": 2,
        "originalPrice": 380.0,
        "unitPrice": 380.0,
        "discountPerUnit": 0,
        "subtotal": 760.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_8",
        "productName": "Kashmiri Chilli Powder (1 Kg)",
        "quantity": 14,
        "originalPrice": 340.0,
        "unitPrice": 340.0,
        "discountPerUnit": 0,
        "subtotal": 4760.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-05T13:14:00.000Z",
    "billedAt": "2026-10-05T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1089",
    "invoiceNumber": "INV-2026-1089",
    "shopId": "shop_10",
    "shopName": "Koyilandy General Store",
    "shopAddress": "Moodadi, Kozhikode",
    "shopPhone": "9846791683",
    "routeId": "route_2",
    "routeName": "Koyilandy Coastal Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 7296.0,
    "discountAmount": 205,
    "gstAmount": 0.0,
    "totalAmount": 7296.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_3",
        "productName": "Refined Sunflower Cooking Oil (1L)",
        "quantity": 2,
        "originalPrice": 138.0,
        "unitPrice": 118.0,
        "discountPerUnit": 20,
        "subtotal": 236.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_7",
        "productName": "Spin Mop with Stainless Bucket",
        "quantity": 9,
        "originalPrice": 650.0,
        "unitPrice": 650.0,
        "discountPerUnit": 0,
        "subtotal": 5850.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_6",
        "productName": "Kerala Spicy Mixture (500g)",
        "quantity": 11,
        "originalPrice": 125.0,
        "unitPrice": 110.0,
        "discountPerUnit": 15,
        "subtotal": 1210.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-05T16:16:00.000Z",
    "billedAt": "2026-10-05T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1090",
    "invoiceNumber": "INV-2026-1090",
    "shopId": "shop_25",
    "shopName": "Vadakara Central Hypermarket",
    "shopAddress": "Payyoli, Kozhikode",
    "shopPhone": "9846234021",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 7547.0,
    "discountAmount": 275,
    "gstAmount": 0.0,
    "totalAmount": 7547.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_2",
        "productName": "Chakki Fresh Wheat Atta (10 Kg)",
        "quantity": 3,
        "originalPrice": 395.0,
        "unitPrice": 395.0,
        "discountPerUnit": 0,
        "subtotal": 1185.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_1",
        "productName": "Heavy Duty Laundry Detergent (5 Kg)",
        "quantity": 8,
        "originalPrice": 399.0,
        "unitPrice": 374.0,
        "discountPerUnit": 25,
        "subtotal": 2992.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_3",
        "productName": "Refined Sunflower Cooking Oil (1L)",
        "quantity": 15,
        "originalPrice": 138.0,
        "unitPrice": 133.0,
        "discountPerUnit": 5,
        "subtotal": 1995.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_6",
        "productName": "Kerala Spicy Mixture (500g)",
        "quantity": 11,
        "originalPrice": 125.0,
        "unitPrice": 125.0,
        "discountPerUnit": 0,
        "subtotal": 1375.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-05T14:53:00.000Z",
    "billedAt": "2026-10-05T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1091",
    "invoiceNumber": "INV-2026-1091",
    "shopId": "shop_20",
    "shopName": "Harbour View Coolbar",
    "shopAddress": "Meenchanda, Kozhikode",
    "shopPhone": "9846335216",
    "routeId": "route_4",
    "routeName": "Beypore Port Route",
    "agentId": "user_agent_106",
    "agentName": "Nikhil Raj (Sales Agent)",
    "agentUsername": "agent6",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS7937B1Z9",
    "subtotalAmount": 14260.0,
    "discountAmount": 0,
    "gstAmount": 2566.8,
    "totalAmount": 16826.8,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_food_3",
        "productName": "Refined Sunflower Cooking Oil (1L)",
        "quantity": 14,
        "originalPrice": 138.0,
        "unitPrice": 138.0,
        "discountPerUnit": 0,
        "subtotal": 1932.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_10",
        "productName": "Roasted Cashew Nuts W320 (500g)",
        "quantity": 4,
        "originalPrice": 460.0,
        "unitPrice": 460.0,
        "discountPerUnit": 0,
        "subtotal": 1840.0,
        "isShortage": true
      },
      {
        "productId": "prod_clean_3",
        "productName": "Pine Disinfectant Floor Cleaner (5L)",
        "quantity": 15,
        "originalPrice": 380.0,
        "unitPrice": 380.0,
        "discountPerUnit": 0,
        "subtotal": 5700.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_1",
        "productName": "Heavy Duty Laundry Detergent (5 Kg)",
        "quantity": 12,
        "originalPrice": 399.0,
        "unitPrice": 399.0,
        "discountPerUnit": 0,
        "subtotal": 4788.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-05T15:18:00.000Z",
    "billedAt": "2026-10-05T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1092",
    "invoiceNumber": "INV-2026-1092",
    "shopId": "shop_24",
    "shopName": "Fisherman Port Corner",
    "shopAddress": "Meenchanda, Kozhikode",
    "shopPhone": "9846626465",
    "routeId": "route_4",
    "routeName": "Beypore Port Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCS2657B1Z9",
    "subtotalAmount": 5635.0,
    "discountAmount": 0,
    "gstAmount": 676.2,
    "totalAmount": 6311.2,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_7",
        "productName": "Pure Filter Coffee Powder (500g)",
        "quantity": 14,
        "originalPrice": 260.0,
        "unitPrice": 260.0,
        "discountPerUnit": 0,
        "subtotal": 3640.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_1",
        "productName": "Heavy Duty Laundry Detergent (5 Kg)",
        "quantity": 5,
        "originalPrice": 399.0,
        "unitPrice": 399.0,
        "discountPerUnit": 0,
        "subtotal": 1995.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-05T14:29:00.000Z",
    "billedAt": "2026-10-05T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1093",
    "invoiceNumber": "INV-2026-1093",
    "shopId": "shop_50",
    "shopName": "Eranhikkal Spices & Bakery",
    "shopAddress": "Kakkodi, Kozhikode",
    "shopPhone": "9846112916",
    "routeId": "route_9",
    "routeName": "Koduvally Gold Market Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 9710.0,
    "discountAmount": 100,
    "gstAmount": 0.0,
    "totalAmount": 9710.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_1",
        "productName": "Heavy Duty Laundry Detergent (5 Kg)",
        "quantity": 4,
        "originalPrice": 399.0,
        "unitPrice": 374.0,
        "discountPerUnit": 25,
        "subtotal": 1496.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 14,
        "originalPrice": 155.0,
        "unitPrice": 155.0,
        "discountPerUnit": 0,
        "subtotal": 2170.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_3",
        "productName": "Pine Disinfectant Floor Cleaner (5L)",
        "quantity": 13,
        "originalPrice": 380.0,
        "unitPrice": 380.0,
        "discountPerUnit": 0,
        "subtotal": 4940.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_3",
        "productName": "Refined Sunflower Cooking Oil (1L)",
        "quantity": 8,
        "originalPrice": 138.0,
        "unitPrice": 138.0,
        "discountPerUnit": 0,
        "subtotal": 1104.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-05T17:12:00.000Z",
    "billedAt": "2026-10-05T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1094",
    "invoiceNumber": "INV-2026-1094",
    "shopId": "shop_29",
    "shopName": "Grand Bazaar Provisions",
    "shopAddress": "Iringal, Kozhikode",
    "shopPhone": "9846706156",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCS3655B1Z4",
    "subtotalAmount": 12891.0,
    "discountAmount": 375,
    "gstAmount": 1546.92,
    "totalAmount": 14437.92,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_5",
        "productName": "Glass & Shiny Surface Cleaner (500ml)",
        "quantity": 14,
        "originalPrice": 99.0,
        "unitPrice": 99.0,
        "discountPerUnit": 0,
        "subtotal": 1386.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_8",
        "productName": "Kashmiri Chilli Powder (1 Kg)",
        "quantity": 15,
        "originalPrice": 340.0,
        "unitPrice": 315.0,
        "discountPerUnit": 25,
        "subtotal": 4725.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_7",
        "productName": "Spin Mop with Stainless Bucket",
        "quantity": 9,
        "originalPrice": 650.0,
        "unitPrice": 650.0,
        "discountPerUnit": 0,
        "subtotal": 5850.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 6,
        "originalPrice": 155.0,
        "unitPrice": 155.0,
        "discountPerUnit": 0,
        "subtotal": 930.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-05T13:58:00.000Z",
    "billedAt": "2026-10-05T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1095",
    "invoiceNumber": "INV-2026-1095",
    "shopId": "shop_52",
    "shopName": "Jewel Street Mart",
    "shopAddress": "Eranhikkal, Kozhikode",
    "shopPhone": "9846541311",
    "routeId": "route_9",
    "routeName": "Koduvally Gold Market Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 6285.0,
    "discountAmount": 0,
    "gstAmount": 0.0,
    "totalAmount": 6285.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_6",
        "productName": "Antibacterial Handwash Refill (5L)",
        "quantity": 10,
        "originalPrice": 440.0,
        "unitPrice": 440.0,
        "discountPerUnit": 0,
        "subtotal": 4400.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_2",
        "productName": "Dishwash Gel Lemon Fresh (1 Litre)",
        "quantity": 13,
        "originalPrice": 145.0,
        "unitPrice": 145.0,
        "discountPerUnit": 0,
        "subtotal": 1885.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-02T11:26:00.000Z",
    "billedAt": "2026-10-02T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1096",
    "invoiceNumber": "INV-2026-1096",
    "shopId": "shop_19",
    "shopName": "Beypore Port Provisions",
    "shopAddress": "Kallayi, Kozhikode",
    "shopPhone": "9846327681",
    "routeId": "route_4",
    "routeName": "Beypore Port Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCS9224B1Z6",
    "subtotalAmount": 3320.0,
    "discountAmount": 0,
    "gstAmount": 398.4,
    "totalAmount": 3718.4,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_7",
        "productName": "Spin Mop with Stainless Bucket",
        "quantity": 3,
        "originalPrice": 650.0,
        "unitPrice": 650.0,
        "discountPerUnit": 0,
        "subtotal": 1950.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 5,
        "originalPrice": 155.0,
        "unitPrice": 155.0,
        "discountPerUnit": 0,
        "subtotal": 775.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_4",
        "productName": "Toilet Bowl Power Cleaner (500ml)",
        "quantity": 7,
        "originalPrice": 85.0,
        "unitPrice": 85.0,
        "discountPerUnit": 0,
        "subtotal": 595.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-02T11:27:00.000Z",
    "billedAt": "2026-10-02T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1097",
    "invoiceNumber": "INV-2026-1097",
    "shopId": "shop_16",
    "shopName": "Modern Food World",
    "shopAddress": "Feroke Town, Kozhikode",
    "shopPhone": "9846696379",
    "routeId": "route_3",
    "routeName": "Feroke - Ramanattukara Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCS5700B1Z8",
    "subtotalAmount": 6138.0,
    "discountAmount": 0,
    "gstAmount": 306.9,
    "totalAmount": 6444.9,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_1",
        "productName": "Premium Basmati Rice (5 Kg)",
        "quantity": 3,
        "originalPrice": 450.0,
        "unitPrice": 450.0,
        "discountPerUnit": 0,
        "subtotal": 1350.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_1",
        "productName": "Heavy Duty Laundry Detergent (5 Kg)",
        "quantity": 12,
        "originalPrice": 399.0,
        "unitPrice": 399.0,
        "discountPerUnit": 0,
        "subtotal": 4788.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-02T10:33:00.000Z",
    "billedAt": "2026-10-02T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1098",
    "invoiceNumber": "INV-2026-1098",
    "shopId": "shop_45",
    "shopName": "Chevayur Fresh Basket",
    "shopAddress": "Kunnamangalam, Kozhikode",
    "shopPhone": "9846304949",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCS1782B1Z4",
    "subtotalAmount": 5470.0,
    "discountAmount": 0,
    "gstAmount": 273.5,
    "totalAmount": 5743.5,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_1",
        "productName": "Premium Basmati Rice (5 Kg)",
        "quantity": 5,
        "originalPrice": 450.0,
        "unitPrice": 450.0,
        "discountPerUnit": 0,
        "subtotal": 2250.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_3",
        "productName": "Refined Sunflower Cooking Oil (1L)",
        "quantity": 10,
        "originalPrice": 138.0,
        "unitPrice": 138.0,
        "discountPerUnit": 0,
        "subtotal": 1380.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_8",
        "productName": "Bleach & Stain Remover (1 Litre)",
        "quantity": 11,
        "originalPrice": 125.0,
        "unitPrice": 125.0,
        "discountPerUnit": 0,
        "subtotal": 1375.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 3,
        "originalPrice": 155.0,
        "unitPrice": 155.0,
        "discountPerUnit": 0,
        "subtotal": 465.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-02T16:38:00.000Z",
    "billedAt": "2026-10-02T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1099",
    "invoiceNumber": "INV-2026-1099",
    "shopId": "shop_27",
    "shopName": "Iringal Craft & Spices",
    "shopAddress": "Vadakara Commercial Center, Kozhikode",
    "shopPhone": "9846534468",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_106",
    "agentName": "Nikhil Raj (Sales Agent)",
    "agentUsername": "agent6",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCS6780B1Z4",
    "subtotalAmount": 7530.0,
    "discountAmount": 0,
    "gstAmount": 376.5,
    "totalAmount": 7906.5,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_6",
        "productName": "Antibacterial Handwash Refill (5L)",
        "quantity": 12,
        "originalPrice": 440.0,
        "unitPrice": 440.0,
        "discountPerUnit": 0,
        "subtotal": 5280.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_1",
        "productName": "Premium Basmati Rice (5 Kg)",
        "quantity": 5,
        "originalPrice": 450.0,
        "unitPrice": 450.0,
        "discountPerUnit": 0,
        "subtotal": 2250.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-02T16:14:00.000Z",
    "billedAt": "2026-10-02T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1100",
    "invoiceNumber": "INV-2026-1100",
    "shopId": "shop_37",
    "shopName": "Balussery Town Supermarket",
    "shopAddress": "Atholi, Kozhikode",
    "shopPhone": "9846345775",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 12520.0,
    "discountAmount": 200,
    "gstAmount": 0.0,
    "totalAmount": 12520.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_3",
        "productName": "Refined Sunflower Cooking Oil (1L)",
        "quantity": 10,
        "originalPrice": 138.0,
        "unitPrice": 138.0,
        "discountPerUnit": 0,
        "subtotal": 1380.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_7",
        "productName": "Spin Mop with Stainless Bucket",
        "quantity": 14,
        "originalPrice": 650.0,
        "unitPrice": 650.0,
        "discountPerUnit": 0,
        "subtotal": 9100.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_2",
        "productName": "Dishwash Gel Lemon Fresh (1 Litre)",
        "quantity": 10,
        "originalPrice": 145.0,
        "unitPrice": 125.0,
        "discountPerUnit": 20,
        "subtotal": 1250.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_2",
        "productName": "Chakki Fresh Wheat Atta (10 Kg)",
        "quantity": 2,
        "originalPrice": 395.0,
        "unitPrice": 395.0,
        "discountPerUnit": 0,
        "subtotal": 790.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-02T11:52:00.000Z",
    "billedAt": "2026-10-02T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1101",
    "invoiceNumber": "INV-2026-1101",
    "shopId": "shop_17",
    "shopName": "Highway Corner Mart",
    "shopAddress": "Ramanattukara, Kozhikode",
    "shopPhone": "9846922555",
    "routeId": "route_3",
    "routeName": "Feroke - Ramanattukara Route",
    "agentId": "user_agent_106",
    "agentName": "Nikhil Raj (Sales Agent)",
    "agentUsername": "agent6",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 2905.0,
    "discountAmount": 0,
    "gstAmount": 0.0,
    "totalAmount": 2905.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_2",
        "productName": "Dishwash Gel Lemon Fresh (1 Litre)",
        "quantity": 13,
        "originalPrice": 145.0,
        "unitPrice": 145.0,
        "discountPerUnit": 0,
        "subtotal": 1885.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_8",
        "productName": "Kashmiri Chilli Powder (1 Kg)",
        "quantity": 3,
        "originalPrice": 340.0,
        "unitPrice": 340.0,
        "discountPerUnit": 0,
        "subtotal": 1020.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-02T09:32:00.000Z",
    "billedAt": "2026-10-02T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1102",
    "invoiceNumber": "INV-2026-1102",
    "shopId": "shop_22",
    "shopName": "Arakkinar Super Store",
    "shopAddress": "Beypore Harbour, Kozhikode",
    "shopPhone": "9846654497",
    "routeId": "route_4",
    "routeName": "Beypore Port Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCS9444B1Z7",
    "subtotalAmount": 7209.0,
    "discountAmount": 360,
    "gstAmount": 865.08,
    "totalAmount": 8074.08,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_1",
        "productName": "Heavy Duty Laundry Detergent (5 Kg)",
        "quantity": 9,
        "originalPrice": 399.0,
        "unitPrice": 399.0,
        "discountPerUnit": 0,
        "subtotal": 3591.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_6",
        "productName": "Kerala Spicy Mixture (500g)",
        "quantity": 14,
        "originalPrice": 125.0,
        "unitPrice": 105.0,
        "discountPerUnit": 20,
        "subtotal": 1470.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_5",
        "productName": "Glass & Shiny Surface Cleaner (500ml)",
        "quantity": 2,
        "originalPrice": 99.0,
        "unitPrice": 94.0,
        "discountPerUnit": 5,
        "subtotal": 188.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_2",
        "productName": "Dishwash Gel Lemon Fresh (1 Litre)",
        "quantity": 14,
        "originalPrice": 145.0,
        "unitPrice": 140.0,
        "discountPerUnit": 5,
        "subtotal": 1960.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-02T09:32:00.000Z",
    "billedAt": "2026-10-02T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1103",
    "invoiceNumber": "INV-2026-1103",
    "shopId": "shop_53",
    "shopName": "Prestige Food Point",
    "shopAddress": "Kakkodi, Kozhikode",
    "shopPhone": "9846876125",
    "routeId": "route_9",
    "routeName": "Koduvally Gold Market Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCS7029B1Z7",
    "subtotalAmount": 2740.0,
    "discountAmount": 0,
    "gstAmount": 137.0,
    "totalAmount": 2877.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_food_7",
        "productName": "Pure Filter Coffee Powder (500g)",
        "quantity": 7,
        "originalPrice": 260.0,
        "unitPrice": 260.0,
        "discountPerUnit": 0,
        "subtotal": 1820.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_10",
        "productName": "Roasted Cashew Nuts W320 (500g)",
        "quantity": 2,
        "originalPrice": 460.0,
        "unitPrice": 460.0,
        "discountPerUnit": 0,
        "subtotal": 920.0,
        "isShortage": true
      }
    ],
    "createdAt": "2026-09-28T16:26:00.000Z",
    "billedAt": "2026-09-28T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1104",
    "invoiceNumber": "INV-2026-1104",
    "shopId": "shop_57",
    "shopName": "Puthiyangadi Beach Mart",
    "shopAddress": "Puthiyangadi, Kozhikode",
    "shopPhone": "9846150549",
    "routeId": "route_10",
    "routeName": "Nadakkavu - Kannur Road Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCS9937B1Z5",
    "subtotalAmount": 13675.0,
    "discountAmount": 50,
    "gstAmount": 683.75,
    "totalAmount": 14358.75,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_6",
        "productName": "Kerala Spicy Mixture (500g)",
        "quantity": 7,
        "originalPrice": 125.0,
        "unitPrice": 125.0,
        "discountPerUnit": 0,
        "subtotal": 875.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_6",
        "productName": "Antibacterial Handwash Refill (5L)",
        "quantity": 10,
        "originalPrice": 440.0,
        "unitPrice": 435.0,
        "discountPerUnit": 5,
        "subtotal": 4350.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_7",
        "productName": "Spin Mop with Stainless Bucket",
        "quantity": 13,
        "originalPrice": 650.0,
        "unitPrice": 650.0,
        "discountPerUnit": 0,
        "subtotal": 8450.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-28T16:34:00.000Z",
    "billedAt": "2026-09-28T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1105",
    "invoiceNumber": "INV-2026-1105",
    "shopId": "shop_21",
    "shopName": "Kallayi Timber Mart Grocery",
    "shopAddress": "Arakkinar, Kozhikode",
    "shopPhone": "9846672834",
    "routeId": "route_4",
    "routeName": "Beypore Port Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCS2229B1Z7",
    "subtotalAmount": 15511.0,
    "discountAmount": 135,
    "gstAmount": 775.55,
    "totalAmount": 16286.55,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_food_10",
        "productName": "Roasted Cashew Nuts W320 (500g)",
        "quantity": 13,
        "originalPrice": 460.0,
        "unitPrice": 460.0,
        "discountPerUnit": 0,
        "subtotal": 5980.0,
        "isShortage": true
      },
      {
        "productId": "prod_clean_8",
        "productName": "Bleach & Stain Remover (1 Litre)",
        "quantity": 13,
        "originalPrice": 125.0,
        "unitPrice": 125.0,
        "discountPerUnit": 0,
        "subtotal": 1625.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_5",
        "productName": "Glass & Shiny Surface Cleaner (500ml)",
        "quantity": 9,
        "originalPrice": 99.0,
        "unitPrice": 84.0,
        "discountPerUnit": 15,
        "subtotal": 756.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_7",
        "productName": "Spin Mop with Stainless Bucket",
        "quantity": 11,
        "originalPrice": 650.0,
        "unitPrice": 650.0,
        "discountPerUnit": 0,
        "subtotal": 7150.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-28T10:30:00.000Z",
    "billedAt": "2026-09-28T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1106",
    "invoiceNumber": "INV-2026-1106",
    "shopId": "shop_24",
    "shopName": "Fisherman Port Corner",
    "shopAddress": "Meenchanda, Kozhikode",
    "shopPhone": "9846626465",
    "routeId": "route_4",
    "routeName": "Beypore Port Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS3513B1Z8",
    "subtotalAmount": 3101.0,
    "discountAmount": 60,
    "gstAmount": 558.18,
    "totalAmount": 3659.18,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_5",
        "productName": "Glass & Shiny Surface Cleaner (500ml)",
        "quantity": 4,
        "originalPrice": 99.0,
        "unitPrice": 84.0,
        "discountPerUnit": 15,
        "subtotal": 336.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_2",
        "productName": "Chakki Fresh Wheat Atta (10 Kg)",
        "quantity": 7,
        "originalPrice": 395.0,
        "unitPrice": 395.0,
        "discountPerUnit": 0,
        "subtotal": 2765.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-28T11:11:00.000Z",
    "billedAt": "2026-09-28T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1107",
    "invoiceNumber": "INV-2026-1107",
    "shopId": "shop_24",
    "shopName": "Fisherman Port Corner",
    "shopAddress": "Meenchanda, Kozhikode",
    "shopPhone": "9846626465",
    "routeId": "route_4",
    "routeName": "Beypore Port Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCS9176B1Z9",
    "subtotalAmount": 8825.0,
    "discountAmount": 60,
    "gstAmount": 441.25,
    "totalAmount": 9266.25,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 7,
        "originalPrice": 155.0,
        "unitPrice": 155.0,
        "discountPerUnit": 0,
        "subtotal": 1085.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_7",
        "productName": "Spin Mop with Stainless Bucket",
        "quantity": 12,
        "originalPrice": 650.0,
        "unitPrice": 645.0,
        "discountPerUnit": 5,
        "subtotal": 7740.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-28T16:58:00.000Z",
    "billedAt": "2026-09-28T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1108",
    "invoiceNumber": "INV-2026-1108",
    "shopId": "shop_25",
    "shopName": "Vadakara Central Hypermarket",
    "shopAddress": "Payyoli, Kozhikode",
    "shopPhone": "9846234021",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 10287.0,
    "discountAmount": 240,
    "gstAmount": 0.0,
    "totalAmount": 10287.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_clean_5",
        "productName": "Glass & Shiny Surface Cleaner (500ml)",
        "quantity": 13,
        "originalPrice": 99.0,
        "unitPrice": 99.0,
        "discountPerUnit": 0,
        "subtotal": 1287.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_7",
        "productName": "Pure Filter Coffee Powder (500g)",
        "quantity": 9,
        "originalPrice": 260.0,
        "unitPrice": 250.0,
        "discountPerUnit": 10,
        "subtotal": 2250.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_10",
        "productName": "Roasted Cashew Nuts W320 (500g)",
        "quantity": 15,
        "originalPrice": 460.0,
        "unitPrice": 450.0,
        "discountPerUnit": 10,
        "subtotal": 6750.0,
        "isShortage": true
      }
    ],
    "createdAt": "2026-09-28T10:26:00.000Z",
    "billedAt": "2026-09-28T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1109",
    "invoiceNumber": "INV-2026-1109",
    "shopId": "shop_29",
    "shopName": "Grand Bazaar Provisions",
    "shopAddress": "Iringal, Kozhikode",
    "shopPhone": "9846706156",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 11560.0,
    "discountAmount": 200,
    "gstAmount": 0.0,
    "totalAmount": 11560.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_food_3",
        "productName": "Refined Sunflower Cooking Oil (1L)",
        "quantity": 15,
        "originalPrice": 138.0,
        "unitPrice": 128.0,
        "discountPerUnit": 10,
        "subtotal": 1920.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_10",
        "productName": "Roasted Cashew Nuts W320 (500g)",
        "quantity": 14,
        "originalPrice": 460.0,
        "unitPrice": 460.0,
        "discountPerUnit": 0,
        "subtotal": 6440.0,
        "isShortage": true
      },
      {
        "productId": "prod_clean_7",
        "productName": "Spin Mop with Stainless Bucket",
        "quantity": 5,
        "originalPrice": 650.0,
        "unitPrice": 640.0,
        "discountPerUnit": 10,
        "subtotal": 3200.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-22T14:52:00.000Z",
    "billedAt": "2026-09-22T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1110",
    "invoiceNumber": "INV-2026-1110",
    "shopId": "shop_16",
    "shopName": "Modern Food World",
    "shopAddress": "Feroke Town, Kozhikode",
    "shopPhone": "9846696379",
    "routeId": "route_3",
    "routeName": "Feroke - Ramanattukara Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCS2215B1Z8",
    "subtotalAmount": 6892.0,
    "discountAmount": 60,
    "gstAmount": 827.04,
    "totalAmount": 7719.04,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_clean_2",
        "productName": "Dishwash Gel Lemon Fresh (1 Litre)",
        "quantity": 3,
        "originalPrice": 145.0,
        "unitPrice": 125.0,
        "discountPerUnit": 20,
        "subtotal": 375.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_5",
        "productName": "Glass & Shiny Surface Cleaner (500ml)",
        "quantity": 13,
        "originalPrice": 99.0,
        "unitPrice": 99.0,
        "discountPerUnit": 0,
        "subtotal": 1287.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 10,
        "originalPrice": 155.0,
        "unitPrice": 155.0,
        "discountPerUnit": 0,
        "subtotal": 1550.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_10",
        "productName": "Roasted Cashew Nuts W320 (500g)",
        "quantity": 8,
        "originalPrice": 460.0,
        "unitPrice": 460.0,
        "discountPerUnit": 0,
        "subtotal": 3680.0,
        "isShortage": true
      }
    ],
    "createdAt": "2026-09-22T09:33:00.000Z",
    "billedAt": "2026-09-22T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1111",
    "invoiceNumber": "INV-2026-1111",
    "shopId": "shop_30",
    "shopName": "Malabar Coast Retailers",
    "shopAddress": "Vadakara Commercial Center, Kozhikode",
    "shopPhone": "9846662325",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_106",
    "agentName": "Nikhil Raj (Sales Agent)",
    "agentUsername": "agent6",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 2750.0,
    "discountAmount": 0,
    "gstAmount": 0.0,
    "totalAmount": 2750.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_8",
        "productName": "Bleach & Stain Remover (1 Litre)",
        "quantity": 14,
        "originalPrice": 125.0,
        "unitPrice": 125.0,
        "discountPerUnit": 0,
        "subtotal": 1750.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_6",
        "productName": "Kerala Spicy Mixture (500g)",
        "quantity": 8,
        "originalPrice": 125.0,
        "unitPrice": 125.0,
        "discountPerUnit": 0,
        "subtotal": 1000.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-22T17:32:00.000Z",
    "billedAt": "2026-09-22T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1112",
    "invoiceNumber": "INV-2026-1112",
    "shopId": "shop_54",
    "shopName": "Gold Crest Provisions",
    "shopAddress": "Koduvally Market, Kozhikode",
    "shopPhone": "9846435145",
    "routeId": "route_9",
    "routeName": "Koduvally Gold Market Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS5961B1Z9",
    "subtotalAmount": 4294.0,
    "discountAmount": 475,
    "gstAmount": 772.92,
    "totalAmount": 5066.92,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_6",
        "productName": "Kerala Spicy Mixture (500g)",
        "quantity": 13,
        "originalPrice": 125.0,
        "unitPrice": 100.0,
        "discountPerUnit": 25,
        "subtotal": 1300.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_8",
        "productName": "Bleach & Stain Remover (1 Litre)",
        "quantity": 6,
        "originalPrice": 125.0,
        "unitPrice": 125.0,
        "discountPerUnit": 0,
        "subtotal": 750.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_1",
        "productName": "Heavy Duty Laundry Detergent (5 Kg)",
        "quantity": 6,
        "originalPrice": 399.0,
        "unitPrice": 374.0,
        "discountPerUnit": 25,
        "subtotal": 2244.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-22T17:19:00.000Z",
    "billedAt": "2026-09-22T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1113",
    "invoiceNumber": "INV-2026-1113",
    "shopId": "shop_6",
    "shopName": "City Centre Mart",
    "shopAddress": "Mavoor Road, Kozhikode",
    "shopPhone": "9846876838",
    "routeId": "route_1",
    "routeName": "Calicut City Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 5534.0,
    "discountAmount": 130,
    "gstAmount": 0.0,
    "totalAmount": 5534.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 11,
        "originalPrice": 155.0,
        "unitPrice": 150.0,
        "discountPerUnit": 5,
        "subtotal": 1650.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_6",
        "productName": "Kerala Spicy Mixture (500g)",
        "quantity": 3,
        "originalPrice": 125.0,
        "unitPrice": 100.0,
        "discountPerUnit": 25,
        "subtotal": 300.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_1",
        "productName": "Heavy Duty Laundry Detergent (5 Kg)",
        "quantity": 6,
        "originalPrice": 399.0,
        "unitPrice": 399.0,
        "discountPerUnit": 0,
        "subtotal": 2394.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_4",
        "productName": "Toilet Bowl Power Cleaner (500ml)",
        "quantity": 14,
        "originalPrice": 85.0,
        "unitPrice": 85.0,
        "discountPerUnit": 0,
        "subtotal": 1190.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-22T11:47:00.000Z",
    "billedAt": "2026-09-22T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1114",
    "invoiceNumber": "INV-2026-1114",
    "shopId": "shop_2",
    "shopName": "Green Stores Provision",
    "shopAddress": "Mavoor Road, Kozhikode",
    "shopPhone": "9846672763",
    "routeId": "route_1",
    "routeName": "Calicut City Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS3353B1Z6",
    "subtotalAmount": 16280.0,
    "discountAmount": 260,
    "gstAmount": 2930.4,
    "totalAmount": 19210.4,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_food_10",
        "productName": "Roasted Cashew Nuts W320 (500g)",
        "quantity": 14,
        "originalPrice": 460.0,
        "unitPrice": 460.0,
        "discountPerUnit": 0,
        "subtotal": 6440.0,
        "isShortage": true
      },
      {
        "productId": "prod_clean_6",
        "productName": "Antibacterial Handwash Refill (5L)",
        "quantity": 6,
        "originalPrice": 440.0,
        "unitPrice": 440.0,
        "discountPerUnit": 0,
        "subtotal": 2640.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_8",
        "productName": "Kashmiri Chilli Powder (1 Kg)",
        "quantity": 13,
        "originalPrice": 340.0,
        "unitPrice": 320.0,
        "discountPerUnit": 20,
        "subtotal": 4160.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_3",
        "productName": "Pine Disinfectant Floor Cleaner (5L)",
        "quantity": 8,
        "originalPrice": 380.0,
        "unitPrice": 380.0,
        "discountPerUnit": 0,
        "subtotal": 3040.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-22T17:28:00.000Z",
    "billedAt": "2026-09-22T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1115",
    "invoiceNumber": "INV-2026-1115",
    "shopId": "shop_56",
    "shopName": "Vellayil Coastal Provisions",
    "shopAddress": "Nadakkavu, Kozhikode",
    "shopPhone": "9846575261",
    "routeId": "route_10",
    "routeName": "Nadakkavu - Kannur Road Route",
    "agentId": "user_agent_106",
    "agentName": "Nikhil Raj (Sales Agent)",
    "agentUsername": "agent6",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCS5754B1Z7",
    "subtotalAmount": 5720.0,
    "discountAmount": 35,
    "gstAmount": 286.0,
    "totalAmount": 6006.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_3",
        "productName": "Pine Disinfectant Floor Cleaner (5L)",
        "quantity": 10,
        "originalPrice": 380.0,
        "unitPrice": 380.0,
        "discountPerUnit": 0,
        "subtotal": 3800.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 7,
        "originalPrice": 155.0,
        "unitPrice": 150.0,
        "discountPerUnit": 5,
        "subtotal": 1050.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_2",
        "productName": "Dishwash Gel Lemon Fresh (1 Litre)",
        "quantity": 6,
        "originalPrice": 145.0,
        "unitPrice": 145.0,
        "discountPerUnit": 0,
        "subtotal": 870.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-15T14:56:00.000Z",
    "billedAt": "2026-09-15T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1116",
    "invoiceNumber": "INV-2026-1116",
    "shopId": "shop_56",
    "shopName": "Vellayil Coastal Provisions",
    "shopAddress": "Nadakkavu, Kozhikode",
    "shopPhone": "9846575261",
    "routeId": "route_10",
    "routeName": "Nadakkavu - Kannur Road Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCS9148B1Z1",
    "subtotalAmount": 3120.0,
    "discountAmount": 0,
    "gstAmount": 374.4,
    "totalAmount": 3494.4,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_1",
        "productName": "Heavy Duty Laundry Detergent (5 Kg)",
        "quantity": 5,
        "originalPrice": 399.0,
        "unitPrice": 399.0,
        "discountPerUnit": 0,
        "subtotal": 1995.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_8",
        "productName": "Bleach & Stain Remover (1 Litre)",
        "quantity": 9,
        "originalPrice": 125.0,
        "unitPrice": 125.0,
        "discountPerUnit": 0,
        "subtotal": 1125.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-15T15:25:00.000Z",
    "billedAt": "2026-09-15T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1117",
    "invoiceNumber": "INV-2026-1117",
    "shopId": "shop_6",
    "shopName": "City Centre Mart",
    "shopAddress": "Mavoor Road, Kozhikode",
    "shopPhone": "9846876838",
    "routeId": "route_1",
    "routeName": "Calicut City Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 2075.0,
    "discountAmount": 40,
    "gstAmount": 0.0,
    "totalAmount": 2075.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_7",
        "productName": "Pure Filter Coffee Powder (500g)",
        "quantity": 2,
        "originalPrice": 260.0,
        "unitPrice": 240.0,
        "discountPerUnit": 20,
        "subtotal": 480.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_2",
        "productName": "Dishwash Gel Lemon Fresh (1 Litre)",
        "quantity": 11,
        "originalPrice": 145.0,
        "unitPrice": 145.0,
        "discountPerUnit": 0,
        "subtotal": 1595.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-15T17:39:00.000Z",
    "billedAt": "2026-09-15T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1118",
    "invoiceNumber": "INV-2026-1118",
    "shopId": "shop_31",
    "shopName": "Thamarassery Ghat Store",
    "shopAddress": "Koduvally, Kozhikode",
    "shopPhone": "9846640296",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCS4189B1Z6",
    "subtotalAmount": 2680.0,
    "discountAmount": 0,
    "gstAmount": 134.0,
    "totalAmount": 2814.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_4",
        "productName": "Toilet Bowl Power Cleaner (500ml)",
        "quantity": 6,
        "originalPrice": 85.0,
        "unitPrice": 85.0,
        "discountPerUnit": 0,
        "subtotal": 510.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 14,
        "originalPrice": 155.0,
        "unitPrice": 155.0,
        "discountPerUnit": 0,
        "subtotal": 2170.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-15T17:10:00.000Z",
    "billedAt": "2026-09-15T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1119",
    "invoiceNumber": "INV-2026-1119",
    "shopId": "shop_36",
    "shopName": "Mountain View Mart",
    "shopAddress": "Adivaram, Kozhikode",
    "shopPhone": "9846752259",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS1659B1Z1",
    "subtotalAmount": 8139.0,
    "discountAmount": 350,
    "gstAmount": 1465.02,
    "totalAmount": 9604.02,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_clean_5",
        "productName": "Glass & Shiny Surface Cleaner (500ml)",
        "quantity": 3,
        "originalPrice": 99.0,
        "unitPrice": 99.0,
        "discountPerUnit": 0,
        "subtotal": 297.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_9",
        "productName": "Calicut Black Halwa (1 Kg Box)",
        "quantity": 14,
        "originalPrice": 290.0,
        "unitPrice": 290.0,
        "discountPerUnit": 0,
        "subtotal": 4060.0,
        "isShortage": true
      },
      {
        "productId": "prod_food_4",
        "productName": "Pure Coconut Oil Special (1L)",
        "quantity": 10,
        "originalPrice": 220.0,
        "unitPrice": 220.0,
        "discountPerUnit": 0,
        "subtotal": 2200.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_3",
        "productName": "Refined Sunflower Cooking Oil (1L)",
        "quantity": 14,
        "originalPrice": 138.0,
        "unitPrice": 113.0,
        "discountPerUnit": 25,
        "subtotal": 1582.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-15T10:34:00.000Z",
    "billedAt": "2026-09-15T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1120",
    "invoiceNumber": "INV-2026-1120",
    "shopId": "shop_3",
    "shopName": "SM Hyper Supermarket",
    "shopAddress": "SM Street, Kozhikode",
    "shopPhone": "9846718896",
    "routeId": "route_1",
    "routeName": "Calicut City Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 12154.0,
    "discountAmount": 0,
    "gstAmount": 0.0,
    "totalAmount": 12154.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_5",
        "productName": "Glass & Shiny Surface Cleaner (500ml)",
        "quantity": 11,
        "originalPrice": 99.0,
        "unitPrice": 99.0,
        "discountPerUnit": 0,
        "subtotal": 1089.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 8,
        "originalPrice": 155.0,
        "unitPrice": 155.0,
        "discountPerUnit": 0,
        "subtotal": 1240.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_7",
        "productName": "Spin Mop with Stainless Bucket",
        "quantity": 13,
        "originalPrice": 650.0,
        "unitPrice": 650.0,
        "discountPerUnit": 0,
        "subtotal": 8450.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_6",
        "productName": "Kerala Spicy Mixture (500g)",
        "quantity": 11,
        "originalPrice": 125.0,
        "unitPrice": 125.0,
        "discountPerUnit": 0,
        "subtotal": 1375.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-15T14:40:00.000Z",
    "billedAt": "2026-09-15T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1121",
    "invoiceNumber": "INV-2026-1121",
    "shopId": "shop_35",
    "shopName": "Koduvally Valley Bakers",
    "shopAddress": "Thamarassery, Kozhikode",
    "shopPhone": "9846178699",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 5889.0,
    "discountAmount": 240,
    "gstAmount": 0.0,
    "totalAmount": 5889.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_2",
        "productName": "Dishwash Gel Lemon Fresh (1 Litre)",
        "quantity": 12,
        "originalPrice": 145.0,
        "unitPrice": 125.0,
        "discountPerUnit": 20,
        "subtotal": 1500.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_1",
        "productName": "Heavy Duty Laundry Detergent (5 Kg)",
        "quantity": 11,
        "originalPrice": 399.0,
        "unitPrice": 399.0,
        "discountPerUnit": 0,
        "subtotal": 4389.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-10T13:40:00.000Z",
    "billedAt": "2026-09-10T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1122",
    "invoiceNumber": "INV-2026-1122",
    "shopId": "shop_56",
    "shopName": "Vellayil Coastal Provisions",
    "shopAddress": "Nadakkavu, Kozhikode",
    "shopPhone": "9846575261",
    "routeId": "route_10",
    "routeName": "Nadakkavu - Kannur Road Route",
    "agentId": "user_agent_106",
    "agentName": "Nikhil Raj (Sales Agent)",
    "agentUsername": "agent6",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS4968B1Z1",
    "subtotalAmount": 10935.0,
    "discountAmount": 0,
    "gstAmount": 1968.3,
    "totalAmount": 12903.3,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_food_9",
        "productName": "Calicut Black Halwa (1 Kg Box)",
        "quantity": 11,
        "originalPrice": 290.0,
        "unitPrice": 290.0,
        "discountPerUnit": 0,
        "subtotal": 3190.0,
        "isShortage": true
      },
      {
        "productId": "prod_food_8",
        "productName": "Kashmiri Chilli Powder (1 Kg)",
        "quantity": 10,
        "originalPrice": 340.0,
        "unitPrice": 340.0,
        "discountPerUnit": 0,
        "subtotal": 3400.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_2",
        "productName": "Chakki Fresh Wheat Atta (10 Kg)",
        "quantity": 11,
        "originalPrice": 395.0,
        "unitPrice": 395.0,
        "discountPerUnit": 0,
        "subtotal": 4345.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-10T09:48:00.000Z",
    "billedAt": "2026-09-10T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1123",
    "invoiceNumber": "INV-2026-1123",
    "shopId": "shop_37",
    "shopName": "Balussery Town Supermarket",
    "shopAddress": "Atholi, Kozhikode",
    "shopPhone": "9846345775",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "agentId": "user_agent_106",
    "agentName": "Nikhil Raj (Sales Agent)",
    "agentUsername": "agent6",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 3904.0,
    "discountAmount": 80,
    "gstAmount": 0.0,
    "totalAmount": 3904.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_5",
        "productName": "Glass & Shiny Surface Cleaner (500ml)",
        "quantity": 8,
        "originalPrice": 99.0,
        "unitPrice": 89.0,
        "discountPerUnit": 10,
        "subtotal": 712.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_1",
        "productName": "Heavy Duty Laundry Detergent (5 Kg)",
        "quantity": 8,
        "originalPrice": 399.0,
        "unitPrice": 399.0,
        "discountPerUnit": 0,
        "subtotal": 3192.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-10T10:22:00.000Z",
    "billedAt": "2026-09-10T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1124",
    "invoiceNumber": "INV-2026-1124",
    "shopId": "shop_31",
    "shopName": "Thamarassery Ghat Store",
    "shopAddress": "Koduvally, Kozhikode",
    "shopPhone": "9846640296",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "agentId": "user_agent_106",
    "agentName": "Nikhil Raj (Sales Agent)",
    "agentUsername": "agent6",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCS8531B1Z9",
    "subtotalAmount": 9620.0,
    "discountAmount": 0,
    "gstAmount": 481.0,
    "totalAmount": 10101.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_7",
        "productName": "Spin Mop with Stainless Bucket",
        "quantity": 10,
        "originalPrice": 650.0,
        "unitPrice": 650.0,
        "discountPerUnit": 0,
        "subtotal": 6500.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_7",
        "productName": "Pure Filter Coffee Powder (500g)",
        "quantity": 12,
        "originalPrice": 260.0,
        "unitPrice": 260.0,
        "discountPerUnit": 0,
        "subtotal": 3120.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-10T09:55:00.000Z",
    "billedAt": "2026-09-10T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1125",
    "invoiceNumber": "INV-2026-1125",
    "shopId": "shop_22",
    "shopName": "Arakkinar Super Store",
    "shopAddress": "Beypore Harbour, Kozhikode",
    "shopPhone": "9846654497",
    "routeId": "route_4",
    "routeName": "Beypore Port Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCS5480B1Z5",
    "subtotalAmount": 8100.0,
    "discountAmount": 260,
    "gstAmount": 972.0,
    "totalAmount": 9072.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_food_9",
        "productName": "Calicut Black Halwa (1 Kg Box)",
        "quantity": 6,
        "originalPrice": 290.0,
        "unitPrice": 290.0,
        "discountPerUnit": 0,
        "subtotal": 1740.0,
        "isShortage": true
      },
      {
        "productId": "prod_clean_6",
        "productName": "Antibacterial Handwash Refill (5L)",
        "quantity": 5,
        "originalPrice": 440.0,
        "unitPrice": 440.0,
        "discountPerUnit": 0,
        "subtotal": 2200.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_7",
        "productName": "Pure Filter Coffee Powder (500g)",
        "quantity": 6,
        "originalPrice": 260.0,
        "unitPrice": 260.0,
        "discountPerUnit": 0,
        "subtotal": 1560.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_4",
        "productName": "Pure Coconut Oil Special (1L)",
        "quantity": 13,
        "originalPrice": 220.0,
        "unitPrice": 200.0,
        "discountPerUnit": 20,
        "subtotal": 2600.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-10T14:53:00.000Z",
    "billedAt": "2026-09-10T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1126",
    "invoiceNumber": "INV-2026-1126",
    "shopId": "shop_8",
    "shopName": "Kappad Beach Traders",
    "shopAddress": "Kappad, Kozhikode",
    "shopPhone": "9846836975",
    "routeId": "route_2",
    "routeName": "Koyilandy Coastal Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS5442B1Z9",
    "subtotalAmount": 6645.0,
    "discountAmount": 250,
    "gstAmount": 1196.1,
    "totalAmount": 7841.1,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_clean_2",
        "productName": "Dishwash Gel Lemon Fresh (1 Litre)",
        "quantity": 2,
        "originalPrice": 145.0,
        "unitPrice": 140.0,
        "discountPerUnit": 5,
        "subtotal": 280.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 7,
        "originalPrice": 155.0,
        "unitPrice": 155.0,
        "discountPerUnit": 0,
        "subtotal": 1085.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_10",
        "productName": "Roasted Cashew Nuts W320 (500g)",
        "quantity": 12,
        "originalPrice": 460.0,
        "unitPrice": 440.0,
        "discountPerUnit": 20,
        "subtotal": 5280.0,
        "isShortage": true
      }
    ],
    "createdAt": "2026-09-10T17:34:00.000Z",
    "billedAt": "2026-09-10T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1127",
    "invoiceNumber": "INV-2026-1127",
    "shopId": "shop_45",
    "shopName": "Chevayur Fresh Basket",
    "shopAddress": "Kunnamangalam, Kozhikode",
    "shopPhone": "9846304949",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS3587B1Z7",
    "subtotalAmount": 13443.0,
    "discountAmount": 130,
    "gstAmount": 2419.74,
    "totalAmount": 15862.74,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_8",
        "productName": "Kashmiri Chilli Powder (1 Kg)",
        "quantity": 10,
        "originalPrice": 340.0,
        "unitPrice": 330.0,
        "discountPerUnit": 10,
        "subtotal": 3300.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_8",
        "productName": "Bleach & Stain Remover (1 Litre)",
        "quantity": 2,
        "originalPrice": 125.0,
        "unitPrice": 110.0,
        "discountPerUnit": 15,
        "subtotal": 220.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_2",
        "productName": "Chakki Fresh Wheat Atta (10 Kg)",
        "quantity": 13,
        "originalPrice": 395.0,
        "unitPrice": 395.0,
        "discountPerUnit": 0,
        "subtotal": 5135.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_1",
        "productName": "Heavy Duty Laundry Detergent (5 Kg)",
        "quantity": 12,
        "originalPrice": 399.0,
        "unitPrice": 399.0,
        "discountPerUnit": 0,
        "subtotal": 4788.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-08-25T11:16:00.000Z",
    "billedAt": "2026-08-25T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1128",
    "invoiceNumber": "INV-2026-1128",
    "shopId": "shop_42",
    "shopName": "Valley View Groceries",
    "shopAddress": "Balussery Town, Kozhikode",
    "shopPhone": "9846692286",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS1611B1Z3",
    "subtotalAmount": 7996.0,
    "discountAmount": 350,
    "gstAmount": 1439.28,
    "totalAmount": 9435.28,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_food_10",
        "productName": "Roasted Cashew Nuts W320 (500g)",
        "quantity": 6,
        "originalPrice": 460.0,
        "unitPrice": 460.0,
        "discountPerUnit": 0,
        "subtotal": 2760.0,
        "isShortage": true
      },
      {
        "productId": "prod_clean_1",
        "productName": "Heavy Duty Laundry Detergent (5 Kg)",
        "quantity": 14,
        "originalPrice": 399.0,
        "unitPrice": 374.0,
        "discountPerUnit": 25,
        "subtotal": 5236.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-08-25T16:51:00.000Z",
    "billedAt": "2026-08-25T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1129",
    "invoiceNumber": "INV-2026-1129",
    "shopId": "shop_27",
    "shopName": "Iringal Craft & Spices",
    "shopAddress": "Vadakara Commercial Center, Kozhikode",
    "shopPhone": "9846534468",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCS9261B1Z8",
    "subtotalAmount": 4170.0,
    "discountAmount": 225,
    "gstAmount": 208.5,
    "totalAmount": 4378.5,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_food_6",
        "productName": "Kerala Spicy Mixture (500g)",
        "quantity": 2,
        "originalPrice": 125.0,
        "unitPrice": 100.0,
        "discountPerUnit": 25,
        "subtotal": 200.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_10",
        "productName": "Roasted Cashew Nuts W320 (500g)",
        "quantity": 3,
        "originalPrice": 460.0,
        "unitPrice": 460.0,
        "discountPerUnit": 0,
        "subtotal": 1380.0,
        "isShortage": true
      },
      {
        "productId": "prod_food_2",
        "productName": "Chakki Fresh Wheat Atta (10 Kg)",
        "quantity": 7,
        "originalPrice": 395.0,
        "unitPrice": 370.0,
        "discountPerUnit": 25,
        "subtotal": 2590.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-08-25T09:35:00.000Z",
    "billedAt": "2026-08-25T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1130",
    "invoiceNumber": "INV-2026-1130",
    "shopId": "shop_18",
    "shopName": "Sunrise Wholesale Mart",
    "shopAddress": "Pantheerankavu, Kozhikode",
    "shopPhone": "9846833241",
    "routeId": "route_3",
    "routeName": "Feroke - Ramanattukara Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS7643B1Z7",
    "subtotalAmount": 5012.0,
    "discountAmount": 335,
    "gstAmount": 902.16,
    "totalAmount": 5914.16,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_clean_5",
        "productName": "Glass & Shiny Surface Cleaner (500ml)",
        "quantity": 13,
        "originalPrice": 99.0,
        "unitPrice": 84.0,
        "discountPerUnit": 15,
        "subtotal": 1092.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_9",
        "productName": "Calicut Black Halwa (1 Kg Box)",
        "quantity": 14,
        "originalPrice": 290.0,
        "unitPrice": 280.0,
        "discountPerUnit": 10,
        "subtotal": 3920.0,
        "isShortage": true
      }
    ],
    "createdAt": "2026-08-25T10:31:00.000Z",
    "billedAt": "2026-08-25T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1131",
    "invoiceNumber": "INV-2026-1131",
    "shopId": "shop_33",
    "shopName": "Hilltop Fresh Mart",
    "shopAddress": "Adivaram, Kozhikode",
    "shopPhone": "9846697609",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 5545.0,
    "discountAmount": 20,
    "gstAmount": 0.0,
    "totalAmount": 5545.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_4",
        "productName": "Pure Coconut Oil Special (1L)",
        "quantity": 7,
        "originalPrice": 220.0,
        "unitPrice": 220.0,
        "discountPerUnit": 0,
        "subtotal": 1540.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_6",
        "productName": "Kerala Spicy Mixture (500g)",
        "quantity": 2,
        "originalPrice": 125.0,
        "unitPrice": 115.0,
        "discountPerUnit": 10,
        "subtotal": 230.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 9,
        "originalPrice": 155.0,
        "unitPrice": 155.0,
        "discountPerUnit": 0,
        "subtotal": 1395.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_8",
        "productName": "Kashmiri Chilli Powder (1 Kg)",
        "quantity": 7,
        "originalPrice": 340.0,
        "unitPrice": 340.0,
        "discountPerUnit": 0,
        "subtotal": 2380.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-08-15T10:35:00.000Z",
    "billedAt": "2026-08-15T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1132",
    "invoiceNumber": "INV-2026-1132",
    "shopId": "shop_1",
    "shopName": "Royal Bakers & Cool Bar",
    "shopAddress": "Palayam, Kozhikode",
    "shopPhone": "9846384043",
    "routeId": "route_1",
    "routeName": "Calicut City Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 5315.0,
    "discountAmount": 0,
    "gstAmount": 0.0,
    "totalAmount": 5315.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_2",
        "productName": "Chakki Fresh Wheat Atta (10 Kg)",
        "quantity": 9,
        "originalPrice": 395.0,
        "unitPrice": 395.0,
        "discountPerUnit": 0,
        "subtotal": 3555.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_4",
        "productName": "Pure Coconut Oil Special (1L)",
        "quantity": 8,
        "originalPrice": 220.0,
        "unitPrice": 220.0,
        "discountPerUnit": 0,
        "subtotal": 1760.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-08-15T14:54:00.000Z",
    "billedAt": "2026-08-15T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1133",
    "invoiceNumber": "INV-2026-1133",
    "shopId": "shop_57",
    "shopName": "Puthiyangadi Beach Mart",
    "shopAddress": "Puthiyangadi, Kozhikode",
    "shopPhone": "9846150549",
    "routeId": "route_10",
    "routeName": "Nadakkavu - Kannur Road Route",
    "agentId": "user_agent_106",
    "agentName": "Nikhil Raj (Sales Agent)",
    "agentUsername": "agent6",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS9998B1Z8",
    "subtotalAmount": 6030.0,
    "discountAmount": 335,
    "gstAmount": 1085.4,
    "totalAmount": 7115.4,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_food_10",
        "productName": "Roasted Cashew Nuts W320 (500g)",
        "quantity": 11,
        "originalPrice": 460.0,
        "unitPrice": 450.0,
        "discountPerUnit": 10,
        "subtotal": 4950.0,
        "isShortage": true
      },
      {
        "productId": "prod_clean_2",
        "productName": "Dishwash Gel Lemon Fresh (1 Litre)",
        "quantity": 9,
        "originalPrice": 145.0,
        "unitPrice": 120.0,
        "discountPerUnit": 25,
        "subtotal": 1080.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-08-15T13:54:00.000Z",
    "billedAt": "2026-08-15T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1134",
    "invoiceNumber": "INV-2026-1134",
    "shopId": "shop_49",
    "shopName": "Koduvally Gold Market Grocery",
    "shopAddress": "Eranhikkal, Kozhikode",
    "shopPhone": "9846754810",
    "routeId": "route_9",
    "routeName": "Koduvally Gold Market Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS9281B1Z4",
    "subtotalAmount": 5617.0,
    "discountAmount": 175,
    "gstAmount": 1011.06,
    "totalAmount": 6628.06,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_3",
        "productName": "Refined Sunflower Cooking Oil (1L)",
        "quantity": 9,
        "originalPrice": 138.0,
        "unitPrice": 138.0,
        "discountPerUnit": 0,
        "subtotal": 1242.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_7",
        "productName": "Spin Mop with Stainless Bucket",
        "quantity": 7,
        "originalPrice": 650.0,
        "unitPrice": 625.0,
        "discountPerUnit": 25,
        "subtotal": 4375.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-08-15T12:58:00.000Z",
    "billedAt": "2026-08-15T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1135",
    "invoiceNumber": "INV-2026-1135",
    "shopId": "shop_37",
    "shopName": "Balussery Town Supermarket",
    "shopAddress": "Atholi, Kozhikode",
    "shopPhone": "9846345775",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCS7806B1Z8",
    "subtotalAmount": 10146.0,
    "discountAmount": 525,
    "gstAmount": 1826.28,
    "totalAmount": 11972.28,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_clean_7",
        "productName": "Spin Mop with Stainless Bucket",
        "quantity": 12,
        "originalPrice": 650.0,
        "unitPrice": 625.0,
        "discountPerUnit": 25,
        "subtotal": 7500.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_5",
        "productName": "Glass & Shiny Surface Cleaner (500ml)",
        "quantity": 9,
        "originalPrice": 99.0,
        "unitPrice": 74.0,
        "discountPerUnit": 25,
        "subtotal": 666.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_4",
        "productName": "Pure Coconut Oil Special (1L)",
        "quantity": 9,
        "originalPrice": 220.0,
        "unitPrice": 220.0,
        "discountPerUnit": 0,
        "subtotal": 1980.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-08-05T11:20:00.000Z",
    "billedAt": "2026-08-05T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1136",
    "invoiceNumber": "INV-2026-1136",
    "shopId": "shop_37",
    "shopName": "Balussery Town Supermarket",
    "shopAddress": "Atholi, Kozhikode",
    "shopPhone": "9846345775",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 15690.0,
    "discountAmount": 370,
    "gstAmount": 0.0,
    "totalAmount": 15690.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_food_10",
        "productName": "Roasted Cashew Nuts W320 (500g)",
        "quantity": 15,
        "originalPrice": 460.0,
        "unitPrice": 450.0,
        "discountPerUnit": 10,
        "subtotal": 6750.0,
        "isShortage": true
      },
      {
        "productId": "prod_food_1",
        "productName": "Premium Basmati Rice (5 Kg)",
        "quantity": 11,
        "originalPrice": 450.0,
        "unitPrice": 430.0,
        "discountPerUnit": 20,
        "subtotal": 4730.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_3",
        "productName": "Pine Disinfectant Floor Cleaner (5L)",
        "quantity": 7,
        "originalPrice": 380.0,
        "unitPrice": 380.0,
        "discountPerUnit": 0,
        "subtotal": 2660.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 10,
        "originalPrice": 155.0,
        "unitPrice": 155.0,
        "discountPerUnit": 0,
        "subtotal": 1550.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-08-05T17:39:00.000Z",
    "billedAt": "2026-08-05T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1137",
    "invoiceNumber": "INV-2026-1137",
    "shopId": "shop_5",
    "shopName": "Malabar Spices & Dryfruits",
    "shopAddress": "Palayam, Kozhikode",
    "shopPhone": "9846490301",
    "routeId": "route_1",
    "routeName": "Calicut City Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 2795.0,
    "discountAmount": 0,
    "gstAmount": 0.0,
    "totalAmount": 2795.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_6",
        "productName": "Kerala Spicy Mixture (500g)",
        "quantity": 7,
        "originalPrice": 125.0,
        "unitPrice": 125.0,
        "discountPerUnit": 0,
        "subtotal": 875.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_5",
        "productName": "Malabar Special Banana Chips (500g)",
        "quantity": 8,
        "originalPrice": 155.0,
        "unitPrice": 155.0,
        "discountPerUnit": 0,
        "subtotal": 1240.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_4",
        "productName": "Toilet Bowl Power Cleaner (500ml)",
        "quantity": 8,
        "originalPrice": 85.0,
        "unitPrice": 85.0,
        "discountPerUnit": 0,
        "subtotal": 680.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-08-05T09:28:00.000Z",
    "billedAt": "2026-08-05T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  },
  {
    "id": "ord_1138",
    "invoiceNumber": "INV-2026-1138",
    "shopId": "shop_43",
    "shopName": "Kunnamangalam Metro Mart",
    "shopAddress": "Chevayur, Kozhikode",
    "shopPhone": "9846732556",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "isGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "subtotalAmount": 6180.0,
    "discountAmount": 175,
    "gstAmount": 0.0,
    "totalAmount": 6180.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_food_4",
        "productName": "Pure Coconut Oil Special (1L)",
        "quantity": 10,
        "originalPrice": 220.0,
        "unitPrice": 210.0,
        "discountPerUnit": 10,
        "subtotal": 2100.0,
        "isShortage": false
      },
      {
        "productId": "prod_food_6",
        "productName": "Kerala Spicy Mixture (500g)",
        "quantity": 15,
        "originalPrice": 125.0,
        "unitPrice": 120.0,
        "discountPerUnit": 5,
        "subtotal": 1800.0,
        "isShortage": false
      },
      {
        "productId": "prod_clean_3",
        "productName": "Pine Disinfectant Floor Cleaner (5L)",
        "quantity": 6,
        "originalPrice": 380.0,
        "unitPrice": 380.0,
        "discountPerUnit": 0,
        "subtotal": 2280.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-08-05T11:51:00.000Z",
    "billedAt": "2026-08-05T17:30:00.000Z",
    "billedBy": "Anjali P (Billing Desk)"
  }
];

const DEFAULT_SALARY_CONFIG = {
  "baseSalaries": {
    "SUPER_ADMIN": 50000,
    "BILLING_STAFF": 28000,
    "FIELD_AGENT": 20000
  },
  "tiers": [
    {
      "minSales": 200000,
      "incentiveAmount": 15000,
      "label": "Tier 4: Elite (> \u20b92.0L)"
    },
    {
      "minSales": 120000,
      "incentiveAmount": 8000,
      "label": "Tier 3: Gold (> \u20b91.2L)"
    },
    {
      "minSales": 75000,
      "incentiveAmount": 4500,
      "label": "Tier 2: Silver (> \u20b975k)"
    },
    {
      "minSales": 50000,
      "incentiveAmount": 2500,
      "label": "Tier 1: Bronze (> \u20b950k)"
    }
  ]
};


class AppState {
  constructor() {
    this.currentUser = null;
    this.users = [];
    this.routes = [];
    this.shops = [];
    this.products = [];
    this.orders = [];
    this.stockLogs = [];
    this.rejections = [];
    this.salaryConfig = DEFAULT_SALARY_CONFIG;
    this.vouchers = [];
    this.suppliers = [];
    this.purchases = [];
    this.salesReturns = [];
    this.purchaseOrders = [];
    this.purchaseReturns = [];
    this.myMenu = [];
    this.activeBranch = "Trivandrum";
    this.listeners = [];
  }

  async init() {
    const savedUser = localStorage.getItem("current_user_session");
    if (savedUser) {
      try { this.currentUser = JSON.parse(savedUser); } catch (e) {}
    }

    const SEED_VERSION = "v5_spanish_trading_erp";
    const currentVersion = localStorage.getItem("route_sales_crm_seed_ver");
    if (currentVersion !== SEED_VERSION) {
      console.log("Upgrading database seed to " + SEED_VERSION);
      await this.resetToDemoData(false);
      localStorage.setItem("route_sales_crm_seed_ver", SEED_VERSION);
    } else {
      this.users = await window.storageService.getCollection("users", SEED_USERS);
      this.routes = await window.storageService.getCollection("routes", SEED_ROUTES);
      this.shops = await window.storageService.getCollection("shops", SEED_SHOPS);
      this.products = await window.storageService.getCollection("products", SEED_PRODUCTS);
      this.orders = await window.storageService.getCollection("orders", SEED_ORDERS);
      this.stockLogs = await window.storageService.getCollection("stock_logs", SEED_STOCK_LOGS);
      this.rejections = await window.storageService.getCollection("rejections", SEED_REJECTIONS);
      
      const savedSalary = localStorage.getItem("route_sales_crm_salary_config");
      if (savedSalary) {
        try { this.salaryConfig = JSON.parse(savedSalary); } catch (e) { this.salaryConfig = DEFAULT_SALARY_CONFIG; }
      }
      if (typeof this.ensureErpData === "function") {
        await this.ensureErpData(false);
      }
    }

    this.notify();
  }

  async resetToDemoData(shouldNotify = true) {
    this.users = JSON.parse(JSON.stringify(SEED_USERS));
    this.routes = JSON.parse(JSON.stringify(SEED_ROUTES));
    this.shops = JSON.parse(JSON.stringify(SEED_SHOPS));
    this.products = JSON.parse(JSON.stringify(SEED_PRODUCTS));
    this.orders = JSON.parse(JSON.stringify(SEED_ORDERS));
    this.stockLogs = JSON.parse(JSON.stringify(SEED_STOCK_LOGS));
    this.rejections = JSON.parse(JSON.stringify(SEED_REJECTIONS));
    this.salaryConfig = JSON.parse(JSON.stringify(DEFAULT_SALARY_CONFIG));

    if (typeof this.ensureErpData === "function") {
      await this.ensureErpData(true);
    }

    await window.storageService.saveCollection("users", this.users);
    await window.storageService.saveCollection("routes", this.routes);
    await window.storageService.saveCollection("shops", this.shops);
    await window.storageService.saveCollection("products", this.products);
    await window.storageService.saveCollection("orders", this.orders);
    await window.storageService.saveCollection("stock_logs", this.stockLogs);
    await window.storageService.saveCollection("rejections", this.rejections);
    localStorage.setItem("route_sales_crm_salary_config", JSON.stringify(this.salaryConfig));

    if (shouldNotify) {
      this.notify();
    }
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify() {
    for (const listener of this.listeners) {
      try {
        listener(this);
      } catch (e) {
        console.error("Error in state listener:", e);
      }
    }
  }

  // Authentication
  login(username, password) {
    const user = this.users.find(u => u.username.toLowerCase() === username.trim().toLowerCase() && u.password === password);
    if (!user) {
      return { success: false, error: "Invalid username or password." };
    }
    if (!user.isActive) {
      return { success: false, error: "This user account is currently inactive. Contact your Super Admin." };
    }
    this.currentUser = user;
    localStorage.setItem("current_user_session", JSON.stringify(user));
    this.notify();
    return { success: true, user };
  }

  logout() {
    this.currentUser = null;
    localStorage.removeItem("current_user_session");
    this.notify();
  }

  // Staff Management (CRUD + Bulk Delete + Details)
  async createUser({ username, password, fullName, role, phone, baseSalary }) {
    if (this.users.some(u => u.username.toLowerCase() === username.trim().toLowerCase())) {
      throw new Error("This username is already taken. Please choose another.");
    }
    const newUser = {
      id: `user_${Date.now()}`,
      username: username.trim(),
      password: password.trim(),
      fullName: fullName.trim(),
      role,
      phone: phone || "",
      baseSalary: parseFloat(baseSalary) || this.salaryConfig.baseSalaries[role] || 20000,
      isActive: true,
      createdAt: new Date().toISOString().split("T")[0]
    };
    await window.storageService.setItem("users", newUser);
    this.users.push(newUser);
    this.notify();
    return newUser;
  }

  async updateUser(userId, data) {
    const user = this.users.find(u => u.id === userId);
    if (!user) throw new Error("Staff account not found.");
    if (data.fullName) user.fullName = data.fullName.trim();
    if (data.phone !== undefined) user.phone = data.phone.trim();
    if (data.role && user.role !== "SUPER_ADMIN") user.role = data.role;
    if (data.baseSalary) user.baseSalary = parseFloat(data.baseSalary) || user.baseSalary;
    if (data.password && data.password.trim()) user.password = data.password.trim();
    
    await window.storageService.setItem("users", user);
    this.notify();
    return user;
  }

  async deleteUser(userId) {
    const user = this.users.find(u => u.id === userId);
    if (!user) return;
    if (user.role === "SUPER_ADMIN") {
      throw new Error("Cannot delete master Super Admin account.");
    }
    this.users = this.users.filter(u => u.id !== userId);
    await window.storageService.saveCollection("users", this.users);
    this.notify();
  }

  async bulkDeleteUsers(userIds) {
    const idsSet = new Set(userIds);
    this.users = this.users.filter(u => !(idsSet.has(u.id) && u.role !== "SUPER_ADMIN"));
    await window.storageService.saveCollection("users", this.users);
    this.notify();
  }

  async toggleUserStatus(userId) {
    const user = this.users.find(u => u.id === userId);
    if (user && user.role !== "SUPER_ADMIN") {
      user.isActive = !user.isActive;
      await window.storageService.setItem("users", user);
      this.notify();
    }
  }

  // Get Detailed Staff Profile, Calendar Attendance & Daily Collections
  getStaffDetails(userId, targetYear = new Date().getFullYear(), targetMonth = new Date().getMonth()) {
    const user = this.users.find(u => u.id === userId);
    if (!user) return null;

    const staffOrders = this.orders.filter(o => o.agentId === userId && o.status !== "CANCELLED");
    const totalSales = staffOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
    const totalDiscounts = staffOrders.reduce((sum, o) => sum + (o.discountAmount || 0), 0);
    const uniqueShops = new Set(staffOrders.map(o => o.shopId)).size;

    // Daily log grouped by date
    const dailyMap = {};
    for (const ord of staffOrders) {
      const d = ord.createdAt.split("T")[0];
      const ordDate = new Date(ord.createdAt);
      if (ordDate.getFullYear() === targetYear && ordDate.getMonth() === targetMonth) {
        if (!dailyMap[d]) {
          dailyMap[d] = {
            date: d,
            ordersCount: 0,
            salesAmount: 0,
            discountsGiven: 0,
            shops: new Set(),
            orders: []
          };
        }
        dailyMap[d].ordersCount++;
        dailyMap[d].salesAmount += (ord.totalAmount || 0);
        dailyMap[d].discountsGiven += (ord.discountAmount || 0);
        dailyMap[d].shops.add(ord.shopName);
        dailyMap[d].orders.push(ord);
      }
    }

    const dailyLog = Object.values(dailyMap).map(d => ({
      ...d,
      outletsVisited: d.shops.size
    })).sort((a, b) => b.date.localeCompare(a.date));

    // Calendar matrix for the month
    const daysInMonth = new Date(targetYear, targetMonth + 1, 0).getDate();
    const firstDayIndex = new Date(targetYear, targetMonth, 1).getDay(); // 0 is Sunday
    const calendarDays = [];

    // Empty lead cells
    for (let i = 0; i < firstDayIndex; i++) {
      calendarDays.push({ dayNumber: null, isCurrentMonth: false });
    }

    // Days of month
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${targetYear}-${String(targetMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const log = dailyMap[dateStr];
      calendarDays.push({
        dayNumber: day,
        dateStr,
        isCurrentMonth: true,
        hasWork: Boolean(log),
        salesAmount: log ? log.salesAmount : 0,
        ordersCount: log ? log.ordersCount : 0,
        discountsGiven: log ? log.discountsGiven : 0
      });
    }

    return {
      user,
      totalSales,
      ordersCount: staffOrders.length,
      totalDiscounts,
      uniqueShops,
      dailyLog,
      calendarDays,
      targetYear,
      targetMonth,
      monthName: new Date(targetYear, targetMonth, 1).toLocaleString('default', { month: 'long', year: 'numeric' })
    };
  }

  // Routes Management
  async createRoute({ name, area }) {
    const newRoute = {
      id: `route_${Date.now()}`,
      name: name.trim(),
      area: area ? area.trim() : ""
    };
    await window.storageService.setItem("routes", newRoute);
    this.routes.push(newRoute);
    this.notify();
    return newRoute;
  }

  async updateRoute(routeId, data) {
    const route = this.routes.find(r => r.id === routeId);
    if (!route) throw new Error("Route not found.");
    if (data.name) route.name = data.name.trim();
    if (data.area !== undefined) route.area = data.area.trim();
    await window.storageService.setItem("routes", route);
    this.notify();
    return route;
  }

  async deleteRoute(routeId) {
    this.routes = this.routes.filter(r => r.id !== routeId);
    await window.storageService.saveCollection("routes", this.routes);
    this.notify();
  }

  // Get Route Outlets Status on a specific date (Active vs Missing / Skipped Outlets)
  getRouteOutletsStatus(routeId = "ALL", targetDate = new Date().toISOString().split("T")[0]) {
    const targetShops = routeId === "ALL" ? this.shops : this.shops.filter(s => s.routeId === routeId);
    const dayOrders = this.orders.filter(o => o.createdAt.startsWith(targetDate) && o.status !== "CANCELLED");

    const activeShopIds = new Set(dayOrders.map(o => o.shopId));
    const shopSalesMap = {};
    for (const ord of dayOrders) {
      shopSalesMap[ord.shopId] = (shopSalesMap[ord.shopId] || 0) + (ord.totalAmount || 0);
    }

    const allShops = targetShops.map(s => {
      const routeObj = this.routes.find(r => r.id === s.routeId);
      const hasOrder = activeShopIds.has(s.id);
      return {
        ...s,
        routeName: routeObj ? routeObj.name : 'Route',
        hasOrder,
        daySales: shopSalesMap[s.id] || 0
      };
    });

    const activeShops = allShops.filter(s => s.hasOrder);
    const missingShops = allShops.filter(s => !s.hasOrder);
    const routeTotalSales = activeShops.reduce((sum, s) => sum + s.daySales, 0);

    const selectedRouteObj = routeId === "ALL" ? { name: "All Delivery Routes", area: "Entire Territory" } : this.routes.find(r => r.id === routeId);

    return {
      route: selectedRouteObj,
      routeName: selectedRouteObj ? selectedRouteObj.name : 'All Routes',
      targetDate,
      allShops,
      activeShops,
      missingShops,
      routeTotalSales,
      totalRouteSales: routeTotalSales,
      totalShops: allShops.length,
      totalCount: allShops.length,
      activeCount: activeShops.length,
      missingCount: missingShops.length
    };
  }

  // Shops Management (CRUD + Bulk Delete + Detailed History)
  async createShop({ routeId, name, ownerName, phone, address, latitude, longitude }) {
    const newShop = {
      id: `shop_${Date.now()}`,
      routeId,
      name: name.trim(),
      ownerName: ownerName ? ownerName.trim() : "",
      phone: phone ? phone.trim() : "",
      address: address ? address.trim() : "",
      latitude: latitude || null,
      longitude: longitude || null,
      createdBy: this.currentUser ? this.currentUser.id : "unknown",
      createdAt: new Date().toISOString().split("T")[0]
    };
    await window.storageService.setItem("shops", newShop);
    this.shops.push(newShop);
    this.notify();
    return newShop;
  }

  async updateShop(shopId, data) {
    const shop = this.shops.find(s => s.id === shopId);
    if (!shop) throw new Error("Store not found.");
    if (data.name) shop.name = data.name.trim();
    if (data.ownerName !== undefined) shop.ownerName = data.ownerName.trim();
    if (data.phone !== undefined) shop.phone = data.phone.trim();
    if (data.address !== undefined) shop.address = data.address.trim();
    if (data.routeId) shop.routeId = data.routeId;
    if (data.latitude !== undefined) shop.latitude = data.latitude;
    if (data.longitude !== undefined) shop.longitude = data.longitude;

    await window.storageService.setItem("shops", shop);
    this.notify();
    return shop;
  }

  async deleteShop(shopId) {
    this.shops = this.shops.filter(s => s.id !== shopId);
    await window.storageService.saveCollection("shops", this.shops);
    this.notify();
  }

  async bulkDeleteShops(shopIds) {
    const idsSet = new Set(shopIds);
    this.shops = this.shops.filter(s => !idsSet.has(s.id));
    await window.storageService.saveCollection("shops", this.shops);
    this.notify();
  }

  getShopDetails(shopId) {
    const shop = this.shops.find(s => s.id === shopId);
    if (!shop) return null;
    const route = this.routes.find(r => r.id === shop.routeId);
    const shopOrders = this.orders.filter(o => o.shopId === shopId && o.status !== "CANCELLED");
    const totalSales = shopOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);

    return {
      shop,
      route,
      orders: shopOrders,
      ordersCount: shopOrders.length,
      totalSales,
      lastOrder: shopOrders.length > 0 ? shopOrders[0] : null
    };
  }

  // Products Management (CRUD + Bulk Delete + Cost & Margin + ERP Stock Fields)
  async addProduct({ name, category, unit, costPrice, price, currentStock, minAlertLevel, sku, distributor, gstRate, icon, barcode, hsn, brand, godown, materialType, openingStock, openingStockRate, mrp, wholesalePrice }) {
    const stockVal = parseFloat(currentStock) || 0;
    const randomHex = Math.random().toString(36).substring(2, 4).toUpperCase();
    const costVal = parseFloat(costPrice) || (parseFloat(price) * 0.8) || 0;
    const openStockVal = openingStock !== undefined && openingStock !== "" ? parseFloat(openingStock) : stockVal;
    const openRateVal = openingStockRate !== undefined && openingStockRate !== "" ? parseFloat(openingStockRate) : costVal;
    const salePrice = parseFloat(price) || 0;
    const newProduct = {
      id: `prod_${Date.now()}`,
      sku: sku ? sku.trim() : `#FMCG-${randomHex}`,
      barcode: barcode ? barcode.trim() : `Y${this.products.length + 1}`,
      hsn: hsn ? hsn.trim() : (category === "Cleaning Products" ? "3402" : "2106"),
      brand: brand ? brand.trim() : "Spanish Trading",
      godown: godown ? godown.trim() : "Main Location",
      materialType: materialType ? materialType.trim() : "Finished Goods",
      name: name.trim(),
      category: category ? category.trim() : "Food Products",
      distributor: distributor ? distributor.trim() : "General FMCG Distributor",
      unit: unit || "Pcs",
      costPrice: costVal,
      openingStock: openStockVal,
      openingStockRate: openRateVal,
      closingStockRate: costVal,
      price: salePrice,
      wholesalePrice: wholesalePrice !== undefined && wholesalePrice !== "" ? parseFloat(wholesalePrice) : salePrice,
      mrp: mrp !== undefined && mrp !== "" ? parseFloat(mrp) : Math.round(salePrice * 1.18 * 100) / 100,
      gstRate: gstRate !== undefined && gstRate !== "" ? parseFloat(gstRate) : 5,
      currentStock: stockVal,
      minAlertLevel: parseInt(minAlertLevel, 10) || 10,
      totalAddedStock: stockVal,
      icon: icon || "package"
    };
    await window.storageService.setItem("products", newProduct);
    this.products.unshift(newProduct);

    if (stockVal > 0) {
      await this.recordStockIn(newProduct.id, stockVal, "Initial Stock Intake");
    }
    this.notify();
    return newProduct;
  }

  async updateProduct(productId, data) {
    const product = this.products.find(p => p.id === productId);
    if (!product) throw new Error("Product not found in catalog.");
    if (data.name) product.name = data.name.trim();
    if (data.sku) product.sku = data.sku.trim();
    if (data.barcode !== undefined) product.barcode = data.barcode.trim();
    if (data.hsn !== undefined) product.hsn = data.hsn.trim();
    if (data.brand !== undefined) product.brand = data.brand.trim();
    if (data.godown !== undefined) product.godown = data.godown.trim();
    if (data.materialType !== undefined) product.materialType = data.materialType.trim();
    if (data.category) product.category = data.category.trim();
    if (data.distributor) product.distributor = data.distributor.trim();
    if (data.unit) product.unit = data.unit.trim();
    if (data.costPrice !== undefined) {
      product.costPrice = parseFloat(data.costPrice) || 0;
      product.closingStockRate = product.costPrice;
    }
    if (data.openingStock !== undefined && data.openingStock !== "") product.openingStock = parseFloat(data.openingStock) || 0;
    if (data.openingStockRate !== undefined && data.openingStockRate !== "") product.openingStockRate = parseFloat(data.openingStockRate) || 0;
    if (data.price !== undefined) product.price = parseFloat(data.price) || 0;
    if (data.wholesalePrice !== undefined && data.wholesalePrice !== "") product.wholesalePrice = parseFloat(data.wholesalePrice) || 0;
    if (data.mrp !== undefined && data.mrp !== "") product.mrp = parseFloat(data.mrp) || 0;
    if (data.gstRate !== undefined) product.gstRate = parseFloat(data.gstRate) || 0;
    if (data.minAlertLevel !== undefined) product.minAlertLevel = parseInt(data.minAlertLevel, 10) || 10;
    if (data.currentStock !== undefined) product.currentStock = parseFloat(data.currentStock) || 0;

    await window.storageService.setItem("products", product);
    this.notify();
    return product;
  }

  async deleteProduct(productId) {
    this.products = this.products.filter(p => p.id !== productId);
    await window.storageService.saveCollection("products", this.products);
    this.notify();
  }

  async bulkDeleteProducts(productIds) {
    const idsSet = new Set(productIds);
    this.products = this.products.filter(p => !idsSet.has(p.id));
    await window.storageService.saveCollection("products", this.products);
    this.notify();
  }

  async restockProduct(productId, quantityAdded, notes = "") {
    const product = this.products.find(p => p.id === productId);
    if (!product) throw new Error("Product not found in catalog.");

    const qty = parseInt(quantityAdded, 10);
    if (isNaN(qty) || qty <= 0) throw new Error("Please enter a valid positive quantity.");

    product.currentStock += qty;
    product.totalAddedStock = (product.totalAddedStock || 0) + qty;
    await window.storageService.setItem("products", product);

    await this.recordStockIn(productId, qty, notes);
    this.notify();
    return product;
  }

  async recordStockIn(productId, qty, notes) {
    const product = this.products.find(p => p.id === productId);
    const newLog = {
      id: `stock_log_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      productId,
      productName: product ? product.name : "Unknown",
      quantityAdded: qty,
      addedByStaffId: this.currentUser ? this.currentUser.id : "system",
      addedByName: this.currentUser ? this.currentUser.fullName : "System",
      addedAt: new Date().toISOString().split("T")[0],
      notes: notes || "Restock Intake"
    };
    await window.storageService.setItem("stock_logs", newLog);
    this.stockLogs.unshift(newLog);
  }

  getWarehouseMetrics(targetCapacity = 30000) {
    const totalItems = this.products.reduce((acc, p) => acc + (parseInt(p.currentStock, 10) || 0), 0);
    const usedPercentage = Math.min(100, Math.round((totalItems / targetCapacity) * 100));

    const catCounts = {};
    let totalCostValue = 0;
    let totalWholesaleValue = 0;

    for (const p of this.products) {
      const cat = p.category || "General";
      const stock = parseInt(p.currentStock, 10) || 0;
      catCounts[cat] = (catCounts[cat] || 0) + stock;
      totalCostValue += (p.costPrice || (p.price * 0.8)) * stock;
      totalWholesaleValue += (p.price || 0) * stock;
    }

    const foodCount = catCounts["Food Products"] || 0;
    const cleaningCount = catCounts["Cleaning Products"] || 0;

    return {
      totalItems,
      targetCapacity,
      usedPercentage: usedPercentage || 76,
      foodCount,
      cleaningCount,
      catCounts,
      totalCostValue,
      totalWholesaleValue,
      potentialProfit: totalWholesaleValue - totalCostValue
    };
  }

  getRejectionsSummary() {
    const total = this.rejections.reduce((acc, r) => acc + (parseInt(r.count, 10) || 0), 0);
    const segments = this.rejections.map(r => {
      const percentage = total > 0 ? Math.round((r.count / total) * 100) : 0;
      return {
        ...r,
        percentage
      };
    });
    return {
      total: total || 185,
      segments
    };
  }

  async logRejection({ channel, count, reason, notes, productId }) {
    const qty = parseInt(count, 10) || 1;
    const existing = this.rejections.find(r => r.channel === channel || r.label === channel);
    if (existing) {
      existing.count = (parseInt(existing.count, 10) || 0) + qty;
    } else {
      this.rejections.push({
        id: `rej_${Date.now()}`,
        channel: channel || "Transit Damage",
        label: channel || "Transit Damage",
        count: qty,
        color: "teal",
        description: notes || reason || "Damaged or returned items"
      });
    }
    await window.storageService.saveCollection("rejections", this.rejections);
    this.notify();
    return true;
  }

  // Create Order with Full ERP Billing Fields (B2B/B2C, GST Inc/Exc, Free Qty, Dis Amt/%, Cash/Bank/Credit, Vehicle, Godown, etc.)
  async createOrder({
    shopId, items, isGst = false, gstRate = 0, gstNumber = "",
    billType, gstType, gstMode = "EXCLUDED", saleRateType = "Sale Rate",
    refNo = "", billingName = "", billingPhone = "", billingAddress = "",
    paymentMode = "Cash", bankName = "", bankAmount = null, cashAmount = null, creditAmount = null,
    distance = "", vehicle = "KL21V2875", salesMan = "", packedBy = "", packingDetails = "",
    remarks = "", printSize = "FULL", branch = "Trivandrum", invoiceDate = null, status = "PENDING",
    extraDiscount = 0, additionalLedgerName = "", additionalLedgerAmount = 0,
    collectedAmount = null, signature = ""
  }) {
    const shop = this.shops.find(s => s.id === shopId);
    if (!shop && !billingName) throw new Error("Store / Retail outlet not found.");
    const route = shop ? this.routes.find(r => r.id === shop.routeId) : null;

    const resolvedGstType = (gstType || (isGst ? "b2b" : "b2c")).toLowerCase();
    const resolvedBillType = billType || (resolvedGstType === "b2b" ? "TVM B2B" : "TVM B2C");
    const effectiveIsGst = Boolean(isGst || resolvedGstType === "b2b" || gstMode === "INCLUDED");

    let taxableTotal = 0;
    let totalGstAmount = 0;
    let totalLineDiscount = 0;
    let hasShortageItems = false;
    let shortageItemsCount = 0;

    const processedItems = items.map(item => {
      const product = this.products.find(p => p.id === item.productId);
      const qty = parseFloat(item.quantity) || 0;
      const freeQty = parseFloat(item.freeQty) || 0;
      const totalDeduct = qty + freeQty;
      const isShortage = Boolean(item.isShortage || (product && product.currentStock < totalDeduct));
      if (isShortage) {
        hasShortageItems = true;
        shortageItemsCount++;
      }

      if (product) {
        if (!isShortage) {
          product.currentStock = Math.max(0, product.currentStock - totalDeduct);
        } else {
          product.currentStock = 0;
        }
      }

      const origPrice = product ? product.price : (parseFloat(item.originalPrice) || parseFloat(item.unitPrice) || 0);
      const unitPrice = item.unitPrice !== undefined && item.unitPrice !== "" ? parseFloat(item.unitPrice) : origPrice;
      const itemGstRate = item.gstRate !== undefined && item.gstRate !== ""
        ? parseFloat(item.gstRate)
        : (effectiveIsGst ? (product ? (parseFloat(product.gstRate) || parseFloat(gstRate) || 18) : (parseFloat(gstRate) || 18)) : 0);

      const grossLine = unitPrice * qty;
      let disAmt = 0;
      let disPct = 0;
      if (item.disAmt !== undefined && item.disAmt !== "" && parseFloat(item.disAmt) > 0) {
        disAmt = parseFloat(item.disAmt);
        disPct = grossLine > 0 ? Math.round((disAmt / grossLine) * 10000) / 100 : 0;
      } else if (item.disPct !== undefined && item.disPct !== "" && parseFloat(item.disPct) > 0) {
        disPct = parseFloat(item.disPct);
        disAmt = Math.round((grossLine * disPct / 100) * 100) / 100;
      }
      const priceOverrideDisc = Math.max(0, (origPrice - unitPrice) * qty);
      const lineAfterDisc = Math.max(0, grossLine - disAmt);

      let lineTaxable = lineAfterDisc;
      let lineGstAmt = 0;
      let lineTotal = lineAfterDisc;
      if (effectiveIsGst && itemGstRate > 0) {
        if (gstMode === "INCLUDED") {
          lineTaxable = lineAfterDisc / (1 + itemGstRate / 100);
          lineGstAmt = lineAfterDisc - lineTaxable;
          lineTotal = lineAfterDisc;
        } else {
          lineTaxable = lineAfterDisc;
          lineGstAmt = lineAfterDisc * (itemGstRate / 100);
          lineTotal = lineAfterDisc + lineGstAmt;
        }
      }

      lineTaxable = Math.round(lineTaxable * 100) / 100;
      lineGstAmt = Math.round(lineGstAmt * 100) / 100;
      lineTotal = Math.round(lineTotal * 100) / 100;

      taxableTotal += lineTaxable;
      totalGstAmount += lineGstAmt;
      totalLineDiscount += (disAmt + priceOverrideDisc);

      return {
        productId: item.productId,
        productName: product ? product.name : item.productName,
        barcode: product ? (product.barcode || "") : (item.barcode || ""),
        godown: item.godown || (product ? product.godown : "Main Location"),
        quantity: qty,
        freeQty,
        unit: item.unit || (product ? product.unit : "Pcs"),
        gstRate: itemGstRate,
        originalPrice: origPrice,
        unitPrice,
        disAmt: Math.round(disAmt * 100) / 100,
        disPct,
        gstAmt: lineGstAmt,
        discountPerUnit: Math.max(0, origPrice - unitPrice),
        subtotal: lineTotal,
        taxableAmount: lineTaxable,
        isShortage
      };
    });

    await window.storageService.saveCollection("products", this.products);

    const now = new Date();
    const invDate = invoiceDate || now.toISOString().split("T")[0];
    const prefix = resolvedGstType === "b2b" ? "TVM/B" : "TVM/C";
    const seqBase = resolvedGstType === "b2b" ? 2748 : 11947;
    const sameTypeCount = this.orders.filter(o => (o.invoiceNumber || "").startsWith(prefix)).length;
    const invoiceNumber = `${prefix}${seqBase + sameTypeCount}`;

    const totalDiscount = Math.round((totalLineDiscount + (parseFloat(extraDiscount) || 0)) * 100) / 100;
    const subtotalBeforeGst = Math.round(taxableTotal * 100) / 100;
    const finalGstAmt = Math.round(totalGstAmount * 100) / 100;
    const rawGrand = Math.max(0, subtotalBeforeGst + finalGstAmt + (parseFloat(additionalLedgerAmount) || 0) - (parseFloat(extraDiscount) || 0));
    const roundedGrand = Math.round(rawGrand);
    const roundOff = Math.round((roundedGrand - rawGrand) * 100) / 100;

    // Payment split calculation
    let finalCash = 0, finalBank = 0, finalCredit = 0;
    if (cashAmount !== null || bankAmount !== null || creditAmount !== null) {
      finalCash = parseFloat(cashAmount) || 0;
      finalBank = parseFloat(bankAmount) || 0;
      finalCredit = creditAmount !== null ? (parseFloat(creditAmount) || 0) : Math.max(0, roundedGrand - finalCash - finalBank);
    } else if (paymentMode === "Credit") {
      finalCredit = roundedGrand;
    } else if (paymentMode === "Bank") {
      finalBank = roundedGrand;
    } else {
      finalCash = roundedGrand;
    }

    const finalCollected = collectedAmount !== null ? parseFloat(collectedAmount) : (finalCash + finalBank);
    const balanceAmount = Math.max(0, Math.round((roundedGrand - finalCollected) * 100) / 100);

    const avgGstRate = effectiveIsGst ? (parseFloat(gstRate) || (processedItems[0] ? processedItems[0].gstRate : 18)) : 0;

    const newOrder = {
      id: `ord_${Date.now()}`,
      invoiceNumber,
      refNo: refNo || "",
      invoiceDate: invDate,
      branch: branch || this.activeBranch || "Trivandrum",
      billType: resolvedBillType,
      gstType: resolvedGstType,
      gstMode,
      saleRateType,
      paymentMode,
      bankName: bankName || "",
      bankAmount: finalBank,
      cashAmount: finalCash,
      creditAmount: finalCredit,
      collectedAmount: finalCollected,
      balanceAmount,
      signature: signature || "",
      distance: distance || "",
      vehicle: vehicle || "KL21V2875",
      packedBy: packedBy || "",
      packingDetails: packingDetails || "",
      remarks: remarks || "",
      printSize: printSize || "FULL",
      additionalLedgerName: additionalLedgerName || "",
      additionalLedgerAmount: parseFloat(additionalLedgerAmount) || 0,
      extraDiscount: parseFloat(extraDiscount) || 0,
      roundOff,
      shopId: shop ? shop.id : `walkin_${Date.now()}`,
      shopName: billingName || (shop ? shop.name : "Walk-in Customer"),
      shopAddress: billingAddress || (shop ? shop.address : ""),
      shopPhone: billingPhone || (shop ? shop.phone : ""),
      area: shop ? (route ? (route.area || "").split(",")[0].trim() : "") : "",
      routeId: shop ? shop.routeId : "",
      routeName: route ? route.name : "Direct Counter Sale",
      agentId: this.currentUser ? this.currentUser.id : "unknown",
      agentName: salesMan || (this.currentUser ? this.currentUser.fullName : "Field Agent"),
      agentUsername: this.currentUser ? this.currentUser.username : "agent",
      status,
      items: processedItems,
      subtotalAmount: subtotalBeforeGst,
      discountAmount: totalDiscount,
      isGst: effectiveIsGst,
      gstRate: avgGstRate,
      gstAmount: finalGstAmt,
      gstNumber: gstNumber || (resolvedGstType === "b2b" ? "32AABCS" + Math.floor(1000 + Math.random() * 9000) + "B1Z5" : ""),
      totalAmount: roundedGrand,
      hasShortageItems,
      shortageItemsCount,
      createdAt: now.toISOString(),
      billedAt: status === "BILLED" ? now.toISOString() : null,
      billedBy: status === "BILLED" ? (this.currentUser ? this.currentUser.fullName : "Billing Desk") : null
    };

    await window.storageService.setItem("orders", newOrder);
    this.orders.unshift(newOrder);
    this.notify();
    return newOrder;
  }

  // Edit / Update an existing Order (In-place update)
  async updateOrder(orderId, updatedData) {
    const orderIndex = this.orders.findIndex(o => o.id === orderId);
    if (orderIndex === -1) throw new Error("Order not found.");
    const order = this.orders[orderIndex];

    // If items changed, restore old non-shortage stock first
    if (updatedData.items) {
      for (const oldIt of order.items) {
        if (!oldIt.isShortage) {
          const prod = this.products.find(p => p.id === oldIt.productId);
          if (prod) prod.currentStock += oldIt.quantity;
        }
      }

      let subtotalAmount = 0;
      let totalDiscount = 0;
      let hasShortageItems = false;
      let shortageItemsCount = 0;

      const processedItems = updatedData.items.map(item => {
        const product = this.products.find(p => p.id === item.productId);
        const isShortage = Boolean(item.isShortage || (product && product.currentStock < item.quantity));
        if (isShortage) {
          hasShortageItems = true;
          shortageItemsCount++;
        }

        if (product) {
          if (!isShortage) {
            product.currentStock = Math.max(0, product.currentStock - item.quantity);
          } else {
            product.currentStock = 0;
          }
        }

        const origPrice = product ? product.price : (item.originalPrice || item.unitPrice || 0);
        const unitPrice = item.unitPrice !== undefined ? parseFloat(item.unitPrice) : origPrice;
        const discountPerUnit = Math.max(0, origPrice - unitPrice);
        const subtotal = Math.round(unitPrice * item.quantity * 100) / 100;

        subtotalAmount += subtotal;
        totalDiscount += (discountPerUnit * item.quantity);

        return {
          productId: item.productId,
          productName: product ? product.name : item.productName,
          barcode: item.barcode || (product ? product.barcode : ""),
          godown: item.godown || (product ? product.godown : "Main Location"),
          quantity: item.quantity,
          freeQty: parseFloat(item.freeQty) || 0,
          unit: item.unit || (product ? product.unit : "Pcs"),
          gstRate: item.gstRate !== undefined ? parseFloat(item.gstRate) : (product ? (parseFloat(product.gstRate) || 0) : 0),
          disAmt: parseFloat(item.disAmt) || 0,
          disPct: parseFloat(item.disPct) || 0,
          gstAmt: parseFloat(item.gstAmt) || 0,
          originalPrice: origPrice,
          unitPrice: unitPrice,
          discountPerUnit: discountPerUnit,
          subtotal,
          isShortage
        };
      });

      await window.storageService.saveCollection("products", this.products);

      const isGst = updatedData.isGst !== undefined ? updatedData.isGst : order.isGst;
      const rate = isGst ? (parseFloat(updatedData.gstRate !== undefined ? updatedData.gstRate : order.gstRate) || 18) : 0;
      const gstAmount = isGst ? Math.round(subtotalAmount * (rate / 100) * 100) / 100 : 0;
      const totalAmount = Math.round((subtotalAmount + gstAmount) * 100) / 100;

      order.items = processedItems;
      order.subtotalAmount = subtotalAmount;
      order.discountAmount = totalDiscount;
      order.isGst = isGst;
      order.gstRate = rate;
      order.gstAmount = gstAmount;
      order.totalAmount = totalAmount;
      order.hasShortageItems = hasShortageItems;
      order.shortageItemsCount = shortageItemsCount;
    }

    if (updatedData.status) order.status = updatedData.status;
    if (updatedData.refNo !== undefined) order.refNo = updatedData.refNo;
    if (updatedData.billType !== undefined) order.billType = updatedData.billType;
    if (updatedData.gstType !== undefined) order.gstType = updatedData.gstType;
    if (updatedData.gstMode !== undefined) order.gstMode = updatedData.gstMode;
    if (updatedData.vehicle !== undefined) order.vehicle = updatedData.vehicle;
    if (updatedData.paymentMode !== undefined) order.paymentMode = updatedData.paymentMode;
    if (updatedData.bankName !== undefined) order.bankName = updatedData.bankName;
    if (updatedData.bankAmount !== undefined) order.bankAmount = parseFloat(updatedData.bankAmount) || 0;
    if (updatedData.cashAmount !== undefined) order.cashAmount = parseFloat(updatedData.cashAmount) || 0;
    if (updatedData.creditAmount !== undefined) order.creditAmount = parseFloat(updatedData.creditAmount) || 0;
    if (updatedData.collectedAmount !== undefined) {
      order.collectedAmount = parseFloat(updatedData.collectedAmount) || 0;
      order.balanceAmount = Math.max(0, Math.round(((order.totalAmount || 0) - order.collectedAmount) * 100) / 100);
    }
    if (updatedData.signature !== undefined) order.signature = updatedData.signature;
    if (updatedData.packedBy !== undefined) order.packedBy = updatedData.packedBy;
    if (updatedData.packingDetails !== undefined) order.packingDetails = updatedData.packingDetails;
    if (updatedData.distance !== undefined) order.distance = updatedData.distance;
    if (updatedData.remarks !== undefined) order.remarks = updatedData.remarks;
    if (updatedData.printSize !== undefined) order.printSize = updatedData.printSize;
    order.updatedAt = new Date().toISOString();

    await window.storageService.setItem("orders", order);
    this.notify();
    return order;
  }

  // Delete Order completely (Removing it from cards & restoring inventory)
  async deleteOrder(orderId) {
    const orderIndex = this.orders.findIndex(o => o.id === orderId);
    if (orderIndex === -1) return;
    const order = this.orders[orderIndex];

    // Restore stock
    for (const item of order.items) {
      if (!item.isShortage) {
        const prod = this.products.find(p => p.id === item.productId);
        if (prod) {
          prod.currentStock += item.quantity;
        }
      }
    }
    await window.storageService.saveCollection("products", this.products);

    // Completely remove order
    this.orders.splice(orderIndex, 1);
    await window.storageService.saveCollection("orders", this.orders);
    this.notify();
  }

  // Bulk Delete Orders
  async bulkDeleteOrders(orderIds) {
    const idsSet = new Set(orderIds);
    for (const id of orderIds) {
      const order = this.orders.find(o => o.id === id);
      if (order) {
        for (const item of order.items) {
          if (!item.isShortage) {
            const prod = this.products.find(p => p.id === item.productId);
            if (prod) prod.currentStock += item.quantity;
          }
        }
      }
    }
    await window.storageService.saveCollection("products", this.products);

    this.orders = this.orders.filter(o => !idsSet.has(o.id));
    await window.storageService.saveCollection("orders", this.orders);
    this.notify();
  }

  async cancelOrder(orderId, reason = "") {
    const order = this.orders.find(o => o.id === orderId);
    if (!order) throw new Error("Order not found.");
    if (order.status === "CANCELLED") return order;

    for (const item of order.items) {
      if (!item.isShortage) {
        const prod = this.products.find(p => p.id === item.productId);
        if (prod) prod.currentStock += item.quantity;
      }
    }
    await window.storageService.saveCollection("products", this.products);

    order.status = "CANCELLED";
    order.cancelReason = reason || "Cancelled by user request";
    order.cancelledAt = new Date().toISOString();
    order.cancelledBy = this.currentUser ? this.currentUser.fullName : "Unknown";

    await window.storageService.setItem("orders", order);
    this.notify();
    return order;
  }

  async markOrderBilled(orderId) {
    const order = this.orders.find(o => o.id === orderId);
    if (!order) throw new Error("Order not found.");
    order.status = "BILLED";
    order.billedAt = new Date().toISOString();
    order.billedBy = this.currentUser ? this.currentUser.fullName : "Billing Desk";
    await window.storageService.setItem("orders", order);
    this.notify();
    return order;
  }

  // Van / Vehicle Loading Sheet Calculation (ലോഡിംഗ് ലിസ്റ്റ്)
  getVanLoadingSheet(routeId = "ALL", dateStr = new Date().toISOString().split("T")[0]) {
    const activeOrders = this.orders.filter(o => 
      o.status !== "CANCELLED" && 
      o.createdAt.startsWith(dateStr) &&
      (routeId === "ALL" || o.routeId === routeId)
    );

    const productAggMap = {};
    let totalPhysicalUnits = 0;
    let totalAmount = 0;
    const orderingShops = new Set();

    for (const ord of activeOrders) {
      totalAmount += (ord.totalAmount || 0);
      orderingShops.add(ord.shopId);

      for (const it of ord.items) {
        const pId = it.productId;
        const qty = it.quantity || 0;
        totalPhysicalUnits += qty;

        if (!productAggMap[pId]) {
          const prodObj = this.products.find(p => p.id === pId);
          productAggMap[pId] = {
            productId: pId,
            sku: prodObj ? prodObj.sku : (it.sku || '#FMCG'),
            name: it.productName,
            category: prodObj ? prodObj.category : "Food Products",
            unit: prodObj ? prodObj.unit : "Pcs",
            unitPrice: it.unitPrice,
            totalQty: 0,
            ordersCount: 0,
            shopsSet: new Set()
          };
        }
        productAggMap[pId].totalQty += qty;
        productAggMap[pId].ordersCount++;
        productAggMap[pId].shopsSet.add(ord.shopName);
      }
    }

    const items = Object.values(productAggMap).map(p => ({
      ...p,
      quantity: p.totalQty,
      price: p.unitPrice || 0,
      totalValue: (p.unitPrice || 0) * p.totalQty,
      shopsCount: p.shopsSet.size
    })).sort((a, b) => b.totalQty - a.totalQty);

    const routeObj = routeId === "ALL" ? { name: "All Combined Delivery Routes", area: "Entire Territory" } : this.routes.find(r => r.id === routeId);

    return {
      route: routeObj,
      routeName: routeObj ? routeObj.name : "All Routes",
      dateStr,
      orders: activeOrders,
      totalOrders: activeOrders.length,
      ordersCount: activeOrders.length,
      totalShops: orderingShops.size,
      totalUnits: totalPhysicalUnits,
      totalAmount,
      totalValue: totalAmount,
      items
    };
  }

  // Route Intelligence & Automated Sales Alert Announcements
  getRouteSalesIntelligence() {
    const activeOrders = this.orders.filter(o => o.status !== "CANCELLED");
    
    // Group by route
    const routeStats = this.routes.map(route => {
      const routeOrders = activeOrders.filter(o => o.routeId === route.id);
      const totalSales = routeOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
      const shopsInRoute = this.shops.filter(s => s.routeId === route.id);
      
      // Calculate current month vs previous month
      const now = new Date();
      const currYear = now.getFullYear();
      const currMonth = now.getMonth();
      const prevMonth = currMonth === 0 ? 11 : currMonth - 1;
      const prevYear = currMonth === 0 ? currYear - 1 : currYear;

      const currMonthSales = routeOrders.filter(o => {
        const d = new Date(o.createdAt);
        return d.getFullYear() === currYear && d.getMonth() === currMonth;
      }).reduce((sum, o) => sum + (o.totalAmount || 0), 0);

      const prevMonthSales = routeOrders.filter(o => {
        const d = new Date(o.createdAt);
        return d.getFullYear() === prevYear && d.getMonth() === prevMonth;
      }).reduce((sum, o) => sum + (o.totalAmount || 0), 0);

      let growthPct = 0;
      if (prevMonthSales > 0) {
        growthPct = Math.round(((currMonthSales - prevMonthSales) / prevMonthSales) * 100);
      } else if (currMonthSales > 0) {
        growthPct = 100;
      }

      const isDeclining = growthPct < 0;

      return {
        id: route.id,
        name: route.name,
        routeId: route.id,
        routeName: route.name,
        area: route.area,
        totalSales,
        ordersCount: routeOrders.length,
        totalShops: shopsInRoute.length,
        currMonthSales,
        prevMonthSales,
        growthPct,
        isDeclining
      };
    });

    routeStats.sort((a, b) => b.totalSales - a.totalSales);

    // Generate announcements / alerts
    const announcements = [];
    routeStats.forEach(r => {
      if (r.growthPct <= -10) {
        announcements.push({
          type: "DECLINE",
          level: "CRITICAL",
          routeId: r.routeId,
          routeName: r.routeName,
          growthPct: r.growthPct,
          message: `🚨 Alert: ${r.routeName} shows a ${Math.abs(r.growthPct)}% drop in monthly bookings! Field sales follow-up and store visits urgently needed.`,
          action: "Inspect Outlets"
        });
      } else if (r.growthPct >= 20) {
        announcements.push({
          type: "GROWTH",
          level: "POSITIVE",
          routeId: r.routeId,
          routeName: r.routeName,
          growthPct: r.growthPct,
          message: `🌟 Growth Milestone: ${r.routeName} expanded by +${r.growthPct}% with ₹${r.currMonthSales.toLocaleString('en-IN')} booked this month!`,
          action: "View Leaderboard"
        });
      }
    });

    return {
      routeStats,
      announcements,
      alerts: announcements
    };
  }

  // Salary Configuration & Incentive Tiers
  async updateSalaryConfig(newConfig) {
    this.salaryConfig = { ...this.salaryConfig, ...newConfig };
    localStorage.setItem("route_sales_crm_salary_config", JSON.stringify(this.salaryConfig));
    this.notify();
  }

  getSalaryStatements(year = new Date().getFullYear(), month = new Date().getMonth()) {
    const activeAgents = this.users.filter(u => u.role === "FIELD_AGENT");
    const billingStaff = this.users.filter(u => u.role === "BILLING_STAFF");
    const activeOrders = this.orders.filter(o => o.status !== "CANCELLED");

    const monthOrders = activeOrders.filter(o => {
      const d = new Date(o.createdAt);
      return d.getFullYear() === year && d.getMonth() === month;
    });

    const agentStatements = activeAgents.map(agent => {
      const agentOrders = monthOrders.filter(o => o.agentId === agent.id);
      const totalSales = agentOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
      const totalDiscounts = agentOrders.reduce((sum, o) => sum + (o.discountAmount || 0), 0);
      const ordersCount = agentOrders.length;
      const baseSalary = agent.baseSalary || this.salaryConfig.baseSalaries.FIELD_AGENT || 20000;

      let earnedIncentive = 0;
      let matchedTier = null;
      for (const tier of this.salaryConfig.tiers) {
        if (totalSales >= tier.minSales) {
          earnedIncentive = tier.incentiveAmount;
          matchedTier = tier;
          break;
        }
      }

      let nextTier = null;
      const sortedAsc = [...this.salaryConfig.tiers].sort((a, b) => a.minSales - b.minSales);
      for (const t of sortedAsc) {
        if (totalSales < t.minSales) {
          nextTier = {
            ...t,
            gapRemaining: t.minSales - totalSales
          };
          break;
        }
      }

      const grossSalary = baseSalary + earnedIncentive;

      return {
        userId: agent.id,
        name: agent.fullName,
        username: agent.username,
        phone: agent.phone,
        role: "FIELD_AGENT",
        baseSalary,
        totalSales,
        totalDiscounts,
        ordersCount,
        matchedTier,
        earnedIncentive,
        nextTier,
        grossSalary,
        isActive: agent.isActive
      };
    });

    const billingStatements = billingStaff.map(staff => {
      const baseSalary = staff.baseSalary || this.salaryConfig.baseSalaries.BILLING_STAFF || 28000;
      const processedCount = this.orders.filter(o => o.status === "BILLED").length;
      return {
        userId: staff.id,
        name: staff.fullName,
        username: staff.username,
        phone: staff.phone,
        role: "BILLING_STAFF",
        baseSalary,
        totalSales: 0,
        totalDiscounts: 0,
        ordersCount: processedCount,
        matchedTier: null,
        earnedIncentive: 0,
        nextTier: null,
        grossSalary: baseSalary,
        isActive: staff.isActive
      };
    });

    return {
      year,
      month,
      agentStatements,
      billingStatements,
      totalIncentivePaid: agentStatements.reduce((sum, s) => sum + s.earnedIncentive, 0),
      totalGrossPayout: agentStatements.reduce((sum, s) => sum + s.grossSalary, 0) + billingStatements.reduce((sum, s) => sum + s.grossSalary, 0),
      tiers: this.salaryConfig.tiers
    };
  }

  getTodaySalesSummary() {
    const todayStr = new Date().toISOString().split("T")[0];
    const activeOrders = this.orders.filter(o => o.status !== "CANCELLED");
    const todayOrders = activeOrders.filter(o => o.createdAt.startsWith(todayStr));

    const totalSales = todayOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
    const billedOrders = todayOrders.filter(o => o.status === "BILLED");
    const pendingOrders = todayOrders.filter(o => o.status === "PENDING");
    const billedSales = billedOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
    const pendingSales = pendingOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);

    const routeMap = {};
    for (const ord of todayOrders) {
      const rId = ord.routeId || "unassigned";
      if (!routeMap[rId]) {
        const routeObj = this.routes.find(r => r.id === rId);
        routeMap[rId] = {
          routeId: rId,
          routeName: routeObj ? routeObj.name : (ord.routeName || "Route"),
          totalSales: 0,
          ordersCount: 0
        };
      }
      routeMap[rId].totalSales += ord.totalAmount || 0;
      routeMap[rId].ordersCount++;
    }

    const agentMap = {};
    for (const ord of todayOrders) {
      const aId = ord.agentId || "unknown";
      if (!agentMap[aId]) {
        agentMap[aId] = {
          agentId: aId,
          agentName: ord.agentName || "Agent",
          totalSales: 0,
          ordersCount: 0
        };
      }
      agentMap[aId].totalSales += ord.totalAmount || 0;
      agentMap[aId].ordersCount++;
    }

    return {
      todayStr,
      totalSales,
      ordersCount: todayOrders.length,
      billedCount: billedOrders.length,
      pendingCount: pendingOrders.length,
      billedSales,
      pendingSales,
      routeBreakdown: Object.values(routeMap),
      agentBreakdown: Object.values(agentMap)
    };
  }

  getFilteredSalesAnalytics({ agentId, routeId, startDate, endDate, specificDate }) {
    let activeOrders = this.orders.filter(o => o.status !== "CANCELLED");

    if (specificDate) {
      activeOrders = activeOrders.filter(o => o.createdAt.startsWith(specificDate));
    } else {
      if (startDate) {
        const s = new Date(startDate);
        activeOrders = activeOrders.filter(o => new Date(o.createdAt) >= s);
      }
      if (endDate) {
        const e = new Date(endDate + "T23:59:59");
        activeOrders = activeOrders.filter(o => new Date(o.createdAt) <= e);
      }
    }

    if (agentId && agentId !== "ALL") {
      activeOrders = activeOrders.filter(o => o.agentId === agentId);
    }

    if (routeId && routeId !== "ALL") {
      activeOrders = activeOrders.filter(o => o.routeId === routeId);
    }

    const totalSales = activeOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
    const totalGst = activeOrders.reduce((sum, o) => sum + (o.gstAmount || 0), 0);
    const totalDiscounts = activeOrders.reduce((sum, o) => sum + (o.discountAmount || 0), 0);

    const dailyMap = {};
    for (const ord of activeOrders) {
      const dateKey = ord.createdAt.split("T")[0];
      if (!dailyMap[dateKey]) {
        dailyMap[dateKey] = { date: dateKey, total: 0, count: 0 };
      }
      dailyMap[dateKey].total += ord.totalAmount || 0;
      dailyMap[dateKey].count++;
    }
    const dailyTrend = Object.values(dailyMap).sort((a, b) => b.date.localeCompare(a.date));

    return {
      orders: activeOrders,
      ordersCount: activeOrders.length,
      totalSales,
      totalGst,
      totalDiscounts,
      dailyTrend
    };
  }

  getStaffPerformance(periodType = "month") {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();

    const activeOrders = this.orders.filter(o => o.status !== "CANCELLED");

    const filteredOrders = activeOrders.filter(o => {
      const d = new Date(o.createdAt);
      if (periodType === "month") {
        return d.getFullYear() === currentYear && d.getMonth() === currentMonth;
      } else if (periodType === "year") {
        return d.getFullYear() === currentYear;
      }
      return true;
    });

    const salesAgents = this.users.filter(u => u.role === "FIELD_AGENT");
    const agentStats = salesAgents.map(agent => {
      const agentOrders = filteredOrders.filter(o => o.agentId === agent.id);
      const totalSales = agentOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
      const totalDiscounts = agentOrders.reduce((sum, o) => sum + (o.discountAmount || 0), 0);
      const ordersCount = agentOrders.length;
      
      const distinctShops = new Set(agentOrders.map(o => o.shopId)).size;
      const newShopsCreated = this.shops.filter(s => s.createdBy === agent.id).length;

      return {
        id: agent.id,
        agentId: agent.id,
        name: agent.fullName,
        username: agent.username,
        phone: agent.phone,
        totalSales,
        totalDiscounts,
        ordersCount,
        shopsVisited: distinctShops,
        newShopsCreated,
        isActive: agent.isActive
      };
    });

    agentStats.sort((a, b) => b.totalSales - a.totalSales);
    const topPerformer = agentStats.length > 0 && agentStats[0].totalSales > 0 ? agentStats[0] : null;

    const billingStaff = this.users.filter(u => u.role === "BILLING_STAFF");
    const billingStats = billingStaff.map(staff => {
      const billedOrders = this.orders.filter(o => o.status === "BILLED");
      return {
        id: staff.id,
        staffId: staff.id,
        name: staff.fullName,
        username: staff.username,
        phone: staff.phone,
        billsProcessed: billedOrders.length,
        isActive: staff.isActive
      };
    });

    return {
      agentStats,
      topPerformer,
      billingStats,
      totalRevenue: agentStats.reduce((sum, a) => sum + a.totalSales, 0),
      totalDiscounts: agentStats.reduce((sum, a) => sum + a.totalDiscounts, 0),
      totalOrders: filteredOrders.length
    };
  }

  getDateRangeReport(startDateStr, endDateStr) {
    const start = startDateStr ? new Date(startDateStr) : new Date(2020, 0, 1);
    const end = endDateStr ? new Date(endDateStr + "T23:59:59") : new Date(2099, 11, 31);

    const periodOrders = this.orders.filter(o => {
      const d = new Date(o.createdAt);
      return d >= start && d <= end && o.status !== "CANCELLED";
    });

    const periodStockLogs = this.stockLogs.filter(s => {
      const d = new Date(s.addedAt);
      return d >= start && d <= end;
    });

    const totalSales = periodOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
    const totalStockAdded = periodStockLogs.reduce((sum, s) => sum + (s.quantityAdded || 0), 0);

    return {
      periodOrders,
      periodStockLogs,
      totalSales,
      totalStockAdded,
      ordersCount: periodOrders.length
    };
  }
}

window.appState = new AppState();
