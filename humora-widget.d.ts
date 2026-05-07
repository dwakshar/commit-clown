declare module '@humora-io/widget' {
  import type { ComponentType } from 'react'

  export type HumoraPassResult = {
    verified: boolean
    token?: string
    score?: number
    verdict?: string
    sessionId?: string
    timestamp?: number
  }

  export type HumoraFailResult = {
    verified: boolean
    error?: string
    score?: number
    verdict?: string
    sessionId?: string
    timestamp?: number
  }

  export interface HumoraWidgetProps {
    sitekey: string
    apiUrl?: string
    onPass: (token: string, result: HumoraPassResult) => void
    onFail?: (result: HumoraFailResult) => void
  }

  export const HumoraWidget: ComponentType<HumoraWidgetProps>
}
