"use client"

"use client"

import { motion } from "framer-motion"
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Our Store",
    details: ["123 Beauty Boulevard", "Los Angeles, CA 90210"],
  },
  {
    icon: Phone,
    title: "Call Us",
    details: ["+1 (555) 123-4567", "Mon-Fri: 9AM-6PM PST"],
  },
  {
    icon: Mail,
    title: "Email Us",
    details: ["hello@orbit25.com", "support@orbit25.com"],
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: ["Monday - Friday: 9AM - 6PM", "Saturday: 10AM - 4PM", "Sunday: Closed"],
  },
]

export function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="space-y-8"
    >
      <div>
        <h2 className="font-serif font-bold text-2xl text-foreground mb-4">Get in Touch</h2>
        <p className="text-muted-foreground text-pretty leading-relaxed">
          We're here to help with any questions about our products, skincare advice, or general inquiries. Choose the
          method that works best for you.
        </p>
      </div>

      <div className="space-y-6">
        {contactInfo.map((info, index) => (
          <motion.div
            key={info.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="flex items-start space-x-4"
          >
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
              <info.icon className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-medium text-foreground mb-1">{info.title}</h3>
              {info.details.map((detail, i) => (
                <p key={i} className="text-muted-foreground text-sm">
                  {detail}
                </p>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-green-50 dark:bg-green-950/20 rounded-2xl p-6 border border-green-200 dark:border-green-800">
        <div className="flex items-center space-x-3 mb-4">
          <MessageCircle className="w-6 h-6 text-green-600" />
          <h3 className="font-medium text-foreground">Quick Response via WhatsApp</h3>
        </div>
        <p className="text-muted-foreground text-sm mb-4">
          Get instant answers to your skincare questions from our expert team.
        </p>
        <Button className="w-full bg-green-500 hover:bg-green-600 text-white" asChild>
          <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer">
            <MessageCircle className="w-4 h-4 mr-2" />
            Chat on WhatsApp
          </a>
        </Button>
      </div>
    </motion.div>
  )
}
