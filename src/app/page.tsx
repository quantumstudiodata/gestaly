import Landing from "@/components/landing/Landing";
import { fuentes } from "@/lib/fuentes";
import "./espejo.css";

export default function Home() {
  return (
    <div className={fuentes}>
      <Landing />
    </div>
  );
}
