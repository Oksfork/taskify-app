export function ProjectListSkeleton() {
  return (
    <ul className="flex flex-col gap-3" aria-hidden="true">
      {Array.from({ length: 4 }, (_, index) => (
        <li
          key={index}
          className="h-[76px] animate-pulse rounded-2xl border border-column bg-card bg-linear-to-br from-card to-column"
        />
      ))}
    </ul>
  );
}
