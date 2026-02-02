export const mockBookings = [
  {
    id: 'BK-8821',
    status: 'confirmed',
    dateTime: 'Tomorrow, 10:00 AM',
    service: 'Full Home Rewiring',
    provider: { name: 'Mike Reynolds', role: 'Electrician', initials: 'MR', certified: true },
    price: 350,
    avatarColor: '#22c55e',
  },
  {
    id: 'BK-8822',
    status: 'pending',
    dateTime: 'Oct 24, 2:30 PM',
    service: 'Emergency Pipe Repair',
    provider: { name: 'Sarah Jenkins', role: 'Plumber', initials: 'SJ', certified: false },
    price: 180,
    avatarColor: '#f97316',
  },
  {
    id: 'BK-8810',
    status: 'done',
    dateTime: 'Oct 12, 9:00 AM',
    service: 'Lawn Maintenance',
    provider: { name: 'David Green', role: 'Gardener', initials: 'DG', certified: false },
    price: 75,
    avatarColor: '#10b981',
  },
  {
    id: 'BK-8805',
    status: 'done',
    dateTime: 'Oct 05, 1:00 PM',
    service: 'AC Filter Replacement',
    provider: { name: 'TechPros LLC', role: null, initials: 'TP', certified: false },
    price: 45,
    avatarColor: '#3b82f6',
  },
];

export const mockChatMessages = [
  {
    id: '1',
    sender: 'provider',
    text: "Hi there! I'm confirming our appointment for tomorrow at 10:00 AM. I'll be bringing all the necessary tools and the wiring kits we discussed.",
    time: '10:45 AM',
    date: 'OCTOBER 22, 2023',
  },
  {
    id: '2',
    sender: 'user',
    text: 'Great, thanks Mike! Just to confirm, do you need access to the attic or just the main electrical panel in the basement?',
    time: '10:48 AM',
    read: true,
  },
  {
    id: '3',
    sender: 'provider',
    text: "I'll definitely need access to the attic for the upstairs circuits. Also, if you could clear the area around the main panel, that would be very helpful!",
    time: '10:50 AM',
  },
];
