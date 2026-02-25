import { motion, AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'

export function Modal({ isOpen, onClose, children, title, size = 'md' }) {
  const sizes = {
    sm: 'max-w-sm',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  }

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className={`relative w-full ${sizes[size]} bg-navy-800 border border-white/10 rounded-2xl shadow-2xl overflow-hidden`}
          >
            {title && (
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <h3 className="text-lg font-semibold text-white font-display">{title}</h3>
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            )}
            <div className="p-6">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export function SuccessModal({ isOpen, onClose, title, message, amount }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', delay: 0.1 }}
        className="text-center space-y-4"
      >
        <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="text-4xl"
          >
            ✨
          </motion.div>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-white font-display">{title}</h3>
          <p className="mt-2 text-gray-400 text-sm font-body">{message}</p>
          {amount && (
            <p className="mt-3 text-2xl font-bold text-emerald-400 font-display">
              ${parseFloat(amount).toFixed(2)}
            </p>
          )}
        </div>
        <p className="text-xs text-gold-400 italic font-body">
          "The hand of Allah is with the Jama'ah" — May Allah accept your deeds.
        </p>
        <button
          onClick={onClose}
          className="w-full rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white py-2.5 font-medium transition-colors font-body"
        >
          Continue
        </button>
      </motion.div>
    </Modal>
  )
}
