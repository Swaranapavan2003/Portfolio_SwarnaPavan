import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Clock,
  ExternalLink,
  GitBranch,
  Github,
  Layers,
  Sparkles,
} from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

function MultiAgentDiagram({ project }: { project: ProjectItem }) {
  const [selectedId, setSelectedId] = useState<string>('supervisor');
  const activeStep =
    project.architectureSteps.find((s) => s.id === selectedId) ??
    project.architectureSteps[1];

  const inputNode = project.architectureSteps[0];
  const supervisorNode = project.architectureSteps[1];
  const workerNodes = project.architectureSteps.slice(2, 7);
  const outputNode = project.architectureSteps[7];

  return (
    <div className="rounded-xl border border-[#D7E0EB] bg-[#F4F7FB] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#087EBC]">
          <GitBranch className="h-3.5 w-3.5" />
          System Architecture Flow
        </span>
        <span className="font-mono text-[10px] text-[#526174]">
          Click any node to inspect responsibility
        </span>
      </div>

      <div className="space-y-3">
        <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={() => setSelectedId(inputNode.id)}
            className={`w-full rounded-lg border px-3 py-2 text-left transition-all sm:w-auto ${
              selectedId === inputNode.id
                ? 'border-[#087EBC] bg-[#087EBC]/10 text-[#172B4D] shadow-sm'
                : 'border-[#D7E0EB] bg-white text-[#172B4D] hover:border-[#087EBC]/50'
            }`}
          >
            <p className="font-mono text-[10px] uppercase text-[#526174]">
              {inputNode.role}
            </p>
            <p className="text-xs font-semibold">{inputNode.label}</p>
          </button>

          <ArrowRight className="h-4 w-4 rotate-90 text-[#087EBC] sm:rotate-0" />

          <button
            type="button"
            onClick={() => setSelectedId(supervisorNode.id)}
            className={`w-full rounded-lg border px-4 py-2 text-left transition-all sm:w-auto ${
              selectedId === supervisorNode.id
                ? 'border-[#087EBC] bg-[#087EBC]/10 text-[#172B4D] shadow-sm'
                : 'border-[#087EBC]/35 bg-white text-[#172B4D] hover:border-[#087EBC]'
            }`}
          >
            <p className="font-mono text-[10px] uppercase text-[#087EBC]">
              {supervisorNode.role}
            </p>
            <p className="flex items-center gap-1.5 text-xs font-semibold">
              <Bot className="h-3.5 w-3.5 text-[#087EBC]" />
              {supervisorNode.label}
            </p>
          </button>
        </div>

        <div className="flex items-center justify-center">
          <span className="rounded-full border border-[#D7E0EB] bg-white px-3 py-0.5 font-mono text-[10px] text-[#526174]">
            Coordinates 5 Specialized Agents
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          {workerNodes.map((node) => {
            const active = selectedId === node.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedId(node.id)}
                className={`rounded-lg border p-2.5 text-left transition-all ${
                  active
                    ? 'border-[#087EBC] bg-[#087EBC]/10 text-[#172B4D] shadow-sm'
                    : 'border-[#D7E0EB] bg-white text-[#172B4D] hover:border-[#087EBC]/50'
                }`}
              >
                <p className="truncate font-mono text-[10px] text-[#087EBC]">
                  {node.role}
                </p>
                <p className="mt-0.5 text-xs font-semibold leading-tight">
                  {node.label}
                </p>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col items-center gap-2 pt-1">
          <ArrowRight className="h-4 w-4 rotate-90 text-emerald-600" />
          <button
            type="button"
            onClick={() => setSelectedId(outputNode.id)}
            className={`w-full rounded-lg border px-4 py-2 text-center transition-all sm:w-auto ${
              selectedId === outputNode.id
                ? 'border-emerald-500 bg-emerald-50 text-[#172B4D] shadow-sm'
                : 'border-emerald-200 bg-emerald-50/70 text-[#172B4D] hover:border-emerald-400'
            }`}
          >
            <span className="block font-mono text-[10px] uppercase text-emerald-700">
              {outputNode.role}
            </span>
            <span className="text-xs font-semibold">{outputNode.label}</span>
          </button>
        </div>
      </div>

      <div className="mt-3 rounded-lg border border-[#D7E0EB] bg-white px-3.5 py-2.5">
        <p className="font-mono text-[11px] font-semibold text-[#087EBC]">
          {activeStep.label} · {activeStep.role}
        </p>
        <p className="mt-0.5 text-xs leading-relaxed text-[#526174]">
          {activeStep.detail}
        </p>
      </div>
    </div>
  );
}

function LinearPipelineDiagram({ project }: { project: ProjectItem }) {
  const [selectedId, setSelectedId] = useState<string>(
    project.architectureSteps[0].id
  );
  const activeStep =
    project.architectureSteps.find((s) => s.id === selectedId) ??
    project.architectureSteps[0];

  return (
    <div className="rounded-xl border border-[#D7E0EB] bg-[#F4F7FB] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#087EBC]">
          <Layers className="h-3.5 w-3.5" />
          Pipeline Architecture
        </span>
        <span className="font-mono text-[10px] text-[#526174]">
          Click stage to inspect
        </span>
      </div>

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {project.architectureSteps.map((step, index) => {
          const active = selectedId === step.id;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => setSelectedId(step.id)}
              className={`relative rounded-lg border p-2.5 text-left transition-all ${
                active
                  ? 'border-[#087EBC] bg-[#087EBC]/10 text-[#172B4D] shadow-sm'
                  : 'border-[#D7E0EB] bg-white text-[#172B4D] hover:border-[#087EBC]/50'
              }`}
            >
              <span className="font-mono text-[10px] text-[#087EBC]">
                0{index + 1} · {step.role}
              </span>
              <p className="mt-0.5 text-xs font-semibold">{step.label}</p>
            </button>
          );
        })}
      </div>

      <div className="mt-3 rounded-lg border border-[#D7E0EB] bg-white px-3.5 py-2.5">
        <p className="font-mono text-[11px] font-semibold text-[#087EBC]">
          {activeStep.label} · {activeStep.role}
        </p>
        <p className="mt-0.5 text-xs leading-relaxed text-[#526174]">
          {activeStep.detail}
        </p>
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative bg-[#FFFDF7] py-8 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="AI, Multi-Agent & Machine Learning Systems"
          description="End-to-end engineering builds combining LangGraph multi-agent orchestration, MCP integrations, retrieval-augmented generation, and classical ML pipelines."
        />

        <div className="space-y-6">
          {PROJECTS.map((project, index) => {
            const isFeatured = project.id === 'tripmate-ai';
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className={`surface-card overflow-hidden rounded-2xl border bg-white p-6 transition-all duration-200 sm:p-8 ${
                  isFeatured
                    ? 'border-[#087EBC]/45 ring-1 ring-[#087EBC]/15 hover:border-[#087EBC]'
                    : 'border-[#D7E0EB] hover:border-[#087EBC]/45'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#D7E0EB] pb-5">
                  <div className="max-w-3xl">
                    <div className="mb-2.5 flex flex-wrap items-center gap-2">
                      {isFeatured && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#087EBC]/25 bg-[#087EBC]/10 px-3 py-0.5 font-mono text-[11px] font-semibold text-[#087EBC]">
                          Featured Project
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D7E0EB] bg-[#F4F7FB] px-3 py-0.5 font-mono text-[11px] font-medium text-[#087EBC]">
                        <Sparkles className="h-3 w-3 text-[#16A6C7]" />
                        {project.category}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#172B4D] sm:text-[1.7rem]">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#526174]">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#D7E0EB] bg-white px-4 py-2 text-xs font-semibold text-[#172B4D] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#087EBC]/50 hover:bg-[#F4F7FB] hover:text-[#087EBC]"
                      >
                        <Github className="h-4 w-4 text-[#087EBC]" />
                        View GitHub
                      </a>
                    ) : (
                      <span className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#D7E0EB] bg-[#F4F7FB] px-3.5 py-2 font-mono text-xs text-[#526174]">
                        <Clock className="h-3.5 w-3.5 text-[#526174]" />
                        GitHub link to be added
                      </span>
                    )}

                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#087EBC] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#066CA3]"
                      >
                        Live Demo
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="mt-6 grid gap-6 lg:grid-cols-12">
                  <div className="space-y-5 lg:col-span-7">
                    <p className="text-base leading-[1.7] text-[#526174]">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-[#D7E0EB] bg-[#F4F7FB] px-2.5 py-1 font-mono text-xs font-medium text-[#172B4D]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {project.architectureType === 'multi-agent' ? (
                      <MultiAgentDiagram project={project} />
                    ) : (
                      <LinearPipelineDiagram project={project} />
                    )}
                  </div>

                  <div className="rounded-xl border border-[#D7E0EB] bg-[#F4F7FB] p-5 lg:col-span-5">
                    <h4 className="mb-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#087EBC]">
                      Implemented Capabilities ({project.features.length})
                    </h4>
                    <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#526174] sm:text-sm"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#087EBC]" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
