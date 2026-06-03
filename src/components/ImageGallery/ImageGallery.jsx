import ImageCard from "../ImageCard/ImageCard";
import css from "./ImageGallery.module.css";
const ImageGallery = ({ data, onImageClick }) => {
  return (
    <>
      <ul className={css.list}>
        {data.map((res) => (
          <li key={res.id} className={css.item}>
            <ImageCard
              src={res.urls.regular}
              alt={res.alt_description}
              onClick={() => onImageClick(res)}
            />
          </li>
        ))}
      </ul>
    </>
  );
};

export default ImageGallery;
