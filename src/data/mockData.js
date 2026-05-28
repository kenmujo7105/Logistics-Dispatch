// ── Mock Users for Authentication ──
export const mockUsers = [
  { id: 1, username: 'admin',      password: 'admin123',    role: 'Manager',    fullName: 'Sarah Johnson',   email: 'sarah@dispatch.io' },
  { id: 2, username: 'dispatcher', password: 'dispatch123', role: 'Dispatcher', fullName: 'Mike Chen',       email: 'mike@dispatch.io' },
  { id: 3, username: 'driver1',    password: 'driver123',   role: 'Driver',     fullName: 'James Rodriguez', email: 'james@dispatch.io' },
];

// ── Mock Drivers ──
export const mockDrivers = [
  { id: 1,  name: 'James Rodriguez', license: 'DL-2024-001', phone: '(555) 101-2001', address: '142 Maple Ave, Springfield',  active: true },
  { id: 2,  name: 'Linda Park',      license: 'DL-2024-002', phone: '(555) 101-2002', address: '88 Oak Street, Riverside',    active: true },
  { id: 3,  name: 'Carlos Mendez',   license: 'DL-2024-003', phone: '(555) 101-2003', address: '310 Pine Blvd, Lakewood',     active: false },
  { id: 4,  name: 'Aisha Patel',     license: 'DL-2024-004', phone: '(555) 101-2004', address: '55 Cedar Lane, Brookfield',   active: true },
  { id: 5,  name: 'Tom Nguyen',      license: 'DL-2024-005', phone: '(555) 101-2005', address: '700 Birch Road, Greendale',   active: true },
  { id: 6,  name: 'Emily Davis',     license: 'DL-2024-006', phone: '(555) 101-2006', address: '1200 Elm St, Fairview',       active: false },
];

// ── Mock Vehicles ──
export const mockVehicles = [
  { id: 1, plateNumber: 'TRK-4501', model: 'Freightliner Cascadia', year: 2023, status: 'Ready',       assignedDriver: 'James Rodriguez' },
  { id: 2, plateNumber: 'TRK-4502', model: 'Kenworth T680',         year: 2022, status: 'Ready',       assignedDriver: 'Linda Park' },
  { id: 3, plateNumber: 'TRK-4503', model: 'Peterbilt 579',         year: 2021, status: 'Maintenance', assignedDriver: null },
  { id: 4, plateNumber: 'VAN-1101', model: 'Mercedes Sprinter',     year: 2024, status: 'Ready',       assignedDriver: 'Aisha Patel' },
  { id: 5, plateNumber: 'VAN-1102', model: 'Ford Transit 350',      year: 2023, status: 'Broken',      assignedDriver: null },
  { id: 6, plateNumber: 'TRK-4504', model: 'Volvo VNL 860',         year: 2022, status: 'Maintenance', assignedDriver: null },
  { id: 7, plateNumber: 'VAN-1103', model: 'RAM ProMaster 3500',    year: 2024, status: 'Ready',       assignedDriver: 'Tom Nguyen' },
];

// ── Existing emails for uniqueness checks ──
export const existingEmails = [
  'sarah@dispatch.io',
  'mike@dispatch.io',
  'james@dispatch.io',
  'test@example.com',
];
