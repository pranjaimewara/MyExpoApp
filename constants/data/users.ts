export type User = {
  id: string;
  name: string;
  dob: string;
  age: number;
  f_name: string;
  m_name: string;
  address: string;
  number: string;
  email: string;
};

export const USERS: User[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    dob: '1990-04-12',
    age: 35,
    f_name: 'Robert Johnson',
    m_name: 'Emily Johnson',
    address: '123 Maple St, Springfield, IL',
    number: '+1-312-555-0101',
    email: 'alice.johnson@example.com',
  },
  {
    id: '2',
    name: 'Brian Smith',
    dob: '1985-11-03',
    age: 39,
    f_name: 'Thomas Smith',
    m_name: 'Laura Smith',
    address: '45 Oak Ave, Portland, OR',
    number: '+1-503-555-0102',
    email: 'brian.smith@example.com',
  },
  {
    id: '3',
    name: 'Carla Mendes',
    dob: '1997-07-21',
    age: 28,
    f_name: 'Miguel Mendes',
    m_name: 'Ana Mendes',
    address: '9 Avenida Central, Lisbon, PT',
    number: '+351-21-555-0103',
    email: 'carla.mendes@example.com',
  },
  {
    id: '4',
    name: 'David Lee',
    dob: '2000-01-15',
    age: 25,
    f_name: 'Samuel Lee',
    m_name: 'Grace Lee',
    address: '78 Elm St, San Francisco, CA',
    number: '+1-415-555-0104',
    email: 'david.lee@example.com',
  },
  {
    id: '5',
    name: 'Elena Petrova',
    dob: '1992-09-30',
    age: 33,
    f_name: 'Igor Petrov',
    m_name: 'Marina Petrova',
    address: '12 Nevsky Prospekt, St. Petersburg, RU',
    number: '+7-812-555-0105',
    email: 'elena.petrova@example.com',
  },
  {
    id: '6',
    name: 'Frank Osei',
    dob: '1988-05-09',
    age: 37,
    f_name: 'Kwame Osei',
    m_name: 'Akosua Osei',
    address: '34 Kumasi Rd, Accra, GH',
    number: '+233-30-555-0106',
    email: 'frank.osei@example.com',
  },
  {
    id: '7',
    name: 'Grace Tan',
    dob: '1995-12-02',
    age: 29,
    f_name: 'Michael Tan',
    m_name: 'Sophie Tan',
    address: '200 Orchard Rd, Singapore',
    number: '+65-6222-0107',
    email: 'grace.tan@example.com',
  },
  {
    id: '8',
    name: 'Hiroshi Nakamura',
    dob: '1979-06-17',
    age: 46,
    f_name: 'Koji Nakamura',
    m_name: 'Yumi Nakamura',
    address: '5-2 Chōfu, Tokyo, JP',
    number: '+81-3-5555-0108',
    email: 'hiroshi.nakamura@example.com',
  },
  {
    id: '9',
    name: 'Isabella Rossi',
    dob: '2003-02-28',
    age: 22,
    f_name: 'Luca Rossi',
    m_name: 'Maria Rossi',
    address: 'Via Roma 1, Milan, IT',
    number: '+39-02-555-0109',
    email: 'isabella.rossi@example.com',
  },
  {
    id: '10',
    name: 'Jonah Brown',
    dob: '1999-10-06',
    age: 26,
    f_name: 'Ethan Brown',
    m_name: 'Rachel Brown',
    address: '221B Baker St, London, UK',
    number: '+44-20-5555-0110',
    email: 'jonah.brown@example.com',
  },
];

export default USERS;

