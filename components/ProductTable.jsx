import ProductCategoryRow from "./ProductCategoryRow";
import ProductRow from "./ProductRow";

function ProductTable({ products }) {
  const rows = [];
  let lastCategory = null;

  products.forEach((product) => {
    if (product.category !== lastCategory) {
      rows.push(
        <ProductCategoryRow category={product.category} key={product.category} />,
      );
      lastCategory = product.category;
    }

    rows.push(<ProductRow product={product} key={product.id} />);
  }); 

  return (
    <table className="product-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Price</th>
        </tr>
      </thead>
      <tbody>
        {rows.length > 0 ? (
          rows
        ) : (
          <tr>
            <td className="empty-state" colSpan="2">
              No products match the current filters.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

export default ProductTable;
