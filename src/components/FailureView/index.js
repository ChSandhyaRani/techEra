const FailureView = props => {
  const {onRetry} = props

  return (
    <div className="failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/tech-era/failure-img.png"
        alt="failure view"
        className="failure"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for</p>
      <button className="retry-btn" type="button" onClick={onRetry}>
        Retry
      </button>
    </div>
  )
}

export default FailureView
