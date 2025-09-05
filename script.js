const db = firebase.firestore();

// 데이터 불러오기
const productList = document.getElementById('product-list');

db.collection('products').get().then(snapshot => {
  snapshot.forEach(doc => {
    const data = doc.data();
    const productEl = document.createElement('div');
    productEl.className = 'product';

    // 여러 이미지 처리 (imageUrls는 배열이라고 가정)
    const imagesHTML = Array.isArray(data.images)
      ? data.images.map(url => `<img src="${url}" alt="${data.name}" />`).join('')
      : '';

    productEl.innerHTML = `
      ${imagesHTML}
      <h2>${data.name}</h2>
      <p>${data.description}</p>
    `;

    productList.appendChild(productEl);
  });
}).catch(error => {
  console.error("제품 정보를 불러오는 중 오류 발생:", error);
});
