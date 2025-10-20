"use client"

import { motion } from "framer-motion"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import {
  FileText,
  CheckCircle2,
  Eye,
  UserCheck,
  ClipboardList,
  Activity,
  TrendingUp,
  ArrowRight,
  ArrowDown,
  Workflow as WorkflowIcon,
} from "lucide-react"

const steps = [
  {
    title: "Report Incident",
    description:
      "Citizens submit incidents with detailed description, location, and optional media attachments.",
    icon: <FileText className="w-6 h-6 text-white" />,
    gradient: "from-blue-500 to-cyan-500",
    number: "01",
  },
  {
    title: "Validation",
    description:
      "System or admin verifies reports to avoid duplicates and ensure accuracy.",
    icon: <ClipboardList className="w-6 h-6 text-white" />,
    gradient: "from-cyan-500 to-teal-500",
    number: "02",
  },
  {
    title: "Categorization",
    description:
      "AI or staff assigns category and severity for better prioritization.",
    icon: <Activity className="w-6 h-6 text-white" />,
    gradient: "from-teal-500 to-green-500",
    number: "03",
  },
  {
    title: "Review",
    description:
      "Admin reviews incident details and approves for further processing.",
    icon: <Eye className="w-6 h-6 text-white" />,
    gradient: "from-green-500 to-emerald-500",
    number: "04",
  },
  {
    title: "Assign to Crew",
    description:
      "Incident is assigned to the appropriate field crew for resolution.",
    icon: <UserCheck className="w-6 h-6 text-white" />,
    gradient: "from-purple-500 to-violet-500",
    number: "05",
  },
  {
    title: "In Progress",
    description:
      "Crew works on the issue and updates live status during resolution.",
    icon: <Activity className="w-6 h-6 text-white" />,
    gradient: "from-violet-500 to-indigo-500",
    number: "06",
  },
  {
    title: "Resolve",
    description:
      "Crew resolves the issue, updates status, and optionally adds completion media.",
    icon: <CheckCircle2 className="w-6 h-6 text-white" />,
    gradient: "from-indigo-500 to-blue-500",
    number: "07",
  },
  {
    title: "Feedback & Analytics",
    description:
      "Citizens provide feedback and dashboards update metrics for future planning.",
    icon: <TrendingUp className="w-6 h-6 text-white" />,
    gradient: "from-blue-500 to-purple-500",
    number: "08",
  },
]

