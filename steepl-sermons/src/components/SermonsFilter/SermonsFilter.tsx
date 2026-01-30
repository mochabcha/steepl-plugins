"use client";
import { useSearchParams } from "next/navigation";
import { Button, Container, HStack, Input, chakra } from "@chakra-ui/react";

type Option = { value: string; label: string };

const Form = chakra("form");
const Select = chakra("select");

export default function SermonsFilter({ seriesOptions, preacherOptions, ministryOptions }: { seriesOptions: Option[]; preacherOptions: Option[]; ministryOptions: Option[] }) {
  const params = useSearchParams();
  const get = (k: string) => params.get(k) || '';
  return (
    <Container maxW="container.lg" px={{ base: 4, md: 6 }} mb={4}>
      <Form method="get">
        <HStack flexWrap="wrap" gap={2}>
          <Input name="search" placeholder="Search title" defaultValue={get('search') || ''} />
          <Select name="series" defaultValue={get('series') || ''}>
            <option value="">Series</option>
            {seriesOptions.map((o) => (<option key={o.value} value={o.value}>{o.label}</option>))}
          </Select>
          <Select name="preacherId" defaultValue={get('preacherId') || ''}>
            <option value="">Preacher</option>
            {preacherOptions.map((o) => (<option key={o.value} value={o.value}>{o.label}</option>))}
          </Select>
          <Select name="ministryId" defaultValue={get('ministryId') || ''}>
            <option value="">Ministry</option>
            {ministryOptions.map((o) => (<option key={o.value} value={o.value}>{o.label}</option>))}
          </Select>
          <Input type="date" name="from" defaultValue={get('from') || ''} />
          <Input type="date" name="to" defaultValue={get('to') || ''} />
          <Button type="submit">Filter</Button>
        </HStack>
      </Form>
    </Container>
  );
}

