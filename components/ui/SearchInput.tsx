type SearchInputProps = {
  placeholder: string;
};

export function SearchInput({ placeholder }: SearchInputProps) {
  return (
    <label className="block w-80">
      <span className="sr-only">{placeholder}</span>
      <input
        className="h-11 w-full rounded-md border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-amber-400 focus:ring-4 focus:ring-amber-100"
        placeholder={placeholder}
        type="search"
      />
    </label>
  );
}
