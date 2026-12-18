export default function LoadingState({ count = 4 }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-4 md:gap-x-6">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="animate-pulse">
          <div className="aspect-[4/4.7] rounded bg-[#eae8e1]" />
          <div className="mt-4 h-3 w-3/4 rounded bg-[#eae8e1]" />
          <div className="mt-2 h-3 w-1/3 rounded bg-[#eae8e1]" />
        </div>
      ))}
    </div>
  );
}
