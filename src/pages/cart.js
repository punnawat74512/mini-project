export function cartpage() {
  document.querySelector('#app').innerHTML = `
    <h1 class="text-3xl font-bold mb-4">ตะกร้าสินค้า</h1>
    <p class="text-slate-600">ยังไม่มีสินค้าในตะกร้า</p>
    <a href="/products"
      class="mt-6 inline-block rounded-lg bg-green-600 px-6 py-3 text-white">
      กลับไปเลือกสินค้า
    </a>
  `
}
