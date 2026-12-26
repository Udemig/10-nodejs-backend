const Error = ({ message, refetch }) => {
  return (
    <div className="center-box">
      <h1>Üzgünüz bir sorun oluştu</h1>
      <p className="error-text">
        {message.endsWith("404") ? "Aradığınız kaynak bulunamadı" : message}
      </p>
      <button onClick={refetch} className="btn btn-sm">
        Tekrar Dene
      </button>
    </div>
  );
};

export default Error;
