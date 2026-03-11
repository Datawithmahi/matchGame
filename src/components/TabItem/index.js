import './index.css'

const TabItem = props => {
  const {tabDetails, changeTab, isActive} = props
  const {tabId, displayText} = tabDetails

  const clickTab = () => {
    changeTab(tabId)
  }

  return (
    <li className="tab-item">
      <button
        className={isActive ? 'tab-btn active-tab' : 'tab-btn'}
        onClick={clickTab}
        type="button"
      >
        {displayText}
      </button>
    </li>
  )
}

export default TabItem
