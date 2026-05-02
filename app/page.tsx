import ToolForm from '@/components/ToolForm';

export default function Page() {
  return (
    <main className="min-h-screen bg-[#fbfaf7] text-[#1a1a18]">
      <div className="mx-auto max-w-7xl px-6 py-10 md:py-14 lg:px-10">
        <header className="mb-8 border-b border-neutral-200 pb-6 md:mb-10">
          <p className="text-xs uppercase tracking-[0.16em] text-neutral-600">
            American Health Equity Association
          </p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight md:text-4xl">
            Strategic Messaging Tool
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-neutral-700 md:text-base">
            Adapt complex health messages for different audiences while keeping the focus on
            access, outcomes, quality, trust, and community benefit.
          </p>
        </header>

        <ToolForm />
      </div>
    </main>
  );
}
