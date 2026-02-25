import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { format } from 'date-fns'
import { useAuthStore } from '@/store/authStore'
import { AppLayout } from '@/components/layout/AppLayout'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Select, Textarea } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { donationsService } from '@/services/donationsService'
import { formatCurrency } from '@/utils/helpers'
import toast from 'react-hot-toast'

const CAUSES = [
  { value: 'General Charity',  label: 'Sedekah Umum',       icon: '💝' },
  { value: 'Orphans Fund',     label: 'Dana Yatim',          icon: '🧒' },
  { value: 'Food Aid',         label: 'Bantuan Pangan',      icon: '🍱' },
  { value: 'Education',        label: 'Beasiswa',            icon: '📚' },
  { value: 'Water Wells',      label: 'Sumur Air',           icon: '💧' },
  { value: 'Mosque Building',  label: 'Pembangunan Masjid',  icon: '🕌' },
  { value: 'Zakat al-Fitr',    label: 'Zakat Fitrah',        icon: '🌙' },
]

const QUICK_AMOUNTS = [
  { label: 'Rp 10.000',  value: 10000  },
  { label: 'Rp 25.000',  value: 25000  },
  { label: 'Rp 50.000',  value: 50000  },
  { label: 'Rp 100.000', value: 100000 },
  { label: 'Rp 250.000', value: 250000 },
  { label: 'Rp 500.000', value: 500000 },
]

// Format Rupiah
function formatRupiah(val) {
  if (!val) return 'Rp 0'
  return 'Rp ' + Number(val).toLocaleString('id-ID')
}

// ─── QR Code Modal ────────────────────────────────────────────────────────────
function QRModal({ isOpen, onClose, onConfirm, amount, cause, loading }) {
  const [countdown, setCountdown] = useState(300) // 5 menit
  const timerRef = useRef(null)

  useEffect(() => {
    if (!isOpen) { setCountdown(300); return }
    timerRef.current = setInterval(() => {
      setCountdown(c => {
        if (c <= 1) { clearInterval(timerRef.current); onClose(); return 0 }
        return c - 1
      })
    }, 1000)
    return () => clearInterval(timerRef.current)
  }, [isOpen])

  const mins = String(Math.floor(countdown / 60)).padStart(2, '0')
  const secs = String(countdown % 60).padStart(2, '0')
  const causeObj = CAUSES.find(c => c.value === cause) || CAUSES[0]

  // Generate QR content string (QRIS standard format simulation)
  const qrContent = `NURPATH-DONATION-${amount}-${cause.replace(/\s/g,'-').toUpperCase()}`

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-navy-950/85 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 24 }}
            transition={{ type: 'spring', damping: 22, stiffness: 300 }}
            className="relative w-full max-w-sm bg-navy-800 border border-white/10 rounded-3xl shadow-2xl overflow-hidden"
          >
            {/* Top glow */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/60 to-transparent" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-24 bg-emerald-500/10 blur-2xl rounded-full pointer-events-none" />

            {/* Header */}
            <div className="relative flex items-center justify-between px-6 pt-5 pb-3">
              <div className="flex items-center gap-2">
                <span className="text-xl">{causeObj.icon}</span>
                <div>
                  <p className="text-white font-display font-semibold text-sm leading-none">{causeObj.label}</p>
                  <p className="text-gray-500 text-xs mt-0.5">Scan QRIS untuk membayar</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-gray-400 hover:text-white transition-all text-xs"
              >✕</button>
            </div>

            {/* Amount badge */}
            <div className="flex justify-center px-6 mb-4">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-500/15 border border-emerald-500/30">
                <span className="text-emerald-400 font-bold font-display text-xl">
                  {formatRupiah(amount)}
                </span>
              </div>
            </div>

            {/* QR Photo */}
            <div className="flex justify-center px-6 mb-4">
              <div className="relative p-3 bg-white rounded-2xl shadow-lg shadow-black/30">

                <img
                  src="/qris.png"   // pastikan sesuai nama file kamu
                  alt="QRIS Payment"
                  className="w-[220px] h-[220px] object-contain rounded-xl"
                />

              </div>
            </div>

            {/* QR Code area */}
            {/* <div className="flex justify-center px-6 mb-4">
              <div className="relative p-3 bg-white rounded-2xl shadow-lg shadow-black/30">
                {/* QR Code rendered via SVG mosaic */}
                {/* <QRCodeSVG value={qrContent} size={200} /> */}
                {/* Center logo overlay */}
                {/* <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center shadow-md text-white text-lg">
                    ☽
                  </div>
                </div>
              </div>
            </div> */}

            {/* QRIS label */}
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="h-px flex-1 mx-6 bg-white/10" />
              <span className="text-xs text-gray-500 tracking-widest font-body">QRIS</span>
              <div className="h-px flex-1 mx-6 bg-white/10" />
            </div>

            {/* Countdown */}
            <div className="mx-6 mb-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-navy-700/60 border border-white/5">
              <div className="flex items-center gap-2">
                <span className="text-yellow-400 text-sm">⏱</span>
                <span className="text-gray-400 text-xs font-body">Berlaku hingga</span>
              </div>
              <span className={`font-mono font-bold text-sm ${countdown < 60 ? 'text-red-400' : 'text-white'}`}>
                {mins}:{secs}
              </span>
            </div>

            {/* Instructions */}
            <div className="mx-6 mb-5 space-y-1.5">
              {[
                '1. Buka aplikasi e-wallet atau m-banking',
                '2. Pilih menu Scan QR / QRIS',
                '3. Arahkan kamera ke kode di atas',
                '4. Konfirmasi nominal & tekan Bayar',
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-gray-500 font-body">
                  <span className="text-emerald-500/70 mt-0.5 flex-shrink-0">•</span>
                  {step}
                </div>
              ))}
            </div>

            {/* Footer buttons */}
            <div className="px-6 pb-6 flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 py-3 rounded-xl border border-white/10 text-gray-400 hover:text-white hover:bg-white/5 transition-all text-sm font-body"
              >
                Batal
              </button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={onConfirm}
                disabled={loading}
                className="flex-1 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm transition-all disabled:opacity-60 font-body flex items-center justify-center gap-2"
              >
                {loading
                  ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  : '✓'
                }
                Sudah Bayar
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

