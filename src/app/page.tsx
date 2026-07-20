import { PublicCreatorPage } from "@/components/PublicCreatorPage";
import { benefits, publicNoteHomeUrl, schedules, songs } from "@/lib/sample-data";

export default function HomePage() {
  return (
    <PublicCreatorPage
      benefits={benefits}
      noteHomeUrl={publicNoteHomeUrl}
      schedules={schedules}
      songs={songs}
    />
  );
}

