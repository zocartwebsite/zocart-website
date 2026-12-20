'use client'

import React, { useRef, useState } from 'react'
import { Upload, Link2, Trash2, ImageIcon, Info, AlertCircle, CheckCircle2 } from 'lucide-react'

interface ImageUploadFieldProps {
  label: string
  value: string
  onChange: (value: string) => void
  aspectClass: string
  recommendedDimensions: string
  aspectRatioLabel: string
  maxSizeMB?: number
  required?: boolean
  helperNote?: string
}

export function ImageUploadField({
  label,
  value,
  onChange,
  aspectClass,
  recommendedDimensions,
  aspectRatioLabel,
  maxSizeMB = 2,
  required = false,
  helperNote,
}: ImageUploadFieldProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [error, setError] = useState<string | null>(null)
  const [mode, setMode] = useState<'upload' | 'url'>('upload')
  const [fileMeta, setFileMeta] = useState<string | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null)
    const file = e.target.files?.[0]
    if (!file) return

    const validTypes = ['image/png', 'image/jpeg', 'image/webp', 'image/jpg']
    if (!validTypes.includes(file.type)) {
      setError('Please upload a PNG, JPG, or WebP image.')
      return
    }

    const maxBytes = maxSizeMB * 1024 * 1024
    if (file.size > maxBytes) {
      setError(`File is ${(file.size / (1024 * 1024)).toFixed(2)} MB. Max allowed size is ${maxSizeMB} MB.`)
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange(reader.result)
        setFileMeta(`${file.name} · ${(file.size / 1024).toFixed(0)} KB`)
      }
    }
    reader.onerror = () => setError('Could not read the selected image. Please try again.')
    reader.readAsDataURL(file)
  }

  const handleClear = () => {
    onChange('')
    setFileMeta(null)
    setError(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="text-xs font-semibold text-[#111111]">
          {label} {required && '*'}
        </label>
        <div className="inline-flex rounded-full bg-[#F5F5F5] p-0.5 text-[11px] font-medium">
          <button
            type="button"
            onClick={() => setMode('upload')}
            className={`px-3 py-1 rounded-full transition-colors inline-flex items-center gap-1 ${
              mode === 'upload' ? 'bg-white text-[#111111] shadow-xs font-semibold' : 'text-[#666666]'
            }`}
          >
            <Upload className="w-3 h-3" />
            <span>Upload</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('url')}
            className={`px-3 py-1 rounded-full transition-colors inline-flex items-center gap-1 ${
              mode === 'url' ? 'bg-white text-[#111111] shadow-xs font-semibold' : 'text-[#666666]'
            }`}
          >
            <Link2 className="w-3 h-3" />
            <span>URL</span>
          </button>
        </div>
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Preview & Upload Surface */}
      <div className="rounded-2xl bg-[#F8F9FA] border border-dashed border-black/[0.14] p-3 sm:p-4 space-y-3">
        {value ? (
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div
              className={`relative w-full ${
                aspectClass.includes('16/6') ? 'sm:w-60' : 'sm:w-28'
              } ${aspectClass} rounded-xl overflow-hidden bg-white border border-black/[0.06] shrink-0`}
            >
              <img
                src={value}
                alt={`${label} preview`}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 min-w-0 space-y-2.5 w-full">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{fileMeta || 'Image loaded & ready'}</span>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-2 rounded-full bg-[#111111] hover:bg-black text-white text-[11px] font-semibold inline-flex items-center gap-1.5 transition-colors active:scale-95"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Replace Image</span>
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  className="px-4 py-2 rounded-full bg-white hover:bg-rose-50 border border-black/[0.08] text-[#555555] hover:text-rose-600 text-[11px] font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full py-6 px-4 rounded-xl hover:bg-black/[0.02] transition-colors flex flex-col items-center justify-center text-center gap-2"
          >
            <div className="w-11 h-11 rounded-full bg-white border border-black/[0.06] flex items-center justify-center text-[#111111]">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#111111]">Click to upload image</p>
              <p className="text-[11px] text-[#777777] mt-0.5">
                PNG, JPG, or WebP · Max {maxSizeMB} MB
              </p>
            </div>
          </button>
        )}

        {mode === 'url' && (
          <div className="pt-2 border-t border-black/[0.06]">
            <input
              type="url"
              value={value}
              onChange={(e) => {
                setFileMeta(null)
                setError(null)
                onChange(e.target.value)
              }}
              placeholder="https://images.unsplash.com/..."
              className="w-full px-3.5 py-2 bg-white rounded-full text-xs text-[#111111] placeholder:text-[#888888] border border-black/[0.1] focus:border-[#111111] focus:outline-none"
            />
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-rose-600 px-1">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Exact Dimension Guidelines */}
      <div className="flex items-start gap-2 px-3.5 py-2.5 rounded-2xl bg-[#F5F5F5] text-[11px] text-[#444444] leading-snug">
        <Info className="w-3.5 h-3.5 text-[#111111] shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-[#111111]">Recommended:</span>{' '}
          <span className="font-medium text-[#111111]">{recommendedDimensions}</span> · Aspect ratio{' '}
          <span className="font-medium text-[#111111]">{aspectRatioLabel}</span> · Max size under{' '}
          <span className="font-medium text-[#111111]">{maxSizeMB} MB</span>
          {helperNote ? ` · ${helperNote}` : ''}
        </div>
      </div>
    </div>
  )
}
