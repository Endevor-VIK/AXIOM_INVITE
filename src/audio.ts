let context:AudioContext|undefined

export function cue(active:boolean, rupture:boolean) {
  if (!active || typeof AudioContext==='undefined') return
  try {
    context ??= new AudioContext()
    const audio = context
    void audio.resume().then(()=>{
      if (audio.state!=='running') return
      const now = audio.currentTime
      const oscillator = audio.createOscillator()
      const envelope = audio.createGain()
      oscillator.type = 'sine'
      oscillator.frequency.setValueAtTime(rupture?98:174,now)
      oscillator.frequency.exponentialRampToValueAtTime(rupture?48:138,now+.20)
      envelope.gain.setValueAtTime(.001,now)
      envelope.gain.exponentialRampToValueAtTime(.075,now+.04)
      envelope.gain.exponentialRampToValueAtTime(.001,now+.21)
      oscillator.connect(envelope).connect(audio.destination)
      oscillator.start(now)
      oscillator.stop(now+.22)
    }).catch(()=>{})
  } catch {
    // Sound is optional. Narrative actions proceed when audio is unavailable.
  }
}
