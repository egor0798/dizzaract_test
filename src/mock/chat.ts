import type { ChatModel } from '@types'

export const CHAT_MODELS: ChatModel[] = [
  { id: 'best',     name: 'Best',     description: 'Synthesizes the best answer from multiple models' },
  { id: 'fastest',  name: 'Fastest',  description: 'Lowest latency, high speed' },
  { id: 'creative', name: 'Creative', description: 'High temperature, imaginative' },
  { id: 'code',     name: 'Code',     description: 'Optimized for logic & syntax' },
  { id: 'manual',   name: 'Manual',   description: 'Select specific model manually' },
]

export const MOCK_RESPONSES: string[] = [
  `Here's a strong password strategy:\n\n**Use a passphrase** — combine 4–5 random words like \`correct-horse-battery-staple\`. Easy to remember, hard to crack.\n\n**Add entropy** — mix in numbers and symbols: \`C0rr3ct!H0rs3#2024\`\n\n**Key rules:**\n- Minimum 16 characters\n- Never reuse passwords across sites\n- Use a password manager (Bitwarden, 1Password)\n- Enable 2FA wherever possible`,

  `Strong passwords follow three principles:\n\n**Unpredictability** — no dictionary words or personal info\n**Length** — 16+ characters minimum\n**Uniqueness** — different password for every account\n\nI recommend using a password manager to generate and store them automatically.`,

  `For maximum security, I'd suggest a randomly generated 24-character string from your password manager. If you need something memorable, try a passphrase:\n\n\`maple-river-cloud-seven-42\`\n\nThat's 26 characters and extremely difficult to brute-force while still being human-readable.`,

  `Great question. Here are the core pillars of a secure password:\n\n1. **Length** — longer is always better (aim for 20+)\n2. **Randomness** — avoid patterns, keyboard walks, or personal info\n3. **Uniqueness** — one password per service\n4. **Storage** — use a dedicated password manager, never a browser or sticky note\n\nWant me to generate a few examples for you?`,
]
