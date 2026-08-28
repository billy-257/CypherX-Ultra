import { MoneyExpressCalculator } from "@/components/money-express-calculator"

export default function Page() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md flex-col px-4 pb-10">
      {/* Umutwe unyerera (animated marquee header) */}
      <div className="-mx-4 mb-2 overflow-hidden bg-primary text-primary-foreground shadow-md">
        <div className="relative mx-auto flex h-10 max-w-md items-center justify-center px-4">
          <span className="billy-msg-1 absolute inset-0 flex items-center justify-center text-sm font-black uppercase tracking-widest">
            BILLY MONEY TRANSFER
          </span>
          <span className="billy-msg-2 absolute inset-0 flex items-center justify-center px-4 text-center text-xs font-semibold text-balance text-primary-foreground/95">
            AMAFARANGA YANYU , Priorit&eacute; yacu ! Mubandanye mugira umusi
            mwiza
          </span>
        </div>
      </div>

      {/* Umutwe (Header) */}
      <header className="flex items-center gap-3 py-6">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-base font-black text-primary-foreground"
          aria-hidden="true"
        >
          BM
        </div>
        <div className="leading-tight">
          <h1 className="text-lg font-extrabold tracking-tight text-foreground">
            BILLY MONEY EXPRESS
          </h1>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
            Kurungika Amafaranga MUBURUNDI
          </p>
        </div>
      </header>

      {/* Ibiciro vy'isoko (Live rate reference banner) */}
      <section
        className="mb-5 overflow-hidden rounded-3xl bg-primary text-primary-foreground shadow-lg shadow-primary/25"
        aria-label="Ibiciro vy'amafaranga"
      >
        <div className="flex items-center justify-between gap-2 px-5 pt-5">
          <p className="text-sm font-semibold text-primary-foreground/90">
            Ibiciro vy&apos;uyu munsi
          </p>
          <span className="flex items-center gap-1.5 rounded-full bg-primary-foreground/15 px-2.5 py-1 text-xs font-semibold">
            <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground" />
            LIVE
          </span>
        </div>

        <div className="mt-3 space-y-2 px-5">
          <RateLine
            pair="1 USD = 3.67 AED"
            note="Idolari ryo muri Dubai"
          />
          <RateLine
            pair="1 USD = 5,985 BIF"
            note="Idolari ryo mu Burundi"
          />
        </div>

        {/* Igiciro nyamukuru (direct AED -> BIF) */}
        <div className="mt-4 flex items-center justify-between gap-3 bg-primary-foreground/10 px-5 py-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-primary-foreground/70">
              Igiciro nyamukuru
            </p>
            <p className="text-xl font-extrabold tracking-tight">
              1 AED = 1,630.79 BIF
            </p>
          </div>
          <p className="text-right text-xs font-medium text-primary-foreground/80">
            akarorero:
            <br />
            <span className="font-bold text-primary-foreground">
              100 AED = 163,079 BIF
            </span>
          </p>
        </div>
      </section>

      <MoneyExpressCalculator />
    </main>
  )
}

function RateLine({ pair, note }: { pair: string; note: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-base font-bold tracking-tight">{pair}</span>
      <span className="text-xs font-medium text-primary-foreground/70">
        ({note})
      </span>
    </div>
  )
}
