export type Timing = { s: number; e?: number }
export type TurnSummary = {
  ms: number
  files: number
  searches: number
  commands: number
  edits: number
  other: number
  failed: number
}

export type Step = {
  id: string
  subject: string
  active: string
  status: 'pending' | 'in_progress' | 'completed'
}

export type Attached = {
  key: string
  images: number
  docs: number
  audio: number
  bytes: number
}

declare module 'claude-code' {
  interface PluginState {
    'agy-tasks': {
      times: Record<string, Timing>
      now: number
      turns: TurnSummary[]
      steps: Step[]
      attached: Attached[]
    }
  }
}
