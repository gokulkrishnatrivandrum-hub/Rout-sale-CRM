/**
 * State Management & Business Logic for Route Sales CRM
 * Comprehensive SaaS Engine with Full Analytics, Incentive Management, GST & Route Billing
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
    id: "prod_elec_1",
    sku: "#F012214AF",
    name: "Philips Hair dryer 200",
    category: "Electronic",
    distributor: "Jojo Optima",
    unit: "Pcs",
    price: 110.00,
    currentStock: 1223,
    minAlertLevel: 50,
    totalAddedStock: 1500,
    icon: "wind"
  },
  {
    id: "prod_elec_2",
    sku: "#F012214AG",
    name: "HD Smart Tv T4501",
    category: "Electronic",
    distributor: "Jaya Solusindo",
    unit: "Unit",
    price: 1950.00,
    currentStock: 2412,
    minAlertLevel: 100,
    totalAddedStock: 3000,
    icon: "tv"
  },
  {
    id: "prod_elec_3",
    sku: "#F012214AH",
    name: "Smart Indoor CCTV",
    category: "Electronic",
    distributor: "Bala Bala Komp",
    unit: "Box",
    price: 50.00,
    currentStock: 2114,
    minAlertLevel: 80,
    totalAddedStock: 2500,
    icon: "video"
  },
  {
    id: "prod_elec_4",
    sku: "#F012214AI",
    name: "Mini Blender Juicer",
    category: "Electronic",
    distributor: "Halimawan Group",
    unit: "Pcs",
    price: 23.00,
    currentStock: 1211,
    minAlertLevel: 60,
    totalAddedStock: 1800,
    icon: "zap"
  },
  {
    id: "prod_elec_5",
    sku: "#F012214AJ",
    name: "Study Lamp Flexible",
    category: "Electronic",
    distributor: "Tara Tekno",
    unit: "Pcs",
    price: 11.00,
    currentStock: 3918,
    minAlertLevel: 120,
    totalAddedStock: 4500,
    icon: "lamp"
  },
  {
    id: "prod_elec_6",
    sku: "#F012214AK",
    name: "Mic Wireless Clip On",
    category: "Electronic",
    distributor: "Tara Tekno",
    unit: "Pkt",
    price: 921.00,
    currentStock: 521,
    minAlertLevel: 40,
    totalAddedStock: 800,
    icon: "mic"
  },
  {
    id: "prod_elec_7",
    sku: "#F012214AN",
    name: "Smart Wireless Sensor Pack",
    category: "Electronic",
    distributor: "Bala Bala Komp",
    unit: "Box",
    price: 75.00,
    currentStock: 12713,
    minAlertLevel: 100,
    totalAddedStock: 15000,
    icon: "cpu"
  },
  {
    id: "prod_hl_1",
    sku: "#F012214AL",
    name: "Premium Cushion & Decor Set",
    category: "Home Living",
    distributor: "Jojo Optima",
    unit: "Set",
    price: 85.00,
    currentStock: 7500,
    minAlertLevel: 200,
    totalAddedStock: 8000,
    icon: "armchair"
  },
  {
    id: "prod_hl_2",
    sku: "#F012214AM",
    name: "Living Room Storage Organizer",
    category: "Home Living",
    distributor: "Jaya Solusindo",
    unit: "Box",
    price: 120.00,
    currentStock: 5750,
    minAlertLevel: 150,
    totalAddedStock: 6500,
    icon: "boxes"
  },
  {
    id: "prod_1",
    sku: "#F012214AO",
    name: "Malabar Banana Chips (Special)",
    category: "Snacks",
    distributor: "Jojo Optima",
    unit: "Pkt (200g)",
    price: 80.00,
    currentStock: 45,
    minAlertLevel: 10,
    totalAddedStock: 100,
    icon: "utensils"
  },
  {
    id: "prod_2",
    sku: "#F012214AP",
    name: "Kerala Spicy Mixture (Premium)",
    category: "Snacks",
    distributor: "Jaya Solusindo",
    unit: "Pkt (250g)",
    price: 65.00,
    currentStock: 30,
    minAlertLevel: 10,
    totalAddedStock: 80,
    icon: "utensils"
  },
  {
    id: "prod_3",
    sku: "#F012214AQ",
    name: "Coconut Cookies Biscuit",
    category: "Bakery",
    distributor: "Bala Bala Komp",
    unit: "Box (500g)",
    price: 120.00,
    currentStock: 18,
    minAlertLevel: 5,
    totalAddedStock: 50,
    icon: "cookie"
  },
  {
    id: "prod_4",
    sku: "#F012214AR",
    name: "Roasted Cashew Nuts",
    category: "Nuts & Dry Fruits",
    distributor: "Tara Tekno",
    unit: "Pkt (100g)",
    price: 150.00,
    currentStock: 0, /* OUT OF STOCK */
    minAlertLevel: 8,
    totalAddedStock: 40,
    icon: "package"
  },
  {
    id: "prod_5",
    sku: "#F012214AS",
    name: "Pineapple Halwa (Calicut Special)",
    category: "Sweets",
    distributor: "Halimawan Group",
    unit: "Box (500g)",
    price: 140.00,
    currentStock: 0, /* OUT OF STOCK */
    minAlertLevel: 5,
    totalAddedStock: 30,
    icon: "package"
  },
  {
    id: "prod_6",
    sku: "#F012214AT",
    name: "Crispy Butter Rusk",
    category: "Bakery",
    distributor: "Jojo Optima",
    unit: "Pkt (300g)",
    price: 50.00,
    currentStock: 55,
    minAlertLevel: 15,
    totalAddedStock: 120,
    icon: "cookie"
  }
];

const SEED_REJECTIONS = [
  { id: "rej_1", channel: "Website", label: "Website", count: 100, color: "teal", description: "Website & online store returns" },
  { id: "rej_2", channel: "Ebay", label: "Ebay", count: 50, color: "sky", description: "Ebay & transit damage rejections" },
  { id: "rej_3", channel: "Amazon", label: "Amazon", count: 60, color: "navy", description: "Amazon returns & warehouse expiry" }
];

const SEED_STOCK_LOGS = [
  {
    id: "stock_log_1",
    productId: "prod_1",
    productName: "Malabar Banana Chips (Special)",
    quantityAdded: 100,
    addedByStaffId: "user_admin_001",
    addedByName: "Super Admin",
    addedAt: "2026-02-01",
    notes: "Monthly inventory intake batch 1"
  },
  {
    id: "stock_log_2",
    productId: "prod_4",
    productName: "Roasted Cashew Nuts",
    quantityAdded: 40,
    addedByStaffId: "user_admin_001",
    addedByName: "Super Admin",
    addedAt: "2026-02-05",
    notes: "Dry fruits intake batch 1"
  }
];

