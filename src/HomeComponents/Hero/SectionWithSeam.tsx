export default function SectionWithSeam({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <div className="seam" />
      {children}
    </>
  );
}
