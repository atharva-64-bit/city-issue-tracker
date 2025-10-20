"use client"

import { motion } from "framer-motion"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Zap, Camera, Shield, DownloadCloud, Cpu, Users2, Sparkles } from "lucide-react"

const features = [
  {
    title: "Real-time Updates",
    description:
      "Incidents appear instantly on your dashboard the moment they are reported, helping municipal staff respond quickly and efficiently.",
    icon: <Zap className="w-6 h-6 text-white" />,
    gradient: "from-yellow-400 to-orange-500",
    bgGradient: "from-yellow-50 to-orange-50",
  },
  {
    title: "Media Support",
    description:
      "Attach photos or videos to incident reports for clearer context, making it easier to understand and resolve issues.",
    icon: <Camera className="w-6 h-6 text-white" />,
    gradient: "from-blue-400 to-cyan-500",
    bgGradient: "from-blue-50 to-cyan-50",
  },
  {
    title: "Privacy & Security",
    description:
      "Supports anonymous reporting while keeping all data secure, encrypted, and compliant with privacy standards.",
    icon: <Shield className="w-6 h-6 text-white" />,
    gradient: "from-green-400 to-emerald-500",
    bgGradient: "from-green-50 to-emerald-50",
  },
  {
    title: "Offline Support",
    description:
      "Draft reports even when offline. Once you're back online, the system syncs automatically, ensuring no data is lost.",
    icon: <DownloadCloud className="w-6 h-6 text-white" />,
    gradient: "from-indigo-400 to-purple-500",
    bgGradient: "from-indigo-50 to-purple-50",
  },
  {
    title: "Chatbot Assistance",
    description:
      "Interactive AI chatbot assists users and staff, providing guidance, demo interactions, and support for incident reporting and management.",
    icon: <Cpu className="w-6 h-6 text-white" />,
    gradient: "from-pink-400 to-rose-500",
    bgGradient: "from-pink-50 to-rose-50",
  },
  {
    title: "Community Engagement",
    description:
      "Encourages citizens to participate in reporting and track the progress of their submissions, fostering transparency and trust.",
    icon: <Users2 className="w-6 h-6 text-white" />,
    gradient: "from-violet-400 to-fuchsia-500",
    bgGradient: "from-violet-50 to-fuchsia-50",
  },
]

export default function Features() {
  return (
    <section className="relative bg-gradient-to-b from-white via-gray-50 to-white py-24 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full opacity-20 blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full opacity-20 blur-3xl"
          animate={{ 
            scale: [1, 1.3, 1],
            x: [0, -40, 0],
            y: [0, 40, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-medium shadow-lg mb-4"
          >
            <Sparkles className="w-4 h-4" />
            <span>Powerful Features</span>
          </motion.div>

          <motion.h2
            className="text-5xl sm:text-6xl font-black text-gray-900"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Everything you need to
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              manage your city
            </span>
          </motion.h2>

          <motion.p
            className="text-xl text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Built with the latest technology to empower communities and streamline municipal operations
          </motion.p>
        </div>

        {/* Desktop grid */}
        <div className="hidden lg:grid lg:grid-cols-3 lg:gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="group"
            >
              <Card className="relative h-full border-0 bg-white shadow-xl hover:shadow-2xl transition-all duration-500 rounded-2xl overflow-hidden">
                {/* Gradient accent bar */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${feature.gradient}`} />
                
                {/* Decorative background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                {/* Content */}
                <div className="relative z-10">
                  <CardHeader className="pt-8 pb-4 px-6">
                    <div className="flex flex-col gap-4 mb-3">
                      <motion.div 
                        className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} shadow-lg flex items-center justify-center`}
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                      >
                        {feature.icon}
                      </motion.div>
                      <span className="text-xs font-bold text-gray-400 tracking-widest uppercase">Feature</span>
                    </div>
                    <CardTitle className="text-2xl font-bold text-gray-900 mb-2">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="text-gray-600 text-base leading-relaxed pb-8 px-6">
                    {feature.description}
                  </CardContent>
                </div>

                {/* Hover effect corner decoration */}
                <motion.div
                  className={`absolute -bottom-12 -right-12 w-32 h-32 bg-gradient-to-br ${feature.gradient} rounded-full opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500`}
                />
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Mobile / tablet stacked */}
        <div className="lg:hidden space-y-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ scale: 1.02 }}
              className="group"
            >
              <Card className="relative border-0 bg-white shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl overflow-hidden">
                {/* Gradient accent bar */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${feature.gradient}`} />
                
                {/* Decorative background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                {/* Content */}
                <div className="relative z-10">
                  <CardHeader className="pt-6 pb-3 px-6">
                    <div className="flex items-start gap-4 mb-3">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} shadow-lg flex items-center justify-center flex-shrink-0`}>
                        {feature.icon}
                      </div>
                      <div className="flex-1">
                        <span className="text-xs font-bold text-gray-400 tracking-widest uppercase block mb-2">Feature</span>
                        <CardTitle className="text-xl font-bold text-gray-900">
                          {feature.title}
                        </CardTitle>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="text-gray-600 text-sm leading-relaxed pb-6 px-6">
                    {feature.description}
                  </CardContent>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 text-sm font-medium">
            <span>And many more features coming soon</span>
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
