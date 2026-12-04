import CtaBand from "@/components/home/CtaBand";
import PricingSection from "@/components/home/PricingSection";

export const metadata = { title: "Pricing" };

export default function Page() {
  return (
    <>
      <div className="pt-[72px]" />
      <section className="px-6 pb-2 pt-14 text-center"><h1 className="h-display mx-auto max-w-2xl">Plans that grow with you</h1><p className="mx-auto mt-4 max-w-xl text-muted">Free is enough to get started. Pro removes the limits and adds a verified badge for tutors.</p></section>
      <PricingSection heading={false} />
      <div className="pt-16"><CtaBand /></div>
    </>
  );
}
