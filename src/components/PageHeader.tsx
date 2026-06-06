interface PageHeaderProps {
  title: string;
  description: string;
}

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <header>
      <h1 className="m-0 max-w-[11ch] text-[clamp(56px,10vw,128px)] leading-[0.92] font-medium tracking-[-0.075em] text-[var(--text-h)] text-balance">
        {title}
      </h1>
      <p className="mt-6 max-w-[620px] text-[clamp(18px,2vw,22px)] leading-[1.45] text-pretty">
        {description}
      </p>
    </header>
  );
}
