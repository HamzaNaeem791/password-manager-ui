import FeatureCard from "./FeatureCard";
import { LockIcon, ShieldIcon, LightningIcon } from "./icons";

export default function Feature() {
  return (
    <section className="py-20 px-8 bg-[#0A1450] text-white">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <FeatureCard
          icon={LockIcon}
          title="Strong Encryption"
          text="Your data is protected with cutting-edge encryption."
        />
        <FeatureCard
          icon={ShieldIcon}
          title="Privacy First"
          text="We never track or sell your data. Security is built-in."
        />
        <FeatureCard
          icon={LightningIcon}
          title="Fast & Reliable"
          text="Enjoy blazing fast performance and reliability."
        />
      </div>
    </section>
  );
}
