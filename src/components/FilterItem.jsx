import PropTypes from 'prop-types';

function FilterItem({
  category,
  isSelected,
  onSelectCategory,
}) {
  function upperCase(text) {
    return (text || '').toUpperCase();
  }
  return (
    <section
      className={`filter-item ${isSelected ? 'filter-item--active' : ''}`}
      role="button"
      tabIndex={0}
      onClick={() => onSelectCategory(category)}
      onKeyDown={(e) => { if (e.key === 'Enter') onSelectCategory(category); }}
    >
      <p className="thread-item__category">
        {upperCase(category) || '#Percakapan'}
      </p>
    </section>
  );
}

FilterItem.propTypes = {
  category: PropTypes.string.isRequired,
  isSelected: PropTypes.bool.isRequired,
  onSelectCategory: PropTypes.func.isRequired,
};

export default FilterItem;