import PropTypes from 'prop-types';
import FilterItem from './FilterItem';

function FilterList({ categories, selectedCategory, onSelectCategory }) {
  return (
    <>
      {
        categories.map((category) => (
          <FilterItem
            key={`filter-${category}`}
            category={category}
            isSelected={selectedCategory === category}
            onSelectCategory={onSelectCategory}
          />
        ))
      }
    </>
  );
}

FilterList.propTypes = {
  categories: PropTypes.arrayOf(PropTypes.string).isRequired,
  selectedCategory: PropTypes.string.isRequired,
  onSelectCategory: PropTypes.func.isRequired,
};

export default FilterList;