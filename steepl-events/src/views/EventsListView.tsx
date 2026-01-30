"use client";
import { SimpleGrid } from "@/components/ui/SimpleGrid";
import Section from "@/components/ui/Section";
import { EventCard } from "@/components/molecules/EventCard/EventCard";
import type { PayloadEvent } from "@/services/payloadContent";

export default function EventsListView({ items }: { items: PayloadEvent[] }) {
  return (
    <Section title="Events">
      <SimpleGrid columns={{ base: 1, md: 3 }} gap={2}>
        {items.map((ev) => (
          <EventCard key={ev.id} event={ev} />
        ))}
      </SimpleGrid>
    </Section>
  );
}
