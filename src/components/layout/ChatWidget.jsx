import { useEffect, useRef, useState } from "react";
import { Modal } from "bootstrap";
import "../../styles/widgets.css";

export default function ChatWidget() {
  const modalRef = useRef(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const el = modalRef.current;
    const reset = () => setSent(false);
    el.addEventListener("hidden.bs.modal", reset);
    return () => {
      el.removeEventListener("hidden.bs.modal", reset);
      Modal.getInstance(el)?.dispose();
    };
  }, []);

  const openModal = () => Modal.getOrCreateInstance(modalRef.current).show();

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <>
      <button type="button" className="chat-fab" onClick={openModal} aria-label="Chat">
        <i className="fa-solid fa-message" />
      </button>

      <div className="modal fade chat-modal" tabIndex="-1" aria-labelledby="chatModalLabel" aria-hidden="true" ref={modalRef}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="chatModalLabel">
                Silahkan berikan pesan disini!
              </h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Tutup" />
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                {sent && <div className="alert alert-success py-2">Pesan Anda sudah terkirim. Terima kasih!</div>}

                <div className="mb-3">
                  <label htmlFor="chatName" className="form-label">
                    Nama
                  </label>
                  <input id="chatName" type="text" className="form-control" placeholder="Masukkan nama Anda" required />
                </div>

                <div className="mb-3">
                  <label htmlFor="chatEmail" className="form-label">
                    Email
                  </label>
                  <input id="chatEmail" type="email" className="form-control" placeholder="nama@example.com" required />
                </div>

                <div className="mb-2">
                  <label htmlFor="chatMessage" className="form-label">
                    Isi Pesan
                  </label>
                  <textarea
                    id="chatMessage"
                    className="form-control"
                    rows="4"
                    placeholder="Tuliskan pesan Anda di sini..."
                    required
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-secondary btn-sm" data-bs-dismiss="modal">
                  Batal
                </button>
                <button type="submit" className="btn btn-primary btn-sm">
                  kirim pesan
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
