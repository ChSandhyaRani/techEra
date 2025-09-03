import {ThreeDots} from 'react-loader-spinner'

const LoaderView = () => (
  <div data-testid="loader" className="loader-container">
    <ThreeDots color="#4656a1" height={80} width={80} />
  </div>
)

export default LoaderView
