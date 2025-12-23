"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { KTPData, OCRResponse } from "@/types/api"

import { motion } from "framer-motion"

interface ResultsViewProps {
  data: OCRResponse
}

// Helper to format keys for display (e.g., "province_city" -> "Province/City")
const formatLabel = (key: string) => {
  return key
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")
}

export function ResultsView({ data }: ResultsViewProps) {
  const ktpData = data.data

  // Define the order we want to show fields, or just iterate all
  // We exclude 'processing_time' etc from the grid if we want, or keep them.
  const fieldsToDisplay: (keyof KTPData)[] = [
    "nik",
    "name",
    "birth",
    "gender",
    "religion",
    "marital_status",
    "job",
    "address",
    "province_city",
    "citizenship",
    "blood_type",
    "created_date",
    "occur_until",
    // "subdistrict",
    // "district",
    // "created_at",
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-4xl mx-auto mt-8"
    >
      <Card className="overflow-hidden border-none shadow-xl bg-card/80 backdrop-blur-xl">

        <CardHeader className="bg-primary/5 border-b border-primary/10">
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl">Extraction Results</CardTitle>
            <span className="text-xs font-mono text-muted-foreground bg-background px-2 py-1 rounded-md border">
              Processing Time: {ktpData.processing_time}
            </span>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {fieldsToDisplay.map((key) => (
              <div key={key} className="space-y-1 group">
                <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium group-hover:text-primary transition-colors">
                  {formatLabel(key)}
                </p>
                <div className="font-medium text-base break-words">
                  {ktpData[key] ? (
                    ktpData[key]
                  ) : (
                    <span className="text-muted-foreground/30 italic">
                      Not detected
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Raw JSON Debug View (Optional, collapsible could be better but this is fine for now) */}
      <div className="mt-8">
        <details className="text-xs text-muted-foreground cursor-pointer">
          <summary className="hover:text-foreground transition-colors mb-2">View Raw API Response</summary>
          <pre className="p-4 rounded-lg bg-slate-950 text-slate-50 overflow-auto max-h-[300px]">
            {JSON.stringify(data, null, 2)}
          </pre>
        </details>
      </div>

    </motion.div>
  )
}
