export async function searchProducts(query: string, page = 1, limit = 10) {
  // Try RapidAPI if key is available
  if (process.env.RAPIDAPI_KEY && process.env.RAPIDAPI_KEY !== 'your_rapidapi_key_here') {
    try {
      // AliExpress DataHub search endpoint
      const response = await fetch(
        `https://aliexpress-datahub.p.rapidapi.com/item_search_2?q=${encodeURIComponent(query)}&page=${page}`,
        {
          headers: {
            'x-rapidapi-key': process.env.RAPIDAPI_KEY,
            'x-rapidapi-host': 'aliexpress-datahub.p.rapidapi.com'
          }
        }
      );

      if (response.ok) {
        const data = await response.json();
        
        // Map RapidAPI response to our format
        // DataHub returns: { result: { resultList: [{item: {...}}, ...] } }
        const resultList = data.result?.resultList || [];
        
        if (resultList.length > 0) {
          return {
            page,
            limit,
            results: resultList.slice(0, limit).map((wrapper: any) => {
              const p = wrapper.item || wrapper; // Extract the nested item
              const price = p.sku?.def?.promotionPrice || p.sku?.def?.price || p.salePrice || '9.99';
              const image = p.image ? `https:${p.image}` : ''; // Add https: to protocol-relative URLs
              
              return {
                id: p.itemId || p.productId || `prod-${Date.now()}-${Math.random()}`,
                title: p.title || p.productTitle || 'Untitled Product',
                price: price.toString(),
                inventory: p.stock || 50,
                images: image ? [image] : []
              };
            })
          };
        }
      } else {
        console.error('RapidAPI returned non-OK status:', response.status);
      }
    } catch (error) {
      console.error('RapidAPI call failed, falling back to mock data:', error);
    }
  }

  // Fallback to mock data if no API key or request fails
  const items = []
  for (let i = 0; i < limit; i++) {
    const id = `alix-${page}-${i}`
    items.push({
      id,
      title: `${query} - Mock Item ${i + 1}`,
      price: (9.99 + i).toFixed(2),
      inventory: 100 - i,
      images: [`/public/alix-${i}.jpg`]
    })
  }
  return { page, limit, results: items }
}

export function getInventory(externalId: string) {
  return { externalId, inventory: 42, vendor: 'AliMock' }
}

export function createOrder(externalId: string, quantity: number, recipient: any) {
  return { vendorOrderId: `VENDOR-${externalId}-${Date.now()}`, status: 'created', externalId, quantity, recipient }
}

export function getTracking(vendorOrderId: string) {
  const now = new Date();
  const estimatedDate = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000); // 7 days from now
  return { 
    vendorOrderId, 
    status: 'in_transit', 
    trackingNumber: `TRK-${vendorOrderId.slice(0,8)}`,
    carrier: 'AliExpress Standard Shipping',
    estimatedDelivery: estimatedDate.toLocaleDateString()
  }
}
