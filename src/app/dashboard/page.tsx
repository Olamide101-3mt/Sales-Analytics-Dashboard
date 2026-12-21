
import StatCard from "@/components/molecules/stat-card";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-gray-50 p-6 md:p-10">

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Sales Analytics Dashboard
        </h1>

        <p className="mt-2 text-gray-500">
          Monitor your business sales performance.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

        <StatCard
          title="Total Revenue"
          value="₦12,800,000"
          percentage="+12.5%"
          description="vs previous year"
        />

        <StatCard
          title="Total Orders"
          value="1,240"
          percentage="+8.2%"
          description="vs previous year"
        />

        <StatCard
          title="Average Sales"
          value="₦10,322"
          percentage="+5.4%"
          description="vs previous year"
        />

        <StatCard
          title="Best Month"
          value="December"
          percentage="+18.6%"
          description="vs previous month"
        />

      </div>

    </main>
  );
}