// ─── Mini QR Code Generator (pure SVG, no library needed) ────────────────────
// function QRCodeSVG({ value, size = 200 }) {
//   // Generate a deterministic "QR-like" pattern from the value string
//   // This is a visual simulation — in production use a real QR lib like `qrcode`
//   const cells = 25
//   const cellSize = size / cells

//   // Seed pseudo-random dari value string
//   const hash = value.split('').reduce((acc, c) => (acc * 31 + c.charCodeAt(0)) >>> 0, 0x811c9dc5)
//   const rand = (i) => {
//     let x = (hash ^ (i * 2654435761)) >>> 0
//     x = ((x >> 16) ^ x) >>> 0
//     return (x % 100) < 45
//   }

//   // Finder pattern positions (pojok kiri atas, kanan atas, kiri bawah)
//   const isFinderPattern = (r, c) => {
//     const inFinder = (row, col, or, oc) => {
//       const dr = row - or, dc = col - oc
//       return dr >= 0 && dr < 7 && dc >= 0 && dc < 7
//     }
//     return inFinder(r, c, 0, 0) || inFinder(r, c, 0, cells - 7) || inFinder(r, c, cells - 7, 0)
//   }

//   const isFinderInner = (r, c) => {
//     const inBox = (row, col, or, oc) => {
//       const dr = row - or, dc = col - oc
//       return dr >= 1 && dr < 6 && dc >= 1 && dc < 6
//     }
//     return inBox(r, c, 0, 0) || inBox(r, c, 0, cells - 7) || inBox(r, c, cells - 7, 0)
//   }

//   const isFinderCore = (r, c) => {
//     const inCore = (row, col, or, oc) => {
//       const dr = row - or, dc = col - oc
//       return dr >= 2 && dr < 5 && dc >= 2 && dc < 5
//     }
//     return inCore(r, c, 0, 0) || inCore(r, c, 0, cells - 7) || inCore(r, c, cells - 7, 0)
//   }

//   // Timing pattern
//   const isTiming = (r, c) =>
//     (r === 6 && c >= 8 && c < cells - 8 && c % 2 === 0) ||
//     (c === 6 && r >= 8 && r < cells - 8 && r % 2 === 0)

//   // Center reserve (untuk logo overlay)
//   const isCenter = (r, c) => r >= 10 && r <= 14 && c >= 10 && c <= 14

