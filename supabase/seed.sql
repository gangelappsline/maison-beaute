-- =============================================================
-- MAISON BEAUTÉ · Datos iniciales
-- Ejecutar después de schema.sql.
-- =============================================================

insert into public.professionals (nombre, especialidad, activo) values
  ('Valeria Morales', 'Coloración & styling', true),
  ('Renata López', 'Maquillaje & novias', true),
  ('Camila Torres', 'Uñas & nail art', true),
  ('Andrea Ruiz', 'Tratamientos faciales', true);

insert into public.services (nombre, descripcion, precio, duracion, categoria, imagen_url, activo, destacado) values
  ('Corte & styling', 'Un corte diseñado para tu rostro y estilo, seguido de un styling que realza tu belleza natural.', 650, 60, 'Cabello', '/images/service-hair.jpg', true, true),
  ('Coloración premium', 'Tintes, balayage y mechas con fórmulas de alta calidad y una asesoría de color personalizada.', 1450, 180, 'Cabello', '/images/service-hair.jpg', true, false),
  ('Manicure spa', 'Cuidado completo de manos y uñas con esmaltado tradicional o gel y un momento de relajación.', 420, 60, 'Uñas', '/images/service-nails.jpg', true, true),
  ('Maquillaje social', 'Maquillaje profesional para eventos, sesiones o una ocasión especial, con acabado natural y luminoso.', 950, 90, 'Maquillaje', '/images/service-makeup.jpg', true, true),
  ('Ritual facial glow', 'Limpieza profunda, exfoliación e hidratación para devolverle luminosidad y frescura a tu piel.', 890, 75, 'Faciales', '/images/service-facial.jpg', true, true),
  ('Pedícure spa', 'Un ritual de bienestar para tus pies con exfoliación, hidratación y esmaltado impecable.', 480, 60, 'Uñas', '/images/service-nails.jpg', true, false),
  ('Maquillaje de novia', 'Incluye prueba de maquillaje, diseño personalizado y aplicación el día de tu evento.', 2200, 120, 'Maquillaje', '/images/service-makeup.jpg', true, false),
  ('Tratamiento reafirmante', 'Terapia facial con activos nutritivos y masaje para mejorar la textura y firmeza de la piel.', 1250, 90, 'Faciales', '/images/service-facial.jpg', true, false);

insert into public.courses (titulo, descripcion, precio, fecha_inicio, cupos_disponibles, duracion, nivel, imagen_url, temario, activo) values
  (
    'Coloración & balayage',
    'Domina las técnicas de color más solicitadas: diagnóstico, aplicación, fórmulas y cuidado posterior.',
    4850, '2027-01-12', 6, '8 semanas · 24 h', 'Intermedio', '/images/academy-hair.jpg',
    array['Teoría del color y diagnóstico', 'Fundamentos de balayage', 'Mechas y rubios', 'Corrección de color', 'Práctica en modelo', 'Certificación final'], true
  ),
  (
    'Maquillaje profesional',
    'Aprende a crear looks impecables para novias, eventos y editoriales, de la base al toque final.',
    5600, '2027-01-19', 4, '10 semanas · 30 h', 'Todos los niveles', '/images/academy-makeup.jpg',
    array['Preparación y análisis de piel', 'Base y corrección', 'Diseño de cejas', 'Ojos y difuminados', 'Maquillaje de novia', 'Portafolio y práctica profesional'], true
  ),
  (
    'Nail art & gel',
    'Desarrolla precisión, creatividad y técnica en manicure, gel y diseños de autor.',
    3200, '2027-02-02', 8, '6 semanas · 18 h', 'Principiante', '/images/service-nails.jpg',
    array['Anatomía y preparación de la uña', 'Esmaltado tradicional', 'Aplicación de gel', 'Diseños minimalistas', 'Nail art avanzado', 'Atención y experiencia al cliente'], true
  ),
  (
    'Styling & peinados',
    'Crea peinados versátiles y duraderos para novias, eventos y contenido de moda.',
    3900, '2027-02-09', 5, '7 semanas · 21 h', 'Intermedio', '/images/service-hair.jpg',
    array['Herramientas y productos', 'Ondas de celebridad', 'Recogidos estructurales', 'Peinados de novia', 'Styling editorial', 'Práctica y portafolio'], true
  );
