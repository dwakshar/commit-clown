'use client'

import { HumoraWidget } from '@humora-io/widget'
import { useState, useSyncExternalStore } from 'react'

const HUMORA_SITEKEY = 'sk_live_sfnmo27d'

export function HumoraWidgetSection() {
  const [token, setToken] = useState<string | null>(null)
  const loaded = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )

  if (!loaded) {
    return null
  }

  return (
    <section className="border-b border-[var(--b0)] bg-[var(--steel-0)]">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-4">
            <div className="h-px w-10 bg-gradient-to-r from-transparent via-[var(--ember-lo)] to-transparent" />
            <span className="realm-label text-[var(--silver-3)]">Human Check</span>
            <div className="h-px w-10 bg-gradient-to-r from-transparent via-[var(--ember-lo)] to-transparent" />
          </div>
          <h2 className="realm-page-title mt-5 text-[clamp(2rem,4vw,3.25rem)] font-bold text-[var(--silver-0)]">
            Verify Before You Enter the Realm
          </h2>
          <p className="realm-lore mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-[var(--silver-2)]">
            Humora replaces traditional CAPTCHA flows with a short human check. Once you pass,
            your verification token is ready for the next step.
          </p>
          {token ? (
            <p className="mt-4 text-xs uppercase tracking-[0.18em] text-[var(--ember)]">
              Verification token captured
            </p>
          ) : null}
        </div>

        <div className="overflow-hidden border border-[var(--b1)]">
          <HumoraWidget
            sitekey={HUMORA_SITEKEY}
            onPass={(nextToken) => {
              console.log(nextToken)
              setToken(nextToken)
            }}
          />
        </div>
      </div>
    </section>
  )
}
