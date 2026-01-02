import Modal from "@/app/component/Modal";
import PhotoDetails from "@/app/component/PhotoDetails";

const PhotoDetailsModal = ({ params: { id, lang } }) => {
  return (
    <Modal>
      <PhotoDetails id={id} lang={lang} />
    </Modal>
  );
};

export default PhotoDetailsModal;
