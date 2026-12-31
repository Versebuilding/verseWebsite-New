'use client'

import Link from "next/link"
import { createContext, useContext, Suspense, useState, useEffect, type ComponentProps } from 'react'
import { useSearchParams } from 'next/navigation'

const ActivePalette = createContext('')

export function PaletteLink({ value, hash = '', children }: { value: string, hash?: string, children: string }) {
  const current = useContext(ActivePalette)
  return (
    <Link href={`?palette=${value}${hash}`} scroll={false} aria-current={current === value ? 'true' : undefined}>
      {children}
    </Link>
  )
}

function PaletteQuery({ onChange }: { onChange: (value: string | null) => void }) {
  const params = useSearchParams()
  useEffect(() => onChange(params.get('palette')), [params, onChange])
  return null
}

type Props = ComponentProps<'main'> & { choices: string[], fallback: string }

export default function PalettePage({ choices, fallback, children, ...props }: Props) {
  const [palette, setPalette] = useState<string | null>(null)
  const active = palette && choices.includes(palette) ? palette : fallback
  return (
    <main {...props} data-palette={active}>
      <Suspense fallback={null}><PaletteQuery onChange={setPalette} /></Suspense>
      <ActivePalette.Provider value={active}>{children}</ActivePalette.Provider>
    </main>
  )
}
