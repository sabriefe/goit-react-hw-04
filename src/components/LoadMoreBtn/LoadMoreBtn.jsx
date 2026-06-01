import css from "./LoadMoreBtn.module.css";
const LoadMoreBtn = ({ value, onClick }) => {
  const handler = (evt) => {
    evt.preventDefault();
    onClick(value + 1);
  };
  return (
    <>
      <button type="submit" onClick={handler} className={css.btn}>
        Load more
      </button>
    </>
  );
};
export default LoadMoreBtn;
