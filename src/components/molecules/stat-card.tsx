
import React from "react";
import Card from "../atoms/card";
import Badge from "../atoms/badge";
import { TrendingUp } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  percentage: string;
  description: string;
}

export default function StatCard({
  title,
  value,
  percentage,
  description,
}: StatCardProps) {
  return (
    <Card>
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">
          {title}
        </p>

        <TrendingUp size={20} className="text-blue-600" />
      </div>

      <h2 className="mt-3 text-2xl font-bold text-gray-900">
        {value}
      </h2>

      <div className="mt-3 flex items-center gap-2">
        <Badge color="green">
          {percentage}
        </Badge>

        <span className="text-xs text-gray-500">
          {description}
        </span>
      </div>
    </Card>
  );
}
