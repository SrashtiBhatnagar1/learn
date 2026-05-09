import { Project } from '../../../types';
import projects from '../../../data/projects';
import ProjectCard from '../../../components/ProjectCard';

interface Props {
  params: { id: string };
}

export default function ResumePage({ params }: Props) {
  const { id } = params;
  return (
    <section className="min-h-screen pt-24">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-2">Resume {id} — Projects</h2>
        <p className="text-slate-600 mb-6">A curated list of projects showcasing skills and architecture patterns.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p: Project, idx: number) => (
            <ProjectCard key={idx} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
