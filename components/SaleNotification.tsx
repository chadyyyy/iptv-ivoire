'use client'

import { useState, useEffect, useCallback } from 'react'

const screens = ['1 écran', '2 écrans', '1 écran', '2 écrans', '1 écran', '3 écrans']

const sales = [
  { name: 'Ibrahim S.', city: 'Yamoussoukro', plan: '13 mois', screen: '1 écran', price: '24 900 F...', method: 'Wave', ago: 3 },
  { name: 'Aminata K.', city: 'Cocody', plan: '3 mois', screen: '1 écran', price: '7 900 FCFA', method: 'Orange Money', ago: 7 },
  { name: 'Kouassi J.', city: 'Abidjan', plan: '13 mois', screen: '2 écrans', price: '24 900 F...', method: 'Wave', ago: 12 },
  { name: 'Fatou D.', city: 'Marcory', plan: '2 mois', screen: '1 écran', price: '5 900 FCFA', method: 'Orange Money', ago: 18 },
  { name: 'Moussa T.', city: 'Bouaké', plan: '3 mois', screen: '1 écran', price: '7 900 FCFA', method: 'MTN MoMo', ago: 23 },
  { name: 'Awa C.', city: 'Yopougon', plan: '13 mois', screen: '2 écrans', price: '24 900 F...', method: 'Wave', ago: 31 },
  { name: 'Jean-Marc A.', city: 'Treichville', plan: '2 mois', screen: '1 écran', price: '5 900 FCFA', method: 'Orange Money', ago: 38 },
  { name: 'Sékou B.', city: 'Abobo', plan: '3 mois', screen: '1 écran', price: '7 900 FCFA', method: 'Wave', ago: 45 },
  { name: 'Marie-Claire N.', city: 'Riviera', plan: '13 mois', screen: '1 écran', price: '24 900 F...', method: 'Orange Money', ago: 52 },
  { name: 'Oumar S.', city: 'Adjamé', plan: '2 mois', screen: '1 écran', price: '5 900 FCFA', method: 'MTN MoMo', ago: 58 },
  { name: 'Bintou K.', city: 'Koumassi', plan: '3 mois', screen: '2 écrans', price: '7 900 FCFA', method: 'Wave', ago: 64 },
  { name: 'Patrick L.', city: 'San Pedro', plan: '13 mois', screen: '1 écran', price: '24 900 F...', method: 'Orange Money', ago: 71 },
]

function WaveIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" style={{ flexShrink: 0 }}>
      <rect width="18" height="18" rx="4" fill="#1DC4A3" />
      <path d="M9 4C6.8 4 5 5.8 5 8c0 1.5.8 2.8 2 3.5V13c0 .3.2.5.5.5h3c.3 0 .5-.2.5-.5v-1.5c1.2-.7 2-2 2-3.5 0-2.2-1.8-4-4-4z" fill="white" />
    </svg>
  )
}

function OrangeMoneyIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" style={{ flexShrink: 0 }}>
      <rect width="18" height="18" rx="4" fill="#FF6600" />
      <circle cx="9" cy="9" r="4.5" fill="white" />
      <circle cx="9" cy="9" r="2.5" fill="#FF6600" />
    </svg>
  )
}

function MtnIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" style={{ flexShrink: 0 }}>
      <rect width="18" height="18" rx="4" fill="#FFCC00" />
      <path d="M4 12L7 6l2 4 2-4 3 6" stroke="#003C82" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  )
}

const methodConfig: Record<string, { icon: () => React.JSX.Element; label: string }> = {
  'Wave': { icon: WaveIcon, label: 'Payé via Wave' },
  'Orange Money': { icon: OrangeMoneyIcon, label: 'Payé via Orange Money' },
  'MTN MoMo': { icon: MtnIcon, label: 'Payé via MTN MoMo' },
}

function formatAgo(minutes: number): string {
  if (minutes < 60) return `il y a ${minutes} min`
  const h = Math.floor(minutes / 60)
  return `il y a ${h}h`
}

