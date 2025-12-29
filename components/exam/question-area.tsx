"use client"

import { useState, useEffect } from "react"

interface QuestionAreaProps {
  question: {
    id: string
    number: number
    text: string
    options: string[]
  }
  selectedAnswer: string
  onAnswerSelect: (option: string) => void
  userId: string
  isPremium: boolean
}

const OPTION_LETTERS = ["A", "B", "C", "D", "E"]

export default function QuestionArea({
  question,
  selectedAnswer,
  onAnswerSelect,
  userId,
  isPremium,
}: QuestionAreaProps) {
  const [isFavorited, setIsFavorited] = useState(false)
  const [showNoteModal, setShowNoteModal] = useState(false)
  const [noteContent, setNoteContent] = useState("")
  const [notes, setNotes] = useState<Array<{ id: string; content: string }>>([])

  useEffect(() => {
    // Fetch favorites and notes for this question
    const fetchData = async () => {
      try {
        const [favRes, notesRes] = await Promise.all([
          fetch("/api/favorites/list"),
          fetch(`/api/notes/list?questionId=${question.id}`),
        ])

        const favData = await favRes.json()
        const notesData = await notesRes.json()

        if (favData.success) {
          setIsFavorited(favData.favoriteIds.includes(question.id))
        }
        if (notesData.success) {
          setNotes(notesData.notes)
        }
      } catch (error) {
        console.error("[v0] Fetch data error:", error)
      }
    }

    fetchData()
  }, [question.id])

  const handleToggleFavorite = async () => {
    try {
      const response = await fetch("/api/favorites/toggle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionId: question.id }),
      })

      const data = await response.json()
      if (data.success) {
        setIsFavorited(data.isFavorited)
      }
    } catch (error) {
      console.error("[v0] Toggle favorite error:", error)
    }
  }

  const handleAddNote = async () => {
    if (!noteContent.trim()) return

    try {
      const response = await fetch("/api/notes/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questionId: question.id,
          content: noteContent,
        }),
      })

      const data = await response.json()
      if (data.success) {
        setNotes([...notes, { id: data.noteId, content: noteContent }])
        setNoteContent("")
        setShowNoteModal(false)
      }
    } catch (error) {
      console.error("[v0] Add note error:", error)
    }
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-6" style={{ color: "#ffffff" }}>
          {question.text}
        </h2>

        <div className="space-y-3">
          {question.options.map((option, index) => {
            const optionLetter = OPTION_LETTERS[index]
            const isSelected = selectedAnswer === optionLetter

            return (
              <button
                key={optionLetter}
                onClick={() => onAnswerSelect(optionLetter)}
                className="w-full p-4 rounded-lg border-2 transition-all text-left font-semibold flex items-center gap-4"
                style={{
                  backgroundColor: isSelected ? "rgba(20, 199, 163, 0.1)" : "#0f1229",
                  borderColor: isSelected ? "#14c7a3" : "#1a1f3a",
                  color: "#ffffff",
                }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 font-bold text-sm"
                  style={{
                    backgroundColor: isSelected ? "#14c7a3" : "#1a1f3a",
                    color: isSelected ? "#0a0e27" : "#7a8dc8",
                  }}
                >
                  {optionLetter}
                </div>
                <span className="text-lg">{option}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Notes Section */}
      {notes.length > 0 && (
        <div
          className="mb-8 p-4 rounded-lg"
          style={{ backgroundColor: "#0f1229", borderColor: "#1a1f3a", border: "1px solid" }}
        >
          <p className="font-semibold mb-3" style={{ color: "#7a8dc8" }}>
            Your Notes:
          </p>
          <div className="space-y-2">
            {notes.map((note) => (
              <p key={note.id} className="text-sm p-2 rounded" style={{ backgroundColor: "#1a1f3a", color: "#ffffff" }}>
                {note.content}
              </p>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-4 pt-8 border-t flex-wrap" style={{ borderColor: "#1a1f3a" }}>
        <button
          onClick={handleToggleFavorite}
          className="px-6 py-2 rounded-lg font-semibold transition-all"
          style={{
            backgroundColor: isFavorited ? "#14c7a3" : "#1a1f3a",
            color: isFavorited ? "#0a0e27" : "#7a8dc8",
          }}
        >
          {isFavorited ? "★ Favorited" : "☆ Favorite"}
        </button>
        <button
          onClick={() => setShowNoteModal(!showNoteModal)}
          className="px-6 py-2 rounded-lg font-semibold"
          style={{
            backgroundColor: "#1a1f3a",
            color: "#7a8dc8",
          }}
        >
          {showNoteModal ? "Close" : "Add Note"}
        </button>
      </div>

      {/* Note Modal */}
      {showNoteModal && (
        <div className="mt-6 p-6 rounded-lg" style={{ backgroundColor: "#0f1229", border: "1px solid #1a1f3a" }}>
          <textarea
            value={noteContent}
            onChange={(e) => setNoteContent(e.target.value)}
            placeholder="Add your note here..."
            className="w-full p-3 rounded-lg mb-4 resize-none"
            rows={4}
            style={{
              backgroundColor: "#1a1f3a",
              borderColor: "#2a3050",
              color: "#ffffff",
              border: "1px solid",
            }}
          />
          <button
            onClick={handleAddNote}
            disabled={!noteContent.trim()}
            className="w-full py-2 rounded-lg font-semibold disabled:opacity-50"
            style={{
              backgroundColor: "#14c7a3",
              color: "#0a0e27",
            }}
          >
            Save Note
          </button>
        </div>
      )}
    </div>
  )
}