//   const grid = Array.from({ length: cells }, (_, r) =>
//     Array.from({ length: cells }, (_, c) => {
//       if (isFinderPattern(r, c)) {
//         if (isFinderCore(r, c)) return 'dark'
//         if (isFinderInner(r, c)) return 'light'
//         return 'dark'
//       }
//       if (isTiming(r, c)) return 'dark'
//       if (isCenter(r, c)) return 'transparent'
//       return rand(r * cells + c) ? 'dark' : 'light'
//     })
//   )

//   return (
//     <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} xmlns="http://www.w3.org/2000/svg">
//       {grid.map((row, r) =>
//         row.map((cell, c) => cell !== 'transparent' && (
//           <rect
//             key={`${r}-${c}`}
//             x={c * cellSize}
//             y={r * cellSize}
//             width={cellSize}
//             height={cellSize}
//             fill={cell === 'dark' ? '#0d1a35' : 'white'}
//           />
//         ))
//       )}
//     </svg>
//   )
// }

// ─── Success Modal ─────────────────────────────────────────────────────────────
function SuccessModal({ isOpen, onClose, amount, cause }) {
  const causeObj = CAUSES.find(c => c.value === cause) || CAUSES[0]
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-navy-950/85 backdrop-blur-md"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ type: 'spring', damping: 20 }}
            className="relative w-full max-w-xs bg-navy-800 border border-white/10 rounded-3xl p-8 text-center shadow-2xl"
          >
            {/* Confetti-like sparkles */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 0, x: 0 }}
                animate={{ opacity: [0, 1, 0], y: -40 - i * 10, x: (i % 2 === 0 ? 1 : -1) * (20 + i * 8) }}
                transition={{ duration: 1.2, delay: i * 0.1 }}
                className="absolute top-1/3 left-1/2 text-lg pointer-events-none"
              >
                {['✨', '⭐', '🌟', '💫', '✨', '⭐'][i]}
              </motion.div>
            ))}

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.1 }}
              className="w-20 h-20 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto mb-5"
            >
              <span className="text-4xl">{causeObj.icon}</span>
            </motion.div>

            <h3 className="font-display text-2xl font-bold text-white mb-2">
              JazakAllah Khayran!
            </h3>
            <p className="text-emerald-400 font-display text-xl font-bold mb-1">
              {formatRupiah(amount)}
            </p>
            <p className="text-gray-500 text-sm mb-1 font-body">{causeObj.label}</p>
            <p className="text-gray-600 text-xs mb-6 font-body">
              Donasi kamu telah dicatat. Semoga Allah menerima dan membalas dengan berlipat ganda.
            </p>

            <p className="text-gold-400/80 font-display italic text-sm mb-6">
              مَنْ تَصَدَّقَ بِعَدْلِ تَمْرَةٍ مِنْ كَسْبٍ طَيِّبٍ
            </p>

            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold transition-all font-body"
            >
              Aamiin 🤲
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function DonatePage() {
  const { user } = useAuthStore()
  const [form, setForm] = useState({
    amount: '',
    customAmount: '',
    cause: 'General Charity',
    message: '',
    isAnonymous: false,
  })
  const [history, setHistory] = useState([])
  const [stats, setStats] = useState({ total: 0, count: 0, byCause: {} })
  const [qrModal, setQrModal] = useState(false)
  const [successModal, setSuccessModal] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (user) loadData()
  }, [user])

  const loadData = async () => {
    try {
      const [donations, userStats] = await Promise.all([
        donationsService.getUserDonations(user.id),
        donationsService.getUserStats(user.id),
      ])
      setHistory(donations)
      setStats(userStats)
    } catch (err) { console.error(err) }
  }

  // Nominal aktif: pilih dari quick atau custom input
  const activeAmount = form.customAmount || form.amount

  const handleSelectAmount = (val) => {
    setForm(f => ({ ...f, amount: val.toString(), customAmount: '' }))
  }

  const handleCustomInput = (e) => {
    const val = e.target.value.replace(/\D/g, '')
    setForm(f => ({ ...f, customAmount: val, amount: '' }))
  }

  const handleOpenQR = (e) => {
    e.preventDefault()
    if (!activeAmount || parseInt(activeAmount) <= 0) {
      toast.error('Pilih nominal donasi terlebih dahulu')
      return
    }
    setQrModal(true)
  }

  const handleConfirmPayment = async () => {
    setSaving(true)
    try {
      await donationsService.createDonation({
        userId: user.id,
        amount: activeAmount,
        cause: form.cause,
        message: form.message,
        isAnonymous: form.isAnonymous,
      })
      setQrModal(false)
      setForm({ amount: '', customAmount: '', cause: 'General Charity', message: '', isAnonymous: false })
      await loadData()
      setTimeout(() => setSuccessModal(true), 300)
    } catch (err) {
      toast.error(err.message || 'Gagal menyimpan donasi')
    } finally {
      setSaving(false)
    }
  }

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto space-y-6">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-3xl font-bold text-white">Sadaqah & Donasi</h1>
          <p className="text-gold-400/80 mt-1 font-display italic text-sm">
            "Sebaik-baik sedekah adalah sedekah di bulan Ramadan." — Nabi Muhammad ﷺ
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-4"
        >
          <Card className="text-center">
            <p className="text-xl font-bold font-display text-emerald-400">{formatRupiah(stats.total)}</p>
            <p className="text-gray-500 text-xs mt-1">Total Donasi</p>
          </Card>
          <Card className="text-center">
            <p className="text-2xl font-bold font-display text-gold-400">{stats.count}</p>
            <p className="text-gray-500 text-xs mt-1">Transaksi</p>
          </Card>
          <Card className="text-center">
            <p className="text-2xl font-bold font-display text-blue-400">{Object.keys(stats.byCause).length}</p>
            <p className="text-gray-500 text-xs mt-1">Program</p>
          </Card>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">

          {/* ── Donation Form ── */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }}>
            <Card>
              <h2 className="font-display text-xl font-semibold text-white mb-5">Pilih Nominal</h2>

              {/* Quick amount grid */}
              <div className="grid grid-cols-3 gap-2 mb-4">
                {QUICK_AMOUNTS.map(({ label, value }) => {
                  const isActive = form.amount === value.toString() && !form.customAmount
                  return (
                    <motion.button
                      key={value}
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => handleSelectAmount(value)}
                      className={`relative py-3 px-2 rounded-xl text-sm font-semibold transition-all border font-body overflow-hidden ${
                        isActive
                          ? 'bg-emerald-500 border-emerald-400 text-white shadow-lg shadow-emerald-500/30'
                          : 'border-white/10 text-gray-400 hover:border-emerald-500/40 hover:text-white bg-navy-700/50'
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="amountHighlight"
                          className="absolute inset-0 bg-emerald-500 rounded-xl -z-10"
                        />
                      )}
                      {label}
                    </motion.button>
                  )
                })}
              </div>

              {/* Custom amount input */}
              <div className="mb-5">
                <label className="block text-xs text-gray-500 mb-1.5 font-body">Atau masukkan nominal lain</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-body">Rp</span>
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="0"
                    value={form.customAmount ? Number(form.customAmount).toLocaleString('id-ID') : ''}
                    onChange={handleCustomInput}
                    className={`w-full pl-10 pr-4 py-3 rounded-xl border bg-navy-700/50 text-white text-sm transition-all focus:outline-none font-body ${
                      form.customAmount
                        ? 'border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/30'
                        : 'border-white/10 focus:border-white/20'
                    }`}
                  />
                </div>
              </div>

              {/* Selected amount preview */}
              <AnimatePresence>
                {activeAmount && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mb-5 px-4 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-between"
                  >
                    <span className="text-emerald-400 text-xs font-body">Nominal dipilih</span>
                    <span className="text-emerald-400 font-bold font-display">{formatRupiah(activeAmount)}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Cause */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2 font-body">Program Donasi</label>
                <div className="grid grid-cols-2 gap-2">
                  {CAUSES.map(c => (
                    <button
                      key={c.value}
                      type="button"
                      onClick={() => setForm(f => ({ ...f, cause: c.value }))}
                      className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-left text-sm transition-all font-body ${
                        form.cause === c.value
                          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                          : 'border-white/10 text-gray-400 hover:border-white/20 hover:text-white bg-navy-700/30'
                      }`}
                    >
                      <span className="flex-shrink-0">{c.icon}</span>
                      <span className="truncate text-xs">{c.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Message */}
              <Textarea
                label="Pesan (opsional)"
                placeholder="Doa atau catatan untuk donasi ini..."
                value={form.message}
                onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                rows={2}
              />

              {/* Anonymous */}
              <label className="flex items-center gap-2 cursor-pointer mt-3 mb-5">
                <input
                  type="checkbox"
                  checked={form.isAnonymous}
                  onChange={e => setForm(f => ({ ...f, isAnonymous: e.target.checked }))}
                  className="w-4 h-4 rounded border-white/20 bg-navy-800 accent-emerald-500"
                />
                <span className="text-sm text-gray-400 font-body">Donasi anonim</span>
              </label>

              {/* CTA Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleOpenQR}
                className={`w-full py-4 rounded-xl font-bold text-base transition-all font-body flex items-center justify-center gap-3 ${
                  activeAmount
                    ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-xl shadow-emerald-500/30 hover:shadow-emerald-500/50'
                    : 'bg-navy-700 text-gray-500 cursor-not-allowed'
                }`}
              >
                <span className="text-xl">📱</span>
                <span>
                  {activeAmount
                    ? `Bayar ${formatRupiah(activeAmount)} via QRIS`
                    : 'Pilih nominal terlebih dahulu'
                  }
                </span>
              </motion.button>

              <p className="text-center text-xs text-gray-600 mt-4 font-display italic">
                "Sedekah tidak mengurangi harta." — Nabi ﷺ
              </p>
            </Card>
          </motion.div>

          {/* ── Donation History ── */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <Card className="h-full flex flex-col">
              <h2 className="font-display text-xl font-semibold text-white mb-4">Riwayat Donasi</h2>

              {history.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center py-12">
                  <span className="text-5xl mb-3">💝</span>
                  <p className="text-gray-500 text-sm font-body">Belum ada donasi. Jadilah yang pertama!</p>
                </div>
              ) : (
                <div className="flex-1 space-y-3 max-h-[420px] overflow-y-auto pr-1 custom-scroll">
                  {history.map((d, i) => {
                    const causeObj = CAUSES.find(c => c.value === d.cause) || CAUSES[0]
                    return (
                      <motion.div
                        key={d.id}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.04 }}
                        className="flex items-center gap-3 p-4 rounded-xl bg-navy-700/50 border border-white/5 hover:border-white/10 transition-all"
                      >
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-xl flex-shrink-0">
                          {causeObj.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <Badge variant={d.is_anonymous ? 'gray' : 'emerald'}>
                              {d.is_anonymous ? 'Anonim' : causeObj.label}
                            </Badge>
                          </div>
                          {d.message && (
                            <p className="text-gray-500 text-xs mt-1 truncate">{d.message}</p>
                          )}
                          <p className="text-gray-600 text-xs mt-0.5">
                            {format(new Date(d.created_at), 'd MMM yyyy · HH:mm')}
                          </p>
                        </div>
                        <p className="text-emerald-400 font-bold font-display text-sm flex-shrink-0">
                          {formatRupiah(d.amount)}
                        </p>
                      </motion.div>
                    )
                  })}
                </div>
              )}

              {/* Breakdown by cause */}
              {Object.keys(stats.byCause).length > 0 && (
                <div className="mt-4 pt-4 border-t border-white/10">
                  <p className="text-xs text-gray-500 mb-3 font-body">Per Program</p>
                  <div className="space-y-2">
                    {Object.entries(stats.byCause).map(([cause, amount]) => {
                      const causeObj = CAUSES.find(c => c.value === cause) || CAUSES[0]
                      const pct = stats.total > 0 ? (amount / stats.total) * 100 : 0
                      return (
                        <div key={cause}>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-gray-400 text-xs flex items-center gap-1.5 font-body">
                              <span>{causeObj.icon}</span>{causeObj.label}
                            </span>
                            <span className="text-emerald-400 text-xs font-medium font-body">{formatRupiah(amount)}</span>
                          </div>
                          <div className="h-1.5 bg-navy-700 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${pct}%` }}
                              transition={{ duration: 0.8, delay: 0.2 }}
                              className="h-full bg-emerald-500 rounded-full"
                            />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </Card>
          </motion.div>
        </div>
      </div>

      {/* QR Modal */}
      <QRModal
        isOpen={qrModal}
        onClose={() => setQrModal(false)}
        onConfirm={handleConfirmPayment}
        amount={activeAmount}
        cause={form.cause}
        loading={saving}
      />

      {/* Success Modal */}
      <SuccessModal
        isOpen={successModal}
        onClose={() => setSuccessModal(false)}
        amount={activeAmount || 0}
        cause={form.cause}
      />
    </AppLayout>
  )
}
