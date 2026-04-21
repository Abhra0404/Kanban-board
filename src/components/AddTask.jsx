import { useState } from 'react'

export default function AddTask({ onAdd }) {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState('')

  const submit = () => {
    if (!value.trim()) {
      setOpen(false)
      return
    }
    onAdd(value)
    setValue('')
    setOpen(false)
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="flex w-full items-center gap-1.5 rounded-2xl px-3 py-2 text-left text-sm font-medium text-[#6B7280] transition-colors hover:bg-[#F1F5F9] hover:text-[#1F2937]"
      >
        <span className="text-base leading-none">+</span> Add a card
      </button>
    )
  }

  return (
    <div className="flex flex-col gap-2 rounded-2xl bg-[#F1F5F9] p-3 ring-1 ring-black/5">
      <textarea
        autoFocus
        rows={2}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            submit()
          }
          if (e.key === 'Escape') {
            setValue('')
            setOpen(false)
          }
        }}
        placeholder="Enter a title…"
        className="w-full resize-none bg-transparent text-sm text-[#1F2937] outline-none placeholder:text-[#6B7280]"
      />
      <div className="flex items-center gap-2">
        <button
          onClick={submit}
          className="rounded-full bg-[#84A98C] px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#6F9479]"
        >
          Add card
        </button>
        <button
          onClick={() => {
            setValue('')
            setOpen(false)
          }}
          className="rounded-full px-3 py-1.5 text-xs font-medium text-[#6B7280] hover:bg-black/5 hover:text-[#1F2937]"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}
