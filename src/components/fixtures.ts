/** Sample props for Ladle stories, mirroring the shapes pages pass in. Not used by the site. */
import type { Capability, Link, Service } from './types';

export const nav: Link[] = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Enterprise', href: '#enterprise' },
];
export const navCta: Link = { label: 'Get in Touch', href: '#contact' };

export const services: Service[] = [
  { id: 'enterprise-ai-llmops', title: 'Enterprise AI & LLMOps', icon: 'layers', tags: ['Conversational AI', 'LLMOps Systems', 'Retrieval (RAG)'], summary: 'Bespoke engineering of enterprise-grade conversational interfaces and LLM orchestrations. We construct, fine-tune, and deploy secure agent systems with robust governance, guardrails, and rapid integration.', href: '#' },
  { id: 'process-automation', title: 'Process Automation & Consumer Analytics', icon: 'cpu', tags: ['Deep Learning', 'Process Automation', 'Forecasting'], summary: 'State-of-the-art predictive modelling and retail optimization services. We build custom deep learning pipelines that transform enterprise telemetry and raw data into real-time business decisions.', href: '#' },
  { id: 'agentic', title: 'Custom Agentic Workflows & Tool Integration', icon: 'workflow', tags: ['Autonomous Agents', 'Workflow Automation', 'API Engineering'], summary: 'We conceptualize and build autonomous, goal-directed AI agents capable of multi-step reasoning, contextual memory usage, and direct native database and API execution without human intervention.', href: '#' },
  { id: 'deep-tech', title: 'Deep Tech Model Fine-Tuning & Custom R&D', icon: 'flask-conical', tags: ['Model Distillation', 'Custom Datasets', 'Private Cloud AI'], summary: 'Core model customization services. We domain-adapt, distill, and align open or proprietary foundational LLMs on secure isolated clouds to preserve competitive intellectual advantage.', href: '#' },
];

export const capabilities: Capability[] = [
  { title: 'Global Deployment', icon: 'globe', summary: 'Our systems are designed to handle millions of requests across distributed cloud environments with sub-millisecond latency.' },
  { title: 'Enterprise Security', icon: 'shield-check', summary: 'SOC2 compliant architectures with built-in data privacy, PII masking, and robust access controls for sensitive industrial data.' },
  { title: 'Vendor Agnostic', icon: 'cloud-cog', summary: "Seamless integration with existing tech stacks, whether you're on AWS, Azure, GCP, or on-premise infrastructure." },
];

export const address = 'Dubai, UAE DDP, Building A1 Dubai Silicon Oasis Dubai 341041, UAE';

export const articles = [
  { title: "Open-weight models in the company's own cloud, replacing part of a paid LLM API in one week", summary: 'A global consumer-hardware and creative-software company was sending a growing share of its language-model work to a paid model API. It asked whether open-weight models, served inside its own cloud account, could take over part of that work.', topic: 'Case study', tags: ['LLM serving', 'Open-weight models', 'Cost'], href: '#' },
  { title: 'A second sample article title that runs over two lines', summary: 'Sample summary text for layout checks in Ladle only.', topic: 'Guide', tags: ['Sample'], href: '#' },
];
