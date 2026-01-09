"use client"

import type React from "react"
import { useState, useRef } from "react"

interface UploadState {
  status: "idle" | "uploading" | "success" | "error"
  message: string
  progress: number
}

export default function FileUploadSection() {
  const [dragActive, setDragActive] = useState(false)
  const [examTypeCode, setExamTypeCode] = useState("")
  const [year, setYear] = useState(new Date().getFullYear().toString())
  const [subject, setSubject] = useState("")
  const [file, setFile] = useState<File | null>(null)
  const [state, setState] = useState<UploadState>({
    status: "idle",
    message: "",
    progress: 0,
  })
  const fileInputRef = useRef<HTMLInputElement>(null)

  const examTypes = [
    { code: "JAMB", name: "JAMB" },
    { code: "WAEC", name: "WAEC" },
    { code: "NECO", name: "NECO" },
  ]

  const subjects = [
    { name: "English Language", code: "ENG" },
    { name: "Mathematics", code: "MAT" },
    { name: "Physics", code: "PHY" },
    { name: "Chemistry", code: "CHE" },
    { name: "Biology", code: "BIO" },
    { name: "Further Mathematics", code: "FM" },
    { name: "Economics", code: "ECO" },
    { name: "Government", code: "GOV" },
  ]

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0])
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
    }
  }

  const handleUpload = async () => {
    if (!file || !examTypeCode || !year || !subject) {
      setState({
        status: "error",
        message: "Please fill all fields and select a file",
        progress: 0,
      })
      return
    }

    setState({ status: "uploading", message: "Processing file...", progress: 30 })

    try {
      const formData = new FormData()
      formData.append("file", file)
      formData.append("examTypeCode", examTypeCode)
      formData.append("subjectName", subject)
      formData.append("year", year)

      const response = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || "Upload failed")
      }

      const data = await response.json()

      setState({
        status: "success",
        message: `Successfully uploaded ${data.totalQuestions} questions`,
        progress: 100,
      })

      setFile(null)
      setExamTypeCode("")
      setYear(new Date().getFullYear().toString())
      setSubject("")

      setTimeout(() => {
        setState({ status: "idle", message: "", progress: 0 })
      }, 3000)
    } catch (error) {
      setState({
        status: "error",
        message: error instanceof Error ? error.message : "Upload failed",
        progress: 0,
      })
    }
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-3 gap-8">
        {/* Form Section */}
        <div className="col-span-2">
          <div className="p-8 rounded-lg bg-card border border-border">
            <h2 className="text-2xl font-bold mb-6 text-foreground">Upload Exam Paper</h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2 text-foreground">Exam Type</label>
                <select
                  value={examTypeCode}
                  onChange={(e) => setExamTypeCode(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground"
                >
                  <option value="">Select exam type</option>
                  {examTypes.map((et) => (
                    <option key={et.code} value={et.code}>
                      {et.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-foreground">Subject</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground"
                >
                  <option value="">Select subject</option>
                  {subjects.map((s) => (
                    <option key={s.code} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-foreground">Year</label>
                <input
                  type="number"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  min="1990"
                  max={new Date().getFullYear()}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-foreground">
                  {file ? `Selected: ${file.name}` : "Select File"}
                </label>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full px-4 py-2 rounded-lg border-2 border-dashed border-primary text-primary hover:bg-primary/5 transition"
                >
                  Choose File
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  onChange={handleFileSelect}
                  accept=".pdf,.docx"
                  className="hidden"
                />
              </div>

              {state.message && (
                <div
                  className={`p-4 rounded-lg ${
                    state.status === "success"
                      ? "bg-green-50 text-green-900 border border-green-200"
                      : state.status === "error"
                        ? "bg-red-50 text-red-900 border border-red-200"
                        : "bg-blue-50 text-blue-900 border border-blue-200"
                  }`}
                >
                  {state.message}
                  {state.progress > 0 && (
                    <div className="mt-2 bg-gray-200 rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: `${state.progress}%` }}></div>
                    </div>
                  )}
                </div>
              )}

              <button
                onClick={handleUpload}
                disabled={state.status === "uploading"}
                className="w-full py-3 rounded-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
              >
                {state.status === "uploading" ? "Processing..." : "Upload & Parse"}
              </button>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="p-6 rounded-lg bg-card border border-border">
          <h3 className="text-lg font-bold mb-4 text-foreground">File Format</h3>
          <div className="space-y-3 text-sm text-muted-foreground">
            <p>
              <span className="font-semibold text-primary">Supported:</span> PDF, Word (.docx)
            </p>
            <p>
              <span className="font-semibold text-primary">File Size:</span> Max 50MB
            </p>
            <p>
              <span className="font-semibold text-primary">Format:</span> Questions with A-D or A-E options
            </p>
            <p>
              <span className="font-semibold text-primary">AI Parse:</span> Powered by Google Gemini
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