const Arrow = ({ direction = "right", delay = 0 }: { direction?: "right" | "down" | "left"; delay?: number }) => {
  const Icon = direction === "down" ? ArrowDown : ArrowRight
  const rotation = direction === "left" ? "rotate-180" : ""

  return (
    <motion.div
      className={`flex items-center justify-center ${direction === "down" ? "my-6" : "mx-4"}`}
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
    >
      <motion.div
        animate={{
          x: direction === "right" ? [0, 10, 0] : direction === "left" ? [0, -10, 0] : 0,
          y: direction === "down" ? [0, 10, 0] : 0,
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative"
      >
        <div className={`absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full blur-lg opacity-50`} />
        <Icon className={`w-8 h-8 text-blue-600 relative z-10 ${rotation}`} strokeWidth={2.5} />
      </motion.div>
    </motion.div>
  )
}

export default function Workflow() {
  return (
    <section className="relative bg-gradient-to-b from-white via-purple-50 to-white py-24 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-40 left-20 w-96 h-96 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full opacity-30 blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-40 right-20 w-96 h-96 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full opacity-30 blur-3xl"
          animate={{ 
            scale: [1, 1.3, 1],
            x: [0, -40, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-20 space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-medium shadow-lg mb-4"
          >
            <WorkflowIcon className="w-4 h-4" />
            <span>8-Step Process</span>
          </motion.div>

          <motion.h2
            className="text-5xl sm:text-6xl font-black text-gray-900"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            How it Works
          </motion.h2>

          <motion.p
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Streamlined incident management from report to resolution with intelligent automation and real-time tracking
          </motion.p>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:block">
          {/* First Row - Steps 1-4 */}
          <div className="flex items-stretch justify-center mb-8">
            {steps.slice(0, 4).map((step, idx) => (
              <div key={idx} className="flex items-center">
                <motion.div
                  className="w-72"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  whileHover={{ scale: 1.05, y: -12 }}
                >
                  <Card className="relative h-full border-0 bg-white shadow-xl hover:shadow-2xl transition-all duration-500 rounded-2xl overflow-hidden group">
                    {/* Gradient top bar */}
                    <div className={`h-1.5 w-full bg-gradient-to-r ${step.gradient}`} />
                    
                    {/* Background gradient on hover */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${step.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                    
                    {/* Large step number watermark */}
                    <div className="absolute top-4 right-4 text-7xl font-black text-gray-100 group-hover:text-gray-200 transition-colors">
                      {step.number}
                    </div>

                    <CardHeader className="pb-3 pt-8 px-6 relative z-10">
                      <div className="flex flex-col gap-4 mb-3">
                        <motion.div 
                          className={`w-14 h-14 rounded-xl bg-gradient-to-br ${step.gradient} shadow-xl flex items-center justify-center`}
                          whileHover={{ rotate: 360, scale: 1.1 }}
                          transition={{ duration: 0.6 }}
                        >
                          {step.icon}
                        </motion.div>
                        <span className="text-xs font-bold text-gray-400 tracking-widest uppercase">
                          Step {idx + 1}
                        </span>
                      </div>
                      <CardTitle className="text-xl font-bold text-gray-900 mb-2">
                        {step.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-gray-600 text-sm leading-relaxed pb-8 px-6 relative z-10">
                      {step.description}
                    </CardContent>

                    {/* Corner decoration */}
                    <motion.div
                      className={`absolute -bottom-12 -right-12 w-32 h-32 bg-gradient-to-br ${step.gradient} rounded-full opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500`}
                    />
                  </Card>
                </motion.div>
                {idx < 3 && <Arrow direction="right" delay={idx * 0.15 + 0.4} />}
              </div>
            ))}
          </div>

          {/* Vertical Arrow with pulse effect */}
          <div className="flex justify-end mr-32 mb-8">
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              <Arrow direction="down" delay={0.9} />
            </motion.div>
          </div>

          {/* Second Row - Steps 5-8 (reversed) */}
          <div className="flex items-stretch justify-center flex-row-reverse">
            {steps.slice(4, 8).map((step, idx) => (
              <div key={idx + 4} className="flex items-center flex-row-reverse">
                <motion.div
                  className="w-72"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: (idx + 1) * 0.15 }}
                  whileHover={{ scale: 1.05, y: -12 }}
                >
                  <Card className="relative h-full border-0 bg-white shadow-xl hover:shadow-2xl transition-all duration-500 rounded-2xl overflow-hidden group">
                    {/* Gradient top bar */}
                    <div className={`h-1.5 w-full bg-gradient-to-r ${step.gradient}`} />
                    
                    {/* Background gradient on hover */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${step.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                    
                    {/* Large step number watermark */}
                    <div className="absolute top-4 right-4 text-7xl font-black text-gray-100 group-hover:text-gray-200 transition-colors">
                      {step.number}
                    </div>

                    <CardHeader className="pb-3 pt-8 px-6 relative z-10">
                      <div className="flex flex-col gap-4 mb-3">
                        <motion.div 
                          className={`w-14 h-14 rounded-xl bg-gradient-to-br ${step.gradient} shadow-xl flex items-center justify-center`}
                          whileHover={{ rotate: 360, scale: 1.1 }}
                          transition={{ duration: 0.6 }}
                        >
                          {step.icon}
                        </motion.div>
                        <span className="text-xs font-bold text-gray-400 tracking-widest uppercase">
                          Step {idx + 5}
                        </span>
                      </div>
                      <CardTitle className="text-xl font-bold text-gray-900 mb-2">
                        {step.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-gray-600 text-sm leading-relaxed pb-8 px-6 relative z-10">
                      {step.description}
                    </CardContent>

                    {/* Corner decoration */}
                    <motion.div
                      className={`absolute -bottom-12 -right-12 w-32 h-32 bg-gradient-to-br ${step.gradient} rounded-full opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500`}
                    />
                  </Card>
                </motion.div>
                {idx < 3 && <Arrow direction="left" delay={(idx + 1) * 0.15 + 0.4} />}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile/Tablet Layout */}
        <div className="lg:hidden space-y-6 max-w-md mx-auto">
          {steps.map((step, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <motion.div
                className="w-full"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ scale: 1.03 }}
              >
                <Card className="relative border-0 bg-white shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl overflow-hidden group">
                  {/* Gradient top bar */}
                  <div className={`h-1.5 w-full bg-gradient-to-r ${step.gradient}`} />
                  
                  {/* Background gradient on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${step.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                  
                  {/* Step number watermark */}
                  <div className="absolute top-2 right-2 text-5xl font-black text-gray-100">
                    {step.number}
                  </div>

                  <CardHeader className="pb-3 pt-6 px-6 relative z-10">
                    <div className="flex items-start gap-4 mb-3">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.gradient} shadow-lg flex items-center justify-center flex-shrink-0`}>
                        {step.icon}
                      </div>
                      <div className="flex-1">
                        <span className="text-xs font-bold text-gray-400 tracking-widest uppercase block mb-2">
                          Step {idx + 1}
                        </span>
                        <CardTitle className="text-lg font-bold text-gray-900">
                          {step.title}
                        </CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="text-gray-600 text-sm leading-relaxed pb-6 px-6 relative z-10">
                    {step.description}
                  </CardContent>
                </Card>
              </motion.div>
              {idx < steps.length - 1 && <Arrow direction="down" delay={idx * 0.08 + 0.3} />}
            </div>
          ))}
        </div>

        {/* Bottom stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-3 sm:gap-6 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 border border-gray-200">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm font-semibold text-gray-700">Average resolution time: 4.2 hours</span>
            </div>
            <div className="hidden sm:block w-px h-6 bg-gray-300" />
            <span className="text-sm font-semibold text-gray-700">98% citizen satisfaction rate</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}