import "./globals.css";

export const metadata = { 
  title: "BlueBarrier",
  description: "BlueBarrier"
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}