// AuthModal.tsx
"use client"

import { FC } from "react"
import { motion } from "framer-motion"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogOverlay,
} from "@/components/ui/dialog"
import { SignIn } from "@clerk/nextjs"

interface AuthModalProps {
  onClose: () => void
}

const AuthModal: FC<AuthModalProps> = ({ onClose }) => {
  return (
    <Dialog open={true} onOpenChange={onClose}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      >
        <DialogOverlay className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9998]" />
      </motion.div>

      <DialogContent className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white text-gray-900 rounded-2xl w-[90%] max-w-md h-auto max-h-[90vh] p-0 shadow-2xl border-0 z-[9999] overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        >
          <div className="h-1 w-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />
          <div className="p-6">
            <DialogHeader className="relative pb-4">
              <DialogTitle className="sr-only">Sign In</DialogTitle>
            </DialogHeader>

            <div className="overflow-y-auto">
              <SignIn
                routing="hash"
                appearance={{
                  elements: {
                    formButtonPrimary:
                      "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700",
                    footerActionLink: "text-blue-600 hover:text-purple-600",
                  },
                }}
              />
            </div>
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  )
}

export default AuthModal
