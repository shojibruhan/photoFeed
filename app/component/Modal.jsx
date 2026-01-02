"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

const Modal = ({ children }) => {
  const modalRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    if (!modalRef.current?.opem) {
      modalRef.current?.showModal();
    }
  }, []);

  const hanldeClose = () => {
    router.back();
  };

  return createPortal(
    <dialog
      ref={modalRef}
      onClose={hanldeClose}
      className="shadow-teal-700 shadow-md border border-teal-600 flex flex-col p-2 rounded-md dark:bg-black dark:bg-opacity-95 dark:text-gray-100"
    >
      <span onClick={hanldeClose} className="flex justify-end cursor-pointer">
        <Image src={"/xmark.svg"} alt="close" width={30} height={30} />
      </span>
      {children}
    </dialog>,
    document.getElementById("modal-root-content")
  );
};

export default Modal;
