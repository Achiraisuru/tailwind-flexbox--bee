import { useEffect } from "react";

interface AdComponentProps {
  slot: string;
  format?: string;
}

declare global {
  interface Window {
    adsbygoogle: unknown[];
  }
}

export const AdComponent: React.FC<AdComponentProps> = ({
  slot,
  format = "auto",
}) => {
  useEffect(() => {
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  }, []);

  return (
    <ins
      className="adsbygoogle block"
      data-ad-client="ca-pub-9815749150954409"
      data-ad-slot={slot}
      data-ad-format={format}
      data-full-width-responsive="true"
    ></ins>
  );
};
