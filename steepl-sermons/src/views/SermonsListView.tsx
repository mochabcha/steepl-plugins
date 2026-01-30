"use client";
import { SimpleGrid } from "@/components/ui/SimpleGrid";
import Section from "@/components/ui/Section";
import { SermonCard } from "@/components/molecules/SermonCard/SermonCard";

export default function SermonsListView({ items }: { items: any[] }) {
  return (
    <Section title="Sermons">
      <SimpleGrid columns={{ base: 1, md: 3 }} gap={2}>
        {items.map((s) => (
          <SermonCard key={s.id} sermon={s} />
        ))}
      </SimpleGrid>
    </Section>
  );
}