const SEED_ORDERS = [
  {
    "id": "ord_1001",
    "invoiceNumber": "INV-2026-1001",
    "shopId": "shop_27",
    "shopName": "Iringal Craft & Spices",
    "shopAddress": "Vadakara Commercial Center, Kozhikode",
    "shopPhone": "9846534468",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "PENDING",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 5715.0,
    "gstAmount": 0.0,
    "totalAmount": 5715.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_elec_3",
        "productName": "Smart Indoor CCTV",
        "quantity": 29,
        "unitPrice": 50.0,
        "subtotal": 1450.0,
        "isShortage": false
      },
      {
        "productId": "prod_5",
        "productName": "Pineapple Halwa (Calicut Special)",
        "quantity": 10,
        "unitPrice": 140.0,
        "subtotal": 1400.0,
        "isShortage": true
      },
      {
        "productId": "prod_elec_7",
        "productName": "Smart Wireless Sensor Pack",
        "quantity": 19,
        "unitPrice": 75.0,
        "subtotal": 1425.0,
        "isShortage": false
      },
      {
        "productId": "prod_3",
        "productName": "Coconut Cookies Biscuit",
        "quantity": 12,
        "unitPrice": 120.0,
        "subtotal": 1440.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T09:51:00",
    "billedAt": null
  },
  {
    "id": "ord_1120",
    "invoiceNumber": "INV-2026-1120",
    "shopId": "shop_55",
    "shopName": "Nadakkavu High Street Store",
    "shopAddress": "Vellayil, Kozhikode",
    "shopPhone": "9846203758",
    "routeId": "route_10",
    "routeName": "Nadakkavu - Kannur Road Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "PENDING",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 2773.0,
    "gstAmount": 332.76,
    "totalAmount": 3105.76,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_hl_2",
        "productName": "Living Room Storage Organizer",
        "quantity": 21,
        "unitPrice": 120.0,
        "subtotal": 2520.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_5",
        "productName": "Study Lamp Flexible",
        "quantity": 23,
        "unitPrice": 11.0,
        "subtotal": 253.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T09:49:00",
    "billedAt": null
  },
  {
    "id": "ord_1081",
    "invoiceNumber": "INV-2026-1081",
    "shopId": "shop_39",
    "shopName": "Ulliyeri Central Store",
    "shopAddress": "Balussery Town, Kozhikode",
    "shopPhone": "9846813344",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "PENDING",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 3140.0,
    "gstAmount": 0.0,
    "totalAmount": 3140.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_6",
        "productName": "Crispy Butter Rusk",
        "quantity": 10,
        "unitPrice": 50.0,
        "subtotal": 500.0,
        "isShortage": false
      },
      {
        "productId": "prod_hl_2",
        "productName": "Living Room Storage Organizer",
        "quantity": 22,
        "unitPrice": 120.0,
        "subtotal": 2640.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T09:13:00",
    "billedAt": null
  },
  {
    "id": "ord_1104",
    "invoiceNumber": "INV-2026-1104",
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
    "hasGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 4950.0,
    "gstAmount": 594.0,
    "totalAmount": 5544.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_1",
        "productName": "Philips Hair dryer 200",
        "quantity": 45,
        "unitPrice": 110.0,
        "subtotal": 4950.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T09:10:00",
    "billedAt": null
  },
  {
    "id": "ord_1002",
    "invoiceNumber": "INV-2026-1002",
    "shopId": "shop_3",
    "shopName": "SM Hyper Supermarket",
    "shopAddress": "SM Street, Kozhikode",
    "shopPhone": "9846718896",
    "routeId": "route_1",
    "routeName": "Calicut City Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "PENDING",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5880.0,
    "gstAmount": 705.6,
    "totalAmount": 6585.6,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_hl_2",
        "productName": "Living Room Storage Organizer",
        "quantity": 49,
        "unitPrice": 120.0,
        "subtotal": 5880.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T08:21:00",
    "billedAt": null
  },
  {
    "id": "ord_1083",
    "invoiceNumber": "INV-2026-1083",
    "shopId": "shop_52",
    "shopName": "Jewel Street Mart",
    "shopAddress": "Eranhikkal, Kozhikode",
    "shopPhone": "9846541311",
    "routeId": "route_9",
    "routeName": "Koduvally Gold Market Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 3016.0,
    "gstAmount": 542.88,
    "totalAmount": 3558.88,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_7",
        "productName": "Smart Wireless Sensor Pack",
        "quantity": 35,
        "unitPrice": 75.0,
        "subtotal": 2625.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_4",
        "productName": "Mini Blender Juicer",
        "quantity": 17,
        "unitPrice": 23.0,
        "subtotal": 391.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T08:19:00",
    "billedAt": "2026-10-24T09:12:00"
  },
  {
    "id": "ord_1132",
    "invoiceNumber": "INV-2026-1132",
    "shopId": "shop_36",
    "shopName": "Mountain View Mart",
    "shopAddress": "Adivaram, Kozhikode",
    "shopPhone": "9846752259",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "agentId": "user_agent_106",
    "agentName": "Nikhil Raj (Sales Agent)",
    "agentUsername": "agent6",
    "status": "PENDING",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 3445.0,
    "gstAmount": 413.4,
    "totalAmount": 3858.4,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_6",
        "productName": "Mic Wireless Clip On",
        "quantity": 1,
        "unitPrice": 921.0,
        "subtotal": 921.0,
        "isShortage": false
      },
      {
        "productId": "prod_hl_1",
        "productName": "Premium Cushion & Decor Set",
        "quantity": 13,
        "unitPrice": 85.0,
        "subtotal": 1105.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_5",
        "productName": "Study Lamp Flexible",
        "quantity": 29,
        "unitPrice": 11.0,
        "subtotal": 319.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_1",
        "productName": "Philips Hair dryer 200",
        "quantity": 10,
        "unitPrice": 110.0,
        "subtotal": 1100.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T06:19:00",
    "billedAt": null
  },
  {
    "id": "ord_1131",
    "invoiceNumber": "INV-2026-1131",
    "shopId": "shop_42",
    "shopName": "Valley View Groceries",
    "shopAddress": "Balussery Town, Kozhikode",
    "shopPhone": "9846692286",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "agentId": "user_agent_106",
    "agentName": "Nikhil Raj (Sales Agent)",
    "agentUsername": "agent6",
    "status": "PENDING",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 4450.0,
    "gstAmount": 0.0,
    "totalAmount": 4450.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_hl_1",
        "productName": "Premium Cushion & Decor Set",
        "quantity": 26,
        "unitPrice": 85.0,
        "subtotal": 2210.0,
        "isShortage": false
      },
      {
        "productId": "prod_5",
        "productName": "Pineapple Halwa (Calicut Special)",
        "quantity": 16,
        "unitPrice": 140.0,
        "subtotal": 2240.0,
        "isShortage": true
      }
    ],
    "createdAt": "2026-10-24T06:18:00",
    "billedAt": null
  },
  {
    "id": "ord_1103",
    "invoiceNumber": "INV-2026-1103",
    "shopId": "shop_45",
    "shopName": "Chevayur Fresh Basket",
    "shopAddress": "Kunnamangalam, Kozhikode",
    "shopPhone": "9846304949",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "PENDING",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 3633.0,
    "gstAmount": 0.0,
    "totalAmount": 3633.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_hl_1",
        "productName": "Premium Cushion & Decor Set",
        "quantity": 20,
        "unitPrice": 85.0,
        "subtotal": 1700.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_5",
        "productName": "Study Lamp Flexible",
        "quantity": 23,
        "unitPrice": 11.0,
        "subtotal": 253.0,
        "isShortage": false
      },
      {
        "productId": "prod_5",
        "productName": "Pineapple Halwa (Calicut Special)",
        "quantity": 12,
        "unitPrice": 140.0,
        "subtotal": 1680.0,
        "isShortage": true
      }
    ],
    "createdAt": "2026-10-24T05:59:00",
    "billedAt": null
  },
  {
    "id": "ord_1119",
    "invoiceNumber": "INV-2026-1119",
    "shopId": "shop_12",
    "shopName": "Marina Fresh Mart",
    "shopAddress": "Kappad, Kozhikode",
    "shopPhone": "9846385945",
    "routeId": "route_2",
    "routeName": "Koyilandy Coastal Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "PENDING",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 5142.0,
    "gstAmount": 0.0,
    "totalAmount": 5142.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_1",
        "productName": "Philips Hair dryer 200",
        "quantity": 15,
        "unitPrice": 110.0,
        "subtotal": 1650.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_7",
        "productName": "Smart Wireless Sensor Pack",
        "quantity": 22,
        "unitPrice": 75.0,
        "subtotal": 1650.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_6",
        "productName": "Mic Wireless Clip On",
        "quantity": 2,
        "unitPrice": 921.0,
        "subtotal": 1842.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T05:55:00",
    "billedAt": null
  },
  {
    "id": "ord_1050",
    "invoiceNumber": "INV-2026-1050",
    "shopId": "shop_56",
    "shopName": "Vellayil Coastal Provisions",
    "shopAddress": "Nadakkavu, Kozhikode",
    "shopPhone": "9846575261",
    "routeId": "route_10",
    "routeName": "Nadakkavu - Kannur Road Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "PENDING",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 3490.0,
    "gstAmount": 418.8,
    "totalAmount": 3908.8,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_3",
        "productName": "Coconut Cookies Biscuit",
        "quantity": 22,
        "unitPrice": 120.0,
        "subtotal": 2640.0,
        "isShortage": false
      },
      {
        "productId": "prod_6",
        "productName": "Crispy Butter Rusk",
        "quantity": 17,
        "unitPrice": 50.0,
        "subtotal": 850.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T05:51:00",
    "billedAt": null
  },
  {
    "id": "ord_1121",
    "invoiceNumber": "INV-2026-1121",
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
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5280.0,
    "gstAmount": 950.4,
    "totalAmount": 6230.4,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_5",
        "productName": "Pineapple Halwa (Calicut Special)",
        "quantity": 12,
        "unitPrice": 140.0,
        "subtotal": 1680.0,
        "isShortage": true
      },
      {
        "productId": "prod_elec_3",
        "productName": "Smart Indoor CCTV",
        "quantity": 33,
        "unitPrice": 50.0,
        "subtotal": 1650.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_2",
        "productName": "HD Smart Tv T4501",
        "quantity": 1,
        "unitPrice": 1950.0,
        "subtotal": 1950.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T05:23:00",
    "billedAt": "2026-10-24T06:03:00"
  },
  {
    "id": "ord_1051",
    "invoiceNumber": "INV-2026-1051",
    "shopId": "shop_58",
    "shopName": "Pavangad Super Store",
    "shopAddress": "Pavangad, Kozhikode",
    "shopPhone": "9846200553",
    "routeId": "route_10",
    "routeName": "Nadakkavu - Kannur Road Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 4720.0,
    "gstAmount": 849.6,
    "totalAmount": 5569.6,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_hl_2",
        "productName": "Living Room Storage Organizer",
        "quantity": 11,
        "unitPrice": 120.0,
        "subtotal": 1320.0,
        "isShortage": false
      },
      {
        "productId": "prod_hl_1",
        "productName": "Premium Cushion & Decor Set",
        "quantity": 16,
        "unitPrice": 85.0,
        "subtotal": 1360.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_4",
        "productName": "Mini Blender Juicer",
        "quantity": 30,
        "unitPrice": 23.0,
        "subtotal": 690.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_3",
        "productName": "Smart Indoor CCTV",
        "quantity": 27,
        "unitPrice": 50.0,
        "subtotal": 1350.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T04:55:00",
    "billedAt": "2026-10-24T05:39:00"
  },
  {
    "id": "ord_1003",
    "invoiceNumber": "INV-2026-1003",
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
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5745.0,
    "gstAmount": 1034.1,
    "totalAmount": 6779.1,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_2",
        "productName": "Kerala Spicy Mixture (Premium)",
        "quantity": 22,
        "unitPrice": 65.0,
        "subtotal": 1430.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_7",
        "productName": "Smart Wireless Sensor Pack",
        "quantity": 19,
        "unitPrice": 75.0,
        "subtotal": 1425.0,
        "isShortage": false
      },
      {
        "productId": "prod_6",
        "productName": "Crispy Butter Rusk",
        "quantity": 29,
        "unitPrice": 50.0,
        "subtotal": 1450.0,
        "isShortage": false
      },
      {
        "productId": "prod_hl_2",
        "productName": "Living Room Storage Organizer",
        "quantity": 12,
        "unitPrice": 120.0,
        "subtotal": 1440.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T04:52:00",
    "billedAt": "2026-10-24T05:31:00"
  },
  {
    "id": "ord_1133",
    "invoiceNumber": "INV-2026-1133",
    "shopId": "shop_45",
    "shopName": "Chevayur Fresh Basket",
    "shopAddress": "Kunnamangalam, Kozhikode",
    "shopPhone": "9846304949",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "agentId": "user_agent_106",
    "agentName": "Nikhil Raj (Sales Agent)",
    "agentUsername": "agent6",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 460.0,
    "gstAmount": 82.8,
    "totalAmount": 542.8,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_4",
        "productName": "Mini Blender Juicer",
        "quantity": 20,
        "unitPrice": 23.0,
        "subtotal": 460.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T03:58:00",
    "billedAt": "2026-10-24T04:47:00"
  },
  {
    "id": "ord_1049",
    "invoiceNumber": "INV-2026-1049",
    "shopId": "shop_37",
    "shopName": "Balussery Town Supermarket",
    "shopAddress": "Atholi, Kozhikode",
    "shopPhone": "9846345775",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "PENDING",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 4155.0,
    "gstAmount": 0.0,
    "totalAmount": 4155.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_elec_1",
        "productName": "Philips Hair dryer 200",
        "quantity": 16,
        "unitPrice": 110.0,
        "subtotal": 1760.0,
        "isShortage": false
      },
      {
        "productId": "prod_5",
        "productName": "Pineapple Halwa (Calicut Special)",
        "quantity": 13,
        "unitPrice": 140.0,
        "subtotal": 1820.0,
        "isShortage": true
      },
      {
        "productId": "prod_elec_4",
        "productName": "Mini Blender Juicer",
        "quantity": 25,
        "unitPrice": 23.0,
        "subtotal": 575.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T03:53:00",
    "billedAt": null
  },
  {
    "id": "ord_1082",
    "invoiceNumber": "INV-2026-1082",
    "shopId": "shop_46",
    "shopName": "Campus Super Store",
    "shopAddress": "Chevayur, Kozhikode",
    "shopPhone": "9846531827",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "PENDING",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5110.0,
    "gstAmount": 613.2,
    "totalAmount": 5723.2,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_elec_7",
        "productName": "Smart Wireless Sensor Pack",
        "quantity": 17,
        "unitPrice": 75.0,
        "subtotal": 1275.0,
        "isShortage": false
      },
      {
        "productId": "prod_hl_1",
        "productName": "Premium Cushion & Decor Set",
        "quantity": 15,
        "unitPrice": 85.0,
        "subtotal": 1275.0,
        "isShortage": false
      },
      {
        "productId": "prod_5",
        "productName": "Pineapple Halwa (Calicut Special)",
        "quantity": 9,
        "unitPrice": 140.0,
        "subtotal": 1260.0,
        "isShortage": true
      },
      {
        "productId": "prod_6",
        "productName": "Crispy Butter Rusk",
        "quantity": 26,
        "unitPrice": 50.0,
        "subtotal": 1300.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T03:44:00",
    "billedAt": null
  },
  {
    "id": "ord_1105",
    "invoiceNumber": "INV-2026-1105",
    "shopId": "shop_47",
    "shopName": "IIM Road Provision",
    "shopAddress": "Medical College, Kozhikode",
    "shopPhone": "9846416108",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5263.0,
    "gstAmount": 947.34,
    "totalAmount": 6210.34,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_3",
        "productName": "Smart Indoor CCTV",
        "quantity": 50,
        "unitPrice": 50.0,
        "subtotal": 2500.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_6",
        "productName": "Mic Wireless Clip On",
        "quantity": 3,
        "unitPrice": 921.0,
        "subtotal": 2763.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-24T03:08:00",
    "billedAt": "2026-10-24T03:56:00"
  },
  {
    "id": "ord_1054",
    "invoiceNumber": "INV-2026-1054",
    "shopId": "shop_54",
    "shopName": "Gold Crest Provisions",
    "shopAddress": "Koduvally Market, Kozhikode",
    "shopPhone": "9846435145",
    "routeId": "route_9",
    "routeName": "Koduvally Gold Market Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5495.0,
    "gstAmount": 274.75,
    "totalAmount": 5769.75,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_hl_1",
        "productName": "Premium Cushion & Decor Set",
        "quantity": 21,
        "unitPrice": 85.0,
        "subtotal": 1785.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_2",
        "productName": "HD Smart Tv T4501",
        "quantity": 1,
        "unitPrice": 1950.0,
        "subtotal": 1950.0,
        "isShortage": false
      },
      {
        "productId": "prod_1",
        "productName": "Malabar Banana Chips (Special)",
        "quantity": 22,
        "unitPrice": 80.0,
        "subtotal": 1760.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T10:09:00",
    "billedAt": "2026-10-23T10:56:00"
  },
  {
    "id": "ord_1134",
    "invoiceNumber": "INV-2026-1134",
    "shopId": "shop_45",
    "shopName": "Chevayur Fresh Basket",
    "shopAddress": "Kunnamangalam, Kozhikode",
    "shopPhone": "9846304949",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "agentId": "user_agent_106",
    "agentName": "Nikhil Raj (Sales Agent)",
    "agentUsername": "agent6",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 4450.0,
    "gstAmount": 0.0,
    "totalAmount": 4450.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_4",
        "productName": "Roasted Cashew Nuts",
        "quantity": 15,
        "unitPrice": 150.0,
        "subtotal": 2250.0,
        "isShortage": true
      },
      {
        "productId": "prod_6",
        "productName": "Crispy Butter Rusk",
        "quantity": 44,
        "unitPrice": 50.0,
        "subtotal": 2200.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T09:54:00",
    "billedAt": "2026-10-23T10:19:00"
  },
  {
    "id": "ord_1085",
    "invoiceNumber": "INV-2026-1085",
    "shopId": "shop_10",
    "shopName": "Koyilandy General Store",
    "shopAddress": "Moodadi, Kozhikode",
    "shopPhone": "9846791683",
    "routeId": "route_2",
    "routeName": "Koyilandy Coastal Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5895.0,
    "gstAmount": 1061.1,
    "totalAmount": 6956.1,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_4",
        "productName": "Roasted Cashew Nuts",
        "quantity": 9,
        "unitPrice": 150.0,
        "subtotal": 1350.0,
        "isShortage": true
      },
      {
        "productId": "prod_elec_2",
        "productName": "HD Smart Tv T4501",
        "quantity": 1,
        "unitPrice": 1950.0,
        "subtotal": 1950.0,
        "isShortage": false
      },
      {
        "productId": "prod_hl_1",
        "productName": "Premium Cushion & Decor Set",
        "quantity": 15,
        "unitPrice": 85.0,
        "subtotal": 1275.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_1",
        "productName": "Philips Hair dryer 200",
        "quantity": 12,
        "unitPrice": 110.0,
        "subtotal": 1320.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T09:09:00",
    "billedAt": "2026-10-23T09:50:00"
  },
  {
    "id": "ord_1136",
    "invoiceNumber": "INV-2026-1136",
    "shopId": "shop_26",
    "shopName": "Payyoli Express Store",
    "shopAddress": "Iringal, Kozhikode",
    "shopPhone": "9846664795",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_106",
    "agentName": "Nikhil Raj (Sales Agent)",
    "agentUsername": "agent6",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 2365.0,
    "gstAmount": 118.25,
    "totalAmount": 2483.25,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_1",
        "productName": "Philips Hair dryer 200",
        "quantity": 20,
        "unitPrice": 110.0,
        "subtotal": 2200.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_5",
        "productName": "Study Lamp Flexible",
        "quantity": 15,
        "unitPrice": 11.0,
        "subtotal": 165.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T09:09:00",
    "billedAt": "2026-10-23T09:40:00"
  },
  {
    "id": "ord_1124",
    "invoiceNumber": "INV-2026-1124",
    "shopId": "shop_48",
    "shopName": "Cyberpark Daily Needs",
    "shopAddress": "Kunnamangalam, Kozhikode",
    "shopPhone": "9846769675",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 4480.0,
    "gstAmount": 224.0,
    "totalAmount": 4704.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_1",
        "productName": "Philips Hair dryer 200",
        "quantity": 23,
        "unitPrice": 110.0,
        "subtotal": 2530.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_2",
        "productName": "HD Smart Tv T4501",
        "quantity": 1,
        "unitPrice": 1950.0,
        "subtotal": 1950.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T08:54:00",
    "billedAt": "2026-10-23T09:18:00"
  },
  {
    "id": "ord_1084",
    "invoiceNumber": "INV-2026-1084",
    "shopId": "shop_32",
    "shopName": "Wayanad View Provision",
    "shopAddress": "Thamarassery, Kozhikode",
    "shopPhone": "9846696026",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 4085.0,
    "gstAmount": 0.0,
    "totalAmount": 4085.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_6",
        "productName": "Crispy Butter Rusk",
        "quantity": 29,
        "unitPrice": 50.0,
        "subtotal": 1450.0,
        "isShortage": false
      },
      {
        "productId": "prod_hl_1",
        "productName": "Premium Cushion & Decor Set",
        "quantity": 31,
        "unitPrice": 85.0,
        "subtotal": 2635.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T08:21:00",
    "billedAt": "2026-10-23T09:12:00"
  },
  {
    "id": "ord_1004",
    "invoiceNumber": "INV-2026-1004",
    "shopId": "shop_17",
    "shopName": "Highway Corner Mart",
    "shopAddress": "Ramanattukara, Kozhikode",
    "shopPhone": "9846922555",
    "routeId": "route_3",
    "routeName": "Feroke - Ramanattukara Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 1200.0,
    "gstAmount": 0.0,
    "totalAmount": 1200.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_1",
        "productName": "Malabar Banana Chips (Special)",
        "quantity": 15,
        "unitPrice": 80.0,
        "subtotal": 1200.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T07:23:00",
    "billedAt": "2026-10-23T08:15:00"
  },
  {
    "id": "ord_1052",
    "invoiceNumber": "INV-2026-1052",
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
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 1031.0,
    "gstAmount": 0.0,
    "totalAmount": 1031.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_5",
        "productName": "Study Lamp Flexible",
        "quantity": 21,
        "unitPrice": 11.0,
        "subtotal": 231.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_3",
        "productName": "Smart Indoor CCTV",
        "quantity": 16,
        "unitPrice": 50.0,
        "subtotal": 800.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T07:16:00",
    "billedAt": "2026-10-23T08:10:00"
  },
  {
    "id": "ord_1106",
    "invoiceNumber": "INV-2026-1106",
    "shopId": "shop_13",
    "shopName": "Feroke River Mart",
    "shopAddress": "Feroke Town, Kozhikode",
    "shopPhone": "9846476662",
    "routeId": "route_3",
    "routeName": "Feroke - Ramanattukara Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 4950.0,
    "gstAmount": 0.0,
    "totalAmount": 4950.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_elec_1",
        "productName": "Philips Hair dryer 200",
        "quantity": 15,
        "unitPrice": 110.0,
        "subtotal": 1650.0,
        "isShortage": false
      },
      {
        "productId": "prod_4",
        "productName": "Roasted Cashew Nuts",
        "quantity": 11,
        "unitPrice": 150.0,
        "subtotal": 1650.0,
        "isShortage": true
      },
      {
        "productId": "prod_6",
        "productName": "Crispy Butter Rusk",
        "quantity": 33,
        "unitPrice": 50.0,
        "subtotal": 1650.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T07:15:00",
    "billedAt": "2026-10-23T07:38:00"
  },
  {
    "id": "ord_1135",
    "invoiceNumber": "INV-2026-1135",
    "shopId": "shop_3",
    "shopName": "SM Hyper Supermarket",
    "shopAddress": "SM Street, Kozhikode",
    "shopPhone": "9846718896",
    "routeId": "route_1",
    "routeName": "Calicut City Route",
    "agentId": "user_agent_106",
    "agentName": "Nikhil Raj (Sales Agent)",
    "agentUsername": "agent6",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5280.0,
    "gstAmount": 950.4,
    "totalAmount": 6230.4,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_hl_1",
        "productName": "Premium Cushion & Decor Set",
        "quantity": 13,
        "unitPrice": 85.0,
        "subtotal": 1105.0,
        "isShortage": false
      },
      {
        "productId": "prod_2",
        "productName": "Kerala Spicy Mixture (Premium)",
        "quantity": 17,
        "unitPrice": 65.0,
        "subtotal": 1105.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_2",
        "productName": "HD Smart Tv T4501",
        "quantity": 1,
        "unitPrice": 1950.0,
        "subtotal": 1950.0,
        "isShortage": false
      },
      {
        "productId": "prod_1",
        "productName": "Malabar Banana Chips (Special)",
        "quantity": 14,
        "unitPrice": 80.0,
        "subtotal": 1120.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T07:01:00",
    "billedAt": "2026-10-23T07:18:00"
  },
  {
    "id": "ord_1107",
    "invoiceNumber": "INV-2026-1107",
    "shopId": "shop_54",
    "shopName": "Gold Crest Provisions",
    "shopAddress": "Koduvally Market, Kozhikode",
    "shopPhone": "9846435145",
    "routeId": "route_9",
    "routeName": "Koduvally Gold Market Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5040.0,
    "gstAmount": 907.2,
    "totalAmount": 5947.2,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_3",
        "productName": "Coconut Cookies Biscuit",
        "quantity": 42,
        "unitPrice": 120.0,
        "subtotal": 5040.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T04:43:00",
    "billedAt": "2026-10-23T05:35:00"
  },
  {
    "id": "ord_1053",
    "invoiceNumber": "INV-2026-1053",
    "shopId": "shop_57",
    "shopName": "Puthiyangadi Beach Mart",
    "shopAddress": "Puthiyangadi, Kozhikode",
    "shopPhone": "9846150549",
    "routeId": "route_10",
    "routeName": "Nadakkavu - Kannur Road Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 4965.0,
    "gstAmount": 893.7,
    "totalAmount": 5858.7,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_hl_2",
        "productName": "Living Room Storage Organizer",
        "quantity": 11,
        "unitPrice": 120.0,
        "subtotal": 1320.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_2",
        "productName": "HD Smart Tv T4501",
        "quantity": 1,
        "unitPrice": 1950.0,
        "subtotal": 1950.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_4",
        "productName": "Mini Blender Juicer",
        "quantity": 15,
        "unitPrice": 23.0,
        "subtotal": 345.0,
        "isShortage": false
      },
      {
        "productId": "prod_4",
        "productName": "Roasted Cashew Nuts",
        "quantity": 9,
        "unitPrice": 150.0,
        "subtotal": 1350.0,
        "isShortage": true
      }
    ],
    "createdAt": "2026-10-23T04:23:00",
    "billedAt": "2026-10-23T04:59:00"
  },
  {
    "id": "ord_1005",
    "invoiceNumber": "INV-2026-1005",
    "shopId": "shop_34",
    "shopName": "Adivaram Spices Hub",
    "shopAddress": "Koduvally, Kozhikode",
    "shopPhone": "9846444352",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 6230.0,
    "gstAmount": 1121.4,
    "totalAmount": 7351.4,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_elec_2",
        "productName": "HD Smart Tv T4501",
        "quantity": 1,
        "unitPrice": 1950.0,
        "subtotal": 1950.0,
        "isShortage": false
      },
      {
        "productId": "prod_3",
        "productName": "Coconut Cookies Biscuit",
        "quantity": 12,
        "unitPrice": 120.0,
        "subtotal": 1440.0,
        "isShortage": false
      },
      {
        "productId": "prod_hl_2",
        "productName": "Living Room Storage Organizer",
        "quantity": 12,
        "unitPrice": 120.0,
        "subtotal": 1440.0,
        "isShortage": false
      },
      {
        "productId": "prod_5",
        "productName": "Pineapple Halwa (Calicut Special)",
        "quantity": 10,
        "unitPrice": 140.0,
        "subtotal": 1400.0,
        "isShortage": true
      }
    ],
    "createdAt": "2026-10-23T03:53:00",
    "billedAt": "2026-10-23T04:21:00"
  },
  {
    "id": "ord_1122",
    "invoiceNumber": "INV-2026-1122",
    "shopId": "shop_35",
    "shopName": "Koduvally Valley Bakers",
    "shopAddress": "Thamarassery, Kozhikode",
    "shopPhone": "9846178699",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 4945.0,
    "gstAmount": 0.0,
    "totalAmount": 4945.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_1",
        "productName": "Malabar Banana Chips (Special)",
        "quantity": 31,
        "unitPrice": 80.0,
        "subtotal": 2480.0,
        "isShortage": false
      },
      {
        "productId": "prod_hl_1",
        "productName": "Premium Cushion & Decor Set",
        "quantity": 29,
        "unitPrice": 85.0,
        "subtotal": 2465.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T03:18:00",
    "billedAt": "2026-10-23T04:05:00"
  },
  {
    "id": "ord_1108",
    "invoiceNumber": "INV-2026-1108",
    "shopId": "shop_59",
    "shopName": "Kannur Road Wholesale",
    "shopAddress": "Vellayil, Kozhikode",
    "shopPhone": "9846494111",
    "routeId": "route_10",
    "routeName": "Nadakkavu - Kannur Road Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 2250.0,
    "gstAmount": 112.5,
    "totalAmount": 2362.5,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_7",
        "productName": "Smart Wireless Sensor Pack",
        "quantity": 30,
        "unitPrice": 75.0,
        "subtotal": 2250.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T02:48:00",
    "billedAt": "2026-10-23T03:29:00"
  },
  {
    "id": "ord_1086",
    "invoiceNumber": "INV-2026-1086",
    "shopId": "shop_42",
    "shopName": "Valley View Groceries",
    "shopAddress": "Balussery Town, Kozhikode",
    "shopPhone": "9846692286",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 3513.0,
    "gstAmount": 175.65,
    "totalAmount": 3688.65,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_3",
        "productName": "Coconut Cookies Biscuit",
        "quantity": 11,
        "unitPrice": 120.0,
        "subtotal": 1320.0,
        "isShortage": false
      },
      {
        "productId": "prod_4",
        "productName": "Roasted Cashew Nuts",
        "quantity": 9,
        "unitPrice": 150.0,
        "subtotal": 1350.0,
        "isShortage": true
      },
      {
        "productId": "prod_elec_5",
        "productName": "Study Lamp Flexible",
        "quantity": 16,
        "unitPrice": 11.0,
        "subtotal": 176.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_4",
        "productName": "Mini Blender Juicer",
        "quantity": 29,
        "unitPrice": 23.0,
        "subtotal": 667.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T02:18:00",
    "billedAt": "2026-10-23T02:36:00"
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
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 2200.0,
    "gstAmount": 110.0,
    "totalAmount": 2310.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_1",
        "productName": "Philips Hair dryer 200",
        "quantity": 20,
        "unitPrice": 110.0,
        "subtotal": 2200.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T02:16:00",
    "billedAt": "2026-10-23T02:53:00"
  },
  {
    "id": "ord_1123",
    "invoiceNumber": "INV-2026-1123",
    "shopId": "shop_30",
    "shopName": "Malabar Coast Retailers",
    "shopAddress": "Vadakara Commercial Center, Kozhikode",
    "shopPhone": "9846662325",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 4500.0,
    "gstAmount": 810.0,
    "totalAmount": 5310.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_4",
        "productName": "Roasted Cashew Nuts",
        "quantity": 17,
        "unitPrice": 150.0,
        "subtotal": 2550.0,
        "isShortage": true
      },
      {
        "productId": "prod_elec_2",
        "productName": "HD Smart Tv T4501",
        "quantity": 1,
        "unitPrice": 1950.0,
        "subtotal": 1950.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-23T01:43:00",
    "billedAt": "2026-10-23T02:05:00"
  },
  {
    "id": "ord_1098",
    "invoiceNumber": "INV-2026-1098",
    "shopId": "shop_30",
    "shopName": "Malabar Coast Retailers",
    "shopAddress": "Vadakara Commercial Center, Kozhikode",
    "shopPhone": "9846662325",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5875.0,
    "gstAmount": 293.75,
    "totalAmount": 6168.75,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_6",
        "productName": "Crispy Butter Rusk",
        "quantity": 26,
        "unitPrice": 50.0,
        "subtotal": 1300.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_2",
        "productName": "HD Smart Tv T4501",
        "quantity": 1,
        "unitPrice": 1950.0,
        "subtotal": 1950.0,
        "isShortage": false
      },
      {
        "productId": "prod_4",
        "productName": "Roasted Cashew Nuts",
        "quantity": 9,
        "unitPrice": 150.0,
        "subtotal": 1350.0,
        "isShortage": true
      },
      {
        "productId": "prod_hl_1",
        "productName": "Premium Cushion & Decor Set",
        "quantity": 15,
        "unitPrice": 85.0,
        "subtotal": 1275.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-22T09:00:00",
    "billedAt": "2026-10-22T09:41:00"
  },
  {
    "id": "ord_1048",
    "invoiceNumber": "INV-2026-1048",
    "shopId": "shop_58",
    "shopName": "Pavangad Super Store",
    "shopAddress": "Pavangad, Kozhikode",
    "shopPhone": "9846200553",
    "routeId": "route_10",
    "routeName": "Nadakkavu - Kannur Road Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 4068.0,
    "gstAmount": 203.4,
    "totalAmount": 4271.4,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_2",
        "productName": "HD Smart Tv T4501",
        "quantity": 1,
        "unitPrice": 1950.0,
        "subtotal": 1950.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_6",
        "productName": "Mic Wireless Clip On",
        "quantity": 2,
        "unitPrice": 921.0,
        "subtotal": 1842.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_4",
        "productName": "Mini Blender Juicer",
        "quantity": 12,
        "unitPrice": 23.0,
        "subtotal": 276.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-22T08:20:00",
    "billedAt": "2026-10-22T09:09:00"
  },
  {
    "id": "ord_1088",
    "invoiceNumber": "INV-2026-1088",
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
    "hasGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5235.0,
    "gstAmount": 628.2,
    "totalAmount": 5863.2,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_2",
        "productName": "Kerala Spicy Mixture (Premium)",
        "quantity": 40,
        "unitPrice": 65.0,
        "subtotal": 2600.0,
        "isShortage": false
      },
      {
        "productId": "prod_hl_1",
        "productName": "Premium Cushion & Decor Set",
        "quantity": 31,
        "unitPrice": 85.0,
        "subtotal": 2635.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-22T07:44:00",
    "billedAt": "2026-10-22T08:17:00"
  },
  {
    "id": "ord_1092",
    "invoiceNumber": "INV-2026-1092",
    "shopId": "shop_44",
    "shopName": "Medical College Corner Store",
    "shopAddress": "Medical College, Kozhikode",
    "shopPhone": "9846923285",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 1725.0,
    "gstAmount": 86.25,
    "totalAmount": 1811.25,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_7",
        "productName": "Smart Wireless Sensor Pack",
        "quantity": 23,
        "unitPrice": 75.0,
        "subtotal": 1725.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-22T07:12:00",
    "billedAt": "2026-10-22T08:07:00"
  },
  {
    "id": "ord_1022",
    "invoiceNumber": "INV-2026-1022",
    "shopId": "shop_15",
    "shopName": "Chaliyam Fresh Provisions",
    "shopAddress": "Pantheerankavu, Kozhikode",
    "shopPhone": "9846724817",
    "routeId": "route_3",
    "routeName": "Feroke - Ramanattukara Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 5752.0,
    "gstAmount": 0.0,
    "totalAmount": 5752.0,
    "hasShortageItems": true,
    "shortageItemsCount": 2,
    "items": [
      {
        "productId": "prod_4",
        "productName": "Roasted Cashew Nuts",
        "quantity": 13,
        "unitPrice": 150.0,
        "subtotal": 1950.0,
        "isShortage": true
      },
      {
        "productId": "prod_5",
        "productName": "Pineapple Halwa (Calicut Special)",
        "quantity": 14,
        "unitPrice": 140.0,
        "subtotal": 1960.0,
        "isShortage": true
      },
      {
        "productId": "prod_elec_6",
        "productName": "Mic Wireless Clip On",
        "quantity": 2,
        "unitPrice": 921.0,
        "subtotal": 1842.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-22T04:04:00",
    "billedAt": "2026-10-22T04:50:00"
  },
  {
    "id": "ord_1038",
    "invoiceNumber": "INV-2026-1038",
    "shopId": "shop_40",
    "shopName": "Evergreen Daily Market",
    "shopAddress": "Atholi, Kozhikode",
    "shopPhone": "9846140869",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5526.0,
    "gstAmount": 663.12,
    "totalAmount": 6189.12,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_6",
        "productName": "Mic Wireless Clip On",
        "quantity": 6,
        "unitPrice": 921.0,
        "subtotal": 5526.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-21T08:52:00",
    "billedAt": "2026-10-21T09:33:00"
  },
  {
    "id": "ord_1030",
    "invoiceNumber": "INV-2026-1030",
    "shopId": "shop_6",
    "shopName": "City Centre Mart",
    "shopAddress": "Mavoor Road, Kozhikode",
    "shopPhone": "9846876838",
    "routeId": "route_1",
    "routeName": "Calicut City Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 650.0,
    "gstAmount": 32.5,
    "totalAmount": 682.5,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_3",
        "productName": "Smart Indoor CCTV",
        "quantity": 13,
        "unitPrice": 50.0,
        "subtotal": 650.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-21T06:18:00",
    "billedAt": "2026-10-21T07:18:00"
  },
  {
    "id": "ord_1072",
    "invoiceNumber": "INV-2026-1072",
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
    "hasGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 1190.0,
    "gstAmount": 59.5,
    "totalAmount": 1249.5,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_hl_1",
        "productName": "Premium Cushion & Decor Set",
        "quantity": 14,
        "unitPrice": 85.0,
        "subtotal": 1190.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-21T04:25:00",
    "billedAt": "2026-10-21T04:51:00"
  },
  {
    "id": "ord_1137",
    "invoiceNumber": "INV-2026-1137",
    "shopId": "shop_39",
    "shopName": "Ulliyeri Central Store",
    "shopAddress": "Balussery Town, Kozhikode",
    "shopPhone": "9846813344",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "agentId": "user_agent_106",
    "agentName": "Nikhil Raj (Sales Agent)",
    "agentUsername": "agent6",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 3169.0,
    "gstAmount": 0.0,
    "totalAmount": 3169.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_4",
        "productName": "Mini Blender Juicer",
        "quantity": 13,
        "unitPrice": 23.0,
        "subtotal": 299.0,
        "isShortage": false
      },
      {
        "productId": "prod_3",
        "productName": "Coconut Cookies Biscuit",
        "quantity": 12,
        "unitPrice": 120.0,
        "subtotal": 1440.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_1",
        "productName": "Philips Hair dryer 200",
        "quantity": 13,
        "unitPrice": 110.0,
        "subtotal": 1430.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-21T03:49:00",
    "billedAt": "2026-10-21T04:23:00"
  },
  {
    "id": "ord_1113",
    "invoiceNumber": "INV-2026-1113",
    "shopId": "shop_29",
    "shopName": "Grand Bazaar Provisions",
    "shopAddress": "Iringal, Kozhikode",
    "shopPhone": "9846706156",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 176.0,
    "gstAmount": 31.68,
    "totalAmount": 207.68,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_5",
        "productName": "Study Lamp Flexible",
        "quantity": 16,
        "unitPrice": 11.0,
        "subtotal": 176.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-21T02:18:00",
    "billedAt": "2026-10-21T02:42:00"
  },
  {
    "id": "ord_1047",
    "invoiceNumber": "INV-2026-1047",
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
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 4840.0,
    "gstAmount": 871.2,
    "totalAmount": 5711.2,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_hl_1",
        "productName": "Premium Cushion & Decor Set",
        "quantity": 34,
        "unitPrice": 85.0,
        "subtotal": 2890.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_2",
        "productName": "HD Smart Tv T4501",
        "quantity": 1,
        "unitPrice": 1950.0,
        "subtotal": 1950.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-20T09:21:00",
    "billedAt": "2026-10-20T10:02:00"
  },
  {
    "id": "ord_1069",
    "invoiceNumber": "INV-2026-1069",
    "shopId": "shop_23",
    "shopName": "Meenchanda Daily Needs",
    "shopAddress": "Kallayi, Kozhikode",
    "shopPhone": "9846747392",
    "routeId": "route_4",
    "routeName": "Beypore Port Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 4112.0,
    "gstAmount": 740.16,
    "totalAmount": 4852.16,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_2",
        "productName": "Kerala Spicy Mixture (Premium)",
        "quantity": 20,
        "unitPrice": 65.0,
        "subtotal": 1300.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_1",
        "productName": "Philips Hair dryer 200",
        "quantity": 12,
        "unitPrice": 110.0,
        "subtotal": 1320.0,
        "isShortage": false
      },
      {
        "productId": "prod_1",
        "productName": "Malabar Banana Chips (Special)",
        "quantity": 17,
        "unitPrice": 80.0,
        "subtotal": 1360.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_5",
        "productName": "Study Lamp Flexible",
        "quantity": 12,
        "unitPrice": 11.0,
        "subtotal": 132.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-20T07:43:00",
    "billedAt": "2026-10-20T08:41:00"
  },
  {
    "id": "ord_1125",
    "invoiceNumber": "INV-2026-1125",
    "shopId": "shop_3",
    "shopName": "SM Hyper Supermarket",
    "shopAddress": "SM Street, Kozhikode",
    "shopPhone": "9846718896",
    "routeId": "route_1",
    "routeName": "Calicut City Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 1200.0,
    "gstAmount": 0.0,
    "totalAmount": 1200.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_6",
        "productName": "Crispy Butter Rusk",
        "quantity": 24,
        "unitPrice": 50.0,
        "subtotal": 1200.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-20T07:22:00",
    "billedAt": "2026-10-20T08:09:00"
  },
  {
    "id": "ord_1117",
    "invoiceNumber": "INV-2026-1117",
    "shopId": "shop_19",
    "shopName": "Beypore Port Provisions",
    "shopAddress": "Kallayi, Kozhikode",
    "shopPhone": "9846327681",
    "routeId": "route_4",
    "routeName": "Beypore Port Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 4910.0,
    "gstAmount": 883.8,
    "totalAmount": 5793.8,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_3",
        "productName": "Smart Indoor CCTV",
        "quantity": 25,
        "unitPrice": 50.0,
        "subtotal": 1250.0,
        "isShortage": false
      },
      {
        "productId": "prod_6",
        "productName": "Crispy Butter Rusk",
        "quantity": 25,
        "unitPrice": 50.0,
        "subtotal": 1250.0,
        "isShortage": false
      },
      {
        "productId": "prod_hl_2",
        "productName": "Living Room Storage Organizer",
        "quantity": 10,
        "unitPrice": 120.0,
        "subtotal": 1200.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_1",
        "productName": "Philips Hair dryer 200",
        "quantity": 11,
        "unitPrice": 110.0,
        "subtotal": 1210.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-20T05:19:00",
    "billedAt": "2026-10-20T05:34:00"
  },
  {
    "id": "ord_1093",
    "invoiceNumber": "INV-2026-1093",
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
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 550.0,
    "gstAmount": 0.0,
    "totalAmount": 550.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_6",
        "productName": "Crispy Butter Rusk",
        "quantity": 11,
        "unitPrice": 50.0,
        "subtotal": 550.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-19T10:02:00",
    "billedAt": "2026-10-19T10:30:00"
  },
  {
    "id": "ord_1112",
    "invoiceNumber": "INV-2026-1112",
    "shopId": "shop_53",
    "shopName": "Prestige Food Point",
    "shopAddress": "Kakkodi, Kozhikode",
    "shopPhone": "9846876125",
    "routeId": "route_9",
    "routeName": "Koduvally Gold Market Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 529.0,
    "gstAmount": 0.0,
    "totalAmount": 529.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_4",
        "productName": "Mini Blender Juicer",
        "quantity": 23,
        "unitPrice": 23.0,
        "subtotal": 529.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-19T08:44:00",
    "billedAt": "2026-10-19T09:11:00"
  },
  {
    "id": "ord_1116",
    "invoiceNumber": "INV-2026-1116",
    "shopId": "shop_22",
    "shopName": "Arakkinar Super Store",
    "shopAddress": "Beypore Harbour, Kozhikode",
    "shopPhone": "9846654497",
    "routeId": "route_4",
    "routeName": "Beypore Port Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5080.0,
    "gstAmount": 609.6,
    "totalAmount": 5689.6,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_4",
        "productName": "Roasted Cashew Nuts",
        "quantity": 17,
        "unitPrice": 150.0,
        "subtotal": 2550.0,
        "isShortage": true
      },
      {
        "productId": "prod_elec_1",
        "productName": "Philips Hair dryer 200",
        "quantity": 23,
        "unitPrice": 110.0,
        "subtotal": 2530.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-19T06:01:00",
    "billedAt": "2026-10-19T06:28:00"
  },
  {
    "id": "ord_1068",
    "invoiceNumber": "INV-2026-1068",
    "shopId": "shop_28",
    "shopName": "Kottakkal Agencies Vadakara",
    "shopAddress": "Payyoli, Kozhikode",
    "shopPhone": "9846266752",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 4921.0,
    "gstAmount": 590.52,
    "totalAmount": 5511.52,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_6",
        "productName": "Mic Wireless Clip On",
        "quantity": 1,
        "unitPrice": 921.0,
        "subtotal": 921.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_3",
        "productName": "Smart Indoor CCTV",
        "quantity": 27,
        "unitPrice": 50.0,
        "subtotal": 1350.0,
        "isShortage": false
      },
      {
        "productId": "prod_6",
        "productName": "Crispy Butter Rusk",
        "quantity": 27,
        "unitPrice": 50.0,
        "subtotal": 1350.0,
        "isShortage": false
      },
      {
        "productId": "prod_2",
        "productName": "Kerala Spicy Mixture (Premium)",
        "quantity": 20,
        "unitPrice": 65.0,
        "subtotal": 1300.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-18T07:01:00",
    "billedAt": "2026-10-18T07:38:00"
  },
  {
    "id": "ord_1100",
    "invoiceNumber": "INV-2026-1100",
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
    "hasGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5471.0,
    "gstAmount": 656.52,
    "totalAmount": 6127.52,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_6",
        "productName": "Mic Wireless Clip On",
        "quantity": 1,
        "unitPrice": 921.0,
        "subtotal": 921.0,
        "isShortage": false
      },
      {
        "productId": "prod_1",
        "productName": "Malabar Banana Chips (Special)",
        "quantity": 16,
        "unitPrice": 80.0,
        "subtotal": 1280.0,
        "isShortage": false
      },
      {
        "productId": "prod_hl_2",
        "productName": "Living Room Storage Organizer",
        "quantity": 11,
        "unitPrice": 120.0,
        "subtotal": 1320.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_2",
        "productName": "HD Smart Tv T4501",
        "quantity": 1,
        "unitPrice": 1950.0,
        "subtotal": 1950.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-18T05:18:00",
    "billedAt": "2026-10-18T05:38:00"
  },
  {
    "id": "ord_1130",
    "invoiceNumber": "INV-2026-1130",
    "shopId": "shop_15",
    "shopName": "Chaliyam Fresh Provisions",
    "shopAddress": "Pantheerankavu, Kozhikode",
    "shopPhone": "9846724817",
    "routeId": "route_3",
    "routeName": "Feroke - Ramanattukara Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 3253.0,
    "gstAmount": 162.65,
    "totalAmount": 3415.65,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_1",
        "productName": "Malabar Banana Chips (Special)",
        "quantity": 16,
        "unitPrice": 80.0,
        "subtotal": 1280.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_5",
        "productName": "Study Lamp Flexible",
        "quantity": 18,
        "unitPrice": 11.0,
        "subtotal": 198.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_4",
        "productName": "Mini Blender Juicer",
        "quantity": 25,
        "unitPrice": 23.0,
        "subtotal": 575.0,
        "isShortage": false
      },
      {
        "productId": "prod_hl_2",
        "productName": "Living Room Storage Organizer",
        "quantity": 10,
        "unitPrice": 120.0,
        "subtotal": 1200.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-17T05:00:00",
    "billedAt": "2026-10-17T05:44:00"
  },
  {
    "id": "ord_1114",
    "invoiceNumber": "INV-2026-1114",
    "shopId": "shop_48",
    "shopName": "Cyberpark Daily Needs",
    "shopAddress": "Kunnamangalam, Kozhikode",
    "shopPhone": "9846769675",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 4940.0,
    "gstAmount": 247.0,
    "totalAmount": 5187.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_hl_2",
        "productName": "Living Room Storage Organizer",
        "quantity": 10,
        "unitPrice": 120.0,
        "subtotal": 1200.0,
        "isShortage": false
      },
      {
        "productId": "prod_1",
        "productName": "Malabar Banana Chips (Special)",
        "quantity": 16,
        "unitPrice": 80.0,
        "subtotal": 1280.0,
        "isShortage": false
      },
      {
        "productId": "prod_6",
        "productName": "Crispy Butter Rusk",
        "quantity": 25,
        "unitPrice": 50.0,
        "subtotal": 1250.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_1",
        "productName": "Philips Hair dryer 200",
        "quantity": 11,
        "unitPrice": 110.0,
        "subtotal": 1210.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-17T00:45:00",
    "billedAt": "2026-10-17T01:30:00"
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
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 4990.0,
    "gstAmount": 898.2,
    "totalAmount": 5888.2,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_3",
        "productName": "Coconut Cookies Biscuit",
        "quantity": 21,
        "unitPrice": 120.0,
        "subtotal": 2520.0,
        "isShortage": false
      },
      {
        "productId": "prod_2",
        "productName": "Kerala Spicy Mixture (Premium)",
        "quantity": 38,
        "unitPrice": 65.0,
        "subtotal": 2470.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-16T09:20:00",
    "billedAt": "2026-10-16T09:50:00"
  },
  {
    "id": "ord_1024",
    "invoiceNumber": "INV-2026-1024",
    "shopId": "shop_59",
    "shopName": "Kannur Road Wholesale",
    "shopAddress": "Vellayil, Kozhikode",
    "shopPhone": "9846494111",
    "routeId": "route_10",
    "routeName": "Nadakkavu - Kannur Road Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5805.0,
    "gstAmount": 290.25,
    "totalAmount": 6095.25,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_hl_2",
        "productName": "Living Room Storage Organizer",
        "quantity": 24,
        "unitPrice": 120.0,
        "subtotal": 2880.0,
        "isShortage": false
      },
      {
        "productId": "prod_2",
        "productName": "Kerala Spicy Mixture (Premium)",
        "quantity": 45,
        "unitPrice": 65.0,
        "subtotal": 2925.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-16T09:03:00",
    "billedAt": "2026-10-16T10:03:00"
  },
  {
    "id": "ord_1074",
    "invoiceNumber": "INV-2026-1074",
    "shopId": "shop_34",
    "shopName": "Adivaram Spices Hub",
    "shopAddress": "Koduvally, Kozhikode",
    "shopPhone": "9846444352",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 4135.0,
    "gstAmount": 496.2,
    "totalAmount": 4631.2,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_7",
        "productName": "Smart Wireless Sensor Pack",
        "quantity": 24,
        "unitPrice": 75.0,
        "subtotal": 1800.0,
        "isShortage": false
      },
      {
        "productId": "prod_1",
        "productName": "Malabar Banana Chips (Special)",
        "quantity": 22,
        "unitPrice": 80.0,
        "subtotal": 1760.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_4",
        "productName": "Mini Blender Juicer",
        "quantity": 25,
        "unitPrice": 23.0,
        "subtotal": 575.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-16T08:47:00",
    "billedAt": "2026-10-16T09:12:00"
  },
  {
    "id": "ord_1080",
    "invoiceNumber": "INV-2026-1080",
    "shopId": "shop_14",
    "shopName": "Ramanattukara Junction Store",
    "shopAddress": "Ramanattukara, Kozhikode",
    "shopPhone": "9846270928",
    "routeId": "route_3",
    "routeName": "Feroke - Ramanattukara Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 2025.0,
    "gstAmount": 243.0,
    "totalAmount": 2268.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_7",
        "productName": "Smart Wireless Sensor Pack",
        "quantity": 27,
        "unitPrice": 75.0,
        "subtotal": 2025.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-16T05:03:00",
    "billedAt": "2026-10-16T05:24:00"
  },
  {
    "id": "ord_1059",
    "invoiceNumber": "INV-2026-1059",
    "shopId": "shop_48",
    "shopName": "Cyberpark Daily Needs",
    "shopAddress": "Kunnamangalam, Kozhikode",
    "shopPhone": "9846769675",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 2948.0,
    "gstAmount": 530.64,
    "totalAmount": 3478.64,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_5",
        "productName": "Study Lamp Flexible",
        "quantity": 28,
        "unitPrice": 11.0,
        "subtotal": 308.0,
        "isShortage": false
      },
      {
        "productId": "prod_1",
        "productName": "Malabar Banana Chips (Special)",
        "quantity": 33,
        "unitPrice": 80.0,
        "subtotal": 2640.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-16T01:09:00",
    "billedAt": "2026-10-16T01:49:00"
  },
  {
    "id": "ord_1094",
    "invoiceNumber": "INV-2026-1094",
    "shopId": "shop_51",
    "shopName": "Kakkodi Junction Market",
    "shopAddress": "Koduvally Market, Kozhikode",
    "shopPhone": "9846949482",
    "routeId": "route_9",
    "routeName": "Koduvally Gold Market Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5240.0,
    "gstAmount": 628.8,
    "totalAmount": 5868.8,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_1",
        "productName": "Philips Hair dryer 200",
        "quantity": 24,
        "unitPrice": 110.0,
        "subtotal": 2640.0,
        "isShortage": false
      },
      {
        "productId": "prod_2",
        "productName": "Kerala Spicy Mixture (Premium)",
        "quantity": 40,
        "unitPrice": 65.0,
        "subtotal": 2600.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-15T07:57:00",
    "billedAt": "2026-10-15T08:20:00"
  },
  {
    "id": "ord_1026",
    "invoiceNumber": "INV-2026-1026",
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
    "hasGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5720.0,
    "gstAmount": 686.4,
    "totalAmount": 6406.4,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_5",
        "productName": "Pineapple Halwa (Calicut Special)",
        "quantity": 10,
        "unitPrice": 140.0,
        "subtotal": 1400.0,
        "isShortage": true
      },
      {
        "productId": "prod_elec_3",
        "productName": "Smart Indoor CCTV",
        "quantity": 29,
        "unitPrice": 50.0,
        "subtotal": 1450.0,
        "isShortage": false
      },
      {
        "productId": "prod_3",
        "productName": "Coconut Cookies Biscuit",
        "quantity": 12,
        "unitPrice": 120.0,
        "subtotal": 1440.0,
        "isShortage": false
      },
      {
        "productId": "prod_2",
        "productName": "Kerala Spicy Mixture (Premium)",
        "quantity": 22,
        "unitPrice": 65.0,
        "subtotal": 1430.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-15T04:06:00",
    "billedAt": "2026-10-15T04:35:00"
  },
  {
    "id": "ord_1070",
    "invoiceNumber": "INV-2026-1070",
    "shopId": "shop_19",
    "shopName": "Beypore Port Provisions",
    "shopAddress": "Kallayi, Kozhikode",
    "shopPhone": "9846327681",
    "routeId": "route_4",
    "routeName": "Beypore Port Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 2000.0,
    "gstAmount": 0.0,
    "totalAmount": 2000.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_1",
        "productName": "Malabar Banana Chips (Special)",
        "quantity": 25,
        "unitPrice": 80.0,
        "subtotal": 2000.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-14T08:07:00",
    "billedAt": "2026-10-14T08:36:00"
  },
  {
    "id": "ord_1128",
    "invoiceNumber": "INV-2026-1128",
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
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 5192.0,
    "gstAmount": 0.0,
    "totalAmount": 5192.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_7",
        "productName": "Smart Wireless Sensor Pack",
        "quantity": 22,
        "unitPrice": 75.0,
        "subtotal": 1650.0,
        "isShortage": false
      },
      {
        "productId": "prod_hl_1",
        "productName": "Premium Cushion & Decor Set",
        "quantity": 20,
        "unitPrice": 85.0,
        "subtotal": 1700.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_6",
        "productName": "Mic Wireless Clip On",
        "quantity": 2,
        "unitPrice": 921.0,
        "subtotal": 1842.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-14T04:03:00",
    "billedAt": "2026-10-14T04:20:00"
  },
  {
    "id": "ord_1109",
    "invoiceNumber": "INV-2026-1109",
    "shopId": "shop_33",
    "shopName": "Hilltop Fresh Mart",
    "shopAddress": "Adivaram, Kozhikode",
    "shopPhone": "9846697609",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 5050.0,
    "gstAmount": 0.0,
    "totalAmount": 5050.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_1",
        "productName": "Philips Hair dryer 200",
        "quantity": 23,
        "unitPrice": 110.0,
        "subtotal": 2530.0,
        "isShortage": false
      },
      {
        "productId": "prod_hl_2",
        "productName": "Living Room Storage Organizer",
        "quantity": 21,
        "unitPrice": 120.0,
        "subtotal": 2520.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-13T07:17:00",
    "billedAt": "2026-10-13T07:44:00"
  },
  {
    "id": "ord_1087",
    "invoiceNumber": "INV-2026-1087",
    "shopId": "shop_37",
    "shopName": "Balussery Town Supermarket",
    "shopAddress": "Atholi, Kozhikode",
    "shopPhone": "9846345775",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 5423.0,
    "gstAmount": 0.0,
    "totalAmount": 5423.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_5",
        "productName": "Pineapple Halwa (Calicut Special)",
        "quantity": 19,
        "unitPrice": 140.0,
        "subtotal": 2660.0,
        "isShortage": true
      },
      {
        "productId": "prod_elec_6",
        "productName": "Mic Wireless Clip On",
        "quantity": 3,
        "unitPrice": 921.0,
        "subtotal": 2763.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-13T00:54:00",
    "billedAt": "2026-10-13T01:41:00"
  },
  {
    "id": "ord_1042",
    "invoiceNumber": "INV-2026-1042",
    "shopId": "shop_12",
    "shopName": "Marina Fresh Mart",
    "shopAddress": "Kappad, Kozhikode",
    "shopPhone": "9846385945",
    "routeId": "route_2",
    "routeName": "Koyilandy Coastal Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5855.0,
    "gstAmount": 292.75,
    "totalAmount": 6147.75,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_hl_1",
        "productName": "Premium Cushion & Decor Set",
        "quantity": 23,
        "unitPrice": 85.0,
        "subtotal": 1955.0,
        "isShortage": false
      },
      {
        "productId": "prod_4",
        "productName": "Roasted Cashew Nuts",
        "quantity": 13,
        "unitPrice": 150.0,
        "subtotal": 1950.0,
        "isShortage": true
      },
      {
        "productId": "prod_elec_3",
        "productName": "Smart Indoor CCTV",
        "quantity": 39,
        "unitPrice": 50.0,
        "subtotal": 1950.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-12T09:42:00",
    "billedAt": "2026-10-12T10:10:00"
  },
  {
    "id": "ord_1014",
    "invoiceNumber": "INV-2026-1014",
    "shopId": "shop_34",
    "shopName": "Adivaram Spices Hub",
    "shopAddress": "Koduvally, Kozhikode",
    "shopPhone": "9846444352",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5860.0,
    "gstAmount": 703.2,
    "totalAmount": 6563.2,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_hl_1",
        "productName": "Premium Cushion & Decor Set",
        "quantity": 34,
        "unitPrice": 85.0,
        "subtotal": 2890.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_1",
        "productName": "Philips Hair dryer 200",
        "quantity": 27,
        "unitPrice": 110.0,
        "subtotal": 2970.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-12T06:17:00",
    "billedAt": "2026-10-12T06:49:00"
  },
  {
    "id": "ord_1029",
    "invoiceNumber": "INV-2026-1029",
    "shopId": "shop_4",
    "shopName": "Metro Bakers & Cafe",
    "shopAddress": "Mananchira, Kozhikode",
    "shopPhone": "9846180114",
    "routeId": "route_1",
    "routeName": "Calicut City Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 4570.0,
    "gstAmount": 822.6,
    "totalAmount": 5392.6,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_1",
        "productName": "Malabar Banana Chips (Special)",
        "quantity": 24,
        "unitPrice": 80.0,
        "subtotal": 1920.0,
        "isShortage": false
      },
      {
        "productId": "prod_5",
        "productName": "Pineapple Halwa (Calicut Special)",
        "quantity": 14,
        "unitPrice": 140.0,
        "subtotal": 1960.0,
        "isShortage": true
      },
      {
        "productId": "prod_elec_4",
        "productName": "Mini Blender Juicer",
        "quantity": 30,
        "unitPrice": 23.0,
        "subtotal": 690.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-12T04:41:00",
    "billedAt": "2026-10-12T05:22:00"
  },
  {
    "id": "ord_1127",
    "invoiceNumber": "INV-2026-1127",
    "shopId": "shop_11",
    "shopName": "Highway Provision Hub",
    "shopAddress": "Elathur, Kozhikode",
    "shopPhone": "9846410216",
    "routeId": "route_2",
    "routeName": "Koyilandy Coastal Route",
    "agentId": "user_agent_105",
    "agentName": "Manoj V (Sales Agent)",
    "agentUsername": "agent5",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5040.0,
    "gstAmount": 907.2,
    "totalAmount": 5947.2,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_hl_2",
        "productName": "Living Room Storage Organizer",
        "quantity": 42,
        "unitPrice": 120.0,
        "subtotal": 5040.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-12T04:20:00",
    "billedAt": "2026-10-12T04:44:00"
  },
  {
    "id": "ord_1045",
    "invoiceNumber": "INV-2026-1045",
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
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 1360.0,
    "gstAmount": 244.8,
    "totalAmount": 1604.8,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_1",
        "productName": "Malabar Banana Chips (Special)",
        "quantity": 17,
        "unitPrice": 80.0,
        "subtotal": 1360.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-12T03:55:00",
    "billedAt": "2026-10-12T04:33:00"
  },
  {
    "id": "ord_1011",
    "invoiceNumber": "INV-2026-1011",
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
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 4821.0,
    "gstAmount": 867.78,
    "totalAmount": 5688.78,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_6",
        "productName": "Crispy Butter Rusk",
        "quantity": 29,
        "unitPrice": 50.0,
        "subtotal": 1450.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_7",
        "productName": "Smart Wireless Sensor Pack",
        "quantity": 19,
        "unitPrice": 75.0,
        "subtotal": 1425.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_4",
        "productName": "Mini Blender Juicer",
        "quantity": 22,
        "unitPrice": 23.0,
        "subtotal": 506.0,
        "isShortage": false
      },
      {
        "productId": "prod_1",
        "productName": "Malabar Banana Chips (Special)",
        "quantity": 18,
        "unitPrice": 80.0,
        "subtotal": 1440.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-12T03:15:00",
    "billedAt": "2026-10-12T04:01:00"
  },
  {
    "id": "ord_1063",
    "invoiceNumber": "INV-2026-1063",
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
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 4001.0,
    "gstAmount": 720.18,
    "totalAmount": 4721.18,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_6",
        "productName": "Mic Wireless Clip On",
        "quantity": 2,
        "unitPrice": 921.0,
        "subtotal": 1842.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_2",
        "productName": "HD Smart Tv T4501",
        "quantity": 1,
        "unitPrice": 1950.0,
        "subtotal": 1950.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_5",
        "productName": "Study Lamp Flexible",
        "quantity": 19,
        "unitPrice": 11.0,
        "subtotal": 209.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-12T02:48:00",
    "billedAt": "2026-10-12T03:46:00"
  },
  {
    "id": "ord_1012",
    "invoiceNumber": "INV-2026-1012",
    "shopId": "shop_11",
    "shopName": "Highway Provision Hub",
    "shopAddress": "Elathur, Kozhikode",
    "shopPhone": "9846410216",
    "routeId": "route_2",
    "routeName": "Koyilandy Coastal Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 3681.0,
    "gstAmount": 184.05,
    "totalAmount": 3865.05,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_4",
        "productName": "Mini Blender Juicer",
        "quantity": 30,
        "unitPrice": 23.0,
        "subtotal": 690.0,
        "isShortage": false
      },
      {
        "productId": "prod_3",
        "productName": "Coconut Cookies Biscuit",
        "quantity": 12,
        "unitPrice": 120.0,
        "subtotal": 1440.0,
        "isShortage": false
      },
      {
        "productId": "prod_2",
        "productName": "Kerala Spicy Mixture (Premium)",
        "quantity": 22,
        "unitPrice": 65.0,
        "subtotal": 1430.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_5",
        "productName": "Study Lamp Flexible",
        "quantity": 11,
        "unitPrice": 11.0,
        "subtotal": 121.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-12T01:00:00",
    "billedAt": "2026-10-12T01:38:00"
  },
  {
    "id": "ord_1040",
    "invoiceNumber": "INV-2026-1040",
    "shopId": "shop_60",
    "shopName": "North Malabar Traders",
    "shopAddress": "Nadakkavu, Kozhikode",
    "shopPhone": "9846314287",
    "routeId": "route_10",
    "routeName": "Nadakkavu - Kannur Road Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 5688.0,
    "gstAmount": 0.0,
    "totalAmount": 5688.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_2",
        "productName": "Kerala Spicy Mixture (Premium)",
        "quantity": 45,
        "unitPrice": 65.0,
        "subtotal": 2925.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_6",
        "productName": "Mic Wireless Clip On",
        "quantity": 3,
        "unitPrice": 921.0,
        "subtotal": 2763.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-11T07:18:00",
    "billedAt": "2026-10-11T08:01:00"
  },
  {
    "id": "ord_1101",
    "invoiceNumber": "INV-2026-1101",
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
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 820.0,
    "gstAmount": 147.6,
    "totalAmount": 967.6,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_5",
        "productName": "Study Lamp Flexible",
        "quantity": 16,
        "unitPrice": 11.0,
        "subtotal": 176.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_4",
        "productName": "Mini Blender Juicer",
        "quantity": 28,
        "unitPrice": 23.0,
        "subtotal": 644.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-11T06:24:00",
    "billedAt": "2026-10-11T07:24:00"
  },
  {
    "id": "ord_1031",
    "invoiceNumber": "INV-2026-1031",
    "shopId": "shop_42",
    "shopName": "Valley View Groceries",
    "shopAddress": "Balussery Town, Kozhikode",
    "shopPhone": "9846692286",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 437.0,
    "gstAmount": 0.0,
    "totalAmount": 437.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_4",
        "productName": "Mini Blender Juicer",
        "quantity": 19,
        "unitPrice": 23.0,
        "subtotal": 437.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-11T04:17:00",
    "billedAt": "2026-10-11T05:01:00"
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
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 3379.0,
    "gstAmount": 608.22,
    "totalAmount": 3987.22,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_elec_4",
        "productName": "Mini Blender Juicer",
        "quantity": 23,
        "unitPrice": 23.0,
        "subtotal": 529.0,
        "isShortage": false
      },
      {
        "productId": "prod_4",
        "productName": "Roasted Cashew Nuts",
        "quantity": 19,
        "unitPrice": 150.0,
        "subtotal": 2850.0,
        "isShortage": true
      }
    ],
    "createdAt": "2026-10-11T02:50:00",
    "billedAt": "2026-10-11T03:11:00"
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
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 5300.0,
    "gstAmount": 0.0,
    "totalAmount": 5300.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_5",
        "productName": "Pineapple Halwa (Calicut Special)",
        "quantity": 19,
        "unitPrice": 140.0,
        "subtotal": 2660.0,
        "isShortage": true
      },
      {
        "productId": "prod_3",
        "productName": "Coconut Cookies Biscuit",
        "quantity": 22,
        "unitPrice": 120.0,
        "subtotal": 2640.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-11T02:16:00",
    "billedAt": "2026-10-11T03:07:00"
  },
  {
    "id": "ord_1067",
    "invoiceNumber": "INV-2026-1067",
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
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 2550.0,
    "gstAmount": 0.0,
    "totalAmount": 2550.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_hl_1",
        "productName": "Premium Cushion & Decor Set",
        "quantity": 30,
        "unitPrice": 85.0,
        "subtotal": 2550.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-10T07:08:00",
    "billedAt": "2026-10-10T07:36:00"
  },
  {
    "id": "ord_1079",
    "invoiceNumber": "INV-2026-1079",
    "shopId": "shop_40",
    "shopName": "Evergreen Daily Market",
    "shopAddress": "Atholi, Kozhikode",
    "shopPhone": "9846140869",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 5403.0,
    "gstAmount": 0.0,
    "totalAmount": 5403.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_6",
        "productName": "Mic Wireless Clip On",
        "quantity": 3,
        "unitPrice": 921.0,
        "subtotal": 2763.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_1",
        "productName": "Philips Hair dryer 200",
        "quantity": 24,
        "unitPrice": 110.0,
        "subtotal": 2640.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-10T05:04:00",
    "billedAt": "2026-10-10T05:40:00"
  },
  {
    "id": "ord_1076",
    "invoiceNumber": "INV-2026-1076",
    "shopId": "shop_26",
    "shopName": "Payyoli Express Store",
    "shopAddress": "Iringal, Kozhikode",
    "shopPhone": "9846664795",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 3932.0,
    "gstAmount": 0.0,
    "totalAmount": 3932.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_6",
        "productName": "Mic Wireless Clip On",
        "quantity": 2,
        "unitPrice": 921.0,
        "subtotal": 1842.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_5",
        "productName": "Study Lamp Flexible",
        "quantity": 30,
        "unitPrice": 11.0,
        "subtotal": 330.0,
        "isShortage": false
      },
      {
        "productId": "prod_1",
        "productName": "Malabar Banana Chips (Special)",
        "quantity": 22,
        "unitPrice": 80.0,
        "subtotal": 1760.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-10T03:25:00",
    "billedAt": "2026-10-10T04:07:00"
  },
  {
    "id": "ord_1021",
    "invoiceNumber": "INV-2026-1021",
    "shopId": "shop_34",
    "shopName": "Adivaram Spices Hub",
    "shopAddress": "Koduvally, Kozhikode",
    "shopPhone": "9846444352",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5790.0,
    "gstAmount": 1042.2,
    "totalAmount": 6832.2,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_3",
        "productName": "Coconut Cookies Biscuit",
        "quantity": 16,
        "unitPrice": 120.0,
        "subtotal": 1920.0,
        "isShortage": false
      },
      {
        "productId": "prod_4",
        "productName": "Roasted Cashew Nuts",
        "quantity": 13,
        "unitPrice": 150.0,
        "subtotal": 1950.0,
        "isShortage": true
      },
      {
        "productId": "prod_hl_2",
        "productName": "Living Room Storage Organizer",
        "quantity": 16,
        "unitPrice": 120.0,
        "subtotal": 1920.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-09T09:09:00",
    "billedAt": "2026-10-09T10:09:00"
  },
  {
    "id": "ord_1075",
    "invoiceNumber": "INV-2026-1075",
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
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 4453.0,
    "gstAmount": 801.54,
    "totalAmount": 5254.54,
    "hasShortageItems": true,
    "shortageItemsCount": 2,
    "items": [
      {
        "productId": "prod_elec_4",
        "productName": "Mini Blender Juicer",
        "quantity": 21,
        "unitPrice": 23.0,
        "subtotal": 483.0,
        "isShortage": false
      },
      {
        "productId": "prod_1",
        "productName": "Malabar Banana Chips (Special)",
        "quantity": 17,
        "unitPrice": 80.0,
        "subtotal": 1360.0,
        "isShortage": false
      },
      {
        "productId": "prod_5",
        "productName": "Pineapple Halwa (Calicut Special)",
        "quantity": 9,
        "unitPrice": 140.0,
        "subtotal": 1260.0,
        "isShortage": true
      },
      {
        "productId": "prod_4",
        "productName": "Roasted Cashew Nuts",
        "quantity": 9,
        "unitPrice": 150.0,
        "subtotal": 1350.0,
        "isShortage": true
      }
    ],
    "createdAt": "2026-10-09T05:59:00",
    "billedAt": "2026-10-09T06:58:00"
  },
  {
    "id": "ord_1099",
    "invoiceNumber": "INV-2026-1099",
    "shopId": "shop_42",
    "shopName": "Valley View Groceries",
    "shopAddress": "Balussery Town, Kozhikode",
    "shopPhone": "9846692286",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 886.0,
    "gstAmount": 0.0,
    "totalAmount": 886.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_4",
        "productName": "Mini Blender Juicer",
        "quantity": 28,
        "unitPrice": 23.0,
        "subtotal": 644.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_5",
        "productName": "Study Lamp Flexible",
        "quantity": 22,
        "unitPrice": 11.0,
        "subtotal": 242.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-09T05:12:00",
    "billedAt": "2026-10-09T06:05:00"
  },
  {
    "id": "ord_1041",
    "invoiceNumber": "INV-2026-1041",
    "shopId": "shop_28",
    "shopName": "Kottakkal Agencies Vadakara",
    "shopAddress": "Payyoli, Kozhikode",
    "shopPhone": "9846266752",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5790.0,
    "gstAmount": 1042.2,
    "totalAmount": 6832.2,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_7",
        "productName": "Smart Wireless Sensor Pack",
        "quantity": 26,
        "unitPrice": 75.0,
        "subtotal": 1950.0,
        "isShortage": false
      },
      {
        "productId": "prod_1",
        "productName": "Malabar Banana Chips (Special)",
        "quantity": 24,
        "unitPrice": 80.0,
        "subtotal": 1920.0,
        "isShortage": false
      },
      {
        "productId": "prod_3",
        "productName": "Coconut Cookies Biscuit",
        "quantity": 16,
        "unitPrice": 120.0,
        "subtotal": 1920.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-09T05:10:00",
    "billedAt": "2026-10-09T05:38:00"
  },
  {
    "id": "ord_1046",
    "invoiceNumber": "INV-2026-1046",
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
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 5820.0,
    "gstAmount": 0.0,
    "totalAmount": 5820.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_3",
        "productName": "Coconut Cookies Biscuit",
        "quantity": 16,
        "unitPrice": 120.0,
        "subtotal": 1920.0,
        "isShortage": false
      },
      {
        "productId": "prod_6",
        "productName": "Crispy Butter Rusk",
        "quantity": 39,
        "unitPrice": 50.0,
        "subtotal": 1950.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_7",
        "productName": "Smart Wireless Sensor Pack",
        "quantity": 26,
        "unitPrice": 75.0,
        "subtotal": 1950.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-09T03:00:00",
    "billedAt": "2026-10-09T03:31:00"
  },
  {
    "id": "ord_1025",
    "invoiceNumber": "INV-2026-1025",
    "shopId": "shop_42",
    "shopName": "Valley View Groceries",
    "shopAddress": "Balussery Town, Kozhikode",
    "shopPhone": "9846692286",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 5850.0,
    "gstAmount": 0.0,
    "totalAmount": 5850.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_7",
        "productName": "Smart Wireless Sensor Pack",
        "quantity": 26,
        "unitPrice": 75.0,
        "subtotal": 1950.0,
        "isShortage": false
      },
      {
        "productId": "prod_2",
        "productName": "Kerala Spicy Mixture (Premium)",
        "quantity": 30,
        "unitPrice": 65.0,
        "subtotal": 1950.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_2",
        "productName": "HD Smart Tv T4501",
        "quantity": 1,
        "unitPrice": 1950.0,
        "subtotal": 1950.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-09T02:03:00",
    "billedAt": "2026-10-09T02:56:00"
  },
  {
    "id": "ord_1036",
    "invoiceNumber": "INV-2026-1036",
    "shopId": "shop_9",
    "shopName": "Seaside Daily Needs",
    "shopAddress": "Koyilandy Town, Kozhikode",
    "shopPhone": "9846558483",
    "routeId": "route_2",
    "routeName": "Koyilandy Coastal Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 176.0,
    "gstAmount": 8.8,
    "totalAmount": 184.8,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_5",
        "productName": "Study Lamp Flexible",
        "quantity": 16,
        "unitPrice": 11.0,
        "subtotal": 176.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-09T01:08:00",
    "billedAt": "2026-10-09T01:31:00"
  },
  {
    "id": "ord_1096",
    "invoiceNumber": "INV-2026-1096",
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
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 3330.0,
    "gstAmount": 0.0,
    "totalAmount": 3330.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_4",
        "productName": "Mini Blender Juicer",
        "quantity": 30,
        "unitPrice": 23.0,
        "subtotal": 690.0,
        "isShortage": false
      },
      {
        "productId": "prod_hl_2",
        "productName": "Living Room Storage Organizer",
        "quantity": 22,
        "unitPrice": 120.0,
        "subtotal": 2640.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-08T09:58:00",
    "billedAt": "2026-10-08T10:38:00"
  },
  {
    "id": "ord_1071",
    "invoiceNumber": "INV-2026-1071",
    "shopId": "shop_25",
    "shopName": "Vadakara Central Hypermarket",
    "shopAddress": "Payyoli, Kozhikode",
    "shopPhone": "9846234021",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 1040.0,
    "gstAmount": 187.2,
    "totalAmount": 1227.2,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_1",
        "productName": "Malabar Banana Chips (Special)",
        "quantity": 13,
        "unitPrice": 80.0,
        "subtotal": 1040.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-08T08:44:00",
    "billedAt": "2026-10-08T09:16:00"
  },
  {
    "id": "ord_1056",
    "invoiceNumber": "INV-2026-1056",
    "shopId": "shop_36",
    "shopName": "Mountain View Mart",
    "shopAddress": "Adivaram, Kozhikode",
    "shopPhone": "9846752259",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5428.0,
    "gstAmount": 651.36,
    "totalAmount": 6079.36,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_2",
        "productName": "Kerala Spicy Mixture (Premium)",
        "quantity": 41,
        "unitPrice": 65.0,
        "subtotal": 2665.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_6",
        "productName": "Mic Wireless Clip On",
        "quantity": 3,
        "unitPrice": 921.0,
        "subtotal": 2763.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-08T05:06:00",
    "billedAt": "2026-10-08T05:51:00"
  },
  {
    "id": "ord_1078",
    "invoiceNumber": "INV-2026-1078",
    "shopId": "shop_36",
    "shopName": "Mountain View Mart",
    "shopAddress": "Adivaram, Kozhikode",
    "shopPhone": "9846752259",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5280.0,
    "gstAmount": 264.0,
    "totalAmount": 5544.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_1",
        "productName": "Philips Hair dryer 200",
        "quantity": 48,
        "unitPrice": 110.0,
        "subtotal": 5280.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-08T02:05:00",
    "billedAt": "2026-10-08T02:48:00"
  },
  {
    "id": "ord_1015",
    "invoiceNumber": "INV-2026-1015",
    "shopId": "shop_48",
    "shopName": "Cyberpark Daily Needs",
    "shopAddress": "Kunnamangalam, Kozhikode",
    "shopPhone": "9846769675",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5880.0,
    "gstAmount": 1058.4,
    "totalAmount": 6938.4,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_5",
        "productName": "Pineapple Halwa (Calicut Special)",
        "quantity": 42,
        "unitPrice": 140.0,
        "subtotal": 5880.0,
        "isShortage": true
      }
    ],
    "createdAt": "2026-10-07T09:12:00",
    "billedAt": "2026-10-07T09:41:00"
  },
  {
    "id": "ord_1033",
    "invoiceNumber": "INV-2026-1033",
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
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 1840.0,
    "gstAmount": 331.2,
    "totalAmount": 2171.2,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_1",
        "productName": "Malabar Banana Chips (Special)",
        "quantity": 23,
        "unitPrice": 80.0,
        "subtotal": 1840.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-07T08:03:00",
    "billedAt": "2026-10-07T08:18:00"
  },
  {
    "id": "ord_1019",
    "invoiceNumber": "INV-2026-1019",
    "shopId": "shop_53",
    "shopName": "Prestige Food Point",
    "shopAddress": "Kakkodi, Kozhikode",
    "shopPhone": "9846876125",
    "routeId": "route_9",
    "routeName": "Koduvally Gold Market Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 4744.0,
    "gstAmount": 0.0,
    "totalAmount": 4744.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_3",
        "productName": "Smart Indoor CCTV",
        "quantity": 29,
        "unitPrice": 50.0,
        "subtotal": 1450.0,
        "isShortage": false
      },
      {
        "productId": "prod_1",
        "productName": "Malabar Banana Chips (Special)",
        "quantity": 18,
        "unitPrice": 80.0,
        "subtotal": 1440.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_4",
        "productName": "Mini Blender Juicer",
        "quantity": 18,
        "unitPrice": 23.0,
        "subtotal": 414.0,
        "isShortage": false
      },
      {
        "productId": "prod_3",
        "productName": "Coconut Cookies Biscuit",
        "quantity": 12,
        "unitPrice": 120.0,
        "subtotal": 1440.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-06T03:25:00",
    "billedAt": "2026-10-06T03:40:00"
  },
  {
    "id": "ord_1077",
    "invoiceNumber": "INV-2026-1077",
    "shopId": "shop_54",
    "shopName": "Gold Crest Provisions",
    "shopAddress": "Koduvally Market, Kozhikode",
    "shopPhone": "9846435145",
    "routeId": "route_9",
    "routeName": "Koduvally Gold Market Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 308.0,
    "gstAmount": 55.44,
    "totalAmount": 363.44,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_5",
        "productName": "Study Lamp Flexible",
        "quantity": 28,
        "unitPrice": 11.0,
        "subtotal": 308.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-06T01:55:00",
    "billedAt": "2026-10-06T02:32:00"
  },
  {
    "id": "ord_1073",
    "invoiceNumber": "INV-2026-1073",
    "shopId": "shop_24",
    "shopName": "Fisherman Port Corner",
    "shopAddress": "Meenchanda, Kozhikode",
    "shopPhone": "9846626465",
    "routeId": "route_4",
    "routeName": "Beypore Port Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 5870.0,
    "gstAmount": 0.0,
    "totalAmount": 5870.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_2",
        "productName": "Kerala Spicy Mixture (Premium)",
        "quantity": 20,
        "unitPrice": 65.0,
        "subtotal": 1300.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_2",
        "productName": "HD Smart Tv T4501",
        "quantity": 1,
        "unitPrice": 1950.0,
        "subtotal": 1950.0,
        "isShortage": false
      },
      {
        "productId": "prod_5",
        "productName": "Pineapple Halwa (Calicut Special)",
        "quantity": 9,
        "unitPrice": 140.0,
        "subtotal": 1260.0,
        "isShortage": true
      },
      {
        "productId": "prod_1",
        "productName": "Malabar Banana Chips (Special)",
        "quantity": 17,
        "unitPrice": 80.0,
        "subtotal": 1360.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-05T08:12:00",
    "billedAt": "2026-10-05T08:32:00"
  },
  {
    "id": "ord_1062",
    "invoiceNumber": "INV-2026-1062",
    "shopId": "shop_5",
    "shopName": "Malabar Spices & Dryfruits",
    "shopAddress": "Palayam, Kozhikode",
    "shopPhone": "9846490301",
    "routeId": "route_1",
    "routeName": "Calicut City Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 4135.0,
    "gstAmount": 496.2,
    "totalAmount": 4631.2,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_hl_1",
        "productName": "Premium Cushion & Decor Set",
        "quantity": 31,
        "unitPrice": 85.0,
        "subtotal": 2635.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_3",
        "productName": "Smart Indoor CCTV",
        "quantity": 30,
        "unitPrice": 50.0,
        "subtotal": 1500.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-05T03:58:00",
    "billedAt": "2026-10-05T04:14:00"
  },
  {
    "id": "ord_1095",
    "invoiceNumber": "INV-2026-1095",
    "shopId": "shop_10",
    "shopName": "Koyilandy General Store",
    "shopAddress": "Moodadi, Kozhikode",
    "shopPhone": "9846791683",
    "routeId": "route_2",
    "routeName": "Koyilandy Coastal Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 1252.0,
    "gstAmount": 225.36,
    "totalAmount": 1477.36,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_4",
        "productName": "Mini Blender Juicer",
        "quantity": 24,
        "unitPrice": 23.0,
        "subtotal": 552.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_3",
        "productName": "Smart Indoor CCTV",
        "quantity": 14,
        "unitPrice": 50.0,
        "subtotal": 700.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-05T03:49:00",
    "billedAt": "2026-10-05T04:47:00"
  },
  {
    "id": "ord_1007",
    "invoiceNumber": "INV-2026-1007",
    "shopId": "shop_14",
    "shopName": "Ramanattukara Junction Store",
    "shopAddress": "Ramanattukara, Kozhikode",
    "shopPhone": "9846270928",
    "routeId": "route_3",
    "routeName": "Feroke - Ramanattukara Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 2025.0,
    "gstAmount": 0.0,
    "totalAmount": 2025.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_7",
        "productName": "Smart Wireless Sensor Pack",
        "quantity": 27,
        "unitPrice": 75.0,
        "subtotal": 2025.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-05T03:05:00",
    "billedAt": "2026-10-05T03:39:00"
  },
  {
    "id": "ord_1089",
    "invoiceNumber": "INV-2026-1089",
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
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 3481.0,
    "gstAmount": 626.58,
    "totalAmount": 4107.58,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_4",
        "productName": "Mini Blender Juicer",
        "quantity": 25,
        "unitPrice": 23.0,
        "subtotal": 575.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_1",
        "productName": "Philips Hair dryer 200",
        "quantity": 12,
        "unitPrice": 110.0,
        "subtotal": 1320.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_5",
        "productName": "Study Lamp Flexible",
        "quantity": 26,
        "unitPrice": 11.0,
        "subtotal": 286.0,
        "isShortage": false
      },
      {
        "productId": "prod_6",
        "productName": "Crispy Butter Rusk",
        "quantity": 26,
        "unitPrice": 50.0,
        "subtotal": 1300.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-03T09:10:00",
    "billedAt": "2026-10-03T10:03:00"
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
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 5830.0,
    "gstAmount": 0.0,
    "totalAmount": 5830.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_5",
        "productName": "Pineapple Halwa (Calicut Special)",
        "quantity": 14,
        "unitPrice": 140.0,
        "subtotal": 1960.0,
        "isShortage": true
      },
      {
        "productId": "prod_1",
        "productName": "Malabar Banana Chips (Special)",
        "quantity": 24,
        "unitPrice": 80.0,
        "subtotal": 1920.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_2",
        "productName": "HD Smart Tv T4501",
        "quantity": 1,
        "unitPrice": 1950.0,
        "subtotal": 1950.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-02T07:47:00",
    "billedAt": "2026-10-02T08:36:00"
  },
  {
    "id": "ord_1035",
    "invoiceNumber": "INV-2026-1035",
    "shopId": "shop_2",
    "shopName": "Green Stores Provision",
    "shopAddress": "Mavoor Road, Kozhikode",
    "shopPhone": "9846672763",
    "routeId": "route_1",
    "routeName": "Calicut City Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 6245.0,
    "gstAmount": 1124.1,
    "totalAmount": 7369.1,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_3",
        "productName": "Coconut Cookies Biscuit",
        "quantity": 12,
        "unitPrice": 120.0,
        "subtotal": 1440.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_7",
        "productName": "Smart Wireless Sensor Pack",
        "quantity": 19,
        "unitPrice": 75.0,
        "subtotal": 1425.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_1",
        "productName": "Philips Hair dryer 200",
        "quantity": 13,
        "unitPrice": 110.0,
        "subtotal": 1430.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_2",
        "productName": "HD Smart Tv T4501",
        "quantity": 1,
        "unitPrice": 1950.0,
        "subtotal": 1950.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-02T07:13:00",
    "billedAt": "2026-10-02T08:13:00"
  },
  {
    "id": "ord_1111",
    "invoiceNumber": "INV-2026-1111",
    "shopId": "shop_36",
    "shopName": "Mountain View Mart",
    "shopAddress": "Adivaram, Kozhikode",
    "shopPhone": "9846752259",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 2240.0,
    "gstAmount": 403.2,
    "totalAmount": 2643.2,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_1",
        "productName": "Malabar Banana Chips (Special)",
        "quantity": 28,
        "unitPrice": 80.0,
        "subtotal": 2240.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-02T05:20:00",
    "billedAt": "2026-10-02T05:48:00"
  },
  {
    "id": "ord_1091",
    "invoiceNumber": "INV-2026-1091",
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
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5150.0,
    "gstAmount": 927.0,
    "totalAmount": 6077.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_4",
        "productName": "Roasted Cashew Nuts",
        "quantity": 17,
        "unitPrice": 150.0,
        "subtotal": 2550.0,
        "isShortage": true
      },
      {
        "productId": "prod_2",
        "productName": "Kerala Spicy Mixture (Premium)",
        "quantity": 40,
        "unitPrice": 65.0,
        "subtotal": 2600.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-02T03:41:00",
    "billedAt": "2026-10-02T04:28:00"
  },
  {
    "id": "ord_1028",
    "invoiceNumber": "INV-2026-1028",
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
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 5850.0,
    "gstAmount": 0.0,
    "totalAmount": 5850.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_4",
        "productName": "Roasted Cashew Nuts",
        "quantity": 39,
        "unitPrice": 150.0,
        "subtotal": 5850.0,
        "isShortage": true
      }
    ],
    "createdAt": "2026-10-02T03:13:00",
    "billedAt": "2026-10-02T04:06:00"
  },
  {
    "id": "ord_1102",
    "invoiceNumber": "INV-2026-1102",
    "shopId": "shop_50",
    "shopName": "Eranhikkal Spices & Bakery",
    "shopAddress": "Kakkodi, Kozhikode",
    "shopPhone": "9846112916",
    "routeId": "route_9",
    "routeName": "Koduvally Gold Market Route",
    "agentId": "user_agent_103",
    "agentName": "Pradeep Kumar (Sales Agent)",
    "agentUsername": "agent3",
    "status": "CANCELLED",
    "cancelReason": "Customer cancelled before dispatch",
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 3860.0,
    "gstAmount": 0.0,
    "totalAmount": 3860.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_6",
        "productName": "Crispy Butter Rusk",
        "quantity": 24,
        "unitPrice": 50.0,
        "subtotal": 1200.0,
        "isShortage": false
      },
      {
        "productId": "prod_5",
        "productName": "Pineapple Halwa (Calicut Special)",
        "quantity": 19,
        "unitPrice": 140.0,
        "subtotal": 2660.0,
        "isShortage": true
      }
    ],
    "createdAt": "2026-10-02T02:19:00",
    "billedAt": null
  },
  {
    "id": "ord_1090",
    "invoiceNumber": "INV-2026-1090",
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
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 850.0,
    "gstAmount": 0.0,
    "totalAmount": 850.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_3",
        "productName": "Smart Indoor CCTV",
        "quantity": 17,
        "unitPrice": 50.0,
        "subtotal": 850.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-02T00:52:00",
    "billedAt": "2026-10-02T01:29:00"
  },
  {
    "id": "ord_1138",
    "invoiceNumber": "INV-2026-1138",
    "shopId": "shop_33",
    "shopName": "Hilltop Fresh Mart",
    "shopAddress": "Adivaram, Kozhikode",
    "shopPhone": "9846697609",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "agentId": "user_agent_106",
    "agentName": "Nikhil Raj (Sales Agent)",
    "agentUsername": "agent6",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 1105.0,
    "gstAmount": 132.6,
    "totalAmount": 1237.6,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_2",
        "productName": "Kerala Spicy Mixture (Premium)",
        "quantity": 17,
        "unitPrice": 65.0,
        "subtotal": 1105.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-01T10:12:00",
    "billedAt": "2026-10-01T10:52:00"
  },
  {
    "id": "ord_1057",
    "invoiceNumber": "INV-2026-1057",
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
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 4040.0,
    "gstAmount": 727.2,
    "totalAmount": 4767.2,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_1",
        "productName": "Philips Hair dryer 200",
        "quantity": 24,
        "unitPrice": 110.0,
        "subtotal": 2640.0,
        "isShortage": false
      },
      {
        "productId": "prod_6",
        "productName": "Crispy Butter Rusk",
        "quantity": 28,
        "unitPrice": 50.0,
        "subtotal": 1400.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-01T06:24:00",
    "billedAt": "2026-10-01T07:04:00"
  },
  {
    "id": "ord_1097",
    "invoiceNumber": "INV-2026-1097",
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
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 3962.0,
    "gstAmount": 713.16,
    "totalAmount": 4675.16,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_3",
        "productName": "Coconut Cookies Biscuit",
        "quantity": 15,
        "unitPrice": 120.0,
        "subtotal": 1800.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_4",
        "productName": "Mini Blender Juicer",
        "quantity": 19,
        "unitPrice": 23.0,
        "subtotal": 437.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_7",
        "productName": "Smart Wireless Sensor Pack",
        "quantity": 23,
        "unitPrice": 75.0,
        "subtotal": 1725.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-01T06:16:00",
    "billedAt": "2026-10-01T07:04:00"
  },
  {
    "id": "ord_1020",
    "invoiceNumber": "INV-2026-1020",
    "shopId": "shop_11",
    "shopName": "Highway Provision Hub",
    "shopAddress": "Elathur, Kozhikode",
    "shopPhone": "9846410216",
    "routeId": "route_2",
    "routeName": "Koyilandy Coastal Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 900.0,
    "gstAmount": 108.0,
    "totalAmount": 1008.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_7",
        "productName": "Smart Wireless Sensor Pack",
        "quantity": 12,
        "unitPrice": 75.0,
        "subtotal": 900.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-01T04:18:00",
    "billedAt": "2026-10-01T04:43:00"
  },
  {
    "id": "ord_1018",
    "invoiceNumber": "INV-2026-1018",
    "shopId": "shop_26",
    "shopName": "Payyoli Express Store",
    "shopAddress": "Iringal, Kozhikode",
    "shopPhone": "9846664795",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 1400.0,
    "gstAmount": 70.0,
    "totalAmount": 1470.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_6",
        "productName": "Crispy Butter Rusk",
        "quantity": 28,
        "unitPrice": 50.0,
        "subtotal": 1400.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-01T04:13:00",
    "billedAt": "2026-10-01T04:39:00"
  },
  {
    "id": "ord_1060",
    "invoiceNumber": "INV-2026-1060",
    "shopId": "shop_57",
    "shopName": "Puthiyangadi Beach Mart",
    "shopAddress": "Puthiyangadi, Kozhikode",
    "shopPhone": "9846150549",
    "routeId": "route_10",
    "routeName": "Nadakkavu - Kannur Road Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5390.0,
    "gstAmount": 269.5,
    "totalAmount": 5659.5,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_1",
        "productName": "Malabar Banana Chips (Special)",
        "quantity": 17,
        "unitPrice": 80.0,
        "subtotal": 1360.0,
        "isShortage": false
      },
      {
        "productId": "prod_6",
        "productName": "Crispy Butter Rusk",
        "quantity": 27,
        "unitPrice": 50.0,
        "subtotal": 1350.0,
        "isShortage": false
      },
      {
        "productId": "prod_hl_1",
        "productName": "Premium Cushion & Decor Set",
        "quantity": 16,
        "unitPrice": 85.0,
        "subtotal": 1360.0,
        "isShortage": false
      },
      {
        "productId": "prod_3",
        "productName": "Coconut Cookies Biscuit",
        "quantity": 11,
        "unitPrice": 120.0,
        "subtotal": 1320.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-10-01T02:06:00",
    "billedAt": "2026-10-01T02:40:00"
  },
  {
    "id": "ord_1065",
    "invoiceNumber": "INV-2026-1065",
    "shopId": "shop_31",
    "shopName": "Thamarassery Ghat Store",
    "shopAddress": "Koduvally, Kozhikode",
    "shopPhone": "9846640296",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 4846.0,
    "gstAmount": 872.28,
    "totalAmount": 5718.28,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_hl_1",
        "productName": "Premium Cushion & Decor Set",
        "quantity": 16,
        "unitPrice": 85.0,
        "subtotal": 1360.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_5",
        "productName": "Study Lamp Flexible",
        "quantity": 16,
        "unitPrice": 11.0,
        "subtotal": 176.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_2",
        "productName": "HD Smart Tv T4501",
        "quantity": 1,
        "unitPrice": 1950.0,
        "subtotal": 1950.0,
        "isShortage": false
      },
      {
        "productId": "prod_1",
        "productName": "Malabar Banana Chips (Special)",
        "quantity": 17,
        "unitPrice": 80.0,
        "subtotal": 1360.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-30T10:22:00",
    "billedAt": "2026-09-30T10:53:00"
  },
  {
    "id": "ord_1008",
    "invoiceNumber": "INV-2026-1008",
    "shopId": "shop_30",
    "shopName": "Malabar Coast Retailers",
    "shopAddress": "Vadakara Commercial Center, Kozhikode",
    "shopPhone": "9846662325",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5297.0,
    "gstAmount": 635.64,
    "totalAmount": 5932.64,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_6",
        "productName": "Crispy Butter Rusk",
        "quantity": 29,
        "unitPrice": 50.0,
        "subtotal": 1450.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_4",
        "productName": "Mini Blender Juicer",
        "quantity": 25,
        "unitPrice": 23.0,
        "subtotal": 575.0,
        "isShortage": false
      },
      {
        "productId": "prod_2",
        "productName": "Kerala Spicy Mixture (Premium)",
        "quantity": 22,
        "unitPrice": 65.0,
        "subtotal": 1430.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_6",
        "productName": "Mic Wireless Clip On",
        "quantity": 2,
        "unitPrice": 921.0,
        "subtotal": 1842.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-30T06:03:00",
    "billedAt": "2026-09-30T06:57:00"
  },
  {
    "id": "ord_1061",
    "invoiceNumber": "INV-2026-1061",
    "shopId": "shop_31",
    "shopName": "Thamarassery Ghat Store",
    "shopAddress": "Koduvally, Kozhikode",
    "shopPhone": "9846640296",
    "routeId": "route_6",
    "routeName": "Thamarassery Hill Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 5491.0,
    "gstAmount": 0.0,
    "totalAmount": 5491.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_5",
        "productName": "Pineapple Halwa (Calicut Special)",
        "quantity": 9,
        "unitPrice": 140.0,
        "subtotal": 1260.0,
        "isShortage": true
      },
      {
        "productId": "prod_elec_6",
        "productName": "Mic Wireless Clip On",
        "quantity": 1,
        "unitPrice": 921.0,
        "subtotal": 921.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_2",
        "productName": "HD Smart Tv T4501",
        "quantity": 1,
        "unitPrice": 1950.0,
        "subtotal": 1950.0,
        "isShortage": false
      },
      {
        "productId": "prod_hl_1",
        "productName": "Premium Cushion & Decor Set",
        "quantity": 16,
        "unitPrice": 85.0,
        "subtotal": 1360.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-30T05:48:00",
    "billedAt": "2026-09-30T06:03:00"
  },
  {
    "id": "ord_1064",
    "invoiceNumber": "INV-2026-1064",
    "shopId": "shop_38",
    "shopName": "Atholi Junction Provisions",
    "shopAddress": "Ulliyeri, Kozhikode",
    "shopPhone": "9846779370",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 5980.0,
    "gstAmount": 0.0,
    "totalAmount": 5980.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_7",
        "productName": "Smart Wireless Sensor Pack",
        "quantity": 18,
        "unitPrice": 75.0,
        "subtotal": 1350.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_2",
        "productName": "HD Smart Tv T4501",
        "quantity": 1,
        "unitPrice": 1950.0,
        "subtotal": 1950.0,
        "isShortage": false
      },
      {
        "productId": "prod_hl_1",
        "productName": "Premium Cushion & Decor Set",
        "quantity": 16,
        "unitPrice": 85.0,
        "subtotal": 1360.0,
        "isShortage": false
      },
      {
        "productId": "prod_hl_2",
        "productName": "Living Room Storage Organizer",
        "quantity": 11,
        "unitPrice": 120.0,
        "subtotal": 1320.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-30T02:19:00",
    "billedAt": "2026-09-30T02:56:00"
  },
  {
    "id": "ord_1034",
    "invoiceNumber": "INV-2026-1034",
    "shopId": "shop_45",
    "shopName": "Chevayur Fresh Basket",
    "shopAddress": "Kunnamangalam, Kozhikode",
    "shopPhone": "9846304949",
    "routeId": "route_8",
    "routeName": "Kunnamangalam Metro Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 1125.0,
    "gstAmount": 0.0,
    "totalAmount": 1125.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_7",
        "productName": "Smart Wireless Sensor Pack",
        "quantity": 15,
        "unitPrice": 75.0,
        "subtotal": 1125.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-30T02:09:00",
    "billedAt": "2026-09-30T02:43:00"
  },
  {
    "id": "ord_1118",
    "invoiceNumber": "INV-2026-1118",
    "shopId": "shop_7",
    "shopName": "Coastal Hypermarket",
    "shopAddress": "Elathur, Kozhikode",
    "shopPhone": "9846298889",
    "routeId": "route_2",
    "routeName": "Koyilandy Coastal Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "CANCELLED",
    "cancelReason": "Customer cancelled before dispatch",
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 2833.0,
    "gstAmount": 0.0,
    "totalAmount": 2833.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_hl_1",
        "productName": "Premium Cushion & Decor Set",
        "quantity": 29,
        "unitPrice": 85.0,
        "subtotal": 2465.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_4",
        "productName": "Mini Blender Juicer",
        "quantity": 16,
        "unitPrice": 23.0,
        "subtotal": 368.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-30T01:56:00",
    "billedAt": null
  },
  {
    "id": "ord_1115",
    "invoiceNumber": "INV-2026-1115",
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
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 5000.0,
    "gstAmount": 0.0,
    "totalAmount": 5000.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_5",
        "productName": "Pineapple Halwa (Calicut Special)",
        "quantity": 18,
        "unitPrice": 140.0,
        "subtotal": 2520.0,
        "isShortage": true
      },
      {
        "productId": "prod_1",
        "productName": "Malabar Banana Chips (Special)",
        "quantity": 31,
        "unitPrice": 80.0,
        "subtotal": 2480.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-30T00:58:00",
    "billedAt": "2026-09-30T01:50:00"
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
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5526.0,
    "gstAmount": 663.12,
    "totalAmount": 6189.12,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_6",
        "productName": "Mic Wireless Clip On",
        "quantity": 6,
        "unitPrice": 921.0,
        "subtotal": 5526.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-29T07:05:00",
    "billedAt": "2026-09-29T07:33:00"
  },
  {
    "id": "ord_1032",
    "invoiceNumber": "INV-2026-1032",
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
    "hasGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5487.0,
    "gstAmount": 658.44,
    "totalAmount": 6145.44,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_2",
        "productName": "HD Smart Tv T4501",
        "quantity": 1,
        "unitPrice": 1950.0,
        "subtotal": 1950.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_4",
        "productName": "Mini Blender Juicer",
        "quantity": 29,
        "unitPrice": 23.0,
        "subtotal": 667.0,
        "isShortage": false
      },
      {
        "productId": "prod_1",
        "productName": "Malabar Banana Chips (Special)",
        "quantity": 18,
        "unitPrice": 80.0,
        "subtotal": 1440.0,
        "isShortage": false
      },
      {
        "productId": "prod_2",
        "productName": "Kerala Spicy Mixture (Premium)",
        "quantity": 22,
        "unitPrice": 65.0,
        "subtotal": 1430.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-29T01:24:00",
    "billedAt": "2026-09-29T02:06:00"
  },
  {
    "id": "ord_1027",
    "invoiceNumber": "INV-2026-1027",
    "shopId": "shop_40",
    "shopName": "Evergreen Daily Market",
    "shopAddress": "Atholi, Kozhikode",
    "shopPhone": "9846140869",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5733.0,
    "gstAmount": 1031.94,
    "totalAmount": 6764.94,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_6",
        "productName": "Mic Wireless Clip On",
        "quantity": 3,
        "unitPrice": 921.0,
        "subtotal": 2763.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_1",
        "productName": "Philips Hair dryer 200",
        "quantity": 27,
        "unitPrice": 110.0,
        "subtotal": 2970.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-29T01:20:00",
    "billedAt": "2026-09-29T01:43:00"
  },
  {
    "id": "ord_1009",
    "invoiceNumber": "INV-2026-1009",
    "shopId": "shop_11",
    "shopName": "Highway Provision Hub",
    "shopAddress": "Elathur, Kozhikode",
    "shopPhone": "9846410216",
    "routeId": "route_2",
    "routeName": "Koyilandy Coastal Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5880.0,
    "gstAmount": 1058.4,
    "totalAmount": 6938.4,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_hl_2",
        "productName": "Living Room Storage Organizer",
        "quantity": 49,
        "unitPrice": 120.0,
        "subtotal": 5880.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-28T07:52:00",
    "billedAt": "2026-09-28T08:14:00"
  },
  {
    "id": "ord_1058",
    "invoiceNumber": "INV-2026-1058",
    "shopId": "shop_28",
    "shopName": "Kottakkal Agencies Vadakara",
    "shopAddress": "Payyoli, Kozhikode",
    "shopPhone": "9846266752",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 4951.0,
    "gstAmount": 0.0,
    "totalAmount": 4951.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_3",
        "productName": "Coconut Cookies Biscuit",
        "quantity": 11,
        "unitPrice": 120.0,
        "subtotal": 1320.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_3",
        "productName": "Smart Indoor CCTV",
        "quantity": 27,
        "unitPrice": 50.0,
        "subtotal": 1350.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_6",
        "productName": "Mic Wireless Clip On",
        "quantity": 1,
        "unitPrice": 921.0,
        "subtotal": 921.0,
        "isShortage": false
      },
      {
        "productId": "prod_hl_1",
        "productName": "Premium Cushion & Decor Set",
        "quantity": 16,
        "unitPrice": 85.0,
        "subtotal": 1360.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-28T06:04:00",
    "billedAt": "2026-09-28T06:39:00"
  },
  {
    "id": "ord_1110",
    "invoiceNumber": "INV-2026-1110",
    "shopId": "shop_20",
    "shopName": "Harbour View Coolbar",
    "shopAddress": "Meenchanda, Kozhikode",
    "shopPhone": "9846335216",
    "routeId": "route_4",
    "routeName": "Beypore Port Route",
    "agentId": "user_agent_104",
    "agentName": "Arun Kumar (Sales Agent)",
    "agentUsername": "agent4",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 3071.0,
    "gstAmount": 368.52,
    "totalAmount": 3439.52,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_5",
        "productName": "Study Lamp Flexible",
        "quantity": 28,
        "unitPrice": 11.0,
        "subtotal": 308.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_6",
        "productName": "Mic Wireless Clip On",
        "quantity": 3,
        "unitPrice": 921.0,
        "subtotal": 2763.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-27T04:13:00",
    "billedAt": "2026-09-27T04:50:00"
  },
  {
    "id": "ord_1013",
    "invoiceNumber": "INV-2026-1013",
    "shopId": "shop_14",
    "shopName": "Ramanattukara Junction Store",
    "shopAddress": "Ramanattukara, Kozhikode",
    "shopPhone": "9846270928",
    "routeId": "route_3",
    "routeName": "Feroke - Ramanattukara Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 4844.0,
    "gstAmount": 0.0,
    "totalAmount": 4844.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_3",
        "productName": "Coconut Cookies Biscuit",
        "quantity": 12,
        "unitPrice": 120.0,
        "subtotal": 1440.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_1",
        "productName": "Philips Hair dryer 200",
        "quantity": 13,
        "unitPrice": 110.0,
        "subtotal": 1430.0,
        "isShortage": false
      },
      {
        "productId": "prod_hl_1",
        "productName": "Premium Cushion & Decor Set",
        "quantity": 17,
        "unitPrice": 85.0,
        "subtotal": 1445.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_4",
        "productName": "Mini Blender Juicer",
        "quantity": 23,
        "unitPrice": 23.0,
        "subtotal": 529.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-27T02:01:00",
    "billedAt": "2026-09-27T02:41:00"
  },
  {
    "id": "ord_1010",
    "invoiceNumber": "INV-2026-1010",
    "shopId": "shop_18",
    "shopName": "Sunrise Wholesale Mart",
    "shopAddress": "Pantheerankavu, Kozhikode",
    "shopPhone": "9846833241",
    "routeId": "route_3",
    "routeName": "Feroke - Ramanattukara Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 3469.0,
    "gstAmount": 0.0,
    "totalAmount": 3469.0,
    "hasShortageItems": true,
    "shortageItemsCount": 1,
    "items": [
      {
        "productId": "prod_elec_4",
        "productName": "Mini Blender Juicer",
        "quantity": 23,
        "unitPrice": 23.0,
        "subtotal": 529.0,
        "isShortage": false
      },
      {
        "productId": "prod_5",
        "productName": "Pineapple Halwa (Calicut Special)",
        "quantity": 21,
        "unitPrice": 140.0,
        "subtotal": 2940.0,
        "isShortage": true
      }
    ],
    "createdAt": "2026-09-26T07:16:00",
    "billedAt": "2026-09-26T07:37:00"
  },
  {
    "id": "ord_1126",
    "invoiceNumber": "INV-2026-1126",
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
    "hasGst": true,
    "gstRate": 12,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 3926.0,
    "gstAmount": 471.12,
    "totalAmount": 4397.12,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_3",
        "productName": "Smart Indoor CCTV",
        "quantity": 25,
        "unitPrice": 50.0,
        "subtotal": 1250.0,
        "isShortage": false
      },
      {
        "productId": "prod_1",
        "productName": "Malabar Banana Chips (Special)",
        "quantity": 16,
        "unitPrice": 80.0,
        "subtotal": 1280.0,
        "isShortage": false
      },
      {
        "productId": "prod_elec_5",
        "productName": "Study Lamp Flexible",
        "quantity": 11,
        "unitPrice": 11.0,
        "subtotal": 121.0,
        "isShortage": false
      },
      {
        "productId": "prod_hl_1",
        "productName": "Premium Cushion & Decor Set",
        "quantity": 15,
        "unitPrice": 85.0,
        "subtotal": 1275.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-26T06:43:00",
    "billedAt": "2026-09-26T07:00:00"
  },
  {
    "id": "ord_1066",
    "invoiceNumber": "INV-2026-1066",
    "shopId": "shop_25",
    "shopName": "Vadakara Central Hypermarket",
    "shopAddress": "Payyoli, Kozhikode",
    "shopPhone": "9846234021",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_102",
    "agentName": "Sujith M (Sales Agent)",
    "agentUsername": "agent2",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 5,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5280.0,
    "gstAmount": 264.0,
    "totalAmount": 5544.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_1",
        "productName": "Philips Hair dryer 200",
        "quantity": 48,
        "unitPrice": 110.0,
        "subtotal": 5280.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-25T10:02:00",
    "billedAt": "2026-09-25T10:23:00"
  },
  {
    "id": "ord_1037",
    "invoiceNumber": "INV-2026-1037",
    "shopId": "shop_28",
    "shopName": "Kottakkal Agencies Vadakara",
    "shopAddress": "Payyoli, Kozhikode",
    "shopPhone": "9846266752",
    "routeId": "route_5",
    "routeName": "Vadakara Highway Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 368.0,
    "gstAmount": 0.0,
    "totalAmount": 368.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_4",
        "productName": "Mini Blender Juicer",
        "quantity": 16,
        "unitPrice": 23.0,
        "subtotal": 368.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-25T09:06:00",
    "billedAt": "2026-09-25T09:44:00"
  },
  {
    "id": "ord_1043",
    "invoiceNumber": "INV-2026-1043",
    "shopId": "shop_59",
    "shopName": "Kannur Road Wholesale",
    "shopAddress": "Vellayil, Kozhikode",
    "shopPhone": "9846494111",
    "routeId": "route_10",
    "routeName": "Nadakkavu - Kannur Road Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": false,
    "gstRate": 0,
    "gstNumber": "",
    "netAmount": 5880.0,
    "gstAmount": 0.0,
    "totalAmount": 5880.0,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_3",
        "productName": "Coconut Cookies Biscuit",
        "quantity": 49,
        "unitPrice": 120.0,
        "subtotal": 5880.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-25T07:50:00",
    "billedAt": "2026-09-25T08:49:00"
  },
  {
    "id": "ord_1017",
    "invoiceNumber": "INV-2026-1017",
    "shopId": "shop_40",
    "shopName": "Evergreen Daily Market",
    "shopAddress": "Atholi, Kozhikode",
    "shopPhone": "9846140869",
    "routeId": "route_7",
    "routeName": "Balussery Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 3144.0,
    "gstAmount": 565.92,
    "totalAmount": 3709.92,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_elec_5",
        "productName": "Study Lamp Flexible",
        "quantity": 24,
        "unitPrice": 11.0,
        "subtotal": 264.0,
        "isShortage": false
      },
      {
        "productId": "prod_1",
        "productName": "Malabar Banana Chips (Special)",
        "quantity": 36,
        "unitPrice": 80.0,
        "subtotal": 2880.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-25T01:48:00",
    "billedAt": "2026-09-25T02:23:00"
  },
  {
    "id": "ord_1039",
    "invoiceNumber": "INV-2026-1039",
    "shopId": "shop_8",
    "shopName": "Kappad Beach Traders",
    "shopAddress": "Kappad, Kozhikode",
    "shopPhone": "9846836975",
    "routeId": "route_2",
    "routeName": "Koyilandy Coastal Route",
    "agentId": "user_agent_101",
    "agentName": "Rahul K (Sales Agent)",
    "agentUsername": "agent1",
    "status": "BILLED",
    "cancelReason": null,
    "hasGst": true,
    "gstRate": 18,
    "gstNumber": "32AABCU9603R1ZM",
    "netAmount": 5880.0,
    "gstAmount": 1058.4,
    "totalAmount": 6938.4,
    "hasShortageItems": false,
    "shortageItemsCount": 0,
    "items": [
      {
        "productId": "prod_hl_2",
        "productName": "Living Room Storage Organizer",
        "quantity": 49,
        "unitPrice": 120.0,
        "subtotal": 5880.0,
        "isShortage": false
      }
    ],
    "createdAt": "2026-09-25T01:25:00",
    "billedAt": "2026-09-25T02:01:00"
  }
];

