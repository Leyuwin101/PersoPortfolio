import { useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { FiAward, FiX } from "react-icons/fi";
import certificate1 from "./assets/Certificate1.png";

const certificates = [
  {
    src: certificate1,
    title: "Intro to Data Science",
    issuer: "Foundational analytics and data literacy",
  },
];

const Certificates = () => {
  const [activeImage, setActiveImage] = useState(null);

  return (
    <section id="certificates" className="section certificates">
      <div className="section-heading">
        <span className="eyebrow">Credentials</span>
        <h2>Certificates and continuous learning.</h2>
        <p>
          I keep strengthening my fundamentals across data, backend systems, and
          modern web development practices.
        </p>
      </div>

      <div className="certificates-grid">
        {certificates.map((cert) => (
          <Motion.button
            key={cert.title}
            className="certificate-item"
            onClick={() => setActiveImage(cert)}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <img src={cert.src} alt={cert.title} loading="lazy" />
            <span className="certificate-copy">
              <FiAward />
              <span>
                <strong>{cert.title}</strong>
                <small>{cert.issuer}</small>
              </span>
            </span>
          </Motion.button>
        ))}
      </div>

      <AnimatePresence>
        {activeImage && (
          <Motion.div
            className="certificate-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveImage(null)}
          >
            <Motion.div
              className="certificate-preview"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button onClick={() => setActiveImage(null)} aria-label="Close certificate">
                <FiX />
              </button>
              <img src={activeImage.src} alt={`${activeImage.title} certificate`} />
            </Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certificates;
