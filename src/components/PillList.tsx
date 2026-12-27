import Pill from "@/components/Pill";

type PillListProps = {
  skillList: string[];
};

export default function PillList({ skillList }: PillListProps) {
  return (
    <ul className="flex flex-wrap gap-2">
      {skillList.map((item) => (
        <li key={item}>
          <Pill>{item}</Pill>
        </li>
      ))}
    </ul>
  );
}
