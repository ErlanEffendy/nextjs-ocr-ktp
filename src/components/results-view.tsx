"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { OCRResponse, FieldsData, ValidationData } from "@/types/api"
import { motion } from "framer-motion"

interface ResultsViewProps {
  data: OCRResponse
  docType: "ktp" | "npwp"
}

// Helper to format keys for display (e.g., "province_city" -> "Province/City")
const formatLabel = (key: string) => {
  const acronyms = ["npwp", "kpp", "rt", "rw", "nik", "id"]
  return key
    .split("_")
    .map((word) =>
      acronyms.includes(word.toLowerCase())
        ? word.toUpperCase()
        : word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(" ")
}

export function ResultsView({ data, docType }: ResultsViewProps) {
  const fields = data.fields
  const validation = data.validation
  const confidenceScore = data.confidence_score
  const performance = data.performance

  // Define the order to show fields
  const fieldsToDisplay = docType === "npwp"
    ? [
      "npwp_number",
      "taxpayer_name",
      "address",
      "city",
      "province",
      "kpp",
      "registration_date",
    ]
    : [
      "nik",
      "name",
      "place_of_birth",
      "date_of_birth",
      "gender",
      "religion",
      "marital_status",
      "occupation",
      "address",
      "rt_rw",
      "village",
      "district",
      "province",
      "city",
      "citizenship",
      "blood_type",
      "expiry_date",
    ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-4xl mx-auto mt-8"
    >
      <Card className="overflow-hidden border-none shadow-xl bg-card/80 backdrop-blur-xl">
        <CardHeader className="bg-primary/5 border-b border-primary/10">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <CardTitle className="text-xl">Extraction Results</CardTitle>
            <span className="text-xs font-mono text-muted-foreground bg-background px-2 py-1 rounded-md border">
              Confidence: {(confidenceScore * 100).toFixed(2)}%
            </span>
            <span className="text-xs font-mono text-muted-foreground bg-background px-2 py-1 rounded-md border">
              Total Time: {performance.total_time.toFixed(2)} ms
            </span>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {fieldsToDisplay.map((key) => {
              // @ts-expect-error - we know the key exists based on the isNPWP check
              const field = fields[key]
              const valid = validation[key]?.valid
              const error = validation[key]?.error
              return (
                <div key={key} className="space-y-1 group">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium group-hover:text-primary transition-colors flex items-center gap-1">
                    {formatLabel(key)}
                    {valid === true && (
                      <span className="ml-1 text-green-600" title="Valid">✔</span>
                    )}
                    {valid === false && (
                      <span className="ml-1 text-red-600" title={error || "Invalid"}>✖</span>
                    )}
                  </p>
                  <div className="font-medium text-base break-words">
                    {field ? (
                      <>
                        {field.value}
                        <span className="ml-2 text-xs text-muted-foreground">({(field.confidence * 100).toFixed(1)}%)</span>
                        {error && (
                          <div className="text-xs text-red-500 mt-1">{error}</div>
                        )}
                      </>
                    ) : (
                      <span className="text-muted-foreground/30 italic">
                        Not detected
                      </span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
      {/* Raw JSON Debug View */}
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