function BrandIcon() {
  return (
    <div className="sale-brand-icon" style={{
      width: 48,
      height: 48,
      borderRadius: '12px',
      background: '#FFF7ED',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}>
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
        <path d="M4 6a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2H6a2 2 0 01-2-2V6z" fill="#F97316" />
        <path d="M10 8l7 4-7 4V8z" fill="white" />
        <rect x="8" y="20" width="10" height="2" rx="1" fill="#FDBA74" />
      </svg>
    </div>
  )
}

export default function SaleNotification() {
  const [visible, setVisible] = useState(false)
  const [index, setIndex] = useState(-1)
  const [dismissed, setDismissed] = useState(false)

  const showNext = useCallback(() => {
    if (dismissed) return
    setIndex(prev => (prev + 1) % sales.length)
    setVisible(true)
    setTimeout(() => setVisible(false), 5000)
  }, [dismissed])

  useEffect(() => {
    const initial = setTimeout(showNext, 8000)
    const interval = setInterval(showNext, 25000)
    return () => {
      clearTimeout(initial)
      clearInterval(interval)
    }
  }, [showNext])

  if (dismissed || index < 0 || !visible) return null

  const sale = sales[index]
  const payment = methodConfig[sale.method]
  const PaymentIcon = payment.icon

  return (
    <div
      role="status"
      aria-live="polite"
      className="sale-notification"
    >
      <BrandIcon />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: '0.9rem', lineHeight: 1.35 }}>
          <strong>{sale.name}</strong>{' '}
          <span style={{ color: '#6B7280' }}>à</span>{' '}
          <strong style={{ textDecoration: 'underline', textUnderlineOffset: '2px' }}>{sale.city}</strong>
        </div>
        <div style={{ color: '#4B5563', fontSize: '0.82rem', marginTop: '2px' }}>
          Abonnement {sale.plan} {sale.screen} · {sale.price}
        </div>
        <div className="sale-meta">
          <span style={{
            width: 7,
            height: 7,
            borderRadius: '50%',
            background: '#22C55E',
            display: 'inline-block',
            flexShrink: 0,
          }} />
          <span style={{ color: '#22C55E', fontWeight: 600 }}>{formatAgo(sale.ago)}</span>
          <span style={{ color: '#D1D5DB' }}>·</span>
          <span style={{ color: '#22C55E', fontWeight: 600 }}>Achat vérifié</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', marginLeft: '4px', flexShrink: 0 }}>
            <PaymentIcon />
            <span style={{ color: '#1DC4A3', fontWeight: 600 }}>{payment.label}</span>
          </span>
        </div>
      </div>
      <button
        onClick={() => setDismissed(true)}
        aria-label="Fermer"
        style={{
          position: 'absolute',
          top: '8px',
          right: '10px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: '#9CA3AF',
          fontSize: '1.1rem',
          lineHeight: 1,
          padding: '4px',
        }}
      >
        ×
      </button>
      <style>{`
        .sale-notification {
          position: fixed;
          bottom: 5rem;
          left: 1rem;
          z-index: 150;
          background: white;
          border-radius: 14px;
          box-shadow: 0 4px 24px rgba(0,0,0,0.10), 0 1px 6px rgba(0,0,0,0.04);
          padding: 14px 16px;
          max-width: 400px;
          width: calc(100vw - 2rem);
          display: flex;
          gap: 12px;
          align-items: center;
          animation: saleSlideUp 0.4s ease-out;
          font-family: Outfit, sans-serif;
          color: #1F2937;
        }
        .sale-meta {
          display: flex;
          align-items: center;
          gap: 5px;
          margin-top: 4px;
          font-size: 0.78rem;
          white-space: nowrap;
          overflow: hidden;
        }
        @keyframes saleSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 440px) {
          .sale-notification {
            max-width: calc(100vw - 2rem);
            padding: 10px 12px;
            gap: 10px;
          }
          .sale-brand-icon {
            width: 40px !important;
            height: 40px !important;
          }
          .sale-brand-icon svg {
            width: 22px;
            height: 22px;
          }
          .sale-meta {
            font-size: 0.7rem;
            gap: 3px;
          }
        }
      `}</style>
    </div>
  )
}
