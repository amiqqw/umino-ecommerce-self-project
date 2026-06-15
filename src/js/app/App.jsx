import { Wrap } from "./styles/app";
import Button from "./components/Button";

const App = () => {
  return (
    <Wrap>
      <h1>Hello React</h1>
      <Button />

      {/* Tailwind demo: these classes prove Tailwind is wired in. */}
      <div className="mt-6 rounded-xl bg-slate-800 p-6 text-white shadow-lg">
        <p className="text-lg font-semibold">Tailwind работает 🎉</p>
        <p className="mt-1 text-sm text-slate-300">
          Этот блок стилизован utility-классами Tailwind v4.
        </p>
        <button className="mt-4 rounded-lg bg-emerald-500 px-4 py-2 font-medium transition-colors hover:bg-emerald-400">
          Кнопка на Tailwind
        </button>
      </div>
    </Wrap>
  );
};

export default App;
