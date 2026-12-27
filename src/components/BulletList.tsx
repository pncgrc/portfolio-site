type BulletListProps = {
  listItems: string[];
};

export default function UnorderedListDisc({ listItems }: BulletListProps) {
  return (
    <ul className="list-disc space-y-2 pl-5 text-muted marker:text-accent">
      {listItems.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
