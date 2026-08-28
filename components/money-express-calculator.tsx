"use client"

import { useMemo, useState } from "react"
import { ArrowDown, Send } from "lucide-react"
import { Button } from "@/components/ui/button"

const EXCHANGE_RATE = 1630.79 // 1 AED = 1,630.79 BIF
const WHATSAPP_NUMBER = "971552256963"

// Igiciro (fee) kikurikije amafaranga arungitswe (AED) — STRICT brackets
function calculateFee(amount: number): number {
  if (amount <= 0) return 0
  if (amount <= 99) return 0 // BURE / MAHORO
  if (amount <= 499) return 3
  if (amount <= 1999) return 5
  if (amount <= 2999) return 10
  if (amount <= 3999) return 20
  if (amount <= 4999) return 25
  if (amount <= 5999) return 30
  if (amount <= 10000) return 60
  return 60 // hejuru ya 10000
}

const aed = (n: number) =>
  new Intl.NumberFormat("en-AE", { maximumFractionDigits: 2 }).format(n)
const bif = (n: number) =>
  new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(n)

export function MoneyExpressCalculator() {
  const [input, setInput] = useState("")

  const amount = useMemo(() => {
    const parsed = Number.parseFloat(input)
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0
  }, [input])

  const fee = useMemo(() => calculateFee(amount), [amount])
  const total = amount + fee
  const received = amount * EXCHANGE_RATE
  const isFree = amount > 0 && fee === 0

  const whatsappHref = useMemo(() => {
    const message = `Bwakeye BILLY MONEY EXPRESS, Nshaka kurungika ${aed(
      amount,
    )} AED mu Burundi. Uwo ndungikiye aronke ${bif(
      received,
    )} BIF. Cayo ndayarihira ${aed(fee)} AED. Yose hamwe ni ${aed(
      total,
    )} AED.`
    return `https://wa.me/+${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
  }, [amount, received, fee, total])

  return (
    <div className="w-full">
      {/* Amafaranga yandikwa (Input) */}
      <section className="rounded-3xl bg-card p-5 shadow-sm ring-1 ring-border">
        <label
          htmlFor="amount"
          className="text-sm font-semibold text-muted-foreground"
        >
          Andika amafaranga (AED)
        </label>
        <div className="mt-2 flex items-end justify-between gap-3">
          <input
            id="amount"
            inputMode="decimal"
            type="number"
            min={0}
            placeholder="0"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full min-w-0 bg-transparent text-4xl font-bold tracking-tight text-foreground outline-none placeholder:text-muted-foreground/40"
            aria-describedby="rate-note"
          />
          <span className="shrink-0 rounded-full bg-secondary px-3 py-1.5 text-sm font-semibold text-secondary-foreground">
            AED
          </span>
        </div>

        <div className="my-4 flex items-center gap-3">
          <div className="h-px flex-1 bg-border" />
          <span
            className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary"
            aria-hidden="true"
          >
            <ArrowDown className="h-4 w-4" />
          </span>
          <div className="h-px flex-1 bg-border" />
        </div>

        <span className="text-sm font-semibold text-muted-foreground">
          Uwo Urungikiye Aronka:
        </span>
        <div className="mt-2 flex items-end justify-between gap-3">
          <span className="text-4xl font-bold tracking-tight text-primary">
            {bif(received)}
          </span>
          <span className="shrink-0 rounded-full bg-accent px-3 py-1.5 text-sm font-semibold text-accent-foreground">
            BIF
          </span>
        </div>

        <p
          id="rate-note"
          className="mt-4 text-center text-sm text-muted-foreground"
        >
          Igiciro c&apos;idolari:{" "}
          <span className="font-semibold text-foreground">
            1 AED = 1,630.79 BIF
          </span>
        </p>
      </section>

      {/* Incamake (Breakdown) */}
      <section
        className="mt-4 rounded-3xl bg-card p-5 shadow-sm ring-1 ring-border"
        aria-label="Incamake y'ayarungitswe"
      >
        <dl className="space-y-3">
          <Row label="Amafaranga Urungitse:" value={`${aed(amount)} AED`} />
          <Row
            label="Igiciro cayo uyarihira (Ada):"
            value={isFree ? "BURE (MAHORO)" : `${aed(fee)} AED`}
            accent={isFree}
          />
          <div className="h-px bg-border" />
          <Row label="Yose hamwe :" value={`${aed(total)} AED`} emphasize />
          <Row
            label="Uwo Urungikiye Aronka:"
            value={`${bif(received)} BIF`}
            emphasize
          />
        </dl>
      </section>

      {/* Buto ya WhatsApp */}
      <a
        href={amount > 0 ? whatsappHref : undefined}
        target="_blank"
        rel="noopener noreferrer"
        aria-disabled={amount === 0}
        className={amount === 0 ? "pointer-events-none block" : "block"}
      >
        <Button
          type="button"
          disabled={amount === 0}
          className="mt-5 h-auto min-h-14 w-full whitespace-normal rounded-2xl px-4 py-3 text-sm font-bold leading-snug shadow-lg shadow-primary/20"
        >
          <Send className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span className="text-balance">FYONDA HANO KUVUGANA NUWURUNGIKA</span>
        </Button>
      </a>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        Uzoshikanwa kuri WhatsApp hamwe n&apos;incamake y&apos;ayo urungika
        witeguriwe kurungika.
      </p>
    </div>
  )
}

function Row({
  label,
  value,
  emphasize,
  accent,
}: {
  label: string
  value: string
  emphasize?: boolean
  accent?: boolean
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <dt
        className={
          emphasize
            ? "text-sm font-semibold text-foreground"
            : "text-sm text-muted-foreground"
        }
      >
        {label}
      </dt>
      <dd
        className={
          accent
            ? "text-sm font-bold text-primary"
            : emphasize
              ? "text-base font-bold text-foreground"
              : "text-sm font-semibold text-foreground"
        }
      >
        {value}
      </dd>
    </div>
  )
}
