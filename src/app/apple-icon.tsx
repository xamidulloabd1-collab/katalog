import { ImageResponse } from "next/og";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#F5F0E6" }}>
        <svg width="140" height="140" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#B69A65" />
              <stop offset="50%" stopColor="#541C32" />
              <stop offset="100%" stopColor="#B69A65" />
            </linearGradient>
          </defs>
          <rect x="6" y="10" width="52" height="44" rx="3" fill="none" stroke="url(#g)" strokeWidth="2.5" />
          <path d="M16 16c7-2.5 14.5-2.5 21 0v32c-6.5-2.5-14-2.5-21 0V16Z" fill="none" stroke="#541C32" strokeWidth="2.5" />
          <path d="M48 16c-7-2.5-14.5-2.5-21 0v32c6.5-2.5 14-2.5 21 0V16Z" fill="none" stroke="#541C32" strokeWidth="2.5" />
          <circle cx="32" cy="32" r="4.5" fill="url(#g)" />
        </svg>
      </div>
    ),
    size
  );
}
