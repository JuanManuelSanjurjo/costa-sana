import styles from "./Sabores.module.css";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import jengibreOriginal from "../assets/jengibre-sin-fondo-original.png";
import jengibreCola from "../assets/jengibre-sin-fondo-cola.png";
import jengibreRoots from "../assets/jengibre-sin-fondo-roots.png";
import jengibreClasica from "../assets/jengibre-sin-fondo.png";

const sabores = [
  {
    id: "original",
    nombre: "Jengibre Original",
    descripcion:
      "El sabor puro y auténtico del jengibre. Intenso, refrescante y 100% natural.",
    intensidad: "★★★★☆",
    notas: "Picante, Cítrico, Vibrante",
    color: "#f59e0b",
    imagen: jengibreOriginal,
    tagline: "La esencia pura",
  },
  {
    id: "cola",
    nombre: "Jengibre Cola",
    descripcion:
      "La combinación perfecta entre el jengibre y el clásico sabor cola. Una explosión única.",
    intensidad: "★★★☆☆",
    notas: "Dulce, Especiada, Equilibrada",
    color: "#7c2d12",
    imagen: jengibreCola,
    tagline: "Fusión perfecta",
  },
  {
    id: "roots",
    nombre: "Jengibre Roots",
    descripcion:
      "Una receta especial con raíces seleccionadas. Sabor profundo y carácter único.",
    intensidad: "★★★★★",
    notas: "Intenso, Terroso, Complejo",
    color: "#92400e",
    imagen: jengibreRoots,
    tagline: "Sabor con historia",
  },
  {
    id: "clasica",
    nombre: "Jengibre Clásica",
    descripcion:
      "El equilibrio perfecto. Suave pero con personalidad, ideal para todo momento.",
    intensidad: "★★☆☆☆",
    notas: "Suave, Fresca, Delicada",
    color: "#fbbf24",
    imagen: jengibreClasica,
    tagline: "Clásica y confiable",
  },
];

export default function Sabores() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [activeSabor, setActiveSabor] = useState<number | null>(null);

  return (
    <section id="sabores" ref={sectionRef} className={styles.saboresSection}>
      <div className={styles.saboresContainer}>
        {/* Header */}
        <motion.div
          className={styles.saboresHeader}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={styles.sectionTag}
          >
            Nuestros Sabores
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className={styles.sectionTitle}
          >
            Descubrí la <span className={styles.gradientText}>Variedad</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className={styles.sectionSubtitle}
          >
            Cuatro experiencias únicas para todos los gustos. Todas naturales,
            todas irresistibles.
          </motion.p>
        </motion.div>

        {/* Flavors Grid */}
        <div className={styles.saboresGrid}>
          {sabores.map((sabor, index) => (
            <motion.div
              key={sabor.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
              className={`${styles.saborCard} ${activeSabor === index ? styles.active : ""}`}
              onClick={() =>
                setActiveSabor(activeSabor === index ? null : index)
              }
              style={
                {
                  "--accent-color": sabor.color,
                } as React.CSSProperties
              }
            >
              <div
                className={styles.cardGlow}
                style={{ backgroundColor: sabor.color }}
              ></div>

              <div className={styles.cardContent}>
                <motion.div
                  className={styles.cardImage}
                  animate={
                    activeSabor === index
                      ? { scale: 1.1, y: -10 }
                      : { scale: 1, y: 0 }
                  }
                  transition={{ duration: 0.4 }}
                >
                  <img src={sabor.imagen.src} alt={sabor.nombre} />
                </motion.div>

                <div className={styles.cardTag}>{sabor.tagline}</div>

                <h3>{sabor.nombre}</h3>

                <AnimatePresence>
                  {activeSabor === index ? (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className={styles.cardDetails}
                    >
                      <p className={styles.descripcion}>{sabor.descripcion}</p>

                      <div className={styles.detalleRow}>
                        <span className={styles.label}>Intensidad:</span>
                        <span className={styles.valorIntensityd}>
                          {sabor.intensidad}
                        </span>
                      </div>

                      <div className={styles.detalleRow}>
                        <span className={styles.label}>Notas:</span>
                        <span className={styles.valorNotas}>{sabor.notas}</span>
                      </div>

                      <motion.button
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className={styles.btnPedido}
                        onClick={(e) => {
                          e.stopPropagation();
                          window.open(
                            `https://wa.me/5491100000000?text=Hola!%20Quiero%20pedir%20${sabor.nombre}`,
                            "_blank",
                          );
                        }}
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                        </svg>
                        Pedir por WhatsApp
                      </motion.button>
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className={styles.cardPreview}
                    >
                      <p className={styles.descripcionCorta} />
                      <span className={styles.verMas}>Ver más</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          className={styles.saboresCta}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className={styles.ctaGlass}>
            <h3>¿No estás seguro cuál elegir?</h3>
            <p>Probá nuestro pack degustación con los 4 sabores</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() =>
                window.open(
                  "https://wa.me/5491100000000?text=Hola!%20Quiero%20info%20del%20Pack%20Degustacion",
                  "_blank",
                )
              }
              className={styles.btnPack}
            >
              Consultar Pack Degustación
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
