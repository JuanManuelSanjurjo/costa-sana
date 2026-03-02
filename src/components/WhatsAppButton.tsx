'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useState } from 'react';

export default function WhatsAppButton() {
  const [isHovered, setIsHovered] = useState(false);
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  const phoneNumber = '5491100000000'; // Reemplazar con el número real
  const message = 'Hola! Quiero realizar un pedido de Costa Sana';

  return (
    <>
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        style={{ scale }}
        className="whatsapp-container"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <motion.a
          href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-button"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
          </svg>
          
          <motion.span
            initial={{ width: 0, opacity: 0 }}
            animate={{ 
              width: isHovered ? 'auto' : 0,
              opacity: isHovered ? 1 : 0
            }}
            transition={{ duration: 0.3 }}
            className="whatsapp-text"
          >
            Hacé tu pedido
          </motion.span>
        </motion.a>

        {/* Pulse Effect */}
        <div className="pulse-ring"></div>
      </motion.div>

      <style jsx>{`
        .whatsapp-container {
          position: fixed;
          bottom: 30px;
          right: 30px;
          z-index: 999;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .whatsapp-button {
          display: flex;
          align-items: center;
          gap: 10px;
          background: linear-gradient(135deg, #25D366, #128C7E);
          color: #ffffff;
          padding: 16px 20px;
          border-radius: 50px;
          text-decoration: none;
          box-shadow: 0 10px 30px rgba(37, 211, 102, 0.4);
          transition: all 0.3s ease;
          overflow: hidden;
          white-space: nowrap;
        }

        .whatsapp-button:hover {
          box-shadow: 0 15px 40px rgba(37, 211, 102, 0.5);
        }

        .whatsapp-text {
          font-family: 'Poppins', sans-serif;
          font-weight: 600;
          font-size: 0.95rem;
        }

        .pulse-ring {
          position: absolute;
          width: 70px;
          height: 70px;
          border-radius: 50%;
          background: rgba(37, 211, 102, 0.4);
          animation: pulse 2s infinite;
          z-index: -1;
        }

        @keyframes pulse {
          0% {
            transform: scale(0.5);
            opacity: 1;
          }
          100% {
            transform: scale(1.5);
            opacity: 0;
          }
        }

        @media (max-width: 480px) {
          .whatsapp-container {
            bottom: 20px;
            right: 20px;
          }

          .whatsapp-button {
            padding: 14px 18px;
          }

          .whatsapp-button svg {
            width: 24px;
            height: 24px;
          }
        }
      `}</style>
    </>
  );
}
