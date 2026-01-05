"use client"

import * as React from "react"
import { useDropzone, type FileRejection } from "react-dropzone"
import { UploadCloud, File as FileIcon, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface DropzoneProps {
  onFileSelect: (file: File) => void
  isUploading?: boolean
}

export function Dropzone({ onFileSelect, isUploading = false }: DropzoneProps) {
  const [preview, setPreview] = React.useState<string | null>(null)

  const onDrop = React.useCallback(
    (acceptedFiles: File[], rejectedFiles: FileRejection[]) => {
      if (acceptedFiles?.length > 0) {
        const file = acceptedFiles[0]
        const objectUrl = URL.createObjectURL(file)
        setPreview(objectUrl)
        onFileSelect(file)
      }

      if (rejectedFiles?.length > 0) {
        // Handle rejection (optional: show toast)
        console.warn("File rejected:", rejectedFiles)
      }
    },
    [onFileSelect]
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/jpeg": [],
      "image/png": [],
      "image/jpg": [],
    },
    maxFiles: 1,
    disabled: isUploading,
  })

  const clearFile = (e: React.MouseEvent) => {
    e.stopPropagation()
    setPreview(null)
    // We might want to notify parent to clear file, but for now just clear preview
  }

  React.useEffect(() => {
    // Cleanup preview URL
    return () => {
      if (preview) URL.revokeObjectURL(preview)
    }
  }, [preview])

  return (
    <div className="w-full max-w-lg mx-auto">
      <div
        {...getRootProps()}
        className={cn(
          "relative border-2 border-dashed rounded-xl p-8 transition-all duration-200 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-4 text-center min-h-[250px]",
          isDragActive
            ? "border-primary bg-primary/5 ring-4 ring-primary/10"
            : "border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/30",
          isUploading && "opacity-50 cursor-not-allowed",
          preview && "border-solid border-primary/20 bg-muted/10"
        )}
      >
        <input {...getInputProps()} />

        {preview ? (
          <div className="relative w-full h-full flex flex-col items-center justify-center animate-in fade-in zoom-in duration-300">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div className="relative rounded-lg overflow-hidden shadow-md max-h-[200px]">
              <img
                src={preview}
                alt="Preview"
                className="w-auto h-auto max-h-[200px] object-cover"
              />
            </div>
            <p className="mt-4 text-sm text-muted-foreground">Click or drop to replace</p>
          </div>
        ) : (
          <>
            <div className={cn("p-4 rounded-full bg-muted transition-transform duration-300", isDragActive && "scale-110")}>
              <UploadCloud className="w-8 h-8 text-muted-foreground" />
            </div>
            <div className="space-y-1">
              <p className="text-lg font-medium">
                {isDragActive ? "Drop your Image here" : "Drag & drop your Image"}
              </p>
              <p className="text-sm text-muted-foreground">
                or click to browse (JPG, PNG)
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
