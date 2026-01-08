import { motion } from "framer-motion"
import { User, Users, BookOpen, Zap } from "lucide-react"

export default function Hero() {
  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        background: "radial-gradient(circle at top, #1a1a2e, #000000 70%)",
        color: "#fff",
      }}
    >
      {/* Gradient Glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 30% 20%, rgba(140,0,255,0.25), transparent 40%), radial-gradient(circle at 70% 60%, rgba(0,180,255,0.2), transparent 45%)",
          zIndex: 0,
        }}
      />

      {/* Floating Icons */}
      <motion.div
        animate={{ y: [0, -25, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        style={{
          position: "absolute",
          top: "18%",
          left: "12%",
          opacity: 0.35,
        }}
      >
        <User size={48} />
      </motion.div>

      <motion.div
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
        style={{
          position: "absolute",
          top: "28%",
          right: "18%",
          opacity: 0.35,
        }}
      >
        <Zap size={44} />
      </motion.div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        style={{
          textAlign: "center",
          zIndex: 2,
          maxWidth: "720px",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(2.5rem, 5vw, 4rem)",
            fontWeight: 800,
            background:
              "linear-gradient(90deg, #ffffff, #b388ff, #00c6ff)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          World of Legendary Characters
        </h1>

        <p
          style={{
            marginTop: "1rem",
            fontSize: "1.1rem",
            color: "#cfcfcf",
          }}
        >
          Explore heroes, villains, and unforgettable personalities
        </p>

        {/* Icons Row */}
        <motion.div
          style={{
            display: "flex",
            gap: "1.5rem",
            justifyContent: "center",
            marginTop: "2.5rem",
          }}
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.2 },
            },
          }}
        >
          {[Users, BookOpen, Zap].map((Icon, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { scale: 0.6, opacity: 0 },
                show: { scale: 1, opacity: 1 },
              }}
              whileHover={{ scale: 1.15, rotate: 6 }}
              style={{
                padding: "14px",
                borderRadius: "50%",
                background:
                  "linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))",
                boxShadow: "0 0 25px rgba(140,0,255,0.25)",
                cursor: "pointer",
              }}
            >
              <Icon size={26} />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
