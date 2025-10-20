"use client"

import React, { useState, useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { motion, AnimatePresence, color } from "framer-motion"
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/Input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { CheckCircle, Upload, MapPin, AlertCircle } from "lucide-react"

/* -------------------------
   Zod schemas (per step)
   ------------------------- */
const step1Schema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
})

const step2Schema = z.object({
  category: z.string().min(1, "Select a category"),
  severity: z.enum(["low", "medium", "high"]),
})

const step3Schema = z.object({
  location: z.string().min(3, "Location is required"),
  image: z.any().optional(),
})

const fullSchema = step1Schema.merge(step2Schema).merge(step3Schema)

type FormValues = z.infer<typeof fullSchema>

/* -------------------------
   UI Helper: Stepper
   ------------------------- */
function Stepper({ step }: { step: number }) {
  const items = [
    { id: 1, label: "Basic Info" },
    { id: 2, label: "Classification" },
    { id: 3, label: "Location & Image" },
    { id: 4, label: "Preview" },
  ]

  return (
    <div className="max-w-4xl mx-auto mb-12">
      <div className="flex items-center justify-between">
        {items.map((it, idx) => {
          const isActive = it.id === step
          const isDone = it.id < step
          return (
            <React.Fragment key={it.id}>
              <motion.div
                className="flex flex-col items-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <motion.div
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold shadow-lg mb-2 ${
                    isActive
                      ? "bg-gradient-to-r from-blue-600 to-purple-600"
                      : isDone
                      ? "bg-green-500"
                      : "bg-gray-300"
                  }`}
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  {isDone ? <CheckCircle className="w-6 h-6" /> : it.id}
                </motion.div>
                <div className={`text-sm font-semibold ${isActive ? "text-gray-900" : "text-gray-500"}`}>
                  {it.label}
                </div>
              </motion.div>

              {/* connector line */}
              {it.id < items.length && (
                <motion.div
                  className={`flex-1 h-1 mx-4 rounded-full ${
                    isDone ? "bg-green-500" : "bg-gray-200"
                  }`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 + 0.2 }}
                  style={{ transformOrigin: "left" }}
                />
              )}
            </React.Fragment>
          )
        })}
      </div>
    </div>
  )
}

/* -------------------------
   Page component
   ------------------------- */
export default function ReportIssuePage() {
  const [step, setStep] = useState<number>(1)
  const [imagePreview, setImagePreview] = useState<string | null>(null)

  const form = useForm<FormValues>({
    resolver: zodResolver(fullSchema),
    defaultValues: {
      title: "",
      description: "",
      category: "",
      severity: "low",
      location: "",
      image: undefined,
    },
    mode: "onTouched",
  })

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { isSubmitting },
  } = form

  const watchImage = watch("image")

  useEffect(() => {
    if (watchImage && watchImage instanceof FileList && watchImage.length > 0) {
      const file = watchImage[0]
      const url = URL.createObjectURL(file)
      setImagePreview(url)
      return () => URL.revokeObjectURL(url)
    } else {
      setImagePreview(null)
    }
  }, [watchImage])

  const nextStep = async () => {
    if (step === 1) {
      const valid = await trigger(["title", "description"])
      if (!valid) return
      setStep(2)
    } else if (step === 2) {
      const valid = await trigger(["category", "severity"])
      if (!valid) return
      setStep(3)
    } else if (step === 3) {
      const valid = await trigger(["location"])
      if (!valid) return
      setStep(4)
    }
  }

  const prevStep = () => {
    setStep((s) => Math.max(1, s - 1))
  }

  const onSubmit = async (data: FormValues) => {
    console.log("Issue submitted:", data)
    alert("Issue submitted successfully!")
  }

  return (
    <div className="min-h-screen py-16 bg-gradient-to-b from-white via-blue-50 to-white">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-40 right-20 w-96 h-96 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full opacity-20 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-40 left-20 w-96 h-96 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full opacity-20 blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -30, 0],
            y: [0, 20, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-medium shadow-lg mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <AlertCircle className="w-4 h-4" />
            <span>Report Municipal Issue</span>
          </motion.div>

          <h1 className="text-5xl font-black text-gray-900 mb-4">Report an Issue</h1>
          <p className="text-xl text-gray-600">Tell us about the issue — we'll help get it fixed.</p>
        </motion.div>

        {/* Stepper */}
        <Stepper step={step} />

        {/* Form container */}
        <Form {...form}>
          <motion.form
            onSubmit={handleSubmit(onSubmit)}
            className="bg-white rounded-3xl shadow-2xl p-8 border-0 overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >


            <AnimatePresence mode="wait">
              {/* Step 1 */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6 mt-4"
                >
                  <FormField
                    control={control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">Title</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="Brief issue title (e.g. Pothole on Main St.)"
                            className="h-12 border-2 focus:border-blue-500 transition-all duration-300"
                          />
                        </FormControl>
                        <FormDescription>Short descriptive title (min 5 chars)</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">Description</FormLabel>
                        <FormControl>
                          <Textarea
                            {...field}
                            placeholder="Describe the issue in detail"
                            rows={6}
                            className="border-2 focus:border-blue-500 transition-all duration-300 resize-none"
                          />
                        </FormControl>
                        <FormDescription>Details help crews understand the problem</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </motion.div>
              )}

              {/* Step 2 */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6 mt-4"
                >
                  <FormField
                    control={control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">Category</FormLabel>
                        <FormControl>
                          <Select onValueChange={(val) => field.onChange(val)} value={field.value}>
                            <SelectTrigger className="h-12 border-2">
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="pothole">Pothole / Road Damage</SelectItem>
                                <SelectItem value="streetlight">Streetlight / Electrical Issue</SelectItem>
                                <SelectItem value="garbage">Garbage / Waste Management</SelectItem>
                                <SelectItem value="water">Water Leakage / Drainage</SelectItem>
                                <SelectItem value="sewage">Sewage / Sanitation Problem</SelectItem>
                                <SelectItem value="traffic">Traffic Signal / Signage Issue</SelectItem>
                                <SelectItem value="safety">Public Safety Hazard</SelectItem>
                                <SelectItem value="other">Other</SelectItem>

                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormDescription>Choose the most appropriate category</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={control}
                    name="severity"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">Severity</FormLabel>
                        <FormControl>
                          <div className="flex gap-3">
                            {[
                              { value: "low", label: "Low", bg: "bg-green-400", border: "border-gray-500" },
                              { value: "medium", label: "Medium", bg: "bg-yellow-300", border: "border-yellow-500" },
                              { value: "high", label: "High", bg: "bg-red-500", border: "border-red-700" },
                            ].map((option) => (
                              <motion.label
                                key={option.value}
                                className={`flex-1 px-6 py-4 rounded-xl cursor-pointer border-2 font-semibold text-center transition-all duration-300 ${
                                  field.value === option.value
                                    ? `${option.bg} ${option.border} shadow-lg`
                                    : "bg-white border-gray-200 hover:border-gray-300"
                                }`}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                              >
                                <input
                                  type="radio"
                                  className="hidden"
                                  value={option.value}
                                  checked={field.value === option.value}
                                  onChange={() => field.onChange(option.value)}
                                />
                                {option.label}
                              </motion.label>
                            ))}
                          </div>
                        </FormControl>
                        <FormDescription>How urgent is this issue?</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </motion.div>
              )}

              {/* Step 3 */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6 mt-4"
                >
                  <FormField
                    control={control}
                    name="location"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">Location</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <Input
                              {...field}
                              placeholder="Address, landmark or coordinates"
                              className="h-12 pl-12 border-2 focus:border-blue-500 transition-all duration-300"
                            />
                          </div>
                        </FormControl>
                        <FormDescription>Provide a clear location where the issue is observed</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={control}
                    name="image"
                    render={() => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">Image (optional)</FormLabel>
                        <FormControl>
                          <motion.div
                            className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-500 transition-all duration-300 cursor-pointer"
                            whileHover={{ scale: 1.02 }}
                          >
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => {
                                const files = e.target.files
                                setValue("image", files)
                              }}
                              className="hidden"
                              id="file-upload"
                            />
                            <label htmlFor="file-upload" className="cursor-pointer">
                              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                              <div className="text-gray-600 font-medium">Click to upload image</div>
                              <div className="text-sm text-gray-400 mt-2">PNG, JPG up to 10MB</div>
                            </label>
                          </motion.div>
                        </FormControl>
                        <FormDescription>Attach a photo to help crews identify the issue</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {imagePreview && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="mt-4"
                    >
                      <div className="text-sm font-semibold text-gray-700 mb-2">Preview</div>
                      <img
                        src={imagePreview}
                        alt="preview"
                        className="w-full rounded-2xl border-2 border-gray-200 max-h-64 object-cover shadow-lg"
                      />
                    </motion.div>
                  )}
                </motion.div>
              )}

              {/* Step 4: Preview */}
              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6 mt-4"
                >
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Preview Your Report</h3>
                  <div className="bg-gradient-to-br from-gray-50 to-blue-50 p-6 rounded-2xl border-2 border-gray-200 space-y-4">
                    {[
                      { label: "Title", value: form.getValues("title") },
                      { label: "Description", value: form.getValues("description") },
                      { label: "Category", value: form.getValues("category") },
                      { label: "Severity", value: form.getValues("severity") },
                      { label: "Location", value: form.getValues("location") },
                    ].map((item, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                      >
                        <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                          {item.label}
                        </div>
                        <div className="font-medium text-gray-900">{item.value}</div>
                      </motion.div>
                    ))}
                    {imagePreview && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                      >
                        <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                          Image
                        </div>
                        <img
                          src={imagePreview}
                          alt="preview"
                          className="w-full rounded-xl border-2 border-gray-200 max-h-64 object-cover shadow-lg"
                        />
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation Buttons */}
            <motion.div
              className="mt-8 flex items-center justify-between"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <div>
                {step > 1 && (
                  <Button
                    variant="outline"
                    onClick={prevStep}
                    className="px-6 py-3 border-2 hover:bg-gray-50"
                  >
                    ← Previous
                  </Button>
                )}
              </div>

              <div>
                {step < 4 ? (
                  <Button
                    onClick={nextStep}
                    className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Next →
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Submit Issue"}
                  </Button>
                )}
              </div>
            </motion.div>
          </motion.form>
        </Form>
      </div>
    </div>
  )
}