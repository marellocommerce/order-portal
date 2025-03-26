export function ProductSpecifications() {
  return (
    <div className="col-span-2">
      <h2 className="mb-4 text-3xl font-thin uppercase">Specifications</h2>
      <ul className="flex flex-col gap-y-2 rounded-lg bg-slate-200 p-4">
        <li className="grid grid-cols-[1fr_4fr] leading-8">
          <span className="font-medium">Certification</span>
          <span className="font-light">EN 397</span>
        </li>
        <li className="grid grid-cols-[1fr_4fr] leading-8">
          <span className="font-medium">Certification</span>
          <span className="font-light">ANSI Z89.1 Type 1 Class E</span>
        </li>
        <li className="grid grid-cols-[1fr_4fr] leading-8">
          <span className="font-medium">Certification</span>
          <span className="font-light">EN 50365 Type B, Class 1</span>
        </li>
        <li className="grid grid-cols-[1fr_4fr] leading-8">
          <span className="font-medium">Head size</span>
          <span className="font-light">53 - 63</span>
        </li>
      </ul>
    </div>
  );
}
