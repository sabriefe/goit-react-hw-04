import SearchBar from "./components/SearchBar/SearchBar.jsx";
import ErrorMessage from "./components/ErrorMessage/ErrorMessage.jsx";
import ImageGallery from "./components/ImageGallery/ImageGallery.jsx";
import { useEffect, useState } from "react";
import axios from "axios";
import LoadMoreBtn from "./components/LoadMoreBtn/LoadMoreBtn.jsx";
import Loader from "./components/Loader/Loader.jsx";
import ImageModal from "./components/ImageModal/ImageModal.jsx";
import { Toaster } from "react-hot-toast";
function App() {
  const [search, setSearch] = useState("");
  const [images, setImages] = useState([]);
  const [showload, setShowload] = useState(false);
  const [errorstat, setErrorstat] = useState(false);
  const [page, setPage] = useState(1);
  const updateSearch = (val) => {
    setSearch(val);
  };
  useEffect(() => {
    if (!search) return;
    const fetchData = async () => {
      try {
        setShowload(true);

        const res = await axios.get(
          `https://api.unsplash.com/search/photos/?client_id=Lovg8Z9vrD8HH0AbTxcSGdEiG_vw5P4Vr_C-WEZJ50E&page=${page}&query=${search}`,
        );

        setImages((prev) => [...prev, ...res.data.results]);
      } catch {
        setErrorstat(true);
      } finally {
        setShowload(false);
      }
    };

    fetchData();
  }, [page, search]);
  const resetImages = (resVal) => {
    setImages(resVal);
  };
  const UpdatePage = (newpage) => {
    setPage(newpage);
  };
  const [selectedImage, setSelectedImage] = useState(null);

  const openModal = (image) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <>
      <Toaster position="top-right" />
      <SearchBar onChange={updateSearch} onClick={resetImages} />
      {images.length !== 0 && (
        <ImageGallery data={images} onImageClick={openModal} />
      )}
      {images.length !== 0 && <LoadMoreBtn value={page} onClick={UpdatePage} />}
      {showload && <Loader />}
      {errorstat && <ErrorMessage />}
      <ImageModal
        isOpen={selectedImage !== null}
        image={selectedImage}
        onClose={closeModal}
      />
    </>
  );
}

export default App;
