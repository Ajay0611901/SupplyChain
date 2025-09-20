import type { Shipment } from './types';

export const mockShipments: Shipment[] = [
  {
    id: 'SHP-001',
    product: 'Microcontrollers',
    origin: 'Taipei, Taiwan',
    destination: 'Guadalajara, Mexico',
    status: 'In Transit',
    estimatedArrival: '3 days',
    history: [
      {
        status: 'In Transit',
        location: 'Pacific Ocean',
        timestamp: '2024-07-29T10:00:00Z',
      },
      {
        status: 'Departed Origin',
        location: 'Port of Taipei',
        timestamp: '2024-07-28T18:30:00Z',
      },
      {
        status: 'Pending',
        location: 'Supplier Warehouse',
        timestamp: '2024-07-27T09:00:00Z',
      },
    ],
  },
  {
    id: 'SHP-002',
    product: 'OLED Displays',
    origin: 'Seoul, South Korea',
    destination: 'Austin, USA',
    status: 'Delayed',
    estimatedArrival: '5 days (was 2)',
    history: [
      {
        status: 'Delayed',
        location: 'Port of Long Beach, USA',
        timestamp: '2024-07-30T02:00:00Z',
      },
       {
        status: 'Customs Clearance',
        location: 'Port of Long Beach, USA',
        timestamp: '2024-07-29T14:00:00Z',
      },
      {
        status: 'Arrived at Port',
        location: 'Port of Long Beach, USA',
        timestamp: '2024-07-29T08:00:00Z',
      },
       {
        status: 'In Transit',
        location: 'Pacific Ocean',
        timestamp: '2024-07-26T12:00:00Z',
      },
      {
        status: 'Departed Origin',
        location: 'Port of Incheon',
        timestamp: '2024-07-25T20:00:00Z',
      },
    ],
  },
  {
    id: 'SHP-003',
    product: 'Battery Cells',
    origin: 'Shenzhen, China',
    destination: 'Berlin, Germany',
    status: 'Delivered',
    estimatedArrival: 'Delivered',
    history: [
      {
        status: 'Delivered',
        location: 'Customer Facility, Berlin',
        timestamp: '2024-07-28T11:00:00Z',
      },
      {
        status: 'Out for Delivery',
        location: 'Berlin Distribution Center',
        timestamp: '2024-07-28T07:00:00Z',
      },
      {
        status: 'In Transit',
        location: 'Hamburg, Germany',
        timestamp: '2024-07-27T15:00:00Z',
      },
      {
        status: 'Departed Origin',
        location: 'Port of Shenzhen',
        timestamp: '2024-07-15T12:00:00Z',
      },
    ],
  },
];
