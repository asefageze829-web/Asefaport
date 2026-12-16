import Reveal from "./Reveal";

function RevealTest() {
  return (
    <section className="min-h-screen bg-dark px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <Reveal direction="up">
          <h2 className="mb-12 text-center text-4xl font-bold text-brand">
            Reveal Animation Test
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Reveal direction="left">
            <div className="rounded-2xl border border-brand/20 bg-white/5 p-8">
              <h3 className="mb-3 text-xl font-bold text-white">
                Fade Left
              </h3>
              <p className="text-slate-400">
                This card enters from the left.
              </p>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.2}>
            <div className="rounded-2xl border border-brand/20 bg-white/5 p-8">
              <h3 className="mb-3 text-xl font-bold text-white">
                Fade Right
              </h3>
              <p className="text-slate-400">
                This card enters from the right.
              </p>
            </div>
          </Reveal>

          <Reveal direction="up" delay={0.3}>
            <div className="rounded-2xl border border-brand/20 bg-white/5 p-8">
              <h3 className="mb-3 text-xl font-bold text-white">
                Fade Up
              </h3>
              <p className="text-slate-400">
                This card enters from below.
              </p>
            </div>
          </Reveal>

          <Reveal direction="scale" delay={0.4}>
            <div className="rounded-2xl border border-brand/20 bg-white/5 p-8">
              <h3 className="mb-3 text-xl font-bold text-white">
                Scale In
              </h3>
              <p className="text-slate-400">
                This card smoothly zooms into view.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default RevealTest;