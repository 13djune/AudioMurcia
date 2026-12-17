import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';

const catalogProducts = [
  {
    name: 'Phonak Audéo E con tecnología EON',
    category: 'Audífonos digitales recargables',
    description: 'Audífono digital recargable de última generación con claridad vocal en ambientes ruidosos y conectividad Bluetooth universal.',
    image: '/images/phonak-audeo-e-eon.jpg'
  },
  {
    name: 'Estuche Phonak ChargerGO y EasyGuard',
    category: 'Cargadores y mantenimiento',
    description: 'Estuche recargable portátil con indicadores izquierdo y derecho y cúpulas EasyGuard que facilitan el cuidado frente al cerumen.',
    image: '/images/phonak-audeo-e-cargador-chargergo.jpg'
  },
  {
    name: 'Phonak Audéo E en ocho tonos discretos',
    category: 'Personalización auditiva',
    description: 'Disponible en ocho acabados naturales para cabello y piel, con diseño ultracompacto de menos de 3 cm cómodo con gafas.',
    image: '/images/phonak-audeo-e-colores.jpg'
  },
  {
    name: 'Pluggerz Sleep',
    category: 'Tapones para los oídos',
    description: 'Ideales para dormir, reducen el ruido exterior y permiten un descanso reparador sin presión en el canal auditivo.',
    image: 'https://m.media-amazon.com/images/I/51C11GhJhbS._AC_SX679_PIbundle-2,TopRight,0,0_SH20_.jpg'
  },
  {
    name: 'Pluggerz Sleep Custom-Fit',
    category: 'Tapones a medida',
    description: 'Fabricados a medida con la toma de impresión de tu oído en silicona médica suave para dormir de lado.',
    image: 'https://pluggerz.com/Files/Images/Pluggerz/Consument/Producten/Product-SleepSideSleeperCF.jpg'
  },
  {
    name: 'Pluggerz Music',
    category: 'Protección para músicos',
    description: 'Atenuación plana de frecuencias para conciertos y eventos protegiendo la audición sin distorsionar la música.',
    image: 'https://m.media-amazon.com/images/I/51NagQvZ71L._AC_UF1000,1000_QL80_.jpg'
  },
  {
    name: 'Pluggerz Bricolaje e Industria',
    category: 'Protección laboral',
    description: 'Filtro selectivo para herramientas de alto impacto sonoro que permite escuchar conversaciones de seguridad.',
    image: 'https://m.media-amazon.com/images/I/519jPbz3SfL._AC_SX679_.jpg'
  },
  {
    name: 'Pluggerz Swim y Baño',
    category: 'Tapones para el agua',
    description: 'Tapones estancos que impiden el paso del agua al oído medio durante la natación y la ducha.',
    image: 'https://m.media-amazon.com/images/I/61bpwXvIYdL.jpg'
  },
  {
    name: 'Pilas Rayovac Extra Advanced x6',
    category: 'Pilas para audífonos',
    description: 'Pilas zinc-aire de larga duración para audífonos analógicos y digitales.',
    image: 'https://m.media-amazon.com/images/I/71AWvpNN87S._AC_UF894,1000_QL80_.jpg'
  },
  {
    name: 'Rayovac Implant Pro+ x6',
    category: 'Pilas para implante coclear',
    description: 'Diseñadas para alimentar la alta demanda de procesadores de implantes cocleares.',
    image: 'https://smartear.eu/hpeciai/4150560f602a558a772a26b5204084b5/spa_pl_Pilas-RAYOVAC-675-IMPLANT-PRO-blister-6-uds-306_1.jpg'
  },
];

function Productos() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="bg-white min-h-screen">
      <section className="py-14 sm:py-18 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-12">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1D1D1B] mb-3">
              Productos y accesorios auditivos en AudioMurcia
            </h1>
            <p className="text-base text-slate-800 leading-relaxed font-medium">
              Selección de audífonos Phonak Audéo E, tapones a medida y pilas originales disponibles en nuestro centro de Las Torres de Cotillas, Murcia.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {catalogProducts.map((product, index) => (
              <ProductCard key={index} product={product} onView={setSelectedProduct} />
            ))}
          </div>
        </div>
      </section>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
}

export default Productos;
