'use client';

import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import jengibreOriginal from '../assets/jengibre-sin-fondo-original.png';
import jengibreCola from '../assets/jengibre-sin-fondo-cola.png';
import jengibreRoots from '../assets/jengibre-sin-fondo-roots.png';
import jengibreClasica from '../assets/jengibre-sin-fondo.png';

const sabores = [
  {
    id: 'original',
    nombre: 'Jengibre Original',
    descripcion: 'El sabor puro y auténtico del jengibre. Intenso, refrescante y 100% natural.',
    intensidad: '★★★★☆',
    notas: 'Picante, Cítrico, Vibrante',
    color: '#f59e0b',
    imagen: jengibreOriginal,
    tagline: 'La esencia pura'
  },
  {
    id: 'cola',
    nombre: 'Jengibre Cola',
    descripcion: 'La combinación perfecta entre el jengibre y el clásico sabor cola. Una explosión única.',
    intensidad: '★★★☆☆',
    notas: 'Dulce, Especiada, Equilibrada',
    color: '#7c2d12',
    imagen: jengibreCola,
    tagline: 'Fusión perfecta'
  },
  {
    id: 'roots',
    nombre: 'Jengibre Roots',
    descripcion: 'Una receta especial con raíces seleccionadas. Sabor profundo y carácter único.',
    intensidad: '★★★★★',
    notas: 'Intenso, Terroso, Complejo',
    color: '#92400e',
    imagen: jengibreRoots,
    tagline: 'Sabor con historia'
  },
  {
    id: 'clasica',
    nombre: 'Jengibre Clásica',
    descripcion: 'El equilibrio perfecto. Suave pero con personalidad, ideal para todo momento.',
    intensidad: '★★☆☆☆',
    notas: 'Suave, Fresca, Delicada',
    color: '#fbbf24',
    imagen: jengibreClasica,
    tagline: 'Clásica y confiable'
  }
];

