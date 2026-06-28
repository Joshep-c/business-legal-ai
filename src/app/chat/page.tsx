import { ChatBot } from "@/components/chat/ChatBot";
import type { Category } from "@/types";

const VALID_CATEGORIES: Category[] = ["servicios", "legal", "tramites", "eventos", "cotizar", "asesor"];

export default async function ChatPage(props: { searchParams: Promise<{ categoria?: string }> }) {
  const searchParams = await props.searchParams;
  const categoria = (VALID_CATEGORIES as Category[]).includes(searchParams.categoria as Category)
    ? (searchParams.categoria as Category)
    : undefined;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-8 text-2xl font-semibold text-center">Consultor Legal & de Negocios</h1>
      <ChatBot initialCategory={categoria} />
    </div>
  );
}
