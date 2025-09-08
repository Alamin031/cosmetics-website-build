"use client"

import { motion } from "framer-motion"

const team = [
  {
    name: "Dr. Sarah Chen",
    role: "Chief Dermatologist",
    image: "/team-sarah.jpg",
    bio: "Board-certified dermatologist with 15+ years of experience in clinical skincare research.",
  },
  {
    name: "Michael Rodriguez",
    role: "Product Development Lead",
    image: "/team-michael.jpg",
    bio: "Cosmetic chemist specializing in innovative formulations and ingredient research.",
  },
  {
    name: "Emily Watson",
    role: "Customer Experience Director",
    image: "/team-emily.jpg",
    bio: "Passionate about helping customers achieve their skincare goals through personalized guidance.",
  },
]

export function AboutTeam() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-serif font-bold text-3xl lg:text-4xl text-foreground mb-4 text-balance">Meet Our Team</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            The experts behind Orbit25's innovative skincare solutions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center space-y-4"
            >
              <div className="w-48 h-48 mx-auto rounded-2xl overflow-hidden bg-muted">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-medium text-xl text-foreground mb-1">{member.name}</h3>
                <p className="text-primary font-medium mb-3">{member.role}</p>
                <p className="text-muted-foreground text-sm text-pretty leading-relaxed">{member.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
