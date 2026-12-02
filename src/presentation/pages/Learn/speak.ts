function pickZhVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
  return voices.find((voice) => voice.lang === 'zh-CN')
    ?? voices.find((voice) => voice.lang.toLowerCase().startsWith('zh'))
}

function loadVoices(synth: SpeechSynthesis): Promise<SpeechSynthesisVoice[]> {
  const existing = synth.getVoices()
  if (existing.length > 0) return Promise.resolve(existing)
  return new Promise((resolve) => {
    const timer = window.setTimeout(() => resolve(synth.getVoices()), 400)
    const handle = () => {
      window.clearTimeout(timer)
      synth.removeEventListener('voiceschanged', handle)
      resolve(synth.getVoices())
    }
    synth.addEventListener('voiceschanged', handle)
  })
}

/** 没有中文语音时直接结束，不挡住点选。 */
export async function speak(text: string): Promise<void> {
  if (typeof window === 'undefined' || window.speechSynthesis === undefined) return
  const synth = window.speechSynthesis
  synth.cancel()
  const voices = await loadVoices(synth)
  const voice = pickZhVoice(voices)
  if (voice === undefined) return

  await new Promise<void>((resolve) => {
    let settled = false
    let timer = 0
    const finish = () => {
      if (settled) return
      settled = true
      window.clearTimeout(timer)
      resolve()
    }
    const utter = new SpeechSynthesisUtterance(text)
    utter.lang = 'zh-CN'
    utter.rate = 0.8
    utter.voice = voice
    utter.onend = finish
    utter.onerror = finish
    timer = window.setTimeout(finish, 4500)
    synth.speak(utter)
    synth.resume()
  })
}

export function cancelSpeech(): void {
  if (typeof window === 'undefined' || window.speechSynthesis === undefined) return
  window.speechSynthesis.cancel()
}

export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}
