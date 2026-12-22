import { BrainCircuit, Boxes, ScanEye, Cloud } from 'lucide-react'
import SectionHeader from './SectionHeader'

const groups = [
  { name: 'Machine learning', icon: BrainCircuit, tools: ['Python', 'PyTorch', 'TensorFlow', 'scikit-learn', 'XGBoost', 'OpenCV'] },
  { name: 'LLMs & agents', icon: Boxes, tools: ['Hugging Face', 'LangChain', 'LangGraph', 'Ollama'] },
  { name: 'DL & computer vision', icon: ScanEye, tools: ['CNNs', 'ViT', 'ONNX', 'Quantization', 'Edge deployment'] },
  { name: 'Deployment', icon: Cloud, tools: ['AWS', 'Docker', 'Kubernetes', 'FastAPI', 'React', 'Git'] },
]

export default function Skills() {
  return (
    <section className="section" id="skills" aria-label="Skills">
      <SectionHeader title="Skills & technologies" />
      <div className="skills-grid">
        {groups.map(group => (
          <div key={group.name}>
            <group.icon size={23} strokeWidth={1.7} />
            <h3>{group.name}</h3>
            <ul>{group.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  )
}
