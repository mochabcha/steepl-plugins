import { getRepositories } from "@/repositories/factory";
import { ContactMessage } from "@/domain/contact";
import { randomUUID } from "crypto";

export async function submitContactMessage(input: Omit<ContactMessage, 'id'|'createdAt'>) {
  const { contact } = getRepositories();
  const msg: ContactMessage = {
    id: randomUUID(),
    name: input.name,
    email: input.email,
    subject: input.subject,
    message: input.message,
    createdAt: new Date().toISOString(),
  };
  await contact.create(msg);
  // Stub: notify email provider
  return msg;
}

