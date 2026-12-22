/* Leyes Transparentes — Listado de cambios en el IVA (texto aprobado, PL 477/2026 C – 328/2026 S) */
(function () {
  'use strict';

  // s: 'sube' | 'igual' | 'baja'   ·   v: cuándo empieza a regir
  const VIGENCIA = 'Al entrar en vigencia';
  const D2027 = 'Desde el 1 de enero de 2027';
  const D2028 = 'Desde 2028';
  const MES4 = '4 meses después de entrar en vigencia';
  const NO_CAMBIA = '';

  const CATEGORIAS = [
    {
      id: 'canasta', emoji: '🧺', nombre: 'Canasta básica',
      items: [
        { e: '🥩', n: 'Carne de res, cerdo, pollo, cordero y conejo', a: '0% (exento)', b: '0% (exento)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 477 ET: la ley no lo modifica' },
        { e: '🐟', n: 'Pescado fresco, congelado y filetes', a: '0%', b: '0%', s: 'igual', v: NO_CAMBIA, ref: 'Arts. 424 y 477 ET: no cambian' },
        { e: '🥛', n: 'Leche y crema de leche', a: '0% (exento)', b: '0% (exento)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 477 ET: no cambia' },
        { e: '🥚', n: 'Huevos', a: '0% (exento)', b: '0% (exento)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 477 ET: no cambia' },
        { e: '🧀', n: 'Queso fresco (campesino, cuajada)', a: '0% (exento)', b: '0% (exento)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 477 ET: no cambia' },
        { e: '🍚', n: 'Arroz para consumo humano', a: '0%', b: '0%', s: 'igual', v: NO_CAMBIA, ref: 'Arts. 424 y 477 ET: no cambian' },
        { e: '🫘', n: 'Fríjol, lentejas y garbanzos secos', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 424 ET: no cambia' },
        { e: '🌽', n: 'Maíz para consumo humano', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 424 ET: no cambia' },
        { e: '🧂', n: 'Sal de cocina', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 424 ET: no cambia' },
        { e: '🍞', n: 'Pan y arepa de maíz', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 424 ET: no cambia' },
        { e: '🟫', n: 'Panela', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 424 ET: no cambia' },
        { e: '🌭', n: 'Salchichón, butifarra y mortadela', a: '5%', b: '5%', s: 'igual', v: NO_CAMBIA, ref: 'Art. 468-1 ET: siguen en la lista del 5%' },
        { e: '🍼', n: 'Leche de fórmula para bebés y Bienestarina', a: '0%', b: '0%', s: 'igual', v: NO_CAMBIA, ref: 'Arts. 424 y 477 ET: no cambian' },
      ],
    },
    {
      id: 'frutas', emoji: '🥕', nombre: 'Frutas y verduras',
      items: [
        { e: '🍅', n: 'Tomate, cebolla, zanahoria, lechuga, repollo y demás hortalizas', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 424 ET: no cambia' },
        { e: '🍌', n: 'Plátano y banano', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 424 ET: no cambia' },
        { e: '🍊', n: 'Frutas frescas (naranja, mango, piña, aguacate, manzana, etc.)', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 424 ET: no cambia' },
        { e: '🥔', n: 'Papa', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 424 ET: no cambia' },
        { e: '🍠', n: 'Yuca, batata, ñame y otros tubérculos', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 424 ET: no cambia' },
        { e: '🫛', n: 'Arveja y habichuela frescas', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 424 ET: no cambia' },
      ],
    },
    {
      id: 'despensa', emoji: '🥫', nombre: 'Despensa y alimentos procesados',
      items: [
        { e: '🫒', n: 'Aceites de cocina refinados (soya, palma, girasol, maíz, algodón)', a: '19%', b: '5%', s: 'baja', v: D2028, ref: 'Art. 40: se agregan a la lista del 5% (art. 468-1)' },
        { e: '🧈', n: 'Margarina y grasas vegetales para cocinar', a: '19%', b: '5%', s: 'baja', v: D2028, ref: 'Art. 40: se agregan a la lista del 5% (art. 468-1)' },
        { e: '☕', n: 'Café tostado y molido', a: '5%', b: '5%', s: 'igual', v: NO_CAMBIA, ref: 'Art. 468-1 ET: no cambia' },
        { e: '🍬', n: 'Azúcar', a: '5%', b: '5%', s: 'igual', v: NO_CAMBIA, ref: 'Art. 468-1 ET: no cambia' },
        { e: '🌾', n: 'Harina de trigo', a: '5%', b: '5%', s: 'igual', v: NO_CAMBIA, ref: 'Art. 468-1 ET: no cambia' },
        { e: '🍝', n: 'Pastas (espagueti, macarrones, etc.)', a: '5%', b: '5%', s: 'igual', v: NO_CAMBIA, ref: 'Art. 468-1 ET: no cambia' },
        { e: '🍫', n: 'Chocolate de mesa', a: '5%', b: '5%', s: 'igual', v: NO_CAMBIA, ref: 'Art. 468-1 ET: no cambia' },
        { e: '🥓', n: 'Salchichas, jamón y chorizo', a: '19%', b: '19%', s: 'igual', v: NO_CAMBIA, ref: 'Tarifa general (solo salchichón, butifarra y mortadela pagan 5%)' },
        { e: '🍪', n: 'Galletas, mecato y comidas de paquete', a: '19%', b: '19%', s: 'igual', v: NO_CAMBIA, ref: 'Tarifa general' },
      ],
    },
    {
      id: 'bebidas', emoji: '🍷', nombre: 'Bebidas y licores',
      items: [
        { e: '🥃', n: 'Licores (aguardiente, ron, whisky, etc.)', a: '5%', b: '19%', s: 'sube', v: MES4, ref: 'Art. 30 y art. 166 (deroga el num. 2 del art. 468-1)' },
        { e: '🍷', n: 'Vinos y aperitivos', a: '5%', b: '19%', s: 'sube', v: MES4, ref: 'Art. 30' },
        { e: '🌿', n: 'Viche, biche y bebidas ancestrales con registro sanitario artesanal étnico', a: '5%', b: '0% (excluido)', s: 'baja', v: VIGENCIA, ref: 'Art. 153' },
        { e: '🍶', n: 'Bebidas alcohólicas artesanales de trapiches paneleros', a: '5%', b: '5%', s: 'igual', v: NO_CAMBIA, ref: 'Art. 30' },
        { e: '🍺', n: 'Cerveza', a: '19%', b: '19%', s: 'igual', v: NO_CAMBIA, ref: 'El IVA no cambia, pero sube el impuesto al consumo desde mayo de 2027 (arts. 32 y 33)' },
        { e: '🥤', n: 'Gaseosas y bebidas azucaradas', a: '19%', b: '19%', s: 'igual', v: NO_CAMBIA, ref: 'Tarifa general' },
        { e: '💧', n: 'Agua sin azúcar ni sabor, hielo', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 424 ET: no cambia' },
      ],
    },
    {
      id: 'tecnologia', emoji: '💻', nombre: 'Tecnología y compras por internet',
      items: [
        { e: '📱', n: 'Celulares y tabletas de hasta 22 UVT (≈ $1,15 millones)', a: '0% (excluido)', b: '19%', s: 'sube', v: D2027, ref: 'Art. 166: deroga el num. 6 del art. 424' },
        { e: '💻', n: 'Computadores de escritorio o portátiles de hasta 50 UVT (≈ $2,6 millones)', a: '0% (excluido)', b: '19%', s: 'sube', v: D2027, ref: 'Art. 166: deroga el num. 5 del art. 424' },
        { e: '📦', n: 'Compras en tiendas del exterior de hasta 200 dólares (envíos por courier)', a: '0% (excluido)', b: '19%', s: 'sube', v: D2027, ref: 'Art. 166: deroga el literal j) del art. 428. Las plataformas cobrarán el IVA al pagar (art. 122)' },
        { e: '☁️', n: 'Hosting, páginas web y servicios en la nube', a: '0% (excluido)', b: '5%', s: 'sube', v: D2028, ref: 'Art. 42 (siguen sin IVA para colegios y universidades, art. 43)' },
        { e: '🧩', n: 'Licencias de software para crear contenidos digitales', a: '0% (excluido)', b: '5%', s: 'sube', v: D2028, ref: 'Art. 42' },
        { e: '🌐', n: 'Internet en el hogar para estratos 1, 2 y 3', a: '0%', b: '0%', s: 'igual', v: NO_CAMBIA, ref: 'Arts. 476 y 481 ET: no cambian' },
        { e: '📺', n: 'Televisores, consolas y electrodomésticos', a: '19%', b: '19%', s: 'igual', v: NO_CAMBIA, ref: 'Tarifa general' },
        { e: '🎓', n: 'Cursos y educación virtual para contenidos digitales', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 476 ET: no cambia' },
      ],
    },
    {
      id: 'salud', emoji: '🏥', nombre: 'Salud e higiene',
      items: [
        { e: '🧃', n: 'Sueros orales y bebidas hidratantes con poco sodio (menos de 60 mEq/L)', a: '0%', b: '19%', s: 'sube', v: VIGENCIA, ref: 'Art. 44: dejan de contar como medicamentos exentos' },
        { e: '🩺', n: 'Medicina prepagada y planes complementarios de salud', a: '5%', b: '5%', s: 'igual', v: NO_CAMBIA, ref: 'Art. 468-3 ET: no cambia' },
        { e: '💊', n: 'Medicamentos', a: '0%', b: '0%', s: 'igual', v: NO_CAMBIA, ref: 'Arts. 424 y 477 ET: no cambian' },
        { e: '💉', n: 'Vacunas, vitaminas y antibióticos', a: '0%', b: '0%', s: 'igual', v: NO_CAMBIA, ref: 'No cambia' },
        { e: '🩸', n: 'Toallas higiénicas, tampones y compresas', a: '0%', b: '0%', s: 'igual', v: NO_CAMBIA, ref: 'No cambia' },
        { e: '🛡️', n: 'Preservativos y anticonceptivos femeninos', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 424 ET: no cambia' },
        { e: '👓', n: 'Lentes para gafas y lentes de contacto', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 424 ET: no cambia' },
        { e: '🦽', n: 'Sillas de ruedas, prótesis y audífonos', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 424 ET: no cambia' },
        { e: '🧑‍⚕️', n: 'Consultas médicas, odontología y laboratorio', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 476 ET: no cambia' },
        { e: '🧼', n: 'Jabón, crema dental, papel higiénico y aseo', a: '19%', b: '19%', s: 'igual', v: NO_CAMBIA, ref: 'Tarifa general' },
      ],
    },
    {
      id: 'mascotas', emoji: '🐾', nombre: 'Mascotas',
      items: [
        { e: '🐕', n: 'Consulta, urgencias, vacunas, esterilización y exámenes veterinarios de perros y gatos', a: '19%', b: '0% (excluido)', s: 'baja', v: VIGENCIA, ref: 'Art. 43 (nuevo parágrafo 3 del art. 476)' },
        { e: '✂️', n: 'Baño, peluquería, guardería y adiestramiento de mascotas', a: '19%', b: '19%', s: 'igual', v: NO_CAMBIA, ref: 'Art. 43: no quedan excluidos' },
      ],
    },
    {
      id: 'transporte', emoji: '🚗', nombre: 'Transporte y combustibles',
      items: [
        { e: '⛽', n: 'Gasolina corriente', a: '5% en una parte del precio y 19% en el resto', b: '19%', s: 'sube', v: D2027, ref: 'Art. 40: el ingreso al productor de la gasolina sale de la tarifa del 5% (solo queda el ACPM)' },
        { e: '🔌', n: 'Carros eléctricos', a: '5%', b: '19% (5% solo en 2028 si cuesta hasta 1.440 UVT)', s: 'sube', v: D2028, ref: 'Art. 166 (deroga la partida 87.03 del art. 468-1) y art. 40' },
        { e: '🚙', n: 'Carros híbridos', a: '5%', b: '19%', s: 'sube', v: D2028, ref: 'Art. 166 (partidas 87.02 a 87.07 del art. 468-1)' },
        { e: '🔋', n: 'Baterías, motores y cargadores de vehículos eléctricos', a: '5%', b: '19%', s: 'sube', v: D2028, ref: 'Art. 166 (partidas 85.01, 85.04 y 85.07)' },
        { e: '🛵', n: 'Bicicletas, motos y patinetas eléctricas de más de 500 UVT (≈ $26 millones)', a: '5%', b: '19%', s: 'sube', v: D2027, ref: 'Art. 166 (deroga las partidas 87.11 y 87.12 del art. 468-1)' },
        { e: '🚲', n: 'Bicicletas, bicicletas y motos eléctricas, patines y patinetas de hasta 500 UVT', a: '0% hasta 50 UVT; 5% las más caras', b: '0% (excluido)', s: 'baja', v: D2027, ref: 'Art. 37: el num. 17 del art. 424 sube el tope de 50 a 500 UVT' },
        { e: '🔧', n: 'Kits y repuestos para convertir carros a gas vehicular', a: '5%', b: '19%', s: 'sube', v: D2027, ref: 'Art. 166 (partidas del plan de gas vehicular del art. 468-1)' },
        { e: '🚌', n: 'Buses y camiones nuevos para reposición de pequeños transportadores', a: '19%', b: '0% (exento)', s: 'baja', v: 'Desde el cuarto mes de vigencia, por 5 años', ref: 'Art. 159: exige desintegrar el vehículo viejo' },
        { e: '🚎', n: 'Buses y camiones eléctricos o híbridos de transporte público y de carga', a: '5%', b: '5%', s: 'igual', v: NO_CAMBIA, ref: 'Art. 40 (nuevo num. 6 del art. 468-1)' },
        { e: '🚚', n: 'ACPM (diésel)', a: '5% en una parte del precio y 19% en el resto', b: '5% en una parte del precio y 19% en el resto', s: 'igual', v: NO_CAMBIA, ref: 'Art. 40: se mantiene el 5% sobre el ingreso al productor' },
        { e: '🚇', n: 'Transporte público de pasajeros (bus, metro, TransMilenio)', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 476 ET: no cambia' },
      ],
    },
    {
      id: 'hogar', emoji: '🏠', nombre: 'Hogar y servicios públicos',
      items: [
        { e: '🧊', n: 'Neveras nuevas de bajo consumo para reemplazar una vieja (etiqueta A, B o C)', a: '5%', b: '19%', s: 'sube', v: D2027, ref: 'Art. 166: deroga el num. 3 del art. 468-1' },
        { e: '💡', n: 'Energía eléctrica', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 476 ET: no cambia' },
        { e: '🚰', n: 'Acueducto, alcantarillado y aseo', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 476 ET: no cambia' },
        { e: '🔥', n: 'Gas domiciliario (por tubería o en cilindro)', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 476 ET: no cambia' },
        { e: '🔑', n: 'Arriendo de vivienda', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 476 ET: no cambia' },
        { e: '🧱', n: 'Ladrillos y bloques de construcción', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 424 ET: no cambia' },
        { e: '🏡', n: 'Compra de vivienda', a: '0%', b: '0%', s: 'igual', v: NO_CAMBIA, ref: 'No cambia' },
      ],
    },
    {
      id: 'servicios', emoji: '🧾', nombre: 'Servicios',
      items: [
        { e: '🏫', n: 'Colegios, universidades y educación formal', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 43: se mantiene la exclusión' },
        { e: '🏦', n: 'Intereses de créditos y leasing', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 476 ET: no cambia' },
        { e: '🕊️', n: 'Servicios funerarios', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 476 ET: no cambia' },
        { e: '🛡️', n: 'Seguros de salud, cirugía y hospitalización', a: '5%', b: '5%', s: 'igual', v: NO_CAMBIA, ref: 'Art. 468-3 ET: no cambia' },
      ],
    },
    {
      id: 'agro', emoji: '🌱', nombre: 'Agro y campo',
      items: [
        { e: '🧪', n: 'Abonos y fertilizantes', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 424 ET: no cambia' },
        { e: '🐛', n: 'Plaguicidas, herbicidas e insecticidas agrícolas', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 424 ET: no cambia' },
        { e: '🐄', n: 'Animales vivos (ganado, cerdos, aves)', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 424 ET: no cambia' },
        { e: '🌰', n: 'Semillas para siembra', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 424 ET: no cambia' },
        { e: '🚜', n: 'Tractores y sistemas de riego', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 424 ET: no cambia' },
        { e: '📄', n: 'Seguros agropecuarios', a: '5%', b: '5%', s: 'igual', v: NO_CAMBIA, ref: 'Art. 468-3 ET: no cambia' },
        { e: '🏭', n: 'Almacenamiento de productos agrícolas', a: '5%', b: '5%', s: 'igual', v: NO_CAMBIA, ref: 'Art. 468-3 ET: no cambia' },
        { e: '🪵', n: 'Madera en bruto', a: '5%', b: '5%', s: 'igual', v: NO_CAMBIA, ref: 'Art. 468-1 ET: no cambia' },
      ],
    },
    {
      id: 'educacion', emoji: '✏️', nombre: 'Útiles escolares',
      items: [
        { e: '📓', n: 'Cuadernos escolares', a: '0%', b: '0%', s: 'igual', v: NO_CAMBIA, ref: 'No cambia' },
        { e: '✏️', n: 'Lápices de escribir y de colorear', a: '0% (excluido)', b: '0% (excluido)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 424 ET: no cambia' },
      ],
    },
    {
      id: 'apuestas', emoji: '🎰', nombre: 'Entretenimiento y apuestas',
      items: [
        { e: '🎲', n: 'Apuestas y casinos en línea (por internet)', a: '0% (no gravadas)', b: '19% sobre lo que gana el operador (apuestas menos premios)', s: 'sube', v: VIGENCIA, ref: 'Art. 36: modifica el literal e) del art. 420' },
        { e: '🎰', n: 'Casinos, tragamonedas y bingos físicos', a: '19%', b: '19%', s: 'igual', v: NO_CAMBIA, ref: 'Art. 36' },
        { e: '🎟️', n: 'Loterías', a: '0% (no gravadas)', b: '0% (no gravadas)', s: 'igual', v: NO_CAMBIA, ref: 'Art. 36' },
      ],
    },
  ];

  const ESTADOS = {
    sube: { label: 'Sube', icon: '▲' },
    igual: { label: 'Igual', icon: '=' },
    baja: { label: 'Baja', icon: '▼' },
  };

  const $ = (id) => document.getElementById(id);
  const norm = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const estado = { q: '', s: 'todos', cat: 'todas' };

  function contar() {
    const c = { sube: 0, igual: 0, baja: 0 };
    CATEGORIAS.forEach((cat) => cat.items.forEach((it) => { c[it.s]++; }));
    return c;
  }

  function itemHTML(it) {
    const st = ESTADOS[it.s];
    return `
      <li class="iva-item iva-item--${it.s}">
        <span class="iva-item__emoji" aria-hidden="true">${it.e}</span>
        <div class="iva-item__body">
          <p class="iva-item__name">${esc(it.n)}</p>
          <p class="iva-item__ref">${esc(it.ref)}${it.v ? ` · <strong>${it.v}</strong>` : ''}</p>
        </div>
        <div class="iva-item__rates" aria-label="Antes ${esc(it.a)}, después ${esc(it.b)}">
          <span class="rate rate--antes"><small>Antes</small>${esc(it.a)}</span>
          <span class="rate__arrow" aria-hidden="true">→</span>
          <span class="rate rate--despues rate--${it.s}"><small>Después</small>${esc(it.b)}</span>
        </div>
        <span class="iva-badge iva-badge--${it.s}"><span aria-hidden="true">${st.icon}</span> ${st.label}</span>
      </li>`;
  }

  function render() {
    const q = norm(estado.q.trim());
    let total = 0;
    const html = CATEGORIAS
      .filter((cat) => estado.cat === 'todas' || cat.id === estado.cat)
      .map((cat) => {
        const catMatch = q && norm(cat.nombre).includes(q);
        const items = cat.items.filter((it) =>
          (estado.s === 'todos' || it.s === estado.s) &&
          (!q || catMatch || norm(it.n + ' ' + it.ref).includes(q)));
        if (!items.length) return '';
        total += items.length;
        const suben = items.filter((it) => it.s === 'sube').length;
        return `
          <section class="card iva-cat" aria-labelledby="iva-cat-${cat.id}">
            <header class="iva-cat__head">
              <h3 id="iva-cat-${cat.id}"><span aria-hidden="true">${cat.emoji}</span> ${cat.nombre}</h3>
              <span class="iva-cat__count">${items.length} ${items.length === 1 ? 'producto' : 'productos'}${suben && estado.s !== 'sube' ? ` · ${suben} ${suben === 1 ? 'sube' : 'suben'}` : ''}</span>
            </header>
            <ul class="iva-list">${items.map(itemHTML).join('')}</ul>
          </section>`;
      }).join('');

    $('ivaResultados').innerHTML = html;
    $('ivaVacio').hidden = total > 0;
    $('ivaConteo').textContent = total
      ? `Mostrando ${total} ${total === 1 ? 'producto' : 'productos'}`
      : '';
  }

  function chips(contenedor, opciones, clave) {
    const el = $(contenedor);
    el.innerHTML = opciones.map((o) =>
      `<button type="button" class="chip${estado[clave] === o.v ? ' is-active' : ''}" data-v="${o.v}" aria-pressed="${estado[clave] === o.v}">${o.t}</button>`).join('');
    el.addEventListener('click', (ev) => {
      const b = ev.target.closest('.chip');
      if (!b) return;
      estado[clave] = b.dataset.v;
      el.querySelectorAll('.chip').forEach((c) => {
        const on = c === b;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-pressed', on);
      });
      render();
    });
  }

  function init() {
    if (!$('iva')) return;
    const c = contar();
    $('ivaSuben').textContent = c.sube;
    $('ivaIgual').textContent = c.igual;
    $('ivaBajan').textContent = c.baja;

    chips('ivaEstados', [
      { v: 'todos', t: 'Todos' },
      { v: 'sube', t: `▲ Suben (${c.sube})` },
      { v: 'igual', t: `= Se mantienen (${c.igual})` },
      { v: 'baja', t: `▼ Bajan (${c.baja})` },
    ], 's');

    chips('ivaCategorias', [{ v: 'todas', t: '🗂️ Todas' }].concat(
      CATEGORIAS.map((cat) => ({ v: cat.id, t: `${cat.emoji} ${cat.nombre}` }))), 'cat');

    const input = $('ivaBuscar');
    input.addEventListener('input', () => { estado.q = input.value; render(); });
    $('ivaLimpiar').addEventListener('click', () => { input.value = ''; estado.q = ''; render(); input.focus(); });

    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
