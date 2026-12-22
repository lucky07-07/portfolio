import { ShieldCheck } from 'lucide-react'

const waveform = Array.from({ length: 149 }, (_, i) => {
  const x = Math.abs(i - 74)
  const volume = Math.sin(x * 0.14) ** 4 + 0.32 * Math.sin(x * 0.39) ** 2
  return 2 + (1 - x / 80) * (14 + volume * (56 + 45 * Math.cos(i * 4.25)))
})

function Kavach() {
  return (
    <>
      <svg viewBox="0 0 750 250" className="waveform" fill="none" strokeLinecap="round" strokeWidth="2.8">
        {waveform.map((height, i) => (
          <path key={i} d={`M${i * 5 + 5} ${125 - height}v${height * 2}`} stroke={i < 74 ? '#ff8858' : '#f9bea0'} />
        ))}
      </svg>
      <span className="shield"><ShieldCheck size="62%" strokeWidth={1.45} /></span>
    </>
  )
}

export default function ProjectPreview({ id }) {
  return (
    <div className={`preview ${id}`} aria-hidden="true">
      {id === 'kavach' ? <Kavach /> : id === 'kannada' ? (
        <div className="kannada-type" lang="kn">ಕನ್ನಡ<span>KIC–COCO</span></div>
      ) : (
        <div className="preview-frame">
          <img src={`/work/${id}.webp`} loading="lazy" decoding="async" alt="" />
        </div>
      )}
      {id === 'mri' && <span className="scan-frame" />}
      {id === 'rice' && <span className="scan-frame" />}
    </div>
  )
}
