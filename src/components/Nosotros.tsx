import styles from "./Nosotros.module.css";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import csfeed1 from "../assets/csfeed1.png";
import csfeed2 from "../assets/csfeed2-sin-fondo.png";
import csfeed3 from "../assets/csfeed3.png";

const features = [
  {
    icon: "🌱",
    title: "100% Natural",
    description:
      "Sin conservantes ni aditivos artificiales. Solo ingredientes reales.",
  },
  {
    icon: "🫚",
    title: "Jengibre Fresco",
    description:
      "Seleccionamos el mejor jengibre para un sabor auténtico y potente.",
  },
  {
    icon: "💚",
    title: "Hecho con Amor",
    description: "Cada botella es elaborada artesanalmente con dedicación.",
  },
  {
    icon: "♻️",
    title: "Sustentable",
    description:
      "Envases reciclables y procesos respetuosos con el medio ambiente.",
  },
];

export default function Nosotros() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="nosotros" ref={sectionRef} className={styles.nosotrosSection}>
      <div className={styles.nosotrosContainer}>
        {/* Left Column - Story */}
        <motion.div
          className={styles.storyColumn}
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={styles.sectionTag}
          >
            Nuestra Historia
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className={styles.sectionTitle}
          >
            De la Tierra a <span className={styles.gradientText}>Tu Mesa</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className={styles.storyText}
          >
            En <strong>Costa Sana</strong>, creemos en el poder de la naturaleza
            para transformar momentos simples en experiencias extraordinarias.
            Nuestra historia comienza con una pasión: rescatar el sabor
            auténtico del jengibre y convertirlo en bebidas que refrescan el
            cuerpo y el alma.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className={styles.storyText}
          >
            Cada botella es el resultado de un proceso artesanal, donde
            seleccionamos cuidadosamente el mejor jengibre y lo combinamos con
            ingredientes naturales para crear sabores únicos que te conectarán
            con lo esencial.
          </motion.p>

          {/* Features Grid */}
          <motion.div
            className={styles.featuresGrid}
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
                className={styles.featureCard}
              >
                <div className={styles.featureIcon}>{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Column - Visual */}
        <motion.div
          className={styles.visualColumn}
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className={styles.visualCollage}>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className={styles.collageItem + " " + styles.item1}
            >
              <img src={csfeed1.src} alt="Jengibre fresco" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
              className={styles.collageItem + " " + styles.item2}
            >
              <img src={csfeed2.src} alt="Bebida de jengibre" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className={styles.collageItem + " " + styles.item3}
            >
              <img src={csfeed3.src} alt="Proceso artesanal" />
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            className={styles.statsGlass}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.9 }}
          >
            <div className={styles.statItem}>
              <span className={styles.statNumber}>100%</span>
              <span className={styles.statlabel}>Natural</span>
            </div>
            <div className={styles.statDivider}></div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>4</span>
              <span className={styles.statlabel}>Sabores</span>
            </div>
            <div className={styles.statDivider}></div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>∞</span>
              <span className={styles.statlabel}>Pasión</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
