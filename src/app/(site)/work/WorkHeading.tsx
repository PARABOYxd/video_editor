import SectionHeader from "@/components/ui/SectionHeader";

export default function WorkHeading({ empty = false }: { empty?: boolean }) {
  return (
    <div className="mt-8">
      <SectionHeader
        as="h1"
        title="Our work"
        description={
          empty
            ? "Websites, campaigns, brands and videos for businesses in and around Pune."
            : "Websites, campaigns, brands and videos for businesses in and around Pune. Each one shows what we did and what changed for the client."
        }
      />
    </div>
  );
}
