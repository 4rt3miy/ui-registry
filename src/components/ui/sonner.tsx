import { Toaster as Sonner, toast } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

export { toast };

export function Toaster(props: ToasterProps) {
  return <Sonner richColors theme="system" position="top-right" {...props} />;
}
