/**
 * The buttons that switch between the active and the completed tasks.
 * @param {*} props The props for the tabs.
 * @param {string} props.selected The id of the selected tab.
 * @param {function} props.onSelect The callback function to call with the id of a pressed tab.
 * @param {Array} props.tabs The tabs, each with an id, a label and a count.
 * @returns The tab buttons.
 */
function TaskTabs({ selected, onSelect, tabs }) {
  return (
    <div className="tabs" role="group" aria-label="Task views">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          className="tab"
          aria-pressed={tab.id === selected}
          onClick={() => onSelect(tab.id)}
        >
          {tab.label} <span className="count">{tab.count}</span>
        </button>
      ))}
    </div>
  )
}

export default TaskTabs
