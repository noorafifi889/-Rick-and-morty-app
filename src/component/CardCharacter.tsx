import { motion } from "framer-motion"

const statusColor = (status: string) => {
  switch (status) {
    case "Alive":
      return "#22c55e" // green
    case "Dead":
      return "#ef4444" // red
    default:
      return "#facc15" // yellow
  }
}
interface CharacterProps {
  id: number
  name: string
  gender: string
  image: string
  status: "Alive" | "Dead" | "unknown"
  species: string
}

const CardCharacter = ({
  name,
  status,
  species,
  gender,
  image,
}: CharacterProps) => {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 200 }}
      style={{
        background:
          "linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))",
        borderRadius: "18px",
        overflow: "hidden",
        boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
        backdropFilter: "blur(8px)",
        color: "#fff",
      }}
    >
      <div style={{ position: "relative" }}>
        <img
          src={image}
          alt={name}
          style={{
            width: "100%",
            height: "260px",
            objectFit: "cover",
          }}
        />

        <span
          style={{
            position: "absolute",
            top: "12px",
            left: "12px",
            background: statusColor(status),
            padding: "4px 10px",
            borderRadius: "999px",
            fontSize: "0.75rem",
            fontWeight: 600,
            color: "#000",
          }}
        >
          {status}
        </span>
      </div>

      <div style={{ padding: "1rem" }}>
        <h3
          style={{
            fontSize: "1.1rem",
            fontWeight: 700,
            marginBottom: "0.5rem",
          }}
        >
          {name}
        </h3>

        <p style={{ fontSize: "0.9rem", color: "#cfcfcf" }}>
          🧬 {species}
        </p>

        <p style={{ fontSize: "0.9rem", color: "#cfcfcf" }}>
          🎭 {gender}
        </p>
      </div>
    </motion.div>
  )
}

export default CardCharacter
