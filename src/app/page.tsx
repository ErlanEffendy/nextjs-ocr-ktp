"use client"

import * as React from "react"
import { Dropzone } from "@/components/dropzone"
import { ResultsView } from "@/components/results-view"
import { api } from "@/lib/api"
import { OCRResponse } from "@/types/api"
import { Loader2, ScanLine, AlertCircle } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

export default function Home() {
  const [file, setFile] = React.useState<File | null>(null)
  const [isUploading, setIsUploading] = React.useState(false)
  const [data, setData] = React.useState<OCRResponse | null>(null)
  const [error, setError] = React.useState<string | null>(null)
  const [docType, setDocType] = React.useState<"ktp" | "npwp">("ktp")

  const handleFileSelect = async (selectedFile: File) => {
    setFile(selectedFile)
    setError(null)
    setData(null)
    setIsUploading(true)

    try {
      const result = docType === "ktp"
        ? await api.extractKTP(selectedFile)
        : await api.extractNPWP(selectedFile)

      setData(result)
    } catch (err) {
      console.error(err)
      setError(
        err instanceof Error ? err.message : "An unknown error occurred during extraction."
      )
    } finally {
      setIsUploading(false)
    }
  }

  const reset = () => {
    setFile(null)
    setData(null)
    setError(null)
  }

  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center p-6 md:p-24 selection:bg-primary/20">

      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12 space-y-4 max-w-2xl"
      >
        <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-card shadow-sm border border-border mb-4">

          <ScanLine className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
          KTP OCR <span className="text-primary">Scanner</span>
        </h1>
        <p className="text-lg text-muted-foreground">
          Extract data from Indonesian ID cards instantly with high accuracy.
        </p>

      </motion.div>

      {/* Document Type Selector */}
      {/* Document Type Selector */}
      <AnimatePresence>
        {!data && (
          <motion.div
            key="doc-selector"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <div className="inline-flex items-center p-1 rounded-full bg-muted/50 border border-border">
              <button
                onClick={() => setDocType("ktp")}
                className={`
              relative flex items-center gap-2 px-6 py-2 rounded-full text-sm font-medium transition-all duration-300
              ${docType === "ktp" ? "bg-background text-foreground shadow-sm ring-1 ring-border" : "text-muted-foreground hover:text-foreground"}
            `}
              >
                {docType === "ktp" && (
                  <motion.div
                    layoutId="active-pill"
                    className="absolute inset-0 bg-background rounded-full shadow-sm ring-1 ring-border z-[-1]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10">KTP</span>
              </button>
              <button
                onClick={() => setDocType("npwp")}
                className={`
              relative flex items-center gap-2 px-6 py-2 rounded-full text-sm font-medium transition-all duration-300
              ${docType === "npwp" ? "bg-background text-foreground shadow-sm ring-1 ring-border" : "text-muted-foreground hover:text-foreground"}
            `}
              >
                {docType === "npwp" && (
                  <motion.div
                    layoutId="active-pill"
                    className="absolute inset-0 bg-background rounded-full shadow-sm ring-1 ring-border z-[-1]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10">NPWP</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="w-full max-w-5xl space-y-8">

        {/* Dropzone is always visible until we have data, or we could keep it visible to upload new */}
        {/* For a cleaner UI, let's keep it at the top or hide it if result is shown? Let's keep it for easy re-upload */}

        <AnimatePresence mode="wait">
          {!data && (
            <motion.div
              key="dropzone"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Dropzone onFileSelect={handleFileSelect} isUploading={isUploading} />
            </motion.div>
          )}
        </AnimatePresence>


        {/* Loading State */}
        {isUploading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-12 space-y-4"
          >
            <Loader2 className="w-10 h-10 text-primary animate-spin" />
            <p className="text-muted-foreground font-medium animate-pulse">
              Processing image...
            </p>
          </motion.div>
        )}

        {/* Error State */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-destructive/10 border border-destructive/20 text-destructive px-6 py-4 rounded-lg flex items-center gap-3 max-w-lg mx-auto"
          >
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p className="text-sm font-medium">{error}</p>
            <button onClick={reset} className="ml-auto text-xs underline hover:no-underline opacity-80">Dismiss</button>
          </motion.div>
        )}

        {/* Results View */}
        {data && (
          <div className="relative">
            <ResultsView data={data} docType={docType} />
            <div className="flex justify-center mt-8">
              <button
                onClick={reset}
                className="text-sm text-muted-foreground hover:text-primary transition-colors underline-offset-4 hover:underline"
              >
                Scan another document
              </button>
            </div>
          </div>
        )}

      </div>
    </main>
  )
}
