/** The tools we use, as plain chips. Names only: vendor logos are trademarks with their own rules. */
export default function SoftwareList({ software }: { software: string[] }) {
  if (!software.length) return null;
  return (
    <ul data-reveal-group className="flex flex-wrap gap-2">
      {software.map((name) => (
        <li key={name} className="rounded-full bg-paper px-4 py-2 text-body-sm font-medium">
          {name}
        </li>
      ))}
    </ul>
  );
}
