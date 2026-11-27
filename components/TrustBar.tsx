import { langForUiCopy, type Lang } from "@/lib/i18n-lang";

export default function TrustBar({ lang = "en" }: { lang?: Lang }) {
  const es = langForUiCopy(lang) === "es";
  const items = es
    ? [
        { icon: "🛡️", title: "Compra protegida", sub: "Depósito en garantía hasta confirmar" },
        { icon: "✓", title: "Vendedores verificados", sub: "Licencia · EIN de negocio · teléfono" },
        { icon: "💬", title: "Pide en la app", sub: "Cotización y chat se quedan aquí" },
      ]
    : [
        { icon: "🛡️", title: "Buyer protection", sub: "Escrow until confirmed" },
        { icon: "✓", title: "Verified sellers", sub: "Driver’s license · business EIN · phone" },
        { icon: "💬", title: "Request in the app", sub: "Quote and chat stay here" },
      ];
  return (
    <div translate="no" className="notranslate bg-[#1B4332] py-10 px-4 mt-10">
      <div className="max-w-5xl mx-auto grid grid-cols-3 gap-6 text-center">
        {items.map(item => (
          <div key={item.title}>
            <div className="text-3xl mb-2">{item.icon}</div>
            <p className="text-sm font-bold text-white mb-1">{item.title}</p>
            <p className="text-xs text-white/60">{item.sub}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
