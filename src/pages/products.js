export function productspage() {
     document.querySelector('#app').innerHTML = `
    <h1 class="text-3xl font-bold mb-6">สินค้าทั้งหมด</h1>

    <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <div class="bg-white rounded-lg shadow p-4">
        <h2 class="text-xl font-semibold">Air Jorce 1</h2>
        <p class="text-slate-600 mt-1">รายละเอียดสินค้าตัวอย่างชิ้นที่ 1</p>
        <p class="text-lg font-bold mt-3">฿199</p>
      </div>

      <div class="bg-white rounded-lg shadow p-4">
        <h2 class="text-xl font-semibold">Jordan Dunk Low </h2>
        <p class="text-slate-600 mt-1">รายละเอียดสินค้าตัวอย่างชิ้นที่ 2</p>
        <p class="text-lg font-bold mt-3">฿299</p>
      </div>

      <div class="bg-white rounded-lg shadow p-4">
        <h2 class="text-xl font-semibold">Air Jordan 1</h2>
        <p class="text-slate-600 mt-1">รายละเอียดสินค้าตัวอย่างชิ้นที่ 3</p>
        <p class="text-lg font-bold mt-3">฿399</p>
      </div>
    </div>
  `
}