import dynamic from "next/dynamic";
import "./globals.css";

const Website3D = dynamic(() => import("../components/Website3D"), { ssr: false });

export default function Page() {
  return <Website3D />;
}
