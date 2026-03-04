import styles from "./Hero.module.css";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import isologo from "../../assets/images/cs-isologo.webp";
import heroBg from "../../assets/images/csfeed1-extended.webp";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

  return (
    <section id="inicio" ref={containerRef} className={styles.heroSection}>
      {/* 🔥 IMAGEN LCP */}
      <img
        src={heroBg.src}
        alt="Bebidas artesanales de jengibre Costa Sana"
        className={styles.heroBackground}
        fetchPriority="high"
        loading="eager"
        decoding="async"
      />
      <motion.div className={styles.heroContent} style={{ y, opacity, scale }}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* <span>🌿 100% Natural</span> */}
          <img
            src={isologo.src}
            alt="Costa Sana"
            className={styles.heroImage}
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className={styles.heroTitle}
        >
          <span className={"gradientText"}>Bebidas Artesanales</span>
          <br />
          de Jengibre
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className={styles.heroSubtitle}
          >
            Descubrí el sabor auténtico del jengibre en nuestras gaseosas
            naturales.
            <br />
            Frescas, refrescantes y hechas con pasión.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className={styles.heroCta}
          >
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(245, 158, 11, 0.4)",
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() =>
                document
                  .getElementById("sabores")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className={styles.btnPrimary}
            >
              Ver Sabores
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 5v14M19 12l-7 7-7-7" />
              </svg>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() =>
                document
                  .getElementById("nosotros")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className={styles.btnSecondary}
            >
              Conocer Más
            </motion.button>
          </motion.div>
        </motion.h1>
      </motion.div>
    </section>
  );
}
