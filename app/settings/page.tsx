import { BentoCard } from '@/components/ui/BentoCard';
import { BentoGrid } from '@/components/layout/BentoGrid';

export default function SettingsPage() {
  return (
    <section className="flex flex-col gap-6">
      <header>
        <h2 className="text-2xl font-bold text-white">
          Settings
        </h2>
        <p className="text-gray-400">
          Manage your account.
        </p>
      </header>

      <BentoGrid>
        <BentoCard>
          <h3 className="text-lg font-semibold text-white">
            Profile
          </h3>

          <div className="mt-4 space-y-2 text-gray-300">
            <p>Name: Aastik Das</p>
            <p>Email: aastik@example.com</p>
          </div>
        </BentoCard>

        <BentoCard>
          <h3 className="text-lg font-semibold text-white">
            Notifications
          </h3>

          <div className="mt-4 space-y-3 text-gray-300">
            <p>✓ Email Updates</p>
            <p>✓ Weekly Reports</p>
            <p>✓ Achievement Alerts</p>
          </div>
        </BentoCard>

        <BentoCard>
          <h3 className="text-lg font-semibold text-white">
            Appearance
          </h3>

          <p className="mt-4 text-gray-300">
            Dark Theme Enabled
          </p>
        </BentoCard>
      </BentoGrid>
    </section>
  );
}