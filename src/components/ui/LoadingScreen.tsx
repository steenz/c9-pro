export function LoadingScreen({ message = 'Loading...' }: { message?: string }) {
  return (
    <div className="fixed inset-0 grid place-items-center bg-[#07101d] z-50">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#06b6d4] grid place-items-center font-black text-base shadow-[0_0_24px_rgba(124,58,237,.35)] animate-pulse">
          C9
        </div>
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-[#7c3aed] animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
        <p className="text-[#8fa0b7] text-xs">{message}</p>
      </div>
    </div>
  )
}
