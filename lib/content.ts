import type { Lang, SOCIAL } from './site';

export type T = Record<Lang, string>;
type Shot = { src: string; alt: T };
/** The filter buttons above the projects. */
export const filters = {
  online: { en: 'Online now', es: 'En línea' },
  building: { en: 'Being built', es: 'En construcción' },
  health: { en: 'Health', es: 'Salud' },
  business: { en: 'Business', es: 'Negocios' },
  education: { en: 'Education', es: 'Educación' },
} satisfies Record<string, T>;
export type Filter = keyof typeof filters;

/** The projects in the scrolling tour on the home page, in order. */
export const tour = ['takiros', 'cheros-pos', 'tagi-academy', 'cuidacloud', 'brisalma-dental', 'dsa-course', 'logistics'];

export type Project = {
  slug: string;
  tags: Filter[];
  tile: { bg: string; fg: string; wide?: boolean; full?: boolean };
  /** Shown as "by Coreva Systems". */
  coreva?: boolean;
  /** Not finished yet, so its list says what it will do. */
  building?: boolean;
  /** A drawing, for a product with no screens to show yet. */
  art?: string;
  social?: keyof typeof SOCIAL;
  name: T;
  line: T;
  status: T;
  shot?: Shot;
  gallery?: (Shot & { caption: T; h?: number })[];
  /** Names of the clips in public/video, without the extension. */
  demo?: { desk: string; phone: string; w: number; h: number };
  points?: T[];
  problem: T;
  built: T[];
  decisions: { title: T; body: T }[];
  flow?: T[];
  stack: string[];
  links: { label: T; href: string }[];
};

const live: T = { en: 'Open the live site', es: 'Abrir el sitio' };

