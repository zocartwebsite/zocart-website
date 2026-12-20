'use client'

import React, { useState, useEffect } from 'react'
import {
  Settings,
  ShieldCheck,
  CreditCard,
  Truck,
  CheckCircle2,
  Save,
  Database,
  Mail,
  MessageCircle,
  Phone,
  Banknote,
  Bell,
} from 'lucide-react'

const SETTINGS_STORAGE_KEY = 'zocart_admin_settings_v1'

interface StoreSettingsState {
  storeName: string
  supportEmail: string
  freeShippingMin: string
  // Payment Gateways
  razorpayEnabled: boolean
  razorpayKeyId: string
  razorpayKeySecret: string
  stripeEnabled: boolean
  stripePublishableKey: string
  stripeSecretKey: string
  codEnabled: boolean
  // Email Notifications
  emailEnabled: boolean
  emailProvider: 'resend' | 'smtp'
  resendApiKey: string
  smtpHost: string
  smtpPort: string
  smtpUser: string
  smtpFrom: string
  // WhatsApp API
  whatsappApiEnabled: boolean
  whatsappProvider: 'meta' | 'twilio' | 'wati' | 'gupshup'
  whatsappApiKey: string
  whatsappWebhookUrl: string
  whatsappTemplateName: string
  // Direct WhatsApp Store Alert Number
  directWhatsappEnabled: boolean
  directWhatsappCountryCode: string
  directWhatsappNumber: string
  alertOnNewOrder: boolean
  alertOnCodOrder: boolean
  alertOnLowStock: boolean
}

const DEFAULT_SETTINGS: StoreSettingsState = {
  storeName: 'ZOCART',
  supportEmail: 'support@zocart.in',
  freeShippingMin: '999',
  razorpayEnabled: true,
  razorpayKeyId: '',
  razorpayKeySecret: '',
  stripeEnabled: false,
  stripePublishableKey: '',
  stripeSecretKey: '',
  codEnabled: true,
  emailEnabled: false,
  emailProvider: 'resend',
  resendApiKey: '',
  smtpHost: '',
  smtpPort: '587',
  smtpUser: '',
  smtpFrom: 'orders@zocart.in',
  whatsappApiEnabled: false,
  whatsappProvider: 'meta',
  whatsappApiKey: '',
  whatsappWebhookUrl: '',
  whatsappTemplateName: 'order_confirmation_v1',
  directWhatsappEnabled: false,
  directWhatsappCountryCode: '+91',
  directWhatsappNumber: '',
  alertOnNewOrder: true,
  alertOnCodOrder: true,
  alertOnLowStock: false,
}

function ToggleSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: (next: boolean) => void
  label: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 ${
        checked ? 'bg-[#111111]' : 'bg-black/[0.15]'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  )
}

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<StoreSettingsState>(DEFAULT_SETTINGS)
  const [isSaved, setIsSaved] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(SETTINGS_STORAGE_KEY)
      if (stored) {
        setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(stored) })
      }
    } catch {
      // Ignore storage errors
    }
  }, [])

  const update = <K extends keyof StoreSettingsState>(key: K, value: StoreSettingsState[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings))
    } catch {
      // Ignore storage errors
    }
    setIsSaved(true)
    setTimeout(() => setIsSaved(false), 3000)
  }

  const inputCls =
    'w-full px-4 py-2.5 bg-[#F8F9FA] rounded-2xl text-xs text-[#111111] placeholder:text-[#999999] border border-black/[0.08] focus:border-[#111111] focus:bg-white focus:outline-none transition-colors'

  return (
    <div className="space-y-6 max-w-4xl pb-12">
      <div>
        <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#111111] tracking-tight">
          Store Settings &amp; Integrations Hub
        </h1>
        <p className="text-xs sm:text-sm text-[#666666] mt-1">
          Configure store defaults, payment gateways, email alerts, and WhatsApp notifications. Placeholder values are stored locally so you can connect live API keys anytime.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* 1. General Store Configuration */}
        <section className="p-5 sm:p-8 rounded-3xl bg-white border border-black/[0.06] space-y-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-base font-heading font-bold text-[#111111] flex items-center gap-2">
              <Settings className="w-4 h-4" />
              <span>Store Configuration</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1.5">
              <label className="font-semibold text-[#111111]">Store Brand Name</label>
              <input
                type="text"
                value={settings.storeName}
                onChange={(e) => update('storeName', e.target.value)}
                className={inputCls}
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-[#111111]">Support Email</label>
              <input
                type="email"
                value={settings.supportEmail}
                onChange={(e) => update('supportEmail', e.target.value)}
                className={inputCls}
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-[#111111]">Currency</label>
              <input
                type="text"
                value="INR (₹)"
                disabled
                className="w-full px-4 py-2.5 bg-[#F5F5F5] rounded-2xl text-[#777777] border border-black/[0.05]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-[#111111]">Free Shipping Minimum (₹)</label>
              <input
                type="number"
                value={settings.freeShippingMin}
                onChange={(e) => update('freeShippingMin', e.target.value)}
                className={inputCls}
              />
            </div>
          </div>
        </section>

        {/* 2. Payment Gateways */}
        <section className="p-5 sm:p-8 rounded-3xl bg-white border border-black/[0.06] space-y-5">
          <div>
            <h2 className="text-base font-heading font-bold text-[#111111] flex items-center gap-2">
              <CreditCard className="w-4 h-4" />
              <span>Payment Gateways</span>
            </h2>
            <p className="text-xs text-[#666666] mt-0.5">
              Enable or disable checkout methods and store API key placeholders for future wiring.
            </p>
          </div>

          <div className="space-y-3">
            {/* Razorpay */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#F8F9FA] border border-black/[0.05] space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white border border-black/[0.06] flex items-center justify-center text-[#111111] shrink-0">
                    <CreditCard className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-xs font-bold text-[#111111]">Razorpay</p>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          settings.razorpayEnabled
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-white text-[#777777] border border-black/[0.08]'
                        }`}
                      >
                        {settings.razorpayEnabled ? 'Enabled' : 'Disabled'}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#666666]">UPI, Cards, NetBanking &amp; Wallets</p>
                  </div>
                </div>
                <ToggleSwitch
                  checked={settings.razorpayEnabled}
                  onChange={(v) => update('razorpayEnabled', v)}
                  label="Toggle Razorpay"
                />
              </div>

              {settings.razorpayEnabled && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-black/[0.05]">
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-[#444444]">Key ID (Placeholder)</label>
                    <input
                      type="text"
                      placeholder="rzp_live_xxxxxxxxxxxx"
                      value={settings.razorpayKeyId}
                      onChange={(e) => update('razorpayKeyId', e.target.value)}
                      className={inputCls}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-[#444444]">Key Secret (Placeholder)</label>
                    <input
                      type="password"
                      placeholder="••••••••••••••••"
                      value={settings.razorpayKeySecret}
                      onChange={(e) => update('razorpayKeySecret', e.target.value)}
                      className={inputCls}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Stripe */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#F8F9FA] border border-black/[0.05] space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white border border-black/[0.06] flex items-center justify-center text-[#111111] shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-xs font-bold text-[#111111]">Stripe</p>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          settings.stripeEnabled
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-white text-[#777777] border border-black/[0.08]'
                        }`}
                      >
                        {settings.stripeEnabled ? 'Enabled' : 'Disabled'}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#666666]">International cards, Apple Pay &amp; Google Pay</p>
                  </div>
                </div>
                <ToggleSwitch
                  checked={settings.stripeEnabled}
                  onChange={(v) => update('stripeEnabled', v)}
                  label="Toggle Stripe"
                />
              </div>

              {settings.stripeEnabled && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-black/[0.05]">
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-[#444444]">Publishable Key</label>
                    <input
                      type="text"
                      placeholder="pk_live_xxxxxxxxxxxx"
                      value={settings.stripePublishableKey}
                      onChange={(e) => update('stripePublishableKey', e.target.value)}
                      className={inputCls}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-[#444444]">Secret Key</label>
                    <input
                      type="password"
                      placeholder="sk_live_••••••••••••"
                      value={settings.stripeSecretKey}
                      onChange={(e) => update('stripeSecretKey', e.target.value)}
                      className={inputCls}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* COD */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#F8F9FA] border border-black/[0.05] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white border border-black/[0.06] flex items-center justify-center text-[#111111] shrink-0">
                  <Banknote className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-xs font-bold text-[#111111]">Cash on Delivery (COD)</p>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        settings.codEnabled
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-white text-[#777777] border border-black/[0.08]'
                      }`}
                    >
                      {settings.codEnabled ? 'Enabled' : 'Disabled'}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#666666]">Allow customers to pay cash or UPI on delivery</p>
                </div>
              </div>
              <ToggleSwitch
                checked={settings.codEnabled}
                onChange={(v) => update('codEnabled', v)}
                label="Toggle Cash on Delivery"
              />
            </div>
          </div>
        </section>

        {/* 3. Email Order Notifications */}
        <section className="p-5 sm:p-8 rounded-3xl bg-white border border-black/[0.06] space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-[#F5F5F5] flex items-center justify-center text-[#111111] shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-heading font-bold text-[#111111]">
                  Email Order Notifications
                </h2>
                <p className="text-xs text-[#666666]">
                  Automated order confirmations &amp; dispatch emails via Resend or SMTP.
                </p>
              </div>
            </div>
            <ToggleSwitch
              checked={settings.emailEnabled}
              onChange={(v) => update('emailEnabled', v)}
              label="Toggle Email Order Notifications"
            />
          </div>

          {settings.emailEnabled && (
            <div className="space-y-4 pt-4 border-t border-black/[0.06]">
              <div className="inline-flex rounded-full bg-[#F5F5F5] p-1 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => update('emailProvider', 'resend')}
                  className={`px-4 py-1.5 rounded-full transition-colors ${
                    settings.emailProvider === 'resend'
                      ? 'bg-[#111111] text-white'
                      : 'text-[#666666] hover:text-[#111111]'
                  }`}
                >
                  Resend API
                </button>
                <button
                  type="button"
                  onClick={() => update('emailProvider', 'smtp')}
                  className={`px-4 py-1.5 rounded-full transition-colors ${
                    settings.emailProvider === 'smtp'
                      ? 'bg-[#111111] text-white'
                      : 'text-[#666666] hover:text-[#111111]'
                  }`}
                >
                  SMTP Server
                </button>
              </div>

              {settings.emailProvider === 'resend' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-[#111111]">Resend API Key</label>
                    <input
                      type="password"
                      placeholder="re_xxxxxxxxxxxxxxxxx"
                      value={settings.resendApiKey}
                      onChange={(e) => update('resendApiKey', e.target.value)}
                      className={inputCls}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-[#111111]">Sender Address</label>
                    <input
                      type="email"
                      placeholder="orders@zocart.in"
                      value={settings.smtpFrom}
                      onChange={(e) => update('smtpFrom', e.target.value)}
                      className={inputCls}
                    />
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-[#111111]">SMTP Host</label>
                    <input
                      type="text"
                      placeholder="smtp.gmail.com"
                      value={settings.smtpHost}
                      onChange={(e) => update('smtpHost', e.target.value)}
                      className={inputCls}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-[#111111]">SMTP Port</label>
                    <input
                      type="text"
                      placeholder="587"
                      value={settings.smtpPort}
                      onChange={(e) => update('smtpPort', e.target.value)}
                      className={inputCls}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-[#111111]">SMTP Username</label>
                    <input
                      type="text"
                      placeholder="alerts@zocart.in"
                      value={settings.smtpUser}
                      onChange={(e) => update('smtpUser', e.target.value)}
                      className={inputCls}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-[#111111]">From Email</label>
                    <input
                      type="email"
                      placeholder="orders@zocart.in"
                      value={settings.smtpFrom}
                      onChange={(e) => update('smtpFrom', e.target.value)}
                      className={inputCls}
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </section>

        {/* 4. WhatsApp API Integration */}
        <section className="p-5 sm:p-8 rounded-3xl bg-white border border-black/[0.06] space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-[#F5F5F5] flex items-center justify-center text-[#111111] shrink-0">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-heading font-bold text-[#111111]">
                  WhatsApp API Integration
                </h2>
                <p className="text-xs text-[#666666]">
                  Connect WhatsApp Business API for automated order updates to buyers.
                </p>
              </div>
            </div>
            <ToggleSwitch
              checked={settings.whatsappApiEnabled}
              onChange={(v) => update('whatsappApiEnabled', v)}
              label="Toggle WhatsApp API Integration"
            />
          </div>

          {settings.whatsappApiEnabled && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-black/[0.06]">
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-[#111111]">Provider</label>
                <select
                  value={settings.whatsappProvider}
                  onChange={(e) =>
                    update(
                      'whatsappProvider',
                      e.target.value as StoreSettingsState['whatsappProvider']
                    )
                  }
                  className={inputCls}
                >
                  <option value="meta">Meta WhatsApp Cloud API</option>
                  <option value="twilio">Twilio WhatsApp</option>
                  <option value="wati">WATI</option>
                  <option value="gupshup">Gupshup</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-[#111111]">API Key / Access Token</label>
                <input
                  type="password"
                  placeholder="EAAxxxxxxxxxxxxxxxx"
                  value={settings.whatsappApiKey}
                  onChange={(e) => update('whatsappApiKey', e.target.value)}
                  className={inputCls}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-[#111111]">Webhook URL</label>
                <input
                  type="url"
                  placeholder="https://yourdomain.com/api/webhooks/whatsapp"
                  value={settings.whatsappWebhookUrl}
                  onChange={(e) => update('whatsappWebhookUrl', e.target.value)}
                  className={inputCls}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-[#111111]">Order Alert Template</label>
                <input
                  type="text"
                  placeholder="order_confirmation_v1"
                  value={settings.whatsappTemplateName}
                  onChange={(e) => update('whatsappTemplateName', e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>
          )}
        </section>

        {/* 5. Direct WhatsApp Store Alert Number */}
        <section className="p-5 sm:p-8 rounded-3xl bg-white border border-black/[0.06] space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-[#F5F5F5] flex items-center justify-center text-[#111111] shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-heading font-bold text-[#111111]">
                  Direct WhatsApp Store Alert Number
                </h2>
                <p className="text-xs text-[#666666]">
                  Receive instant new-order alerts directly on your WhatsApp number. Toggle off anytime to mute.
                </p>
              </div>
            </div>
            <ToggleSwitch
              checked={settings.directWhatsappEnabled}
              onChange={(v) => update('directWhatsappEnabled', v)}
              label="Toggle Direct WhatsApp Store Alerts"
            />
          </div>

          {settings.directWhatsappEnabled && (
            <div className="space-y-4 pt-4 border-t border-black/[0.06]">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={settings.directWhatsappCountryCode}
                  onChange={(e) => update('directWhatsappCountryCode', e.target.value)}
                  className="sm:w-24 px-4 py-2.5 bg-[#F8F9FA] rounded-2xl text-xs font-semibold text-[#111111] border border-black/[0.08] focus:border-[#111111] focus:bg-white focus:outline-none text-center"
                  placeholder="+91"
                />
                <input
                  type="tel"
                  value={settings.directWhatsappNumber}
                  onChange={(e) => update('directWhatsappNumber', e.target.value)}
                  className={`flex-1 ${inputCls}`}
                  placeholder="98765 43210"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  { key: 'alertOnNewOrder' as const, label: 'All new orders' },
                  { key: 'alertOnCodOrder' as const, label: 'COD verification' },
                  { key: 'alertOnLowStock' as const, label: 'Low stock warnings' },
                ].map((ev) => (
                  <button
                    key={ev.key}
                    type="button"
                    onClick={() => update(ev.key, !settings[ev.key])}
                    className={`px-3.5 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 border transition-colors ${
                      settings[ev.key]
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'bg-[#F8F9FA] text-[#555555] border-black/[0.08]'
                    }`}
                  >
                    <Bell className="w-3 h-3" />
                    <span>{ev.label}</span>
                  </button>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-[#F5F5F5] text-xs text-[#444444] space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#777777]">
                  Preview Alert Message
                </p>
                <p className="text-[#111111] font-medium">
                  New order #ZOC-2026-8915 · ₹4,999 (Prepaid) · Dispatch to Bengaluru.
                </p>
              </div>
            </div>
          )}
        </section>

        {/* 6. Active Backend Connections */}
        <section className="p-5 sm:p-8 rounded-3xl bg-white border border-black/[0.06] space-y-4">
          <h2 className="text-base font-heading font-bold text-[#111111] flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Infrastructure Status</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              {
                icon: Database,
                name: 'Supabase PostgreSQL',
                desc: 'Database & RLS policies active',
                status: 'Connected',
              },
              {
                icon: Truck,
                name: 'Shiprocket Logistics',
                desc: 'Automated shipping ready',
                status: 'Active',
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.name}
                  className="p-4 rounded-2xl bg-[#F8F9FA] border border-black/[0.05] flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-white border border-black/[0.06] flex items-center justify-center text-[#111111] shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#111111] truncate">{item.name}</p>
                      <p className="text-[11px] text-[#666666] truncate">{item.desc}</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-semibold border border-emerald-200 inline-flex items-center gap-1 shrink-0">
                    <CheckCircle2 className="w-3 h-3" />
                    {item.status}
                  </span>
                </div>
              )
            })}
          </div>
        </section>

        {/* Save Bar */}
        <div className="sticky bottom-4 z-20 flex flex-wrap items-center justify-end gap-3 p-3 rounded-full bg-white/90 backdrop-blur-xl border border-black/[0.08] shadow-[0_10px_30px_rgba(0,0,0,0.08)]">
          {isSaved && (
            <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5 pl-3">
              <CheckCircle2 className="w-4 h-4" />
              Settings saved locally
            </span>
          )}
          <button
            type="submit"
            className="px-6 py-2.5 rounded-full bg-[#111111] hover:bg-black text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors active:scale-95"
          >
            <Save className="w-4 h-4" />
            <span>Save Settings</span>
          </button>
        </div>
      </form>
    </div>
  )
}
