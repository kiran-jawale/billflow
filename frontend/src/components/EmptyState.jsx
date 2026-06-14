


const EmptyState = ({ itle = "No Data Found",subtitle = "Nothing available here."}) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="text-6xl mb-4">📦</div>

      <h2 className="text-2xl font-bold mb-2"
      >
        {title}
      </h2>

      <p className="text-sm text-zinc-500">
        {subtitle}
      </p>
    </div>
  );
};

export default EmptyState;
