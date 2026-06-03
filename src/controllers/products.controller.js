import products from "../data/products.json" with { type: "json" };

export const getProducts = (req, res) => {
  res.status(200).json({
    ok: true,
    data: products,
  });
};

export const getProductById = (req, res) => {
  const id = Number(req.params.id);

  const product = products.find(
    (product) => product.id === id
  );

  if (!product) {
    return res.status(404).json({
      ok: false,
      message: "Producto no encontrado",
    });
  }

  res.status(200).json({
    ok: true,
    data: product,
  });
};