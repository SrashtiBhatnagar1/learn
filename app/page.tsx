import ResumeGrid from '../components/ResumeGrid';
import CSConceptsGrid from '../components/CSConceptsGrid';
import MostAskedGrid from '../components/MostAskedGrid';

export default function Home() {
  return (
    <section className="min-h-[75vh] flex flex-col items-center justify-start text-center pt-24">
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
        Get ready Pihu, it's time to rock <span className="inline-block ml-2">🚀</span>
      </h1>

      <p className="mt-4 max-w-3xl text-slate-600">
        Your personal software engineering preparation dashboard containing resumes, projects, company prep, and core CS concepts.
      </p>

      <div className="w-full mt-10">
        <ResumeGrid />
      </div>

      <section className="w-full mt-12">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">CS Concepts</h2>
        <div className="w-full mt-2">
          <CSConceptsGrid />
        </div>
      </section>

      <section className="w-full mt-12">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">Most Asked Questions</h2>
        <div className="w-full mt-2">
          <MostAskedGrid />
        </div>
      </section>
    </section>
  );
}
