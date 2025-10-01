import React from 'react';
import CustomModal from '../CustomModal';
import { QRCodeCanvas } from "qrcode.react";

const BoardModals = ({
  modalStates,
  modalActions,
  description,
  setDescription,
  inviteEmail,
  setInviteEmail,
  handleSubmit,
  handleEditSubmit,
  handleInviteUser,
  handleCopyLink,
  currentBoardId
}) => {
  const { modalIsOpen, editModalIsOpen, inviteModalIsOpen } = modalStates;
  const { closeModal, closeEditModal, closeInviteModal } = modalActions;

  // Clases de estilo para Dark Mode con acento Cyan
  const darkInputClasses = "w-full p-3 rounded-lg border border-gray-600 bg-gray-700 text-white placeholder-gray-400 focus:ring-cyan-500 focus:border-cyan-500 transition shadow-inner";
  const cyanButtonClasses = "px-4 py-2 rounded-lg text-lg font-semibold flex items-center justify-center gap-2 bg-cyan-600 text-white shadow-md shadow-cyan-600/30 hover:bg-cyan-500 transition duration-200";
  const grayButtonClasses = "px-4 py-2 rounded-lg text-lg font-semibold flex items-center justify-center gap-2 bg-gray-600 text-white hover:bg-gray-500 transition duration-200";

  return (
    <>
      {/* Modal Crear Nuevo Tablero */}
      <CustomModal
        isOpen={modalIsOpen}
        onClose={closeModal}
        title="Crear Nuevo Diagrama"
        // Asumiendo que CustomModal maneja el bg-gray-800
        contentClasses="bg-gray-800"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Nombre del Diagrama
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={darkInputClasses}
              placeholder="Ingrese el nombre del diagrama"
              required
            />
          </div>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={closeModal}
              className={grayButtonClasses}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
              Cancelar
            </button>
            <button
              type="submit"
              className={cyanButtonClasses}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
              Crear Diagrama
            </button>
          </div>
        </form>
      </CustomModal>

      {/* Modal Editar Tablero */}
      <CustomModal
        isOpen={editModalIsOpen}
        onClose={closeEditModal}
        title="Editar Tablero"
        contentClasses="bg-gray-800"
      >
        <form onSubmit={handleEditSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Nombre del Diagrama
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={darkInputClasses}
              placeholder="Ingrese el nuevo nombre del tablero"
              required
            />
          </div>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={closeEditModal}
              className={grayButtonClasses}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
              Cancelar
            </button>
            <button
              type="submit"
              className={cyanButtonClasses}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
              Guardar Cambios
            </button>
          </div>
        </form>
      </CustomModal>

      {/* Modal Invitar Usuarios */}
      <CustomModal
        isOpen={inviteModalIsOpen}
        onClose={closeInviteModal}
        title="Invitar Usuarios"
        contentClasses="bg-gray-800"
      >
        <div className="space-y-6">
          <div className="flex flex-col items-center">
            {/* QR Code container (needs white background for scannability) */}
            <div className="bg-white p-4 rounded-xl shadow-lg mb-4">
              <QRCodeCanvas
                value={`${window.location.origin}/board/${currentBoardId}`}
                size={256}
                className="rounded-lg"
              />
            </div>
            
            <p className="text-sm text-gray-400 mb-4 text-center font-medium">
              Comparte este código QR o usa el enlace para invitar a otros usuarios
            </p>
            
            {/* Botón Copiar Enlace - Cyan Accent */}
            <button
              onClick={() => handleCopyLink(currentBoardId)}
              className={`${cyanButtonClasses} w-full`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
              </svg>
              Copiar Enlace
            </button>

            {/* Separador */}
            <div className="w-full border-t border-gray-700 my-6"></div>

            {/* Invitación por Email */}
            <div className="w-full">
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Invitar por correo electrónico
              </label>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="correo@ejemplo.com"
                  className={`${darkInputClasses} flex-1`}
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                />
                <button
                  onClick={() => {
                    handleInviteUser(inviteEmail);
                    setInviteEmail("");
                  }}
                  // Usar Cyan para la invitación por email también
                  className={`${cyanButtonClasses} whitespace-nowrap`}
                  disabled={!inviteEmail} // Deshabilitar si no hay email
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                  </svg>
                  Invitar
                </button>
              </div>
            </div>
          </div>
        </div>
      </CustomModal>
    </>
  );
};

export default BoardModals;