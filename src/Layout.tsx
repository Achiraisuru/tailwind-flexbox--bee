import { Analytics } from "@vercel/analytics/react";
import { ReactNode } from "react";

type ChildrenProps = {
  children: ReactNode;
};

const Layout = ({ children }: ChildrenProps) => {
  return (
    <>
      {children}
      <Analytics />
    </>
  );
};

export default Layout;
