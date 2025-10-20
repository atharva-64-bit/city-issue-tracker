"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Activity, CheckCircle2, Users2, TrendingUp, BarChart3, Eye, Zap, ArrowUpRight } from "lucide-react"

// Mock dashboard stats cards
const dashboardStats = [
  { 
    label: "Active Incidents", 
    value: "128", 
    change: "+12%",
    icon: <Activity className="w-6 h-6 text-white" />, 
    color: "from-blue-500 to-cyan-500",
    bgColor: "from-blue-50 to-cyan-50"
  },
  { 
    label: "Resolved Today", 
    value: "74", 
    change: "+8%",
    icon: <CheckCircle2 className="w-6 h-6 text-white" />, 
    color: "from-green-400 to-emerald-500",
    bgColor: "from-green-50 to-emerald-50"
  },
  { 
    label: "Active Users", 
    value: "532", 
    change: "+24%",
    icon: <Users2 className="w-6 h-6 text-white" />, 
    color: "from-purple-500 to-pink-500",
    bgColor: "from-purple-50 to-pink-50"
  },
  { 
    label: "Analytics Score", 
    value: "91%", 
    change: "+5%",
    icon: <TrendingUp className="w-6 h-6 text-white" />, 
    color: "from-yellow-400 to-orange-400",
    bgColor: "from-yellow-50 to-orange-50"
  },
]

// Mock chart data
const chartBars = [
  { height: "60%", delay: 0.6 },
  { height: "85%", delay: 0.65 },
  { height: "70%", delay: 0.7 },
  { height: "95%", delay: 0.75 },
  { height: "78%", delay: 0.8 },
  { height: "88%", delay: 0.85 },
  { height: "92%", delay: 0.9 },
]

export default function DashboardPreview() {
  return (
    <section className="relative bg-gradient-to-b from-white via-blue-50 to-white py-24 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full opacity-20 blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            x: [0, 40, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full opacity-20 blur-3xl"
          animate={{ 
            scale: [1, 1.3, 1],
            x: [0, -30, 0],
            y: [0, 40, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* Left: Heading & Description */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="space-y-8"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-medium shadow-lg"
          >
            <BarChart3 className="w-4 h-4" />
            <span>Real-time Analytics</span>
          </motion.div>

          <div className="space-y-4">
            <motion.h2
              className="text-5xl sm:text-6xl font-black text-gray-900 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Your Dashboard
              <br />
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                at a Glance
              </span>
            </motion.h2>
            
            <motion.p
              className="text-gray-600 text-xl leading-relaxed max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Monitor incidents, track resolutions, and stay informed with real-time updates and powerful analytics all in one place.
            </motion.p>
          </div>

          {/* Features List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-3"
          >
            {[
              { icon: <Eye className="w-5 h-5" />, text: "Real-time monitoring" },
              { icon: <BarChart3 className="w-5 h-5" />, text: "Advanced analytics & insights" },
              { icon: <Zap className="w-5 h-5" />, text: "Instant notifications" },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 + idx * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white shadow-lg">
                  {feature.icon}
                </div>
                <span className="text-gray-700 font-medium">{feature.text}</span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex gap-4 flex-wrap pt-4"
          >
            <Button
              size="lg"
              className="px-8 py-6 text-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 group"
            >
              Explore Dashboard
              <ArrowUpRight className="w-5 h-5 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="px-8 py-6 text-lg border-2 border-gray-300 hover:border-blue-500 hover:bg-blue-50 transform hover:scale-105 transition-all duration-300"
            >
              Watch Demo
            </Button>
          </motion.div>
        </motion.div>

        {/* Right: Dashboard Preview Mockup */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Background gradient blob */}
          <div className="absolute -inset-6 bg-gradient-to-br from-blue-400 to-purple-400 rounded-3xl opacity-20 blur-3xl"></div>

          <Card className="relative bg-white/90 backdrop-blur-xl shadow-2xl border-0 rounded-3xl overflow-hidden group">
            <div className="h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
            
            <CardContent className="p-8">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {dashboardStats.map((stat, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    whileHover={{ scale: 1.05, y: -4 }}
                    className={`relative p-5 rounded-2xl shadow-lg overflow-hidden group/card cursor-pointer`}
                  >
                    {/* Gradient background on hover */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgColor} opacity-0 group-hover/card:opacity-100 transition-opacity duration-300`} />
                    
                    <div className="relative z-10 flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <motion.div 
                          className={`w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-br ${stat.color} shadow-lg`}
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6 }}
                        >
                          {stat.icon}
                        </motion.div>
                        <div>
                          <div className="text-2xl font-black text-gray-900">{stat.value}</div>
                          <div className="text-xs text-gray-500 font-medium">{stat.label}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-green-600 text-xs font-bold">
                        <ArrowUpRight className="w-3 h-3" />
                        {stat.change}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Mock Chart */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="relative"
              >
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 border border-gray-200">
                  {/* Chart Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">Issue Resolution Trends</h3>
                      <p className="text-sm text-gray-500">Last 7 days</p>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-600">Resolved</span>
                    </div>
                  </div>

                  {/* Chart Bars */}
                  <div className="flex items-end justify-between gap-3 h-48">
                    {chartBars.map((bar, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ height: 0, opacity: 0 }}
                        whileInView={{ height: bar.height, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: bar.delay, ease: "easeOut" }}
                        className="flex-1 bg-gradient-to-t from-blue-500 to-purple-500 rounded-t-lg relative group/bar cursor-pointer hover:from-blue-600 hover:to-purple-600 transition-colors"
                      >
                        {/* Tooltip on hover */}
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover/bar:opacity-100 transition-opacity bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                          {parseInt(bar.height)}% resolved
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Chart Labels */}
                  <div className="flex justify-between mt-4 text-xs text-gray-500">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, idx) => (
                      <span key={idx} className="flex-1 text-center">{day}</span>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Bottom Badge */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 1 }}
                className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-500"
              >
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span>Live data updated every 30 seconds</span>
              </motion.div>
            </CardContent>
          </Card>

          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-2xl p-5 border border-gray-100"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                <CheckCircle2 className="w-8 h-8 text-white" />
              </div>
              <div>
                <div className="text-3xl font-black text-gray-900">94%</div>
                <div className="text-sm text-gray-600">Resolution Rate</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}