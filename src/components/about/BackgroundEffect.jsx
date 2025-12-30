export default function BackgroundEffect() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute top-[-120px] left-[-120px] w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[150px]" />
      <div className="absolute bottom-[-120px] right-[-120px] w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[150px]" />
      <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-pink-500/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
    </div>
  );
}
