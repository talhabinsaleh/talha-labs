import { DropLensDemo } from "./DropLensDemo";
import { CartPingDemo } from "./CartPingDemo";
import { AutoRankDemo } from "./AutoRankDemo";
import { PageForgeDemo } from "./PageForgeDemo";
import { PayTrailDemo } from "./PayTrailDemo";
import { NewDoorDemo } from "./NewDoorDemo";
import { FanoutDemo } from "./FanoutDemo";

const demos: Record<string, () => React.ReactNode> = {
  "fanout-radar": FanoutDemo,
  droplens: DropLensDemo,
  cartping: CartPingDemo,
  autorank: AutoRankDemo,
  pageforge: PageForgeDemo,
  paytrail: PayTrailDemo,
  newdoor: NewDoorDemo,
};

export function ProductDemo({ slug }: { slug: string }) {
  const D = demos[slug];
  return D ? <D /> : null;
}
