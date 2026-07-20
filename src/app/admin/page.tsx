import { AdminDashboard } from "@/components/AdminDashboard";
import {
  assignments,
  benefits,
  noteLinks,
  targetMonth
} from "@/lib/sample-data";

export default function AdminPage() {
  return (
    <AdminDashboard
      assignments={assignments}
      benefits={benefits}
      noteLinks={noteLinks}
      targetMonth={targetMonth}
    />
  );
}
