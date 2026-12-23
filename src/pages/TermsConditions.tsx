import { Header } from "@/components/home/Header";
import { Card, CardContent } from "@/components/ui/card";
import { getTermsCopy, type LegalBlock } from "@/content/legalCopy";
import { useLocale } from "@/hooks/useLocale";

function LegalBlocks({ blocks }: { blocks: LegalBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        if (block.type === "h2") {
          return (
            <h2 key={index} className={`text-xl font-semibold ${index === 0 ? "" : "mt-8"}`}>
              {block.text}
            </h2>
          );
        }
        if (block.type === "ul") {
          return (
            <ul key={index}>
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }
        if (block.type === "html") {
          return <p key={index} dangerouslySetInnerHTML={{ __html: block.html }} />;
        }
        return <p key={index}>{block.text}</p>;
      })}
    </>
  );
}

export default function TermsConditions() {
  const legal = getTermsCopy(useLocale());
  return (
    <div className="min-h-screen flex flex-col">
      <div className="bg-gray-900">
        <Header variant="light" />
      </div>
      
      <main className="flex-1 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 py-24">
          <div className="mb-6 mt-16">
            <h1 className="text-2xl font-bold mb-3">{legal.title}</h1>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 inline-block">
              <p className="text-sm text-gray-600">{legal.updated}</p>
            </div>
          </div>
          
          <Card>
            <CardContent className="p-8 prose prose-gray max-w-none">
              <LegalBlocks blocks={legal.blocks} />
              <p className="mt-8 text-sm text-gray-500">{legal.updated}</p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
