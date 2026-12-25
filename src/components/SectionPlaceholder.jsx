import { Container } from './Container';
import { Reveal } from './Reveal';
import { SectionShell } from './SectionShell';

/**
 * Minimal structural placeholder for upcoming portfolio sections.
 */
export function SectionPlaceholder({
  id,
  index,
  title,
  icon: Icon,
  fullHeight = false,
}) {
  return (
    <SectionShell id={id} label={title} fullHeight={fullHeight}>
      <Container>
        <Reveal>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-zinc-500 uppercase">
              {Icon && <Icon className="h-4 w-4 text-violet-400" strokeWidth={1.75} />}
              <span>{index}</span>
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              {title}
            </h2>
            <p className="max-w-md text-sm text-zinc-500 sm:text-base">
              Section foundation ready.
            </p>
          </div>
        </Reveal>
      </Container>
    </SectionShell>
  );
}