export default function Sabores() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [activeSabor, setActiveSabor] = useState<number | null>(null);

  return (
    <section id="sabores" ref={sectionRef} className="sabores-section">
      <div className="sabores-container">
        {/* Header */}
        <motion.div 
          className="sabores-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="section-tag"
          >
            Nuestros Sabores
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="section-title"
          >
            Descubrí la <span className="gradient-text">Variedad</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="section-subtitle"
          >
            Cuatro experiencias únicas para todos los gustos. Todas naturales, todas irresistibles.
          </motion.p>
        </motion.div>

        {/* Flavors Grid */}
        <div className="sabores-grid">
          {sabores.map((sabor, index) => (
            <motion.div
              key={sabor.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
              className={`sabor-card ${activeSabor === index ? 'active' : ''}`}
              onClick={() => setActiveSabor(activeSabor === index ? null : index)}
              style={{ 
                '--accent-color': sabor.color 
              } as React.CSSProperties}
            >
              <div className="card-glow" style={{ backgroundColor: sabor.color }}></div>
              
              <div className="card-content">
                <motion.div 
                  className="card-image"
                  animate={activeSabor === index ? { scale: 1.1, y: -10 } : { scale: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <img src={sabor.imagen.src} alt={sabor.nombre} />
                </motion.div>

                <div className="card-tag">{sabor.tagline}</div>

                <h3>{sabor.nombre}</h3>

                <AnimatePresence>
                  {activeSabor === index ? (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="card-details"
                    >
                      <p className="descripcion">{sabor.descripcion}</p>
                      
                      <div className="detalle-row">
                        <span className="label">Intensidad:</span>
                        <span className="valor intensidad">{sabor.intensidad}</span>
                      </div>
                      
                      <div className="detalle-row">
                        <span className="label">Notas:</span>
                        <span className="valor notas">{sabor.notas}</span>
                      </div>

                      <motion.button
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="btn-pedido"
                        onClick={(e) => {
                          e.stopPropagation();
                          window.open(`https://wa.me/5491100000000?text=Hola!%20Quiero%20pedir%20${sabor.nombre}`, '_blank');
                        }}
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                        </svg>
                        Pedir por WhatsApp
                      </motion.button>
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="card-preview"
                    >
                      <p className="descripcion-corta">{sabor.descripcion}</p>
                      <span className="ver-mas">Ver más</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div 
          className="sabores-cta"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="cta-glass">
            <h3>¿No estás seguro cuál elegir?</h3>
            <p>Probá nuestro pack degustación con los 4 sabores</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.open('https://wa.me/5491100000000?text=Hola!%20Quiero%20info%20del%20Pack%20Degustacion', '_blank')}
              className="btn-pack"
            >
              Consultar Pack Degustación
            </motion.button>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .sabores-section {
          min-height: 100vh;
          padding: 100px 20px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .sabores-container {
          max-width: 1400px;
          width: 100%;
        }

        .sabores-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .section-tag {
          display: inline-block;
          background: linear-gradient(135deg, rgba(245, 158, 11, 0.2), rgba(249, 115, 22, 0.2));
          border: 1px solid rgba(245, 158, 11, 0.3);
          padding: 8px 20px;
          border-radius: 50px;
          font-size: 0.875rem;
          font-weight: 600;
          color: #f59e0b;
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 24px;
        }

        .section-title {
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
          line-height: 1.2;
          margin-bottom: 16px;
          color: #ffffff;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
        }

        .gradient-text {
          background: linear-gradient(135deg, #f59e0b 0%, #f97316 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .section-subtitle {
          font-size: 1.1rem;
          color: rgba(255, 255, 255, 0.8);
          max-width: 600px;
          margin: 0 auto;
        }

        .sabores-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
          margin-bottom: 60px;
        }

        .sabor-card {
          position: relative;
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 24px;
          padding: 30px;
          cursor: pointer;
          transition: all 0.4s ease;
          overflow: hidden;
        }

        .sabor-card:hover {
          transform: translateY(-10px);
          border-color: rgba(255, 255, 255, 0.3);
        }

        .sabor-card.active {
          background: rgba(255, 255, 255, 0.12);
          border-color: var(--accent-color, rgba(245, 158, 11, 0.5));
        }

        .card-glow {
          position: absolute;
          top: -50%;
          right: -50%;
          width: 200px;
          height: 200px;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.3;
          transition: opacity 0.4s ease;
        }

        .sabor-card:hover .card-glow {
          opacity: 0.5;
        }

        .card-content {
          position: relative;
          z-index: 1;
        }

        .card-image {
          width: 100%;
          height: 220px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
        }

        .card-image img {
          max-width: 100%;
          max-height: 100%;
          filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.3));
          transition: all 0.4s ease;
        }

        .card-tag {
          display: inline-block;
          background: rgba(255, 255, 255, 0.1);
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.8);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 12px;
        }

        .sabor-card h3 {
          font-family: 'Montserrat', sans-serif;
          font-size: 1.4rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 12px;
        }

        .descripcion,
        .descripcion-corta {
          font-size: 0.95rem;
          line-height: 1.7;
          color: rgba(255, 255, 255, 0.75);
          margin-bottom: 16px;
        }

        .card-preview {
          margin-top: 16px;
        }

        .ver-mas {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--accent-color, #f59e0b);
        }

        .ver-mas::after {
          content: '→';
          transition: transform 0.3s ease;
        }

        .sabor-card:hover .ver-mas::after {
          transform: translateX(4px);
        }

        .card-details {
          margin-top: 16px;
          padding-top: 16px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .detalle-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .detalle-row:last-child {
          border-bottom: none;
        }

        .label {
          font-size: 0.875rem;
          color: rgba(255, 255, 255, 0.6);
        }

        .valor {
          font-size: 0.9rem;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.9);
        }

        .intensidad {
          color: var(--accent-color, #f59e0b);
          letter-spacing: 2px;
        }

        .notas {
          font-style: italic;
        }

        .btn-pedido {
          width: 100%;
          margin-top: 20px;
          padding: 14px 24px;
          background: linear-gradient(135deg, #25D366, #128C7E);
          border: none;
          border-radius: 12px;
          color: #ffffff;
          font-family: 'Poppins', sans-serif;
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          transition: all 0.3s ease;
        }

        .btn-pedido:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(37, 211, 102, 0.4);
        }

        .sabores-cta {
          display: flex;
          justify-content: center;
        }

        .cta-glass {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 24px;
          padding: 40px;
          text-align: center;
          max-width: 500px;
          width: 100%;
        }

        .cta-glass h3 {
          font-family: 'Montserrat', sans-serif;
          font-size: 1.5rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 12px;
        }

        .cta-glass p {
          font-size: 1rem;
          color: rgba(255, 255, 255, 0.8);
          margin-bottom: 24px;
        }

        .btn-pack {
          padding: 16px 32px;
          background: linear-gradient(135deg, #f59e0b, #f97316);
          border: none;
          border-radius: 50px;
          color: #ffffff;
          font-family: 'Poppins', sans-serif;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-pack:hover {
          transform: scale(1.05);
          box-shadow: 0 15px 40px rgba(245, 158, 11, 0.4);
        }

        @media (max-width: 768px) {
          .sabores-section {
            padding: 80px 15px;
          }

          .sabores-grid {
            grid-template-columns: 1fr;
          }

          .cta-glass {
            padding: 30px 20px;
          }
        }
      `}</style>
    </section>
  );
}
