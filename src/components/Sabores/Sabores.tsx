import styles from "./Sabores.module.css";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import phoneNumber from "../../data/data";
import SaborWhatsappBtn from "./SaborWhatsappBtn";
import jengibreOriginal from "../../assets/images/jengibre-sin-fondo-original.webp";
import jengibreCola from "../../assets/images/jengibre-sin-fondo-cola.webp";
import jengibreRoots from "../../assets/images/jengibre-sin-fondo-roots.webp";
import jengibreClasica from "../../assets/images/jengibre-sin-fondo.webp";

const sabores = [
  {
    id: "original",
    nombre: "Jengibre Original",
    descripcion:
      "El sabor puro y auténtico del jengibre. Intenso, refrescante y 100% natural.",
    intensidad: "★★★★☆",
    notas: "Picante, Cítrico, Vibrante",
    color: "#d88900",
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
    color: "#b21e1e",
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
    color: "#7b2047",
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
    color: "#ca8201",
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
            Descubrí la <span className={"gradientText"}>Variedad</span>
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
                setActiveSabor((prev) => (prev === index ? null : index))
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
                  <img
                    src={sabor.imagen.src}
                    alt={sabor.nombre}
                    loading="lazy"
                  />
                </motion.div>

                <div className={styles.cardTag}>{sabor.tagline}</div>

                <h3>{sabor.nombre}</h3>

                <motion.div
                  key="verMas"
                  transition={{ duration: 0.5 }}
                  className={styles.cardPreview}
                  style={{ opacity: activeSabor === index ? 0 : 1 }}
                >
                  <p className={styles.descripcionCorta} />
                  <span className={styles.verMas}>Ver más</span>
                </motion.div>
                <AnimatePresence>
                  {activeSabor === index && (
                    <motion.div
                      key="details"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.5 }}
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
                        <span className={styles.valor}>{sabor.notas}</span>
                      </div>

                      <SaborWhatsappBtn sabor={sabor.nombre} />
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
            <h3>¿No sabés cuál elegir?</h3>
            <p>Probá nuestro pack degustación con los 4 sabores</p>
            <motion.a
              href={`https://wa.me/${phoneNumber}?text=Hola!%20Quiero%20info%20del%20Pack%20Degustacion`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={styles.btnPack}
            >
              Consultar Pack Degustación
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
