function ProductCategoryRow({ category }) {
  return (
    <tr>
      <th className="category-row" colSpan="2">
        {category}
      </th>
    </tr>
  );
}

export default ProductCategoryRow;
