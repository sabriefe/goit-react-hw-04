import css from "./SearchBar.module.css";
import { IoIosSearch } from "react-icons/io";
import toast from "react-hot-toast";
const SearchBar = ({ onChange, onClick }) => {
  const handler = (evt) => {
    evt.preventDefault();
    onClick([]);
    const form = evt.target.elements.srcinp.value.trim();
    if (!form) {
      toast.error("Please enter a search term!");
      return;
    }
    onChange(form);
  };
  return (
    <>
      <header>
        <form className={css.form} onSubmit={handler}>
          <input
            className={css.input}
            name="srcinp"
            type="text"
            autoComplete="off"
            autoFocus
            placeholder="Search images and photos"
          />
          <button type="submit" className={css.btn}>
            <IoIosSearch />
          </button>
        </form>
      </header>
    </>
  );
};

export default SearchBar;
