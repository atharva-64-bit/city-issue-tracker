"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { MapPin, Clock, CheckCircle, AlertCircle, Zap } from "lucide-react"

// Mock live incident feed
const liveFeed = [
  { title: "Pothole reported", subtitle: "Downtown", time: "12 min ago", color: "bg-orange-500", status: "pending", icon: AlertCircle },
  { title: "Broken streetlight", subtitle: "Westside", time: "30 min ago", color: "bg-yellow-500", status: "in-progress", icon: Clock },
  { title: "Graffiti cleaned", subtitle: "Riverside", time: "resolved", color: "bg-green-500", status: "resolved", icon: CheckCircle },
]

const stats = [
  { label: "Issues Reported", value: "2,847", trend: "+12%" },
  { label: "Resolved This Week", value: "431", trend: "+8%" },
  { label: "Avg Response Time", value: "4.2h", trend: "-15%" },
]

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20 flex items-center">
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full opacity-10 blur-3xl"
          animate={{ scale: [1, 1.2, 1], x: [0, 50, 0], y: [0, 30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-gradient-to-br from-purple-400 to-pink-400 rounded-full opacity-10 blur-3xl"
          animate={{ scale: [1, 1.3, 1], x: [0, -30, 0], y: [0, -50, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-br from-cyan-300 to-blue-400 rounded-full opacity-5 blur-2xl"
          animate={{ scale: [1, 1.4, 1], rotate: [0, 180, 360] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left: Heading & CTA */}
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }} className="space-y-6">
          <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-medium shadow-lg" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 0.5 }}>
            <Zap className="w-4 h-4" />
            <span>Real-time Issue Tracking</span>
          </motion.div>

          <motion.h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}>
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Fix your city,</span><br />
            <span className="text-gray-900">together.</span>
          </motion.h1>

          <motion.p className="text-xl sm:text-2xl text-gray-600 leading-relaxed max-w-xl" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.6 }}>
            Empower citizens to report municipal issues and enable teams to track, manage, and resolve them efficiently with real-time updates.
          </motion.p>

          <motion.div className="flex flex-col sm:flex-row gap-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }}>
            <Button size="lg" className="px-8 py-4 text-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300" onClick={() => window.location.href = "/submit"}>
              Report an Issue
            </Button>
            <Button size="lg" variant="outline" className="px-8 py-4 text-lg border-2 border-gray-300 hover:border-blue-500 hover:bg-blue-50 transform hover:scale-105 transition-all duration-300" onClick={() => window.location.href = "/dashboard"}>
              View Dashboard
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div className="grid grid-cols-3 gap-6 pt-6 border-t border-gray-200" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.6 }}>
            {stats.map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">{stat.value}</div>
                <div className="text-xs text-gray-600">{stat.label}</div>
                <div className="text-xs font-semibold text-green-600">{stat.trend}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: Live Feed */}
        <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease: "easeOut" }} className="relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-purple-400 rounded-3xl opacity-20 blur-2xl"></div>
          <Card className="relative bg-white/80 backdrop-blur-xl shadow-2xl border-0 rounded-3xl overflow-hidden">
            <div className="h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
            <CardHeader className="pb-4 pt-6 px-6">
              <div className="flex items-center justify-between">
                <CardTitle className="text-2xl font-bold text-gray-900">Live Incident Feed</CardTitle>
                <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }} className="w-3 h-3 bg-green-500 rounded-full shadow-lg shadow-green-500/50"></motion.div>
              </div>
              <p className="text-sm text-gray-500 mt-1">Real-time updates from your community</p>
            </CardHeader>
            <CardContent className="px-6 pb-6 space-y-3">
              {liveFeed.map((item, idx) => {
                const Icon = item.icon
                return (
                  <div key={idx} className="flex items-start gap-3 p-3 rounded-2xl bg-gradient-to-r from-gray-50 to-white hover:shadow-md transition-all duration-300 cursor-pointer border border-gray-100">
                    <div className={`${item.color} p-2 rounded-xl shadow-lg`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="font-semibold text-gray-900 text-base">{item.title}</div>
                        <span className="text-xs text-gray-400 whitespace-nowrap">{item.time}</span>
                      </div>
                      <div className="flex items-center gap-1 mt-1">
                        <MapPin className="w-3.5 h-3.5 text-gray-400" />
                        <span className="text-sm text-gray-600">{item.subtitle}</span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
