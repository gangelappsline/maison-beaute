export const business = {
  name: 'MAISON BEAUTÉ',
  email: 'hola@maisonbeaute.mx',
  phone: '+52 55 1234 5678',
  phoneHref: '+525512345678',
  location: 'Ciudad de México, México',
  instagram: 'https://www.instagram.com/',
  facebook: 'https://www.facebook.com/',
  whatsapp: 'https://wa.me/525512345678',
};

export const navLinks = [
  { label: 'Inicio', to: '/' },
  { label: 'Servicios', to: '/servicios' },
  { label: 'Academia', to: '/cursos' },
  { label: 'Nosotros', to: '/#nosotros' },
  { label: 'Contacto', to: '/#contacto' },
];

export const serviceCategories = ['Todos', 'Cabello', 'Uñas', 'Maquillaje', 'Faciales'];

export const bookingTimes = [
  '09:00', '10:00', '11:00', '12:00', '13:00', '14:00',
  '15:00', '16:00', '17:00', '18:00',
];

export const statusLabels = {
  pendiente: 'Pendiente',
  confirmada: 'Confirmada',
  cancelada: 'Cancelada',
} as const;
