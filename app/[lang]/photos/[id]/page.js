import PhotoDetails from "@/app/component/PhotoDetails";

const PhotoDetailsPage = ({ params: { id, lang } }) => {
  return <PhotoDetails id={id} lang={lang} />;
};

export default PhotoDetailsPage;
