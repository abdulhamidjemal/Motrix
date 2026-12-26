export const STAGES = ['Vehicle received', 'Initial inspection', 'Diagnosis', 'Customer approval', 'Repair in progress', 'Quality check', 'Ready for collection', 'Delivered']
export const READY = STAGES.indexOf('Ready for collection')
export const APPROVAL = STAGES.indexOf('Customer approval')

export const PARTS = ['Brake pads', 'Brake fluid', 'Engine oil (1 L)', 'Oil filter', 'Air filter', '12V battery', 'Spark plug']

const job = (id, vehicle, plate, customer, phone, title, description, priority, stage, date, extra = {}) =>
  ({ id, vehicle, plate, customer, phone, title, description, priority, stage, date, approved: stage > APPROVAL, inspection: '', diagnosis: '', notes: '', parts: [], ...extra })

export const INITIAL = {
  jobs: [
    job('R-1042', 'Toyota Corolla 2018', 'AA 3-45821', 'Hana Bekele', '0911 000 001', 'Brake noise and weak braking', 'Squealing when stopping; pedal feels soft.', 'High', 4, '2026-12-23', { diagnosis: 'Front pads worn.', parts: [{ name: 'Brake pads', qty: 1 }] }),
    job('R-1043', 'Hyundai Tucson 2020', 'OR 3-11207', 'Dawit Alemu', '0911 000 002', 'Engine warning light', 'Warning light stays on, rough idle.', 'Medium', 2, '2026-12-23'),
    job('R-1044', 'Suzuki Dzire 2021', 'AA 2-90314', 'Sara Tesfaye', '0911 000 003', 'Scheduled oil change', 'Oil and filter service.', 'Low', 0, '2026-12-26'),
    job('R-1031', 'Toyota Hilux 2016', 'OR 3-55018', 'Kebede Girma', '0911 000 004', 'Battery replacement', 'Car did not start.', 'Medium', 7, '2026-12-15', { parts: [{ name: '12V battery', qty: 1 }] }),
  ],
  notifications: [
    { id: 1, text: 'R-1042 marked high priority.', jobId: 'R-1042', read: false },
    { id: 2, text: 'New job R-1044 assigned to you.', jobId: 'R-1044', read: false },
  ],
  profile: { name: 'Demo Mechanic', phone: '0900 000 000', specialty: 'Brakes and diagnostics', availability: 'Available' },
}
