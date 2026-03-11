import './index.css'

const ThumbnailItem = props => {
  const {imageDetails, checkMatch} = props
  const {id, thumbnailUrl} = imageDetails

  const clickImage = () => {
    checkMatch(id)
  }

  return (
    <li className="thumbnail-item">
      <button className="thumbnail-btn" onClick={clickImage} type="button">
        <img src={thumbnailUrl} alt="thumbnail" className="thumbnail-img" />
      </button>
    </li>
  )
}

export default ThumbnailItem
