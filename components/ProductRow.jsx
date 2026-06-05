function ProductRow({ product }) {
  return (
    <tr>
      <td className={product.inStock ? undefined : "out-of-stock"}>
        {product.name}
      </td>
      <td>${product.price.toFixed(2)}</td>
    </tr>
  );
}

export default ProductRow;
