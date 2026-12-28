import './Loading.css'

function Loading() {
  return (
    <div className="loading-container">

      <div className="spinner"></div>

      <div className="d-flex justify-content-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>

      <p>Loading...</p>

    </div>
  )
}

export default Loading