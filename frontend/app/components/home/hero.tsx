import { NeuralNet } from "@/components/neural-net";
import { usePageTransition } from "@/components/page-transition";
import { IconFrame, PixelMark } from "@/components/pixel-icon";
import { SITE_TABS } from "@/data/nav";

export function Hero() {
  const { navigateWithTransition } = usePageTransition();

  return (
    <section className="hero dot-grid">
      <div className="container hero-grid">
        <div className="hero-net">
          <NeuralNet tabs={SITE_TABS} onSelect={navigateWithTransition} />
        </div>

        <div className="hero-tl animate-in">
          <p className="label">[AI Engineer]</p>
          <p className="code">
            <span className="c">/* hello, world */</span>
          </p>
        </div>

        <p className="hero-tr code animate-in animate-delay-1">
          <span className="k">AI</span> + <span className="k">backend</span> ={" "}
          <span className="s">shipped</span>;
        </p>

        <div className="hero-bl animate-in animate-delay-2">
          <IconFrame name="neuron" />
          <h1 className="h h-hero">
            AI Engineer.
            <br />
            I build LLM apps,
            <br />
            vision systems
            <br />
            and <span className="accent">RAG pipelines.</span>
          </h1>
          <PixelMark />
        </div>

        <div className="hero-br animate-in animate-delay-3">
          <p className="hero-intro">
            Hi, I&apos;m <span className="accent">Shubham Pawar</span>, an AI engineer
            in Ahmedabad. I take models from notebook to production: document
            intelligence, retrieval, computer vision and the APIs around them.
          </p>
          <p className="hero-status label">
            <span className="status-dot" aria-hidden="true" />
            Available for new projects
          </p>
          <PixelMark flip />
        </div>
      </div>
    </section>
  );
}