const DEFAULT_SALARY_CONFIG = {
  baseSalaries: {
    SUPER_ADMIN: 50000,
    BILLING_STAFF: 28000,
    FIELD_AGENT: 20000
  },
  tiers: [
    { minSales: 200000, incentiveAmount: 15000, label: "Elite Achiever (> ₹2,00,000)" },
    { minSales: 120000, incentiveAmount: 8000,  label: "Star Performer (> ₹1,20,000)" },
    { minSales: 75000,  incentiveAmount: 4500,  label: "Target Achiever (> ₹75,000)" },
    { minSales: 50000,  incentiveAmount: 2500,  label: "Rising Performer (> ₹50,000)" }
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
    this.listeners = [];
  }

  async init() {
    // Attempt to restore user session
    const savedUser = localStorage.getItem("current_user_session");
    if (savedUser) {
      this.currentUser = JSON.parse(savedUser);
    }

    // Check seed version to automatically load our rich 10-routes, 60-shops, 138-orders dataset
    const SEED_VERSION = "v3_rich_oct24";
    const currentVersion = localStorage.getItem("route_sales_crm_seed_ver");
    if (currentVersion !== SEED_VERSION) {
      console.log("Upgrading database seed to " + SEED_VERSION);
      await this.resetToDemoData(false);
      localStorage.setItem("route_sales_crm_seed_ver", SEED_VERSION);
    } else {
      // Load data from StorageService (Firebase or local fallback)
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
    }

    // Auto-migrate any old Malayalam seed names to English for existing cached data
    this.normalizeDataToEnglish();

    // Ensure all SEED_PRODUCTS exist in this.products and have sku, distributor, icon
    let updatedProducts = false;
    for (const seedP of SEED_PRODUCTS) {
      const existing = this.products.find(p => p.id === seedP.id);
      if (!existing) {
        this.products.push(seedP);
        updatedProducts = true;
      } else {
        if (!existing.sku) { existing.sku = seedP.sku; updatedProducts = true; }
        if (!existing.distributor) { existing.distributor = seedP.distributor; updatedProducts = true; }
        if (!existing.icon) { existing.icon = seedP.icon; updatedProducts = true; }
      }
    }
    if (updatedProducts) {
      await window.storageService.saveCollection("products", this.products);
    }

    this.notify();
  }

  // Reset or reload full demo dataset
  async resetToDemoData(shouldNotify = true) {
    this.users = JSON.parse(JSON.stringify(SEED_USERS));
    this.routes = JSON.parse(JSON.stringify(SEED_ROUTES));
    this.shops = JSON.parse(JSON.stringify(SEED_SHOPS));
    this.products = JSON.parse(JSON.stringify(SEED_PRODUCTS));
    this.orders = JSON.parse(JSON.stringify(SEED_ORDERS));
    this.stockLogs = JSON.parse(JSON.stringify(SEED_STOCK_LOGS));
    this.rejections = JSON.parse(JSON.stringify(SEED_REJECTIONS));
    this.salaryConfig = JSON.parse(JSON.stringify(DEFAULT_SALARY_CONFIG));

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

  normalizeDataToEnglish() {
    const productNameMap = {
      "മലബാർ ചിപ്സ് (സ്പെഷ്യൽ വറുത്തത്)": "Malabar Banana Chips (Special)",
      "കേരള മിക്സ്ചർ (പ്രീമിയം ഹോട്ട്)": "Kerala Spicy Mixture (Premium)",
      "കോക്കനട്ട് കുക്കീസ് ബിസ്കറ്റ്": "Coconut Cookies Biscuit",
      "റോസ്റ്റഡ് കാഷ്യൂനട്ട് (കശുവണ്ടി)": "Roasted Cashew Nuts",
      "പൈനാപ്പിൾ ഹൽവ (Calicut Halwa)": "Pineapple Halwa (Calicut Special)",
      "ബട്ടർ റസ്ക് (ക്രിസ്പി)": "Crispy Butter Rusk"
    };

    const categoryMap = {
      "സ്നാക്സ് (Snacks)": "Snacks",
      "ബേക്കറി (Bakery)": "Bakery",
      "നട്ട്സ് (Nuts & Dry Fruits)": "Nuts & Dry Fruits",
      "സ്വീറ്റ്സ് (Sweets)": "Sweets",
      "General (ജനറൽ)": "General"
    };

    let pDirty = false;
    this.products.forEach(p => {
      if (productNameMap[p.name]) {
        p.name = productNameMap[p.name];
        pDirty = true;
      }
      if (categoryMap[p.category]) {
        p.category = categoryMap[p.category];
        pDirty = true;
      }
    });
    if (pDirty) window.storageService.saveCollection("products", this.products);

    let rDirty = false;
    this.routes.forEach(r => {
      if (r.name.includes("കോഴിക്കോട് സിറ്റി")) { r.name = "Calicut City Route"; rDirty = true; }
      if (r.name.includes("കൊയിലാണ്ടി")) { r.name = "Koyilandy Route"; rDirty = true; }
      if (r.name.includes("ഫറോക്ക്")) { r.name = "Feroke - Ramanattukara Route"; rDirty = true; }
    });
    if (rDirty) window.storageService.saveCollection("routes", this.routes);

    let sDirty = false;
    this.shops.forEach(s => {
      if (s.name.includes("റോയൽ ബേക്കേഴ്സ്")) { s.name = "Royal Bakers & Cool Bar"; sDirty = true; }
      if (s.name.includes("ഗ്രീൻ സ്റ്റോഴ്സ്")) { s.name = "Green Stores Provision"; sDirty = true; }
      if (s.name.includes("കോസ്റ്റൽ")) { s.name = "Coastal Hypermarket"; sDirty = true; }
    });
    if (sDirty) window.storageService.saveCollection("shops", this.shops);

    let uDirty = false;
    this.users.forEach(u => {
      if (u.fullName.includes("സൂപ്പർ അഡ്മിൻ")) { u.fullName = "Super Admin"; uDirty = true; }
      if (u.fullName.includes("രാഹുൽ")) { u.fullName = "Rahul K (Sales Agent)"; uDirty = true; }
      if (u.fullName.includes("സുജിത്ത്")) { u.fullName = "Sujith M (Sales Agent)"; uDirty = true; }
      if (u.fullName.includes("അഞ്ജലി")) { u.fullName = "Anjali P (Billing & Accounts)"; uDirty = true; }
    });
    if (uDirty) window.storageService.saveCollection("users", this.users);

    if (this.currentUser && this.currentUser.fullName.includes("സൂപ്പർ അഡ്മിൻ")) {
      this.currentUser.fullName = "Super Admin";
      localStorage.setItem("current_user_session", JSON.stringify(this.currentUser));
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

  // Super Admin: Create new Staff / Employee
  async createUser({ username, password, fullName, role, phone, baseSalary }) {
    if (this.users.some(u => u.username.toLowerCase() === username.trim().toLowerCase())) {
      throw new Error("This username is already taken. Please choose another.");
    }
    const newUser = {
      id: `user_${Date.now()}`,
      username: username.trim(),
      password: password.trim(),
      fullName: fullName.trim(),
      role, // 'FIELD_AGENT' or 'BILLING_STAFF' or 'SUPER_ADMIN'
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

  async toggleUserStatus(userId) {
    const user = this.users.find(u => u.id === userId);
    if (user && user.role !== "SUPER_ADMIN") {
      user.isActive = !user.isActive;
      await window.storageService.setItem("users", user);
      this.notify();
    }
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

  // Shops Management (with Geolocation)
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

  // Product & Inventory Management
  async addProduct({ name, category, unit, price, currentStock, minAlertLevel, sku, distributor, icon }) {
    const stockVal = parseInt(currentStock, 10) || 0;
    const randomHex = Math.random().toString(36).substring(2, 4).toUpperCase();
    const newProduct = {
      id: `prod_${Date.now()}`,
      sku: sku ? sku.trim() : `#F012214${randomHex}`,
      name: name.trim(),
      category: category ? category.trim() : "Electronic",
      distributor: distributor ? distributor.trim() : "Jojo Optima",
      unit: unit || "Pcs",
      price: parseFloat(price) || 0,
      currentStock: stockVal,
      minAlertLevel: parseInt(minAlertLevel, 10) || 10,
      totalAddedStock: stockVal,
      icon: icon || "package"
    };
    await window.storageService.setItem("products", newProduct);
    this.products.unshift(newProduct);

    if (stockVal > 0) {
      await this.recordStockIn(newProduct.id, stockVal, "Initial Inventory Inflow");
    }
    this.notify();
    return newProduct;
  }

  getWarehouseMetrics(targetCapacity = 49816) {
    const totalItems = this.products.reduce((acc, p) => acc + (parseInt(p.currentStock, 10) || 0), 0);
    const usedPercentage = Math.min(100, Math.round((totalItems / targetCapacity) * 100));

    const catCounts = {};
    for (const p of this.products) {
      const cat = p.category || "General";
      catCounts[cat] = (catCounts[cat] || 0) + (parseInt(p.currentStock, 10) || 0);
    }

    const homeLivingCount = catCounts["Home Living"] || 13250;
    const electronicCount = catCounts["Electronic"] || 24112;

    return {
      totalItems,
      targetCapacity,
      usedPercentage: usedPercentage || 75,
      homeLivingCount,
      electronicCount,
      catCounts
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
      total: total || 210,
      segments
    };
  }

  async logRejection({ channel, count, reason, notes }) {
    const qty = parseInt(count, 10) || 0;
    if (qty <= 0) throw new Error("Please enter a valid quantity.");

    let rej = this.rejections.find(r => r.channel.toLowerCase() === channel.toLowerCase());
    if (rej) {
      rej.count += qty;
    } else {
      rej = {
        id: `rej_${Date.now()}`,
        channel,
        label: channel,
        count: qty,
        color: "teal",
        description: reason || "Return"
      };
      this.rejections.push(rej);
    }

    await window.storageService.saveCollection("rejections", this.rejections);
    this.notify();
    return rej;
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

  // Create Order with Route identification & GST options
  async createOrder({ shopId, items, isGst = false, gstRate = 0, gstNumber = "" }) {
    const shop = this.shops.find(s => s.id === shopId);
    if (!shop) throw new Error("Store / Retail outlet not found.");
    const route = this.routes.find(r => r.id === shop.routeId);

    let subtotalAmount = 0;
    let hasShortageItems = false;
    let shortageItemsCount = 0;

    const processedItems = items.map(item => {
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
          if (product.currentStock > 0) {
            product.currentStock = 0;
          }
        }
      }

      const itemPrice = product ? product.price : item.unitPrice;
      const subtotal = itemPrice * item.quantity;
      subtotalAmount += subtotal;

      return {
        productId: item.productId,
        productName: product ? product.name : item.productName,
        quantity: item.quantity,
        unitPrice: itemPrice,
        subtotal,
        isShortage
      };
    });

    // Save updated products stock
    await window.storageService.saveCollection("products", this.products);

    const now = new Date();
    const invoiceNumber = `INV-${now.getFullYear()}-${String(this.orders.length + 1).padStart(4, '0')}`;

    // Calculate GST
    const rate = isGst ? (parseFloat(gstRate) || 18) : 0;
    const gstAmount = isGst ? (subtotalAmount * (rate / 100)) : 0;
    const totalAmount = Math.round((subtotalAmount + gstAmount) * 100) / 100;

    const newOrder = {
      id: `ord_${Date.now()}`,
      invoiceNumber,
      shopId: shop.id,
      shopName: shop.name,
      shopAddress: shop.address,
      shopPhone: shop.phone,
      routeId: shop.routeId,
      routeName: route ? route.name : "Unassigned Route",
      agentId: this.currentUser ? this.currentUser.id : "unknown",
      agentName: this.currentUser ? this.currentUser.fullName : "Field Agent",
      status: "PENDING",
      items: processedItems,
      subtotalAmount,
      isGst: Boolean(isGst),
      gstRate: rate,
      gstAmount,
      gstNumber: gstNumber || (isGst ? "32AABCS1429B1Z" + Math.floor(100+Math.random()*900) : ""),
      totalAmount,
      hasShortageItems,
      shortageItemsCount,
      createdAt: now.toISOString(),
      billedAt: null
    };

    await window.storageService.setItem("orders", newOrder);
    this.orders.unshift(newOrder);
    this.notify();
    return newOrder;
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

  async cancelOrder(orderId, reason = "") {
    const order = this.orders.find(o => o.id === orderId);
    if (!order) throw new Error("Order not found.");
    if (order.status === "CANCELLED") throw new Error("This order is already cancelled.");

    // Restore stock for non-shortage items
    for (const item of order.items) {
      if (!item.isShortage) {
        const prod = this.products.find(p => p.id === item.productId);
        if (prod) {
          prod.currentStock += item.quantity;
        }
      }
    }
    await window.storageService.saveCollection("products", this.products);

    order.status = "CANCELLED";
    order.cancelReason = reason || "Cancelled by customer / agent request";
    order.cancelledAt = new Date().toISOString();
    order.cancelledBy = this.currentUser ? this.currentUser.fullName : "Unknown";

    await window.storageService.setItem("orders", order);
    this.notify();
    return order;
  }

  async updateOrderItems(orderId, updatedItems) {
    const order = this.orders.find(o => o.id === orderId);
    if (!order) throw new Error("Order not found.");
    if (order.status === "CANCELLED") throw new Error("Cancelled orders cannot be modified.");

    // Revert previous stock
    for (const oldItem of order.items) {
      if (!oldItem.isShortage) {
        const prod = this.products.find(p => p.id === oldItem.productId);
        if (prod) prod.currentStock += oldItem.quantity;
      }
    }

    let subtotalAmount = 0;
    let hasShortageItems = false;
    let shortageItemsCount = 0;

    const newProcessedItems = updatedItems.map(item => {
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

      const itemPrice = product ? product.price : item.unitPrice;
      const subtotal = itemPrice * item.quantity;
      subtotalAmount += subtotal;

      return {
        productId: item.productId,
        productName: product ? product.name : item.productName,
        quantity: item.quantity,
        unitPrice: itemPrice,
        subtotal,
        isShortage
      };
    });

    await window.storageService.saveCollection("products", this.products);

    const rate = order.isGst ? (order.gstRate || 18) : 0;
    const gstAmount = order.isGst ? (subtotalAmount * (rate / 100)) : 0;
    const totalAmount = Math.round((subtotalAmount + gstAmount) * 100) / 100;

    order.items = newProcessedItems;
    order.subtotalAmount = subtotalAmount;
    order.gstAmount = gstAmount;
    order.totalAmount = totalAmount;
    order.hasShortageItems = hasShortageItems;
    order.shortageItemsCount = shortageItemsCount;
    order.updatedAt = new Date().toISOString();

    await window.storageService.setItem("orders", order);
    this.notify();
    return order;
  }

  // Update Salary Configuration & Incentive Tiers
  async updateSalaryConfig(newConfig) {
    this.salaryConfig = { ...this.salaryConfig, ...newConfig };
    localStorage.setItem("route_sales_crm_salary_config", JSON.stringify(this.salaryConfig));
    this.notify();
  }

  // Calculate Monthly Salary & Incentive Statement for all staff
  getSalaryStatements(year = new Date().getFullYear(), month = new Date().getMonth()) {
    const activeAgents = this.users.filter(u => u.role === "FIELD_AGENT");
    const billingStaff = this.users.filter(u => u.role === "BILLING_STAFF");
    const activeOrders = this.orders.filter(o => o.status !== "CANCELLED");

    // Filter orders by month/year
    const monthOrders = activeOrders.filter(o => {
      const d = new Date(o.createdAt);
      return d.getFullYear() === year && d.getMonth() === month;
    });

    const agentStatements = activeAgents.map(agent => {
      const agentOrders = monthOrders.filter(o => o.agentId === agent.id);
      const totalSales = agentOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
      const ordersCount = agentOrders.length;

      // Base salary
      const baseSalary = agent.baseSalary || this.salaryConfig.baseSalaries.FIELD_AGENT || 20000;

      // Find applicable incentive tier
      let earnedIncentive = 0;
      let matchedTier = null;
      for (const tier of this.salaryConfig.tiers) {
        if (totalSales >= tier.minSales) {
          earnedIncentive = tier.incentiveAmount;
          matchedTier = tier;
          break; // Since tiers are ordered descending
        }
      }

      // Next tier target calculation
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
        ordersCount,
        matchedTier,
        earnedIncentive,
        nextTier,
        grossSalary,
        isActive: agent.isActive
      };
    });

    // Billing staff statements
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

  // Today's Sales Live Summary
  getTodaySalesSummary() {
    const todayStr = new Date().toISOString().split("T")[0];
    const activeOrders = this.orders.filter(o => o.status !== "CANCELLED");
    const todayOrders = activeOrders.filter(o => o.createdAt.startsWith(todayStr));

    const totalSales = todayOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
    const billedOrders = todayOrders.filter(o => o.status === "BILLED");
    const pendingOrders = todayOrders.filter(o => o.status === "PENDING");
    const billedSales = billedOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
    const pendingSales = pendingOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);

    // Sales by route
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

    // Sales by agent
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

  // Filter Sales Analytics by multiple criteria (Employee, Route, Date Range, Specific Date)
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

    // Grouping by Date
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
      dailyTrend
    };
  }

  // Performance Metrics & Leaderboard Calculations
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

    // Sales staff stats
    const salesAgents = this.users.filter(u => u.role === "FIELD_AGENT");
    const agentStats = salesAgents.map(agent => {
      const agentOrders = filteredOrders.filter(o => o.agentId === agent.id);
      const totalSales = agentOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
      const ordersCount = agentOrders.length;
      
      const distinctShops = new Set(agentOrders.map(o => o.shopId)).size;
      const newShopsCreated = this.shops.filter(s => s.createdBy === agent.id).length;

      return {
        agentId: agent.id,
        name: agent.fullName,
        username: agent.username,
        phone: agent.phone,
        totalSales,
        ordersCount,
        shopsVisited: distinctShops,
        newShopsCreated,
        isActive: agent.isActive
      };
    });

    agentStats.sort((a, b) => b.totalSales - a.totalSales);
    const topPerformer = agentStats.length > 0 && agentStats[0].totalSales > 0 ? agentStats[0] : null;

    // Billing staff stats
    const billingStaff = this.users.filter(u => u.role === "BILLING_STAFF");
    const billingStats = billingStaff.map(staff => {
      const billedOrders = this.orders.filter(o => o.status === "BILLED");
      return {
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
      totalOrders: filteredOrders.length
    };
  }

  // Stock & Sales Date-Range Report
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