export const projects: Project[] = [
  {
    slug: 'takiros',
    tags: ['building', 'business'],
    tile: { bg: '#f2543d', fg: '#000', wide: true },
    name: { en: 'Takiros', es: 'Takiros' },
    line: {
      en: 'An online store for Takiros Drinks and Snacks, a restaurant in Ahuachapán, El Salvador.',
      es: 'Una tienda en línea para Takiros Drinks and Snacks, un restaurante en Ahuachapán, El Salvador.',
    },
    status: { en: 'The store works and is in testing before it opens.', es: 'La tienda funciona y está en pruebas antes de abrir.' },
    coreva: true,
    demo: { desk: 'takiros', phone: 'takiros-phone', w: 1134, h: 708 },
    problem: {
      en: 'Takiros takes its orders by hand, over the phone and on WhatsApp. The goal is for customers to order straight from the restaurant and see how their order is going.',
      es: 'Takiros toma sus pedidos a mano, por teléfono y WhatsApp. La meta es que el cliente pida directo al restaurante y vea cómo va su pedido.',
    },
    built: [
      { en: 'An opening where the best-known dish comes together in 3D, one ingredient at a time, as you scroll.', es: 'Una entrada donde el platillo más conocido se arma en 3D, ingrediente por ingrediente, mientras bajas.' },
      { en: 'The full menu on a 3D turntable, or as a plain list, with sizes, prices and sold-out dishes.', es: 'El menú completo en una mesa giratoria en 3D, o como lista, con tamaños, precios y platillos agotados.' },
      { en: 'Pickup and delivery orders, with delivery zones, that reach the restaurant as a finished WhatsApp message.', es: 'Pedidos para llevar y a domicilio, con zonas de entrega, que llegan al restaurante como un mensaje de WhatsApp ya escrito.' },
      { en: 'Links for each table, ready for QR codes.', es: 'Enlaces para cada mesa, listos para códigos QR.' },
      { en: 'Next: the kitchen’s order board and live order status.', es: 'Lo que sigue: el tablero de pedidos de la cocina y el estado del pedido en vivo.' },
    ],
    decisions: [
      {
        title: { en: 'Keep WhatsApp', es: 'Conservar WhatsApp' },
        body: {
          en: 'The restaurant already answers its customers there. The store writes a clear order with the total, and nobody has to learn a new app on day one.',
          es: 'El restaurante ya atiende a sus clientes ahí. La tienda escribe un pedido claro con el total, y nadie tiene que aprender otra app el primer día.',
        },
      },
      {
        title: { en: 'One template for many stores', es: 'Una plantilla para muchas tiendas' },
        body: {
          en: 'The menu, prices, hours and zones live in one settings file. The next store on Cheros starts from the same code.',
          es: 'El menú, los precios, el horario y las zonas están en un archivo de ajustes. La próxima tienda de Cheros parte del mismo código.',
        },
      },
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Three.js', 'Vercel'],
    links: [],
  },
  {
    slug: 'cheros-pos',
    tags: ['building', 'business'],
    tile: { bg: '#ffc02e', fg: '#000' },
    name: { en: 'Cheros POS', es: 'Cheros POS' },
    line: {
      en: 'A point of sale for small shops and restaurants in Latin America.',
      es: 'Un punto de venta para tiendas y restaurantes pequeños de Latinoamérica.',
    },
    status: { en: 'The website is online with a waiting list. I’m building the system behind it.', es: 'El sitio está en línea con lista de espera. Estoy construyendo el sistema.' },
    demo: { desk: 'cheros-pos', phone: 'cheros-pos-phone', w: 1134, h: 708 },
    shot: { src: '/shots/cheros-pos.webp', alt: { en: 'Cheros prototype: ink-drawn characters behind a counter made of the letters of the name', es: 'Prototipo de Cheros: personajes dibujados detrás de un mostrador hecho con las letras del nombre' } },
    coreva: true,
    problem: {
      en: 'Small businesses take orders by WhatsApp, at the counter and through delivery apps, and none of it ends up in one place. I’m designing one simple system for selling, stock and delivery.',
      es: 'Los negocios pequeños reciben pedidos por WhatsApp, en el mostrador y por apps de entrega, y nada queda en un solo lugar. Estoy diseñando un sistema sencillo para ventas, inventario y entregas.',
    },
    built: [
      { en: 'The brand: a logo and a cast of characters, each with a job in the shop.', es: 'La marca: un logo y un elenco de personajes, cada uno con su trabajo en el negocio.' },
      { en: 'A website where you can ring up a sale and watch it reach the kitchen, delivery and the owner, with sample data.', es: 'Un sitio donde puedes cobrar una venta y ver cómo llega a la cocina, a la entrega y a la dueña, con datos de ejemplo.' },
      { en: 'A waiting list for business owners.', es: 'Una lista de espera para dueños de negocios.' },
      { en: 'The first online store on Cheros, for the restaurant Takiros, in testing.', es: 'La primera tienda en línea de Cheros, para el restaurante Takiros, en pruebas.' },
      { en: 'The start of the core: prices, delivery zones, order steps and rules that keep each store’s data apart, with 32 automated tests. It isn’t connected to the stores yet.', es: 'El inicio del núcleo: precios, zonas de entrega, pasos del pedido y reglas que separan los datos de cada tienda, con 32 pruebas automáticas. Todavía no está conectado a las tiendas.' },
      { en: 'Product research on the point-of-sale systems already used in El Salvador.', es: 'Investigación de los puntos de venta que ya se usan en El Salvador.' },
    ],
    decisions: [
      {
        title: { en: 'More than restaurants', es: 'Más que restaurantes' },
        body: {
          en: 'It started as an idea for restaurants. I widened it to stores and hardware shops, so each kind of business can see only what it uses.',
          es: 'Empezó como una idea para restaurantes. La amplié a tiendas y ferreterías, para que cada tipo de negocio vea solo lo que usa.',
        },
      },
      {
        title: { en: 'Test the idea before finishing the system', es: 'Probar la idea antes de terminar el sistema' },
        body: {
          en: 'A prototype people can tap gets better answers from shop owners than a list of features, and it costs much less to change.',
          es: 'Un prototipo que se puede tocar saca mejores respuestas de los dueños que una lista de funciones, y cuesta mucho menos cambiarlo.',
        },
      },
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'SVG'],
    social: 'cheros',
    links: [{ label: { en: 'Visit the website', es: 'Visitar el sitio' }, href: 'https://www.cherospos.com' }],
  },
  {
    slug: 'tagi-academy',
    tags: ['online', 'education'],
    tile: { bg: '#000', fg: '#fff' },
    name: { en: 'Tagi Academy', es: 'Tagi Academy' },
    line: {
      en: 'The online academy I’m opening with Coreva Systems. It’s in Spanish, and it goes from the first line of code to building AI agents.',
      es: 'La academia en línea que estoy abriendo con Coreva Systems. Es en español y va desde la primera línea de código hasta crear agentes de IA.',
    },
    status: { en: 'Waiting list open. Classes haven’t started.', es: 'Lista de espera abierta. Las clases no han empezado.' },
    demo: { desk: 'tagi-academy', phone: 'tagi-academy-phone', w: 1134, h: 716 },
    shot: { src: '/shots/tagi-academy.webp', alt: { en: 'Tagi Academy home page with a gray cat in a graduation cap and a sign-up form', es: 'Inicio de Tagi Academy con un gato gris con birrete y un formulario' } },
    coreva: true,
    problem: {
      en: 'People can ask AI for an app now, but knowing whether it came out right takes real foundations. I’m opening Tagi Academy as part of Coreva Systems, my software agency, to teach those foundations first, then programming with AI, then AI engineering.',
      es: 'Hoy cualquiera le puede pedir una app a la IA, pero saber si quedó bien requiere bases. Estoy abriendo Tagi Academy como parte de Coreva Systems, mi agencia de software, para enseñar primero esas bases, después a programar con IA y al final ingeniería de IA.',
    },
    built: [
      { en: 'The website, with a small lesson that shows the same program in Python and JavaScript.', es: 'El sitio web, con una lección corta que muestra el mismo programa en Python y JavaScript.' },
      { en: 'A waiting list saved in Supabase.', es: 'Una lista de espera guardada en Supabase.' },
      { en: 'The curriculum: fundamentals, programming with AI, and AI engineering, with AWS as a separate course.', es: 'El plan de estudios: fundamentos, programar con IA e ingeniería de IA, con AWS como curso aparte.' },
      { en: 'Animated videos made with code: SVG drawings move in JavaScript, Playwright captures the frames and FFmpeg joins them with the sound.', es: 'Videos animados hechos con código: dibujos SVG que se mueven con JavaScript, Playwright captura los cuadros y FFmpeg los une con el sonido.' },
    ],
    decisions: [
      {
        title: { en: 'The public key can only add', es: 'La llave pública solo puede agregar' },
        body: {
          en: 'The key in the website can add a sign-up and nothing else. It can’t read, change or delete the list, so finding it gives nobody access to people’s contacts.',
          es: 'La llave que usa el sitio puede agregar un registro y nada más. No puede leer, cambiar ni borrar la lista, así que encontrarla no le da a nadie los contactos.',
        },
      },
      {
        title: { en: 'Code instead of a video editor', es: 'Código en vez de un editor de video' },
        body: {
          en: 'Because each video is a program, I can change a line of text or reuse a character without starting over.',
          es: 'Como cada video es un programa, puedo cambiar un texto o reutilizar un personaje sin empezar de cero.',
        },
      },
    ],
    stack: ['JavaScript', 'Supabase', 'PostgreSQL', 'Vercel', 'SVG', 'Playwright', 'FFmpeg', 'Python'],
    social: 'tagi',
    links: [{ label: live, href: 'https://tagiacademy.com' }],
  },
  {
    slug: 'coreva-systems',
    tags: ['online', 'business'],
    tile: { bg: '#dcd3ff', fg: '#000', wide: true },
    name: { en: 'Coreva Systems', es: 'Coreva Systems' },
    line: {
      en: 'My software agency. I build websites, online stores and automation for small businesses in the US and Latin America.',
      es: 'Mi agencia de software. Construyo sitios web, tiendas en línea y automatizaciones para negocios pequeños en Estados Unidos y Latinoamérica.',
    },
    status: { en: 'I’m the founder. A new version of the site is on the way.', es: 'Soy el fundador. Viene una nueva versión del sitio.' },
    points: [
      { en: 'Websites and online stores', es: 'Sitios web y tiendas en línea' },
      { en: 'Software products', es: 'Productos de software' },
      { en: 'Automation and AI', es: 'Automatización e IA' },
      { en: 'Tagi Academy, our coding school', es: 'Tagi Academy, nuestra escuela de programación' },
      { en: 'English and Spanish', es: 'Inglés y español' },
    ],
    problem: {
      en: 'A small business needs a site that brings in customers, and it needs to know the price before calling anyone. I built the agency’s own site to work that way.',
      es: 'Un negocio pequeño necesita un sitio que traiga clientes, y saber el precio antes de llamar a nadie. Construí el sitio de la agencia para que funcione así.',
    },
    built: [
      { en: 'A site in English and Spanish, with pages for each service and industry.', es: 'Un sitio en inglés y español, con páginas por servicio e industria.' },
      { en: 'Checkout with Stripe, and booking for calls.', es: 'Pagos con Stripe y reservas de llamadas.' },
      { en: 'Admin routes for invoices and identity checks.', es: 'Rutas de administración para facturas y verificación de identidad.' },
    ],
    decisions: [
      {
        title: { en: 'Two markets, one codebase', es: 'Dos mercados, un solo código' },
        body: {
          en: 'The US and Latin America have different prices and languages. Both live in the same project, so a fix reaches both at once.',
          es: 'Estados Unidos y Latinoamérica tienen precios e idiomas distintos. Los dos viven en el mismo proyecto, así que un arreglo llega a ambos.',
        },
      },
      {
        title: { en: 'An order counts only when it’s paid', es: 'Un pedido cuenta solo cuando está pagado' },
        body: {
          en: 'Some payment methods finish checkout before the money arrives. The server verifies Stripe’s signature and waits for the paid status before it does anything.',
          es: 'Algunos métodos terminan el proceso antes de que llegue el dinero. El servidor verifica la firma de Stripe y espera el estado de pagado antes de hacer algo.',
        },
      },
    ],
    stack: ['Next.js', 'React', 'Stripe', 'Supabase', 'React Hook Form', 'Cal.com', 'Framer Motion', 'Vercel'],
    social: 'coreva',
    links: [
      { label: live, href: 'https://www.corevasystems.com/en' },
      { label: { en: 'See the code', es: 'Ver el código' }, href: 'https://github.com/cordovacarlos22/corevasystems' },
    ],
  },
  {
    slug: 'cuidacloud',
    tags: ['building', 'health'],
    tile: { bg: '#d5e9fa', fg: '#14304a', full: true },
    name: { en: 'CuidaCloud', es: 'CuidaCloud' },
    line: {
      en: 'A SaaS for medical and dental clinics: schedule, patient records, payments and a patient portal in one place.',
      es: 'Un SaaS para clínicas médicas y dentales: agenda, expedientes, pagos y portal del paciente en un solo lugar.',
    },
    status: {
      en: 'I’m building it right now. Two demo clinics show where it’s going.',
      es: 'Lo estoy construyendo ahora. Dos clínicas de demostración muestran hacia dónde va.',
    },
    art: '/nubi.svg',
    building: true,
    coreva: true,
    points: [
      { en: 'Schedule and waitlist', es: 'Agenda y lista de espera' },
      { en: 'Patient records', es: 'Expedientes' },
      { en: 'Patient portal', es: 'Portal del paciente' },
      { en: 'WhatsApp reminders', es: 'Recordatorios por WhatsApp' },
      { en: 'Payments at the front desk', es: 'Pagos en recepción' },
      { en: 'Tooth chart for dentists', es: 'Odontograma para dentistas' },
    ],
    problem: {
      en: 'Many clinics in El Salvador keep patient records on paper and take appointments by phone or WhatsApp. CuidaCloud will give each clinic its own site, patient portal and work panel, so an appointment moves from the first message to the payment without anyone copying it by hand.',
      es: 'Muchas clínicas en El Salvador guardan los expedientes en papel y agendan por teléfono o WhatsApp. CuidaCloud le dará a cada clínica su propio sitio, portal del paciente y panel de trabajo, para que una cita vaya del primer mensaje al pago sin que nadie la copie a mano.',
    },
    built: [
      { en: 'For the front desk: a schedule for every doctor, moved by dragging or with a button, and a waitlist for cancelled times.', es: 'Para recepción: la agenda de cada médico, que se mueve arrastrando o con un botón, y una lista de espera para las horas canceladas.' },
      { en: 'For doctors and dentists: the patient’s record, visit notes and a tooth chart in 3D.', es: 'Para médicos y dentistas: el expediente, las notas de la visita y un odontograma en 3D.' },
      { en: 'For patients: online booking and a portal with results, past visits and family accounts.', es: 'Para pacientes: citas en línea y un portal con resultados, visitas anteriores y cuentas familiares.' },
      { en: 'For the clinic’s owner: each role sees only what it needs, and payments are recorded at the front desk.', es: 'Para el dueño: cada rol ve solo lo que necesita, y los pagos quedan registrados en recepción.' },
    ],
    decisions: [
      {
        title: { en: 'One product, many clinics', es: 'Un producto, muchas clínicas' },
        body: {
          en: 'I designed it so every clinic shares the same app and the database keeps their data apart. Each clinic’s type switches its features on, so a dentist gets the tooth chart and a pediatrician doesn’t. A clinic can use our address, its own domain or its own separate database.',
          es: 'Lo diseñé para que todas las clínicas usen la misma app y la base de datos mantenga separados sus datos. El tipo de clínica activa sus funciones, así que un dentista tiene el odontograma y un pediatra no. Una clínica puede usar nuestra dirección, su propio dominio o su propia base de datos.',
        },
      },
      {
        title: { en: 'Ready for AWS without paying for it yet', es: 'Listo para AWS sin pagarlo todavía' },
        body: {
          en: 'The demos run on Vercel today. I planned the move to AWS (ECS Fargate, Aurora PostgreSQL, Cognito, S3 and EventBridge) and kept storage, queues and login behind interfaces, so moving is a migration and not a rewrite.',
          es: 'Hoy las demos corren en Vercel. Planeé el paso a AWS (ECS Fargate, Aurora PostgreSQL, Cognito, S3 y EventBridge) y dejé el almacenamiento, las colas y el login detrás de interfaces, para que mudarse sea una migración y no volver a escribirlo.',
        },
      },
      {
        title: { en: 'AI writes code, I decide what ships', es: 'La IA escribe código, yo decido qué se publica' },
        body: {
          en: 'I build it with Claude Code under fixed rules: a plan I approve before any code, automated tests and accessibility checks on every pull request, and I’m the one who reviews and merges.',
          es: 'Lo construyo con Claude Code y reglas fijas: un plan que apruebo antes de escribir código, pruebas automáticas y de accesibilidad en cada pull request, y solo yo hago el merge.',
        },
      },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Three.js', 'next-intl', 'Zod', 'Vitest', 'Playwright', 'axe', 'GitHub Actions', 'Vercel'],
    links: [
      { label: { en: 'Clínica Brisalma demo', es: 'Demo de Clínica Brisalma' }, href: 'https://brisalma.cuidacloud.com' },
      { label: { en: 'Brisalma Dental demo', es: 'Demo de Brisalma Dental' }, href: 'https://brisalmadental.cuidacloud.com' },
    ],
    social: 'cuidacloud',
  },
  {
    slug: 'brisalma',
    tags: ['online', 'health'],
    tile: { bg: '#2b3a9f', fg: '#fff', wide: true },
    name: { en: 'Clínica Brisalma', es: 'Clínica Brisalma' },
    line: { en: 'A CuidaCloud demo: a made-up medical clinic with online booking, a patient portal and a schedule for the staff.', es: 'Una demo de CuidaCloud: una clínica médica inventada con citas en línea, portal del paciente y agenda para el personal.' },
    status: { en: 'The patient side is online with made-up patients. The clinic side comes next.', es: 'La parte del paciente está en línea con pacientes inventados. Sigue la parte de la clínica.' },
    coreva: true,
    demo: { desk: 'brisalma', phone: 'brisalma-phone', w: 1134, h: 708 },
    shot: { src: '/shots/cuidacloud-schedule.webp', alt: { en: 'CuidaCloud clinic schedule with three doctors side by side, the status of each patient and a waitlist', es: 'Agenda de CuidaCloud con tres médicos lado a lado, el estado de cada paciente y la lista de espera' } },
    gallery: [
      { src: '/shots/cuidacloud-portal.webp', alt: { en: 'Patient portal with the next appointment and buttons for each family member', es: 'Portal del paciente con la próxima cita y botones para cada familiar' }, caption: { en: 'One adult manages the whole family’s appointments and results.', es: 'Un adulto maneja las citas y los resultados de toda la familia.' } },
      { src: '/shots/cuidacloud-booking.webp', alt: { en: 'First of four booking steps, with services and prices', es: 'Primero de los cuatro pasos para agendar, con servicios y precios' }, caption: { en: 'Patients book in four steps and see the price first.', es: 'El paciente agenda en cuatro pasos y ve el precio primero.' } },
    ],
    problem: {
      en: 'A clinic owner can’t picture software from a list of features. This demo lets them book an appointment and open the portal like one of their own patients would.',
      es: 'El dueño de una clínica no se imagina un software con una lista de funciones. Esta demo le deja agendar una cita y abrir el portal como lo haría un paciente suyo.',
    },
    built: [
      { en: 'A home page that starts with who the appointment is for: you, your children or your pregnancy.', es: 'Un inicio que empieza por para quién es la cita: usted, sus hijos o su embarazo.' },
      { en: 'Online booking in four steps, and a portal with results, past visits and family accounts.', es: 'Citas en línea en cuatro pasos, y un portal con resultados, visitas anteriores y cuentas familiares.' },
      { en: 'A schedule for the front desk by day and by week, with a waitlist.', es: 'Una agenda para recepción por día y por semana, con lista de espera.' },
    ],
    decisions: [
      {
        title: { en: 'A time slot works like a movie seat', es: 'Una hora funciona como un asiento de cine' },
        body: {
          en: 'When a patient picks a time, it’s held for five minutes with a visible countdown. If they leave, it goes back on the calendar.',
          es: 'Cuando el paciente escoge una hora, se le guarda cinco minutos con un contador a la vista. Si se va, la hora vuelve al calendario.',
        },
      },
      {
        title: { en: 'No real health data', es: 'Sin datos reales de salud' },
        body: {
          en: 'The demo has no database. Everything is sample data that stays in the visitor’s browser, and every page says so.',
          es: 'La demo no tiene base de datos. Todo son datos de ejemplo que se quedan en el navegador del visitante, y cada página lo dice.',
        },
      },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'next-intl', 'Zod', 'Vitest', 'Playwright', 'axe', 'GitHub Actions', 'Vercel'],
    links: [{ label: { en: 'Try the demo', es: 'Probar la demo' }, href: 'https://brisalma.cuidacloud.com' }],
  },
  {
    slug: 'brisalma-dental',
    tags: ['online', 'health'],
    tile: { bg: '#f9cfdc', fg: '#4a0f2e' },
    name: { en: 'Brisalma Dental', es: 'Brisalma Dental' },
    line: { en: 'A CuidaCloud demo for dentists, with appointment times on a smile and a tooth chart in 3D.', es: 'Una demo de CuidaCloud para dentistas, con las horas en una sonrisa y un odontograma en 3D.' },
    status: { en: 'The patient side is online with made-up patients. The clinic side comes next.', es: 'La parte del paciente está en línea con pacientes inventados. Sigue la parte de la clínica.' },
    coreva: true,
    demo: { desk: 'brisalma-dental', phone: 'brisalma-dental-phone', w: 1134, h: 708 },
    shot: { src: '/shots/cuidacloud-teeth.webp', alt: { en: 'Tooth chart in 3D', es: 'Odontograma en 3D' } },
    gallery: [
      { src: '/shots/cuidacloud-teeth.webp', alt: { en: 'Tooth chart in 3D with a filling in blue and a cavity and an extraction in red', es: 'Odontograma en 3D con un relleno en azul y una caries y una extracción en rojo' }, caption: { en: 'The dental module has a tooth chart in 3D. Blue is done and red is left to do.', es: 'El módulo dental tiene un odontograma en 3D. Azul es lo hecho y rojo lo que falta.' } },
    ],
    problem: {
      en: 'Dentists need things a general clinic doesn’t: a chart of every tooth, treatment plans, and dates that work for patients who fly in from another country.',
      es: 'Los dentistas necesitan cosas que una clínica general no: el estado de cada diente, planes de tratamiento y fechas para pacientes que viajan desde otro país.',
    },
    built: [
      { en: 'A home page where each tooth is a time you can book.', es: 'Un inicio donde cada diente es una hora que se puede agendar.' },
      { en: 'A tooth chart in 3D that turns with a finger or the mouse, with a flat version too.', es: 'Un odontograma en 3D que gira con el dedo o el mouse, y también una versión plana.' },
      { en: 'A page for traveling patients with how many days and trips each treatment takes.', es: 'Una página para pacientes que viajan, con los días y viajes que toma cada tratamiento.' },
    ],
    decisions: [
      {
        title: { en: 'Same code, different clinic', es: 'El mismo código, otra clínica' },
        body: {
          en: 'Both demos run from one codebase. A settings file changes the name, the colors, the services and the dental tools, which is how CuidaCloud will add each new clinic.',
          es: 'Las dos demos usan el mismo código. Un archivo de configuración cambia el nombre, los colores, los servicios y las herramientas dentales, y así agregará CuidaCloud cada clínica nueva.',
        },
      },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Three.js', 'next-intl', 'Zod', 'Vitest', 'Playwright', 'axe', 'GitHub Actions', 'Vercel'],
    links: [{ label: { en: 'Try the demo', es: 'Probar la demo' }, href: 'https://brisalmadental.cuidacloud.com' }],
  },
  {
    slug: 'dsa-course',
    tags: ['online', 'education'],
    tile: { bg: '#0a66b0', fg: '#fff', wide: true },
    name: { en: 'DSA in JavaScript', es: 'DSA en JavaScript' },
    line: {
      en: 'A course app for data structures and algorithms, where you watch each step move and run the code on the page.',
      es: 'Una app para aprender estructuras de datos y algoritmos, donde ves cada paso moverse y corres el código en la página.',
    },
    status: { en: 'Free beta. 6 of 24 modules are open.', es: 'Beta gratis. 6 de 24 módulos abiertos.' },
    demo: { desk: 'dsa-course', phone: 'dsa-course-phone', w: 1134, h: 708 },
    shot: { src: '/shots/dsa-course.webp', alt: { en: 'Home page of the DSA in JavaScript course', es: 'Inicio del curso DSA en JavaScript' } },
    problem: {
      en: 'I studied algorithms between long shifts, and many of my classes were watching someone else write code. I built the course I wanted then: short lessons, animations you control and code you can change.',
      es: 'Estudié algoritmos entre turnos largos, y muchas de mis clases eran ver a otra persona escribir código. Construí el curso que quería en ese momento: lecciones cortas, animaciones que controlas y código que puedes cambiar.',
    },
    built: [
      { en: 'Step-by-step animations with play, pause and back, tied to the line of code that is running.', es: 'Animaciones paso a paso con reproducir, pausar y regresar, ligadas a la línea de código que se ejecuta.' },
      { en: 'An editor in every lesson, so nothing needs to be installed.', es: 'Un editor en cada lección, sin instalar nada.' },
      { en: 'Quizzes and timed exercises, with a language switch between English and Spanish.', es: 'Quizzes y ejercicios con tiempo, con cambio de idioma entre inglés y español.' },
    ],
    decisions: [
      {
        title: { en: 'Content is checked like code', es: 'El contenido se revisa como el código' },
        body: {
          en: 'Lessons and exercises are files in the repo, and a validation script checks them before they’re published.',
          es: 'Las lecciones y los ejercicios son archivos del repositorio, y un script los valida antes de publicarlos.',
        },
      },
      {
        title: { en: 'The learner sets the pace', es: 'El estudiante marca el ritmo' },
        body: {
          en: 'I spent six years training truck drivers. People learn a hard skill in small steps, doing it themselves, so every animation can be stopped and stepped through.',
          es: 'Entrené choferes de camión durante seis años. La gente aprende algo difícil en pasos pequeños y haciéndolo, así que cada animación se puede detener y ver paso a paso.',
        },
      },
    ],
    stack: ['React', 'React Router', 'Tailwind CSS', 'CodeMirror', 'i18next', 'Zod', 'Docker', 'GitHub Actions', 'CodeQL', 'Vercel'],
    links: [
      { label: live, href: 'https://charliecodeacademy.com' },
      { label: { en: 'See the code', es: 'Ver el código' }, href: 'https://github.com/cordovacarlos22/dsa-course-app' },
    ],
  },
  {
    slug: 'logistics',
    tags: ['business'],
    tile: { bg: '#ff8f45', fg: '#000' },
    name: { en: 'Coreva Logistics', es: 'Coreva Logistics' },
    line: {
      en: 'A web dashboard, a mobile app and an API that read shipping documents from a photo.',
      es: 'Un panel web, una app móvil y una API que leen documentos de envío desde una foto.',
    },
    status: { en: 'Working prototype.', es: 'Prototipo funcional.' },
    demo: { desk: 'logistics', phone: 'logistics-driver', w: 1202, h: 672 },
    shot: { src: '/shots/logistics-map.webp', alt: { en: 'Dispatch dashboard with a map of trucks and trailers', es: 'Panel de despacho con un mapa de camiones y remolques' } },
    gallery: [
      { src: '/shots/logistics-map.webp', h: 756, alt: { en: 'Dispatch dashboard with a map of trucks and trailers and a list of their status', es: 'Panel de despacho con un mapa de camiones y remolques y la lista de su estado' }, caption: { en: 'Dispatch sees every truck and trailer on one map. The drivers here are sample accounts.', es: 'Despacho ve cada camión y remolque en un mapa. Los choferes son cuentas de ejemplo.' } },
      { src: '/shots/logistics-trailers.webp', h: 823, alt: { en: 'Trailer tracker with counts by place and a table of active trailers', es: 'Control de remolques con totales por lugar y una tabla de remolques activos' }, caption: { en: 'The trailer tracker shows what is at the plant, in the yard or on the road.', es: 'El control de remolques muestra qué está en la planta, en el patio o en camino.' } },
    ],
    problem: {
      en: 'Freight still moves on paper. The driver signs a bill of lading, dispatch calls to ask where the truck is, and someone types the same numbers again later. I know that routine from the driver’s seat, so I built the version I would want to use.',
      es: 'La carga todavía se mueve en papel. El chofer firma la carta de porte, despacho llama para preguntar dónde va el camión y después alguien vuelve a escribir los mismos números. Conozco esa rutina desde el volante, así que construí la versión que yo quisiera usar.',
    },
    built: [
      { en: 'A React dashboard for dispatch: loads, a live map, trailers, chat with drivers and analytics.', es: 'Un panel en React para despacho: cargas, mapa en vivo, remolques, chat con choferes y analítica.' },
      { en: 'A React Native app for drivers: active load, departure checklist, document scan, chat and delivery.', es: 'Una app en React Native para choferes: carga activa, lista de salida, escaneo de documentos, chat y entrega.' },
      { en: 'An Express API for the work that shouldn’t run on a phone or in a browser: reading documents, checking load photos and sending notifications.', es: 'Una API en Express para lo que no debe correr en el teléfono ni en el navegador: leer documentos, revisar fotos de la carga y enviar notificaciones.' },
    ],
    flow: [
      { en: 'The driver takes a photo of the bill of lading', es: 'El chofer toma una foto de la carta de porte' },
      { en: 'Amazon Textract reads the form', es: 'Amazon Textract lee el formulario' },
      { en: 'The API matches each label to a field', es: 'La API relaciona cada etiqueta con un campo' },
      { en: 'Dispatch sees the load', es: 'Despacho ve la carga' },
    ],
    decisions: [
      {
        title: { en: 'Every shipper names things differently', es: 'Cada empresa nombra las cosas a su manera' },
        body: {
          en: 'One form says “Trailer #” and another says “Vehicle ID No.” for the same number. The API matches label variations instead of exact words, and it was adjusted against a real bill of lading. If the trailer, M.F.O. or P.O. number is missing, the document stays pending for a person to check.',
          es: 'Un formulario dice “Trailer #” y otro “Vehicle ID No.” para el mismo número. La API busca variaciones de cada etiqueta en vez de palabras exactas, y la ajusté con una carta de porte real. Si falta el número de remolque, M.F.O. o P.O., el documento queda pendiente para que lo revise una persona.',
        },
      },
      {
        title: { en: 'One step at a time', es: 'Un paso a la vez' },
        body: {
          en: 'The pickup checklist unlocks each step only when the one before it is done, so nobody leaves without the signature, the photos or the seal.',
          es: 'La lista de recogida abre cada paso solo cuando el anterior está hecho, para que nadie salga sin la firma, las fotos o el sello.',
        },
      },
      {
        title: { en: 'Location only while there is a load', es: 'Ubicación solo mientras hay una carga' },
        body: {
          en: 'The app tracks the driver’s location during an active load and stops after delivery. It checks again when the app reopens, because phones close apps in the middle of a trip.',
          es: 'La app sigue la ubicación del chofer durante una carga activa y se detiene después de la entrega. Vuelve a revisar cuando la app se abre de nuevo, porque los teléfonos cierran apps a medio viaje.',
        },
      },
      {
        title: { en: 'Permissions live in the database', es: 'Los permisos viven en la base de datos' },
        body: {
          en: 'Row-level security in Postgres decides what a driver or a dispatcher can read and change. A mistake in the interface can’t open someone else’s data.',
          es: 'La seguridad por filas de Postgres decide qué puede leer y cambiar un chofer o un despachador. Un error en la interfaz no abre los datos de otra persona.',
        },
      },
    ],
    stack: ['React', 'React Native', 'Expo', 'Node.js', 'Express', 'Supabase', 'PostgreSQL', 'Amazon Textract', 'Claude API', 'MapLibre', 'Vitest'],
    links: [
      { label: { en: 'API code', es: 'Código de la API' }, href: 'https://github.com/cordovacarlos22/coreva_logistics_brokerage_dashboard_back_end' },
    ],
  },
  {
    slug: 'varel',
    tags: ['online', 'business'],
    tile: { bg: '#d8cdbd', fg: '#000' },
    name: { en: 'Varel', es: 'Varel' },
    line: { en: 'The launch page for my clothing brand, in two languages.', es: 'La página de lanzamiento de mi marca de ropa, en dos idiomas.' },
    status: { en: 'Waiting list open. The store isn’t selling yet.', es: 'Lista de espera abierta. La tienda todavía no vende.' },
    demo: { desk: 'varel', phone: 'varel-phone', w: 1134, h: 716 },
    shot: { src: '/shots/varel.webp', alt: { en: 'Varel launch page with a sign-up form and a model in neutral clothes', es: 'Página de lanzamiento de Varel con formulario y una modelo con ropa neutra' } },
    problem: {
      en: 'Before buying inventory, I wanted to know who was interested and have a way to reach them on launch day.',
      es: 'Antes de comprar inventario, quería saber quién tenía interés y cómo avisarle el día del lanzamiento.',
    },
    built: [
      { en: 'A page in English and Spanish that people can switch without reloading.', es: 'Una página en inglés y español que se cambia sin recargar.' },
      { en: 'A waiting list by email, with WhatsApp as an option.', es: 'Una lista de espera por correo, con WhatsApp como opción.' },
      { en: 'Email through Resend and storage in Supabase.', es: 'Correos con Resend y datos en Supabase.' },
    ],
    decisions: [
      {
        title: { en: 'The database stays on the server', es: 'La base de datos se queda en el servidor' },
        body: {
          en: 'The form talks to an API route, and only that route talks to the database.',
          es: 'El formulario habla con una ruta de API, y solo esa ruta habla con la base de datos.',
        },
      },
    ],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Supabase', 'Resend', 'React Hook Form', 'Vercel'],
    social: 'varel',
    links: [
      { label: live, href: 'https://www.wearvarel.com' },
      { label: { en: 'See the code', es: 'Ver el código' }, href: 'https://github.com/cordovacarlos22/wearvarel-landing' },
    ],
  },
  {
    slug: 'clinica-arias',
    tags: ['online', 'health'],
    tile: { bg: '#0b4f6f', fg: '#fff', wide: true },
    name: { en: 'Clínica Arias', es: 'Clínica Arias' },
    line: {
      en: 'The website of a dental clinic in Atiquizaya, El Salvador. One of my first client sites, and it’s still online.',
      es: 'El sitio de una clínica dental en Atiquizaya, El Salvador. Uno de mis primeros sitios para clientes, y sigue en línea.',
    },
    status: { en: 'Live client site, built in 2024.', es: 'Sitio de cliente en línea, hecho en 2024.' },
    demo: { desk: 'clinica-arias', phone: 'clinica-arias-phone', w: 1134, h: 708 },
    shot: { src: '/shots/clinica-arias.webp', alt: { en: 'Home page of Clínica Arias with a booking button', es: 'Inicio de Clínica Arias con un botón para agendar' } },
    problem: {
      en: 'The clinic needed a place where patients could see its services, find it on a map and book without calling.',
      es: 'La clínica necesitaba un lugar donde los pacientes vieran sus servicios, la encontraran en el mapa y agendaran sin llamar.',
    },
    built: [
      { en: 'Pages for services, the team, hours, location and contact.', es: 'Páginas de servicios, equipo, horarios, ubicación y contacto.' },
      { en: 'Online booking with Calendly and a WhatsApp button on every page.', es: 'Citas en línea con Calendly y un botón de WhatsApp en cada página.' },
      { en: 'Dentist profiles stored in MongoDB.', es: 'Perfiles de los dentistas guardados en MongoDB.' },
    ],
    decisions: [
      {
        title: { en: 'Connect tools instead of building an admin', es: 'Conectar herramientas en vez de crear un panel' },
        body: {
          en: 'Booking runs on Calendly and messages go to WhatsApp. The clinic manages both from apps on a phone, and there is no custom booking system to maintain.',
          es: 'Las citas van por Calendly y los mensajes por WhatsApp. La clínica maneja las dos cosas con apps en el teléfono, y no hay un sistema de citas propio que mantener.',
        },
      },
    ],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'MongoDB', 'Calendly', 'Resend', 'Vercel'],
    links: [
      { label: live, href: 'https://www.clinicaariasdent.com' },
      { label: { en: 'See the code', es: 'Ver el código' }, href: 'https://github.com/cordovacarlos22/Dental_Clinic_Arias_specialties' },
    ],
  },
];

export const also: { name: string; body: T; href: string }[] = [
  { name: 'Forum with live chat', href: 'https://github.com/cordovacarlos22/forumFullStack', body: { en: 'A community site with posts, comments and real-time chat. Images are stored in Amazon S3. React, Express, MongoDB and Socket.IO.', es: 'Un foro con publicaciones, comentarios y chat en tiempo real. Las imágenes se guardan en Amazon S3. React, Express, MongoDB y Socket.IO.' } },
  { name: 'File upload service', href: 'https://github.com/cordovacarlos22/aws-s3-file-upload-service', body: { en: 'An API that receives files and stores them in Amazon S3. Node.js, Express and the AWS SDK.', es: 'Una API que recibe archivos y los guarda en Amazon S3. Node.js, Express y el SDK de AWS.' } },
  { name: 'Skills marketplace API', href: 'https://github.com/cordovacarlos22/Backend-_SQL-_Tinder_for_Personal_Skills', body: { en: 'An API to find people by what they know how to do and hire them. Node.js and SQL with migrations.', es: 'Una API para encontrar personas por lo que saben hacer y contratarlas. Node.js y SQL con migraciones.' } },
  { name: 'Best Deals Electronics', href: 'https://github.com/cordovacarlos22/best-electronics-app-backend', body: { en: 'An online store from my first bootcamp. MongoDB, Express, React, Node.js and Stripe.', es: 'Una tienda en línea de mi primer bootcamp. MongoDB, Express, React, Node.js y Stripe.' } },
];

/** AWS Cloud Institute capstone: customer onboarding for a fictional bank. */
export const cloud: { step: T; services: { name: string; body: T }[] }[] = [
  { step: { en: 'Upload', es: 'Subir' }, services: [
    { name: 'Amazon S3', body: { en: 'Receives the application, a selfie and a photo of the ID. A new file starts everything else.', es: 'Recibe la solicitud, una selfie y la foto de la identificación. Un archivo nuevo inicia todo lo demás.' } } ] },
  { step: { en: 'Process', es: 'Procesar' }, services: [
    { name: 'AWS Lambda', body: { en: 'Runs the checks only when a file arrives, so there is no server waiting around. Its IAM role allows only what it needs.', es: 'Corre las revisiones solo cuando llega un archivo, así no hay un servidor esperando. Su rol de IAM permite solo lo necesario.' } } ] },
  { step: { en: 'Check', es: 'Revisar' }, services: [
    { name: 'Amazon Textract', body: { en: 'Reads the text on the ID so it can be compared with the application.', es: 'Lee el texto de la identificación para compararlo con la solicitud.' } },
    { name: 'Amazon Rekognition', body: { en: 'Compares the face in the selfie with the one on the ID.', es: 'Compara la cara de la selfie con la de la identificación.' } } ] },
  { step: { en: 'Verify', es: 'Verificar' }, services: [
    { name: 'Amazon SQS', body: { en: 'Holds each license check in a queue, so a slow outside service doesn’t lose any.', es: 'Guarda cada verificación en una cola, para que un servicio externo lento no pierda ninguna.' } },
    { name: 'API Gateway', body: { en: 'Connects to the outside service that confirms the license is valid.', es: 'Conecta con el servicio externo que confirma si la licencia es válida.' } } ] },
  { step: { en: 'Finish', es: 'Terminar' }, services: [
    { name: 'DynamoDB', body: { en: 'Saves the result of each check and the status of the application.', es: 'Guarda el resultado de cada revisión y el estado de la solicitud.' } },
    { name: 'Amazon SNS', body: { en: 'Sends a notice when there is a result.', es: 'Envía un aviso cuando hay un resultado.' } } ] },
];

type Step = { service: string; says: T; fails?: boolean };
const start: Step[] = [
  { service: 'Amazon S3', says: { en: 'The application, the selfie and the ID photo arrive.', es: 'Llegan la solicitud, la selfie y la foto de la identificación.' } },
  { service: 'AWS Lambda', says: { en: 'The new files wake it up, and it starts the checks.', es: 'Los archivos nuevos la despiertan y empieza las revisiones.' } },
  { service: 'Amazon Textract', says: { en: 'It reads the name and the date of birth on the ID. They agree with the application.', es: 'Lee el nombre y la fecha de nacimiento de la identificación. Coinciden con la solicitud.' } },
];
/** Two made-up applications to send through the capstone design. */
export const runs = {
  match: {
    label: { en: 'One where everything matches', es: 'Una donde todo coincide' },
    steps: [
      ...start,
      { service: 'Amazon Rekognition', says: { en: 'The face in the selfie is the face on the ID.', es: 'La cara de la selfie es la de la identificación.' } },
      { service: 'Amazon SQS', says: { en: 'The license check waits its turn in the queue.', es: 'La verificación de la licencia espera su turno en la cola.' } },
      { service: 'API Gateway', says: { en: 'The outside service answers that the license is valid.', es: 'El servicio externo responde que la licencia es válida.' } },
      { service: 'DynamoDB', says: { en: 'The application is saved as approved.', es: 'La solicitud queda guardada como aprobada.' } },
      { service: 'Amazon SNS', says: { en: 'The customer hears the good news. Nobody had to look at a photo by hand.', es: 'El cliente recibe la buena noticia. Nadie tuvo que revisar una foto a mano.' } },
    ],
  },
  mismatch: {
    label: { en: 'One with someone else’s selfie', es: 'Una con la selfie de otra persona' },
    steps: [
      ...start,
      { service: 'Amazon Rekognition', fails: true, says: { en: 'The face in the selfie is not the face on the ID. The license check isn’t needed anymore.', es: 'La cara de la selfie no es la de la identificación. Ya no hace falta verificar la licencia.' } },
      { service: 'DynamoDB', says: { en: 'The application is saved as rejected, with the check that failed.', es: 'La solicitud queda guardada como rechazada, con la revisión que falló.' } },
      { service: 'Amazon SNS', says: { en: 'A notice goes out, and the account is never opened.', es: 'Sale un aviso y la cuenta nunca se abre.' } },
    ],
  },
} satisfies Record<string, { label: T; steps: Step[] }> as Record<'match' | 'mismatch', { label: T; steps: Step[] }>;
export type RunName = keyof typeof runs;

export const path: { title: T; body: T }[] = [
  { title: { en: 'Founder, Coreva Systems', es: 'Fundador, Coreva Systems' }, body: { en: 'I run the agency and build its products and client sites, from the first sketch to production.', es: 'Dirijo la agencia y construyo sus productos y los sitios de clientes, del primer boceto a producción.' } },
  { title: { en: 'B.S. in Computer Engineering, UTEL', es: 'Ingeniería en Computación, UTEL' }, body: { en: 'Software engineering concentration, 2023 to 2026, with a 4.0 GPA. UTEL is an online university in Mexico.', es: 'Concentración en ingeniería de software, de 2023 a 2026, con promedio de 4.0 (GPA). UTEL es una universidad en línea de México.' } },
  { title: { en: 'AWS Cloud Institute', es: 'AWS Cloud Institute' }, body: { en: 'I completed the Cloud Application Developer track, January to September 2025.', es: 'Completé la ruta de desarrollador de aplicaciones en la nube, de enero a septiembre de 2025.' } },
  { title: { en: 'AWS Certified Cloud Practitioner', es: 'AWS Certified Cloud Practitioner' }, body: { en: 'Certification from Amazon Web Services, 2025.', es: 'Certificación de Amazon Web Services, 2025.' } },
  { title: { en: 'Master en Coding, DEV.F', es: 'Master en Coding, DEV.F' }, body: { en: '240 hours of full-stack web development, January 2024 to February 2025.', es: '240 horas de desarrollo web full-stack, de enero de 2024 a febrero de 2025.' } },
  { title: { en: 'Full-stack bootcamp, UCamp', es: 'Bootcamp full-stack, UCamp' }, body: { en: 'August 2022 to March 2023.', es: 'De agosto de 2022 a marzo de 2023.' } },
  { title: { en: 'Fifth place, UTEL x IBM hackathon', es: 'Quinto lugar, hackathon UTEL x IBM' }, body: { en: 'September 2024. I was the developer on JobLink IA, an app concept that matches people with jobs using AI.', es: 'Septiembre de 2024. Fui el desarrollador de JobLink IA, un concepto de app que conecta personas con empleos usando IA.' } },
];

export const skills: { title: T; list: string }[] = [
  { title: { en: 'Front end', es: 'Front end' }, list: 'React, Next.js, React Native, TypeScript, Tailwind CSS' },
  { title: { en: 'Back end', es: 'Back end' }, list: 'Node.js, Express, PostgreSQL, MySQL, Supabase, MongoDB, Stripe' },
  { title: { en: 'Cloud', es: 'Nube' }, list: 'AWS (S3, Lambda, Textract, DynamoDB), Vercel, Docker' },
  { title: { en: 'Quality', es: 'Calidad' }, list: 'Playwright, Vitest, Jest, GitHub Actions, accessibility checks' },
  { title: { en: 'AI', es: 'IA' }, list: 'Claude API, Claude Code' },
];

export const ui = {
  title: { en: 'Carlos Cordova, software engineer in Los Angeles', es: 'Carlos Cordova, ingeniero de software en Los Ángeles' },
  description: {
    en: 'Software engineer in Los Angeles and founder of Coreva Systems. I build web and mobile products with React, Next.js, Node.js and AWS, in English and Spanish.',
    es: 'Ingeniero de software en Los Ángeles y fundador de Coreva Systems. Construyo productos web y móviles con React, Next.js, Node.js y AWS, en inglés y español.',
  },
  skip: { en: 'Skip to content', es: 'Ir al contenido' },
  work: { en: 'Projects', es: 'Proyectos' },
  cloud: { en: 'Cloud', es: 'Nube' },
  about: { en: 'About', es: 'Sobre mí' },
  contact: { en: 'Contact', es: 'Contacto' },
  other: { en: 'Español', es: 'English' },
  hero: { en: 'I design, build and ship software products', es: 'Diseño, construyo y lanzo productos de software' },
  intro: {
    en: 'I’m Carlos Cordova, a software engineer in Los Angeles and the founder of Coreva Systems and Tagi Academy. I work across web, mobile and AWS, in English and Spanish.',
    es: 'Soy Carlos Cordova, ingeniero de software en Los Ángeles y fundador de Coreva Systems y Tagi Academy. Trabajo en web, móvil y AWS, en inglés y español.',
  },
  open: { en: 'I’m looking for a full-time role in software, cloud, DevOps or AI engineering.', es: 'Busco un puesto a tiempo completo en software, nube, DevOps o ingeniería de IA.' },
  demoOf: { en: 'Demo of', es: 'Demo de' },
  pauseDemos: { en: 'Pause the demos', es: 'Pausar las demos' },
  playDemos: { en: 'Play the demos', es: 'Reproducir las demos' },
  agency: { en: 'my software agency', es: 'mi agencia de software' },
  school: { en: 'my coding school', es: 'mi escuela de programación' },
  seeWork: { en: 'See my projects', es: 'Ver mis proyectos' },
  writeMe: { en: 'Write to me', es: 'Escríbeme' },
  tourTitle: { en: 'Project tour', es: 'Recorrido de proyectos' },
  skipTour: { en: 'Skip the tour', es: 'Saltar recorrido' },
  seeProject: { en: 'See the project', es: 'Ver el proyecto' },
  latestTitle: { en: 'What I’m working on now', es: 'En qué estoy trabajando' },
  updated: { en: 'Last updated', es: 'Última actualización:' },
  workTitle: { en: 'Everything I’m building', es: 'Todo lo que estoy construyendo' },
  also: { en: 'More code', es: 'Más código' },
  cloudTitle: { en: 'AWS Cloud Institute graduate', es: 'Graduado de AWS Cloud Institute' },
  cloudBody: {
    en: 'This is the design of my capstone project there: checking a new bank customer’s identity without running a server. Tap a service to see its job, or run the whole thing.',
    es: 'Este es el diseño de mi proyecto final: verificar la identidad de un cliente nuevo de un banco sin mantener un servidor. Toca un servicio para ver qué hace, o ponlo todo a funcionar.',
  },
  cloudUse: {
    en: 'I also use Amazon Textract to read documents in Coreva Logistics and Amazon S3 for file storage in other projects.',
    es: 'También uso Amazon Textract para leer documentos en Coreva Logistics y Amazon S3 para guardar archivos en otros proyectos.',
  },
  cloudLink: { en: 'See the capstone on GitHub', es: 'Ver el proyecto en GitHub' },
  aboutTitle: { en: 'Engineer, founder and teacher', es: 'Ingeniero, fundador y maestro' },
  aboutBody: [
    {
      en: 'I like the whole job: talking to the person with the problem, drawing the first version, writing the code and keeping it running after launch.',
      es: 'Me gusta el trabajo completo: hablar con quien tiene el problema, dibujar la primera versión, escribir el código y mantenerlo funcionando después del lanzamiento.',
    },
    {
      en: 'I build with AI tools under clear rules. I approve the plan, the tests have to pass, and I review the code before it goes out.',
      es: 'Construyo con herramientas de IA y reglas claras. Yo apruebo el plan, las pruebas tienen que pasar y reviso el código antes de publicarlo.',
    },
    {
      en: 'I put myself through school while working full-time as a truck driver, and I spent six years training new drivers. That’s where I learned to teach, and it’s why I’m opening Tagi Academy with Coreva Systems.',
      es: 'Estudié mientras trabajaba a tiempo completo como chofer, y durante seis años entrené a choferes nuevos. Ahí aprendí a enseñar, y por eso estoy abriendo Tagi Academy con Coreva Systems.',
    },
  ],
  pathTitle: { en: 'Background', es: 'Trayectoria' },
  skillsTitle: { en: 'Tools I use', es: 'Herramientas que uso' },
  photoAlt: { en: 'Carlos Cordova with his arms crossed, in a navy polo shirt', es: 'Carlos Cordova con los brazos cruzados y una camisa polo azul' },
  contactTitle: { en: 'Tell me what you’re building', es: 'Cuéntame qué estás construyendo' },
  contactBody: { en: 'Write to me about a role or a project, in English or Spanish. You can also email me at', es: 'Escríbeme sobre un puesto o un proyecto, en inglés o español. También puedes mandarme un correo a' },
  problem: { en: 'The problem', es: 'El problema' },
  filterBy: { en: 'Show projects by kind', es: 'Mostrar proyectos por tipo' },
  all: { en: 'All', es: 'Todos' },
  runTitle: { en: 'Send a made-up application through it:', es: 'Manda una solicitud inventada:' },
  done: { en: 'Done', es: 'Listo' },
  failed: { en: 'No match', es: 'No coincide' },
  skipped: { en: 'Not needed', es: 'No hizo falta' },
  zoom: { en: 'See it bigger', es: 'Ver más grande' },
  back: { en: 'Previous', es: 'Anterior' },
  forward: { en: 'Next', es: 'Siguiente' },
  close: { en: 'Close', es: 'Cerrar' },
  copy: { en: 'Copy my email', es: 'Copiar mi correo' },
  copied: { en: 'Copied', es: 'Copiado' },
  notCopied: { en: 'Couldn’t copy it', es: 'No se pudo copiar' },
  willDo: { en: 'What it will do', es: 'Lo que va a hacer' },
  by: { en: 'by Coreva Systems', es: 'por Coreva Systems' },
  follow: { en: 'Follow it on', es: 'Síguelo en' },
  built: { en: 'What I built', es: 'Lo que construí' },
  flow: { en: 'From photo to data', es: 'De la foto a los datos' },
  decisions: { en: 'Decisions that mattered', es: 'Decisiones importantes' },
  stack: { en: 'Built with', es: 'Hecho con' },
  next: { en: 'Next project', es: 'Siguiente proyecto' },
} satisfies Record<string, T | T[]>;

export const form = {
  name: { en: 'Your name', es: 'Tu nombre' },
  email: { en: 'Your email', es: 'Tu correo' },
  message: { en: 'Your message', es: 'Tu mensaje' },
  send: { en: 'Send message', es: 'Enviar mensaje' },
  sending: { en: 'Sending…', es: 'Enviando…' },
  sent: { en: 'Message sent. I’ll reply to the email you gave.', es: 'Mensaje enviado. Te respondo al correo que escribiste.' },
  failed: { en: 'The message was not sent. Your text is still here. Try again, or email me at', es: 'El mensaje no se envió. Tu texto sigue aquí. Intenta otra vez o escríbeme a' },
  badName: { en: 'Enter your name.', es: 'Escribe tu nombre.' },
  badEmail: { en: 'Enter an email like ana@example.com.', es: 'Escribe un correo como ana@example.com.' },
  badMessage: { en: 'Write a message, up to 5,000 characters.', es: 'Escribe un mensaje de hasta 5,000 caracteres.' },
} satisfies Record<string, T>;
