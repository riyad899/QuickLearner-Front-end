import Footer from "@/HomeComponents/Footer/footer";
import Navbar from "@/HomeComponents/Navbar/navbar";

export default function CommonLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <main>{children}</main>
 <Footer/>
    </div>
  );
}
