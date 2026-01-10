import { motion } from "framer-motion"
import { User, Users, BookOpen, Zap } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_#1a1a2e,_#000_70%)] text-white">
      
      {/* Gradient Glow */}
      <div className="pointer-events-none absolute inset-0 z-0
        bg-[radial-gradient(circle_at_30%_20%,rgba(140,0,255,0.25),transparent_40%),radial-gradient(circle_at_70%_60%,rgba(0,180,255,0.2),transparent_45%)]" />

      {/* Floating Icons */}
      <motion.div
        animate={{ y: [0, -25, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute left-[12%] top-[18%] opacity-35"
      >
        <User size={48} />
      </motion.div>

      <motion.div
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute right-[18%] top-[28%] opacity-35"
      >
        <Zap size={44} />
      </motion.div>

      {/* Content Wrapper (flex هنا فقط) */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-5">
  <motion.div
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.9, ease: "easeOut" }}
  className="mx-auto max-w-2xl text-center space-y-10"
>
  <h1
    className="bg-gradient-to-r from-white via-violet-300 to-sky-400 bg-clip-text
    text-transparent font-extrabold tracking-tight
    text-[clamp(2.5rem,5vw,4rem)]"
  >
    World of Legendary Characters
  </h1>

  <p className="text-gray-300 text-lg">
    Explore heroes, villains, and unforgettable personalities
  </p>

  <motion.div
    className="flex justify-center gap-6"
    initial="hidden"
    animate="show"
    variants={{
      hidden: { opacity: 0 },
      show: { opacity: 1, transition: { staggerChildren: 0.2 } },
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
        className="cursor-pointer rounded-full p-4
          bg-gradient-to-br from-white/10 to-white/5
          shadow-[0_0_25px_rgba(140,0,255,0.25)]"
      >
        <Icon size={26} />
      </motion.div>
    ))}
  </motion.div>
</motion.div>

      </div>
    </section>
  )
}
