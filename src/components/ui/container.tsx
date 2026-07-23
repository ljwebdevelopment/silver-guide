import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLElement> {
  as?: "div" | "main" | "section";
}

export function Container({ className, children, as = "div", ...rest }: ContainerProps) {
  const Tag = as;
  return (
    <Tag className={cn("container-page", className)} {...rest}>
      {children}
    </Tag>
  );
}
