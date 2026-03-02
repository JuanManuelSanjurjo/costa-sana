'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import csfeed1 from '../assets/csfeed1.png';
import csfeed2 from '../assets/csfeed2-sin-fondo.png';
import csfeed3 from '../assets/csfeed3.png';

const features = [
  {
    icon: '🌱',
    title: '100% Natural',
    description: 'Sin conservantes ni aditivos artificiales. Solo ingredientes reales.'
  },
  {
    icon: '🫚',
    title: 'Jengibre Fresco',
    description: 'Seleccionamos el mejor jengibre para un sabor auténtico y potente.'
  },
  {
    icon: '💚',
    title: 'Hecho con Amor',
    description: 'Cada botella es elaborada artesanalmente con dedicación.'
  },
  {
    icon: '♻️',
    title: 'Sustentable',
    description: 'Envases reciclables y procesos respetuosos con el medio ambiente.'
  }
];

export default function Nosotros() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="nosotros" ref={sectionRef} className="nosotros-section">
      <div className="nosotros-container">
        {/* Left Column - Story */}
        <motion.div 
          className="story-column"
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="section-tag"
          >
            Nuestra Historia
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="section-title"
          >
            De la Tierra a <span className="gradient-text">Tu Mesa</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="story-text"
          >
            En <strong>Costa Sana</strong>, creemos en el poder de la naturaleza para transformar 
            momentos simples en experiencias extraordinarias. Nuestra historia comienza con una 
            pasión: rescatar el sabor auténtico del jengibre y convertirlo en bebidas que 
            refrescan el cuerpo y el alma.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="story-text"
          >
            Cada botella es el resultado de un proceso artesanal, donde seleccionamos 
            cuidadosamente el mejor jengibre y lo combinamos con ingredientes naturales 
            para crear sabores únicos que te conectarán con lo esencial.
          </motion.p>

          {/* Features Grid */}
          <motion.div 
            className="features-grid"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                className="feature-card"
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Column - Visual */}
        <motion.div 
          className="visual-column"
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="visual-collage">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="collage-item item-1"
            >
              <img src={csfeed1.src} alt="Jengibre fresco" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="collage-item item-2"
            >
              <img src={csfeed2.src} alt="Bebida de jengibre" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="collage-item item-3"
            >
              <img src={csfeed3.src} alt="Proceso artesanal" />
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div 
            className="stats-glass"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.9 }}
          >
            <div className="stat-item">
              <span className="stat-number">100%</span>
              <span className="stat-label">Natural</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">4</span>
              <span className="stat-label">Sabores</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">∞</span>
              <span className="stat-label">Pasión</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <style jsx>{`
        .nosotros-section {
          min-height: 100vh;
          padding: 100px 20px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .nosotros-container {
          max-width: 1400px;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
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
          margin-bottom: 32px;
          color: #ffffff;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
        }

        .gradient-text {
          background: linear-gradient(135deg, #f59e0b 0%, #f97316 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .story-text {
          font-size: 1.05rem;
          line-height: 1.9;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 20px;
        }

        .story-text strong {
          color: #f59e0b;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          margin-top: 40px;
        }

        .feature-card {
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 20px;
          padding: 24px;
          transition: all 0.3s ease;
        }

        .feature-card:hover {
          background: rgba(255, 255, 255, 0.12);
          transform: translateY(-5px);
          border-color: rgba(245, 158, 11, 0.3);
        }

        .feature-icon {
          font-size: 2.5rem;
          margin-bottom: 12px;
        }

        .feature-card h3 {
          font-family: 'Montserrat', sans-serif;
          font-size: 1.1rem;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 8px;
        }

        .feature-card p {
          font-size: 0.9rem;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.7);
        }

        .visual-column {
          position: relative;
        }

        .visual-collage {
          position: relative;
          height: 500px;
          width: 100%;
        }

        .collage-item {
          position: absolute;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }

        .collage-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .item-1 {
          width: 280px;
          height: 320px;
          top: 0;
          left: 0;
          z-index: 2;
        }

        .item-2 {
          width: 220px;
          height: 260px;
          top: 60px;
          right: 0;
          z-index: 3;
        }

        .item-3 {
          width: 240px;
          height: 280px;
          bottom: 0;
          left: 80px;
          z-index: 1;
        }

        .stats-glass {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 20px;
          padding: 24px 32px;
          margin-top: 40px;
        }

        .stat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
        }

        .stat-number {
          font-family: 'Montserrat', sans-serif;
          font-size: 2rem;
          font-weight: 800;
          background: linear-gradient(135deg, #f59e0b, #f97316);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .stat-label {
          font-size: 0.85rem;
          color: rgba(255, 255, 255, 0.7);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .stat-divider {
          width: 1px;
          height: 40px;
          background: rgba(255, 255, 255, 0.2);
        }

        @media (max-width: 968px) {
          .nosotros-container {
            grid-template-columns: 1fr;
            gap: 60px;
          }

          .visual-column {
            order: -1;
          }

          .visual-collage {
            height: 400px;
          }

          .item-1 {
            width: 220px;
            height: 260px;
          }

          .item-2 {
            width: 180px;
            height: 220px;
          }

          .item-3 {
            width: 200px;
            height: 240px;
          }

          .features-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 480px) {
          .nosotros-section {
            padding: 80px 15px;
          }

          .stats-glass {
            padding: 20px;
          }

          .stat-number {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
}
