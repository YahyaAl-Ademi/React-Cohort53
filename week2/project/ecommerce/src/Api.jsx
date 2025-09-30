
export async function fetchCategories() {
    try {
      const res = await fetch("https://fakestoreapi.com/products/categories");
      if (!res.ok) throw new Error("Failed to fetch categories");
      return await res.json();
    } catch (error) {
      throw new Error(`Categories Error: ${error.message}`);
    }
  }
  
  export async function fetchProducts(category) {
    try{
    const url =
    category === "all"
      ? "https://fakestoreapi.com/products"
      : `https://fakestoreapi.com/products/category/${category}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch products");
    return await res.json();
    }catch (error) {
      throw new Error(`products Error: ${error.message}`);
    }
  }
  
  