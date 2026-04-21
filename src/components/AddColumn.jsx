import { useState } from 'react'

export default function AddColumn({ onAdd }) {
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
        className="flex h-fit w-[280px] shrink-0 items-center gap-2 rounded-3xl border border-dashed border-[#d1d5db] bg-white/60 px-4 py-3.5 text-sm font-medium text-[#6B7280] transition-colors hover:border-[#84A98C] hover:bg-white hover:text-[#1F2937]"
      >
        <span className="text-base leading-none">+</span> Add another list
      </button>
    )
  }

  return (
    <div className="flex w-[280px] shrink-0 flex-col gap-2 rounded-3xl bg-white p-3 shadow-sm ring-1 ring-black/5">
      <input
        autoFocus
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') submit()
          if (e.key === 'Escape') {
            setValue('')
            setOpen(false)
          }
        }}
        placeholder="Enter list title…"
        className="w-full rounded-xl bg-[#F1F5F9] px-3 py-2 text-sm text-[#1F2937] outline-none placeholder:text-[#6B7280] focus:ring-2 focus:ring-[#84A98C]/60"
      />
      <div className="flex items-center gap-2">
        <button
          onClick={submit}
          className="rounded-full bg-[#84A98C] px-4 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-[#6F9479]"
        >
          Add list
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
