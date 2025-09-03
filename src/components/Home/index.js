import {Component} from 'react'
import {Link} from 'react-router-dom'

import LoaderView from '../LoaderView'
import FailureView from '../FailureView'

import './index.css'

const apiStatusContents = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Home extends Component {
  state = {coursesList: [], apiStatus: apiStatusContents.initial}

  componentDidMount() {
    this.getCourses()
  }

  getCourses = async () => {
    this.setState({apiStatus: apiStatusContents.inProgress})

    const apiUrl = 'https://apis.ccbp.in/te/courses'
    const response = await fetch(apiUrl)
    console.log(response)
    const data = await response.json()
    console.log(data)
    if (response.ok === true) {
      const updatedData = data.courses.map(course => ({
        id: course.id,
        logoUrl: course.logo_url,
        name: course.name,
      }))
      this.setState({
        coursesList: updatedData,
        apiStatus: apiStatusContents.success,
      })
    }
    if (response.status === 401) {
      this.setState({apiStatus: apiStatusContents.failure})
    }
  }

  renderCourses = () => {
    const {coursesList} = this.state
    return (
      <ul className="courses-list">
        {coursesList.map(course => (
          <li className="course-items" key={course.id}>
            <Link className="item-link" to={`/courses/${course.id}`}>
              <img
                src={course.logoUrl}
                alt={course.name}
                className="home-img"
              />
              <p className="names">{course.name}</p>
            </Link>
          </li>
        ))}
      </ul>
    )
  }

  render() {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusContents.loading:
        return <LoaderView />
      case apiStatusContents.success:
        return (
          <div className="home-container">
            <h1>Courses</h1>
            {this.renderCourses()}
          </div>
        )
      case apiStatusContents.failure:
        return <FailureView onRetry={this.getCourses} />
      default:
        return null
    }
  }
}
export default Home
