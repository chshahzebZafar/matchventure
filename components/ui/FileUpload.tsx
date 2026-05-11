"use client"
import React, { useState, useRef, DragEvent } from "react"
import { Upload, X, FileText } from "lucide-react"

interface FileUploadProps {
  label?: string
  onChange?: (file: File | null) => void
}

export default function FileUpload({ label, onChange }: FileUploadProps) {
  const [file, setFile] = useState<File | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = (f: File | null) => {
    if (!f) return
    if (f.type !== "application/pdf") {
      setError("Only PDF files are accepted.")
      return
    }
    if (f.size > 10 * 1024 * 1024) {
      setError("File must be under 10MB.")
      return
    }
    setError(null)
    setFile(f)
    onChange?.(f)
  }

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
    const dropped = e.dataTransfer.files[0]
    handleFile(dropped)
  }

  const handleRemove = () => {
    setFile(null)
    onChange?.(null)
    if (inputRef.current) inputRef.current.value = ""
  }

  const formatSize = (bytes: number) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  }

  return (
    <div>
      {label && (
        <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-2)", marginBottom: "8px" }}>
          {label}
        </div>
      )}
      {file ? (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "16px",
            borderRadius: "16px",
            border: "1.5px solid rgba(0,201,167,0.3)",
            background: "rgba(0,201,167,0.04)",
          }}
        >
          <FileText size={24} color="var(--teal)" />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-1)" }}>{file.name}</div>
            <div style={{ fontSize: "12px", color: "var(--text-3)", marginTop: "2px" }}>{formatSize(file.size)}</div>
          </div>
          <button
            type="button"
            onClick={handleRemove}
            aria-label="Remove file"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "var(--text-3)",
              display: "flex",
              padding: "4px",
            }}
          >
            <X size={16} />
          </button>
        </div>
      ) : (
        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          style={{
            border: `2px dashed ${isDragging ? "var(--primary)" : "rgba(91,91,214,0.25)"}`,
            borderRadius: "16px",
            padding: "32px",
            textAlign: "center",
            background: isDragging ? "rgba(91,91,214,0.04)" : "#FAFBFF",
            cursor: "pointer",
            transition: "all 0.18s ease",
          }}
        >
          <Upload
            size={32}
            color="var(--primary)"
            style={{ margin: "0 auto 12px", display: "block" }}
            aria-hidden="true"
          />
          <div style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-1)", marginBottom: "4px" }}>
            Drag your pitch deck here
          </div>
          <div style={{ fontSize: "13px", color: "var(--text-3)" }}>
            or <span style={{ color: "var(--primary)", textDecoration: "underline" }}>browse files</span>
          </div>
          <div style={{ fontSize: "11px", color: "var(--text-3)", marginTop: "8px" }}>
            PDF only · Max 10MB
          </div>
          <input
            ref={inputRef}
            type="file"
            accept=".pdf"
            style={{ display: "none" }}
            onChange={(e) => handleFile(e.target.files?.[0] || null)}
          />
        </div>
      )}
      {error && (
        <div style={{ fontSize: "12px", color: "#EF4444", marginTop: "6px" }}>⚠ {error}</div>
      )}
    </div>
  )
}
