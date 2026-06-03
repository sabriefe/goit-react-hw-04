import Modal from "react-modal";
import css from "./ImageModal.module.css";
Modal.setAppElement("#root");

const ImageModal = ({ isOpen, image, onClose }) => {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      shouldCloseOnOverlayClick={true}
    >
      {image && (
        <img
          src={image.urls.regular}
          alt={image.alt_description}
          className={css.img}
        />
      )}
    </Modal>
  );
};

export default ImageModal;
