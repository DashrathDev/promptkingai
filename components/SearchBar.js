import { Search, ArrowRight } from "lucide-react";
import styles from "./hero.module.css";

export default function SearchBar() {
  return (
    <form action="/explore" className={styles.search} role="search" id="search">
      <Search size={20} aria-hidden="true" />
      <label htmlFor="prompt-search" className="sr-only">
        Search photo prompts
      </label>
      <input
        id="prompt-search"
        name="q"
        type="search"
        placeholder="Search photo prompts…"
        maxLength={160}
      />
      <button aria-label="Search" type="submit">
        <ArrowRight size={20} aria-hidden="true" />
      </button>
    </form>
  );
}
