
const BASE_URL = 'https://dummyjson.com/products';

export async function fetchProducts() {
  try {
    const res = await fetch(`${BASE_URL}?limit=100`);
    if (!res.ok) throw new Error('Failed to download product catalogue records.');
    const data = await res.json();
    
    
    return data.products.map(item => ({
      id: item.id,
      title: item.title,
      description: item.description || 'No data description attached.',
      price: `$${item.price.toFixed(2)}`,
      numericPrice: item.price,
      rating: item.rating?.toFixed(1) || '0.0',
      category: item.category,
      thumbnail: item.thumbnail
    }));
  } catch (error) {
    console.error('API Error layer trace:', error);
    throw error;
  }
}

export async function fetchCategories() {
  const res = await fetch(`${BASE_URL}/category-list`);
  if (!res.ok) throw new Error('Could not populate system categories filters.');
  return await res.json();
}


export async function fetchProductDetailWithRecommendations(id) {
  const detailPromise = fetch(`${BASE_URL}/${id}`).then(r => r.json());
  const contextPromise = fetch(`${BASE_URL}?limit=3&skip=5`).then(r => r.json());
  
  const [detail, context] = await Promise.all([detailPromise, contextPromise]);
  return { detail, related: context.products };
}