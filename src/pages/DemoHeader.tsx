import { Header } from "@/components/ui/header-01";

export default function DemoHeader() {
 return (
    <div className="flex flex-col min-h-screen w-full overflow-hidden">
      <Header /> 
      <main className="flex-1">
        <section className="h-screen flex items-center justify-center bg-brand-paper">
          <h1 className="text-6xl font-black text-brand-primary">Hero Section</h1>
        </section> 
        <section className="h-screen flex items-center justify-center bg-white">
          <h1 className="text-6xl font-black text-brand-primary">Content Section</h1>
        </section>
      </main>
    </div>
  );
}
